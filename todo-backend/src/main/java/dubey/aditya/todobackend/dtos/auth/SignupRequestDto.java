package dubey.aditya.todobackend.dtos.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record SignupRequestDto(
        @NotBlank(message = "name can't be null")
        String name,

        @Email(message = "invalid email address")
        @NotBlank(message = "email can't be null")
        String email,

        @NotBlank(message = "password can't be empty")
        String password
) {
}