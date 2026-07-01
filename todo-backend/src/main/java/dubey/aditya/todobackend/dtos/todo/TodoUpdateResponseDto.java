package dubey.aditya.todobackend.dtos.todo;

import dubey.aditya.todobackend.entities.types.TaskPriority;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.UUID;

public record TodoUpdateResponseDto(
        UUID id,
        String title,
        String description,
        Boolean checked,
        TaskPriority priority,
        LocalDate dueDate,
        LocalTime dueTime,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
}
