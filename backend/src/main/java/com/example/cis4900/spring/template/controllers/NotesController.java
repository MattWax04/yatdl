package com.example.cis4900.spring.template.controllers;

import com.example.cis4900.spring.template.notes.NotesService;
import com.example.cis4900.spring.template.notes.models.Note;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;


@RestController
@RequestMapping(path = "/api/notes")
public class NotesController {
    private NotesService notesService;

    @Autowired
    NotesController(NotesService notesService) {
        this.notesService = notesService;
    }

    //changed return type: String -> Note (sprint 1 issue 3)
    @PostMapping("/add")
    private @ResponseBody Note addNote(@RequestBody Note newNote) {
        return notesService.addNote(newNote);
    }

    @GetMapping("/get/{id}")
    private @ResponseBody Note getNote(@PathVariable Integer id) {
        return notesService.getNote(id);
    }

    // changed return type: String -> Note (sprint 2 issue 11)
    @PutMapping("/update")
    private @ResponseBody Note updateNote(@RequestBody Note updatedNote) {
        return notesService.updateNote(updatedNote);
    }

    @DeleteMapping("/delete/{id}")
    private @ResponseBody String deleteNote(@PathVariable Integer id) {
        return notesService.deleteNote(id);
    }

    @GetMapping("/all")
    private @ResponseBody Iterable<Note> allNotes() {
        return notesService.allNotes();
    }

    @GetMapping("/count")
    private @ResponseBody Integer count() {
        return notesService.count();
    }

    //https://spring.io/guides/tutorials/rest
    //used to understand mapping and path variables(modelled after mapping allNotes)
    //added endpoint for searching by status (sprint 2 issue 12)
    @GetMapping("/status/{status}")
    private @ResponseBody Iterable<Note> findNotesByStatus(@PathVariable Integer status) {
        return notesService.searchByStatus(status);
    }

    //added endpoints for sorting by due dates (sprint 3 issue 15)
    //ascending
    @GetMapping("/date/asc")
    private @ResponseBody Iterable<Note> sortDueDateAsc() {
        return notesService.sortByDateAsc();
    }

    //descending
    @GetMapping("/date/desc")
    private @ResponseBody Iterable<Note> sortDueDateDesc() {
        return notesService.sortByDateDesc();
    }
}
