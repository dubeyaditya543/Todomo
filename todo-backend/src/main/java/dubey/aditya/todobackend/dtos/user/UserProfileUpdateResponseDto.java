package dubey.aditya.todobackend.dtos.user;

import java.time.LocalDateTime;
import java.util.UUID;

public record UserProfileUpdateResponseDto(
        UUID id,
        String name,
        String email,
        LocalDateTime updatedAt
) {
}
