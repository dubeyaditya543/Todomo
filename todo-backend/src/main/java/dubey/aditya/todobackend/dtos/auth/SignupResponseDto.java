package dubey.aditya.todobackend.dtos.auth;

import java.time.LocalDateTime;
import java.util.UUID;

public record SignupResponseDto(
        UUID id,
        String name,
        String email,
        LocalDateTime createdAt
) {
}