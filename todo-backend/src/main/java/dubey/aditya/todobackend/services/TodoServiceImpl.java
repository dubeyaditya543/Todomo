package dubey.aditya.todobackend.services;

import dubey.aditya.todobackend.dtos.todo.TodoRequestDto;
import dubey.aditya.todobackend.dtos.todo.TodoResponseDto;
import dubey.aditya.todobackend.dtos.todo.TodoUpdateRequestDto;
import dubey.aditya.todobackend.dtos.todo.TodoUpdateResponseDto;
import dubey.aditya.todobackend.entities.Todo;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.entities.types.TaskPriority;
import dubey.aditya.todobackend.exception.InvalidActionException;
import dubey.aditya.todobackend.exception.ResourceNotFoundException;
import dubey.aditya.todobackend.exception.UnauthorizedAccessException;
import dubey.aditya.todobackend.repositories.TodoRepository;
import dubey.aditya.todobackend.util.TodoMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.BadRequestException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TodoServiceImpl {
    private final TodoRepository todoRepository;
    private final TodoMapper todoMapper;

    public List<TodoResponseDto> getAllUserTodos(User currentUser){
        List<Todo> allTodos = todoRepository.findAllByUser_Id(currentUser.getId(), Sort.by(Sort.Direction.DESC, "createdAt"));
        return todoMapper.toResponseDtoList(allTodos);
    }

    public TodoResponseDto getTodo(User currentUser, UUID id){
        Todo todo = todoRepository.findById(id).orElse(null);
        if(todo == null){
            throw new ResourceNotFoundException("Todo with given id not found");
        }
        if(!todo.getUser().getId().equals(currentUser.getId())){
            throw new UnauthorizedAccessException("You do not have permission");
        }
        return todoMapper.toResponseDto(todo);
    }

    @Transactional
    public TodoResponseDto createTodo(User currentUser, TodoRequestDto todoRequestDto) {
        if(todoRequestDto.dueDate() == null && todoRequestDto.dueTime() != null){
            throw new InvalidActionException("Due time cannot be set without due date");
        }
        Todo newTodo = Todo.builder()
                .title(todoRequestDto.title())
                .description(todoRequestDto.description())
                .checked(false)
                .taskPriority(todoRequestDto.taskPriority() == null ? TaskPriority.MEDIUM : todoRequestDto.taskPriority())
                .dueDate(todoRequestDto.dueDate())
                .dueTime(todoRequestDto.dueTime())
                .user(currentUser)
                .build();
        Todo savedTodo = todoRepository.save(newTodo);
        return todoMapper.toResponseDto(savedTodo);
    }

    @Transactional
    public TodoUpdateResponseDto updateTodo(User currentUser, UUID id, TodoUpdateRequestDto todoUpdateRequestDto) throws BadRequestException {
        if(todoUpdateRequestDto.dueDate() == null && todoUpdateRequestDto.dueTime() != null){
            throw new BadRequestException("Due time must required due date");
        }
        Todo todoToUpdate = todoRepository.findById(id).orElse(null);
        if(todoToUpdate == null){
            throw new ResourceNotFoundException("Todo with given id does not exist");
        }
        if(!todoToUpdate.getUser().getId().equals(currentUser.getId())){
            throw new UnauthorizedAccessException("Unauthorized access");
        }
        if(todoUpdateRequestDto.title() != null && !todoUpdateRequestDto.title().isBlank()){
            todoToUpdate.setTitle(todoUpdateRequestDto.title());
        }
        if(todoUpdateRequestDto.checked() != null){
            todoToUpdate.setChecked(todoUpdateRequestDto.checked());
        }
        if(todoUpdateRequestDto.description() != null && !todoUpdateRequestDto.description().isBlank()){
            todoToUpdate.setDescription(todoUpdateRequestDto.description());
        }
        if(todoUpdateRequestDto.priority() != null){
            todoToUpdate.setTaskPriority(todoUpdateRequestDto.priority());
        }
        if(todoUpdateRequestDto.dueDate() != null){
            todoToUpdate.setDueDate(todoUpdateRequestDto.dueDate());
        }
        Todo updatedTodo = todoRepository.save(todoToUpdate);
        return new TodoUpdateResponseDto(updatedTodo.getId(), updatedTodo.getTitle(), updatedTodo.getDescription(), updatedTodo.getChecked(), updatedTodo.getTaskPriority(), updatedTodo.getDueDate(), updatedTodo.getDueTime(), updatedTodo.getCreatedAt(), updatedTodo.getUpdatedAt());
    }

    @Transactional
    public void deleteTodo(User currentUser, UUID id){
        Todo todoToDelete = todoRepository.findById(id).orElse(null);
        if(todoToDelete == null){
            throw new ResourceNotFoundException("Todo not found");
        }
        if(!todoToDelete.getUser().getId().equals(currentUser.getId())){
            throw new UnauthorizedAccessException("Unauthorized access");
        }
        todoRepository.deleteById(id);
    }
}
