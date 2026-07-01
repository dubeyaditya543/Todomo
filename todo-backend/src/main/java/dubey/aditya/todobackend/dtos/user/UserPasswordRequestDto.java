package dubey.aditya.todobackend.dtos.user;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserPasswordRequestDto(
        @NotBlank(message = "Please provide old password")
        String oldPassword,

        @NotBlank(message = "Please provide new password")
        @Size(min = 8, message = "New password must be at least 8 char(s) long")
        String newPassword
) {
}
