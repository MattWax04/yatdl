package com.example.cis4900.spring.template.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.*;

import com.example.cis4900.spring.template.controllers.NotesController;
import com.example.cis4900.spring.template.notes.NotesService;
import com.example.cis4900.spring.template.notes.models.Note;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

@WebMvcTest(NotesController.class)
public class NotesControllerTest {

    // Make fake HTTP req
    @Autowired
    private MockMvc mockMvc;

    // Mock the service layer
    @MockBean
    private NotesService notesService; 

    // Used to convert the objects to JSON
    @Autowired
    private ObjectMapper objectMapper; 

    private static final String API_URL = "/api/notes";
    private static final String TEST_TEXT = "Test Note";
    private static final Integer TEST_ID = 1;

    // Sample Note object for testing
    private static Note testNote = new Note(TEST_ID, TEST_TEXT, 0);


    @Test
    public void testAddNote() throws Exception {
        // Mock the service layer behavior
        when(notesService.addNote(any(Note.class))).thenReturn(testNote);

        // This performs the POST request to /api/notes/add
        mockMvc.perform(post(API_URL + "/add")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testNote)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(TEST_ID))
                .andExpect(jsonPath("$.text").value(TEST_TEXT));

        // Checks if the method was called
        verify(notesService).addNote(any(Note.class));
    }

    @Test
    public void testGetNote() throws Exception {
        when(notesService.getNote(testNote.getId())).thenReturn(testNote);

        // This performs the GET request to /api/notes/get/{note id}
        mockMvc.perform(get(API_URL + "/get/" + testNote.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(TEST_ID))
                .andExpect(jsonPath("$.text").value(TEST_TEXT));

        verify(notesService).getNote(testNote.getId());
    }

    @Test
    public void testUpdateNote() throws Exception {
        when(notesService.updateNote(any(Note.class))).thenReturn(testNote);

        // This performs the PUT request to /api/notes/update
        // PUT is used for updates
        mockMvc.perform(put(API_URL + "/update")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(testNote)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(TEST_ID))
                .andExpect(jsonPath("$.text").value(TEST_TEXT));

        verify(notesService).updateNote(any(Note.class));
    }

    @Test
    public void testDeleteNote() throws Exception {
        when(notesService.deleteNote(testNote.getId())).thenReturn("Deleted");

        // This performs the DELETE request to /api/notes/delete/1
        mockMvc.perform(delete(API_URL + "/delete/" + testNote.getId()))
                .andExpect(status().isOk())
                .andExpect(content().string("Deleted"));

        verify(notesService).deleteNote(testNote.getId());
    }

    @Test
    public void testAllNotes() throws Exception {
        List<Note> notesList = new ArrayList<>();
        notesList.add(testNote);

        when(notesService.allNotes()).thenReturn(notesList);

        mockMvc.perform(get(API_URL + "/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(TEST_ID))
                .andExpect(jsonPath("$[0].text").value(TEST_TEXT));

        verify(notesService).allNotes();
    }

    @Test
    public void testCount() throws Exception {
        when(notesService.count()).thenReturn(5);

        mockMvc.perform(get(API_URL + "/count"))
                .andExpect(status().isOk())
                .andExpect(content().string("5"));

        verify(notesService).count();
    }
}
