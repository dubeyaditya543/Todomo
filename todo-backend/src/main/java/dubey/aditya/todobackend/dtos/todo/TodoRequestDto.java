package dubey.aditya.todobackend.dtos.todo;

import dubey.aditya.todobackend.entities.types.TaskPriority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;

public record TodoRequestDto(
        @NotBlank(message = "title cannot be blank")
        @Size(min = 3, message = "Must be at least 3 char(s) long")
        String title,
        String description,
        TaskPriority taskPriority,
        LocalDate dueDate,
        LocalTime dueTime
) {
}
