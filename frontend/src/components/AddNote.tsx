import React, { useState } from 'react';
import { addNote } from '../services/noteService';
import { Note } from '../types/Note';
import { Button, TextInput } from 'react95';

interface AddNoteProps {
  refreshNotes: () => void;
}

const AddNote: React.FC<AddNoteProps> = ({ refreshNotes }) => {
  const [text, setText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Ensures input is not empty
    if (text.trim().length !== 0 ) {
      // Make a new note with status as "not started"
      const newNote: Omit<Note, 'id'> = { text, status: 0, dueDate: null };
      await addNote(newNote);
      setText('');
      refreshNotes();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <TextInput rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter Note" fullWidth />
      </div>
      <br/>
      <Button type="submit">Add Note</Button>
      <br/>
    </form>
  );
};

export default AddNote;
