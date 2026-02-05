package com.saloni.ToDoList.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String task;
    private boolean completed;

    private String priority;     // LOW / MEDIUM / HIGH
    private LocalDate dueDate;   // due date

    public Long getId() { return id; }

    public String getTask() { return task; }

    public boolean isCompleted() { return completed; }

    public String getPriority() { return priority; }

    public LocalDate getDueDate() { return dueDate; }

    public void setId(Long id) { this.id = id; }

    public void setTask(String task) { this.task = task; }

    public void setCompleted(boolean completed) { this.completed = completed; }

    public void setPriority(String priority) { this.priority = priority; }

    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
}
