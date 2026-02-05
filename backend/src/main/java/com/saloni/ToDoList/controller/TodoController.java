package com.saloni.ToDoList.controller;

import com.saloni.ToDoList.model.Todo;
import com.saloni.ToDoList.repository.TodoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/todos")
@CrossOrigin(origins = "*")
public class TodoController {

    private final TodoRepository repository;

    public TodoController(TodoRepository repository) {
        this.repository = repository;
    }

    // Add todo
    @PostMapping
    public Todo addTodo(@RequestBody Todo todo) {
        return repository.save(todo);
    }

    // Get all todos
    @GetMapping
    public List<Todo> getTodos() {
        return repository.findAll();
    }

    // Toggle completed
    @PutMapping("/{id}")
    public Todo updateTodo(@PathVariable Long id) {
        Todo todo = repository.findById(id).orElseThrow();
        todo.setCompleted(!todo.isCompleted());
        return repository.save(todo);
    }

    // Delete todo
    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
