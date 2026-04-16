package com.example.cis4900.spring.template.notes.dao;

import com.example.cis4900.spring.template.notes.models.Note;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

public interface NotesDao extends CrudRepository<Note, Integer> {

    @Query("SELECT COUNT(*) FROM Note")
    Integer getCount();

    //https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html#jpa.query-methods.query-creation
    //Used to create query for searching by status (sprint 2 issue 12)
    @Query("SELECT n FROM Note n WHERE n.status = ?1")
    Iterable<Note> findByStatus(Integer status);

    //Query created for sorting by due date (Latest to Farthest)
    @Query("SELECT n FROM Note n ORDER BY n.dueDate ASC")
    Iterable<Note> sortByDueDateAsc();

    //Query created for sorting by due date (Farthest to Latest)
    @Query("SELECT n FROM Note n ORDER BY n.dueDate DESC")
    Iterable<Note> sortByDueDateDesc();
}
