package dubey.aditya.todobackend.controllers;

import dubey.aditya.todobackend.dtos.todo.TodoRequestDto;
import dubey.aditya.todobackend.dtos.todo.TodoResponseDto;
import dubey.aditya.todobackend.dtos.todo.TodoUpdateRequestDto;
import dubey.aditya.todobackend.dtos.todo.TodoUpdateResponseDto;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.services.TodoServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.BadRequestException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/todos")
@RequiredArgsConstructor
public class TodoController {
    private final TodoServiceImpl todoServiceImpl;

    @GetMapping("")
    public ResponseEntity<List<TodoResponseDto>> getAllUsersTodo(@AuthenticationPrincipal User currentUser){
        return ResponseEntity.ok(todoServiceImpl.getAllUserTodos(currentUser));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TodoResponseDto> getTodoInfo(@AuthenticationPrincipal User currentUser, @PathVariable UUID id){
        return ResponseEntity.ok(todoServiceImpl.getTodo(currentUser, id));
    }

    @PostMapping("/create-todo")
    public ResponseEntity<TodoResponseDto> createTodo(@AuthenticationPrincipal User currentUser, @Valid @RequestBody TodoRequestDto todoRequestDto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(todoServiceImpl.createTodo(currentUser, todoRequestDto));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<TodoUpdateResponseDto> updateTodo(@AuthenticationPrincipal User currentUser, @PathVariable UUID id, @Valid @RequestBody TodoUpdateRequestDto todoUpdateRequestDto) throws BadRequestException {
        return ResponseEntity.ok(todoServiceImpl.updateTodo(currentUser, id, todoUpdateRequestDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@AuthenticationPrincipal User currentUser, @PathVariable UUID id){
        todoServiceImpl.deleteTodo(currentUser, id);
        return ResponseEntity.noContent().build();
    }
}
