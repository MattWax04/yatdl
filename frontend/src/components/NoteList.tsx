import React, { useEffect, useState, useCallback } from 'react';
import { getAllNotes, updateNote, getNotesByDateAsc, getNotesByDateDesc } from '../services/noteService';
import { Note, NoteStatusCode, FilterValue } from '../types/Note';
import CalendarWindow from './CalendarWindow';
import AddNote from './AddNote';
import { ScrollView, Radio, Button } from 'react95';

type Props = {
  filterStatus: FilterValue;
};

const NoteList: React.FC<Props> = ({ filterStatus }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dateNoteId, setDateNoteId] = useState<number | null>(null);
  const activeNote = dateNoteId == null ? null : notes.find(n => n.id === dateNoteId) ?? null;  // Allows for displaying date picker outside of scroll window

  // Updates note status
  const handleStatusChange = async (note: Note, newStatus: NoteStatusCode) => {
    if (note.status === newStatus) {
      return; // already selected, do nothing
    }

    // optimistic update
    setNotes(prev =>
      prev.map(n => (n.id === note.id ? { ...n, status: newStatus } : n))
    );

    // Update note
    try {
      await updateNote({ ...note, status: newStatus });
    } catch (e) {
      console.error("Failed to update note:", e);

      // Otherwise, revert
      setNotes(prev =>
        prev.map(n => (n.id === note.id ? { ...n, status: note.status } : n))
      );
    }
  };

  // Updates note due date
  const handleDueDateAccept = async (note: Note, chosenYMD: string) => {
    const dueDate = chosenYMD; // keep as "YYYY-MM-DD"
    setNotes(prev => prev.map(n => (n.id === note.id ? { ...n, dueDate } : n)));
    try {
      await updateNote({ ...note, dueDate });
    } catch (e) {
      setNotes(prev => prev.map(n => (n.id === note.id ? { ...n, dueDate: note.dueDate } : n)));
    } finally {
      setDateNoteId(null);
    }
  };

  const visibleNotes =
    filterStatus === "all" || filterStatus === "dueAsc" || filterStatus === "dueDesc"
      ? notes
      : notes.filter(n => n.status === filterStatus);


  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let data: Note[];

      if (filterStatus === "dueAsc") {
        data = await getNotesByDateAsc();
      } else if (filterStatus === "dueDesc") {
        data = await getNotesByDateDesc();
      } else {
        data = await getAllNotes();
      }

      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notes");
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div style={{ textAlign: 'left' }}>
      <AddNote refreshNotes={fetchNotes} />
      <br />
      <div className="row header">
        <h2 className="col-text">All Notes</h2>
        <div className="col-status">
          <h2>Not Started</h2>
          <h2>In Progress</h2>
          <h2>Done</h2>
          <h2>Due Date</h2>
        </div>
      </div>

      <ScrollView style={{ height: "300px" }}>
        <ul className="notes">
          {visibleNotes.map(note => (
            <li key={note.id} className="row">
              <p className="col-text">{note.text}</p>
              <div className="col-status">
                <Radio
                  name={`status-${note.id}`}
                  checked={note.status === 0}
                  onChange={() => handleStatusChange(note, 0)}
                />

                <Radio
                  name={`status-${note.id}`}
                  checked={note.status === 1}
                  onChange={() => handleStatusChange(note, 1)}
                />

                <Radio
                  name={`status-${note.id}`}
                  checked={note.status === 2}
                  onChange={() => handleStatusChange(note, 2)}
                />

                <Button variant="menu" size="sm" onClick={() => setDateNoteId(note.id)}>
                  {note.dueDate
                    ? new Date(note.dueDate).toLocaleDateString()
                    : "Set Date"}
                </Button>

              </div>
            </li>
          ))}
        </ul>
      </ScrollView>
      {activeNote && (
        <CalendarWindow
          noteId={activeNote.id}
          initialDate={activeNote.dueDate ? new Date(activeNote.dueDate) : null}
          onAccept={(chosenYMD: string) =>
            handleDueDateAccept(activeNote, chosenYMD)
          }
          onClose={() => setDateNoteId(null)}
        />
      )}
    </div>
  );
};

export default NoteList;
