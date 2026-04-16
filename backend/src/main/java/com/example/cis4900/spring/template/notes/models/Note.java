package com.example.cis4900.spring.template.notes.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
//import for dateTime (sprint 3 issue 15)
//source: https://www.w3schools.com/java/java_date.asp
//used to understand the DateTime library
import java.time.LocalDate;

@Entity // This tells Hibernate to make a table out of this class
public class Note {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String text;

    //added status field (sprint 2 issue 11)
    //0 = Not Started(default), 1 = In Progress, 2 = Done
    private Integer status = 0;

    //added status field (sprint 3 issue 15)
    private LocalDate dueDate;

    public Note() {

    }

    //updated constructor for status field (sprint 2 issue 11)
    public Note(Integer id, String text, Integer status) {
        this.id = id;
        this.text = text;
        this.status = status;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    //added getter and setter for status field (sprint 2 issue 11)
    public Integer getStatus() {
        return status;
    }

    public void setStatus(Integer status) {
        this.status = status;
    }

    //added getter and setter for due date field (sprint 3 issue 15)
    public LocalDate getDueDate() {
        return dueDate;
    }

    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
    }
}