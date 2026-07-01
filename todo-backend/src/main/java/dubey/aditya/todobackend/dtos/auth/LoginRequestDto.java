package dubey.aditya.todobackend.dtos.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequestDto(
        @NotBlank(message = "email can't be blank")
        @Email
        String email,

        @NotBlank(message = "password can't be blank")
        String password
) {
}
