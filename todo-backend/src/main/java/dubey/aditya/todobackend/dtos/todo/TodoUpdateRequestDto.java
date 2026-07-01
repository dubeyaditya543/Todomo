package dubey.aditya.todobackend.dtos.todo;

import dubey.aditya.todobackend.entities.types.TaskPriority;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;

public record TodoUpdateRequestDto(
        @Size(min = 3, message = "Title should be at least 3 char(s) long")
        String title,
        String description,
        Boolean checked,
        TaskPriority priority,
        LocalDate dueDate,
        LocalTime dueTime
) {
}
