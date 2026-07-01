package dubey.aditya.todobackend.util;

import dubey.aditya.todobackend.dtos.todo.TodoRequestDto;
import dubey.aditya.todobackend.dtos.todo.TodoResponseDto;
import dubey.aditya.todobackend.entities.Todo;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.springframework.context.annotation.Bean;


import java.util.List;

@Mapper(componentModel = "spring")
public interface TodoMapper {
    @Mapping(source = "taskPriority", target = "priority")
    TodoResponseDto toResponseDto(Todo todo);
    List<TodoResponseDto> toResponseDtoList(List<Todo> todoList);
    Todo toEntity(TodoRequestDto todoRequestDto);
}
