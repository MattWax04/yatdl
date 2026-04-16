package com.example.cis4900.spring.template.notes;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.cis4900.spring.template.notes.dao.NotesDao;
import com.example.cis4900.spring.template.notes.models.Note;

@Service
public class NotesServiceImpl implements NotesService {
    @Autowired
    private NotesDao notesDao;

    // changed return types: String -> Note (sprint 1 issue 3)
    @Override
    public Note addNote(Note newNote) {
        try {
            notesDao.save(newNote);
        } catch (Exception exception) {
            return null;
        }
        return newNote;
    }

    @Override
    public Note getNote(Integer id) {
        return notesDao.findById(id).get();
    }

    //changed return type: String -> Note (sprint 2 issue 11)
    @Override
    public Note updateNote(Note updatedNote) {
        try {
            notesDao.save(updatedNote);
        } catch (Exception exception) {
            return null;
        }
        return updatedNote;
    }

    @Override
    public String deleteNote(Integer id) {
        try {
            notesDao.deleteById(id);
        } catch (Exception exception) {
            return exception.getMessage();
        }
        return "Deleted";
    }

    @Override
    public Iterable<Note> allNotes() {
        return notesDao.findAll();
    }

    @Override
    public Integer count() {
        return notesDao.getCount();
    }

    //implemented method for searching by status (sprint 2 issue 12)
    @Override
    public Iterable<Note> searchByStatus(Integer status) {
        return notesDao.findByStatus(status);
    }

    //implemented methods for sorting by due dates (sprint 3 issue 15)
    //ascending
    @Override
    public Iterable<Note> sortByDateAsc() {
        return notesDao.sortByDueDateAsc();
    }

    //descending
    @Override
    public Iterable<Note> sortByDateDesc() {
        return notesDao.sortByDueDateDesc();
    }
}