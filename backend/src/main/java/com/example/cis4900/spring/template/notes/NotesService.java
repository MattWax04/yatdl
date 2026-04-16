package com.example.cis4900.spring.template.notes;

import com.example.cis4900.spring.template.notes.models.Note;

public interface NotesService {
    // changed return type: String -> Note (sprint 1 issue 3)
    public Note addNote(Note newNote);

    public Note getNote(Integer id);
    
    //changed return type: String -> Note (sprint 2 issue 11)
    public Note updateNote(Note updatedNote);

    public String deleteNote(Integer id);

    public Iterable<Note> allNotes();

    public Integer count();

    //added method for searching by status (sprint 2 issue 12)
    public Iterable<Note> searchByStatus(Integer status);

    //added methods for sorting by due date (sprint 3 issue 15)
    //ascending(latest to farthest)
    public Iterable<Note> sortByDateAsc();
    
    //descending(farthest to latest)
    public Iterable<Note> sortByDateDesc();
}
