package dubey.aditya.todobackend.dtos.auth;

public record AuthResponse(
        String accessToken,
        String refreshToken
) {
}