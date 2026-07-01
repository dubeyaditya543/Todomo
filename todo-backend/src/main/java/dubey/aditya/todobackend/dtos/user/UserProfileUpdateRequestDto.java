package dubey.aditya.todobackend.dtos.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record UserProfileUpdateRequestDto(
        @Size(min = 3, message = "Name must be at least 3 char(s) long")
        String name,
        @Email(message = "Invalid email provided")
        String email
) {
}
