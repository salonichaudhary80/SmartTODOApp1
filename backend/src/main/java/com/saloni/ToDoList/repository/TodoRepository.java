package com.saloni.ToDoList.repository;

import com.saloni.ToDoList.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TodoRepository extends JpaRepository<Todo, Long> {
}
