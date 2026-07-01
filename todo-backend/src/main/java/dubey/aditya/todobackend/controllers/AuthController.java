package dubey.aditya.todobackend.controllers;

import dubey.aditya.todobackend.dtos.auth.LoginRequestDto;
import dubey.aditya.todobackend.dtos.auth.AuthResponse;
import dubey.aditya.todobackend.dtos.auth.SignupRequestDto;
import dubey.aditya.todobackend.dtos.auth.SignupResponseDto;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.exception.InvalidTokenException;
import dubey.aditya.todobackend.security.CookieService;
import dubey.aditya.todobackend.services.AuthServiceImpl;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthServiceImpl authServiceImpl;
    private final CookieService cookieService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequestDto loginRequestDto, HttpServletResponse response) {
        AuthResponse authResponse = authServiceImpl.login(loginRequestDto);
        response.addCookie(cookieService.createRefreshTokenCookie(authResponse.refreshToken()));
        return ResponseEntity.ok(Map.of("accessToken", authResponse.accessToken()));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response){
        response.addCookie(cookieService.clearRefreshTokenCookie());
        return ResponseEntity.ok("Logged out");
    }

    @PostMapping("/signup")
    public ResponseEntity<SignupResponseDto> signup(@Valid @RequestBody SignupRequestDto signupRequestDto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authServiceImpl.signup(signupRequestDto));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(HttpServletRequest request, HttpServletResponse response) {
        Cookie[] cookies = request.getCookies();

        if(cookies == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("No cookies found");
        }

        String refreshToken = Arrays.stream(cookies).filter(cookie -> cookie.getName().equals("refreshToken")).findFirst().map(Cookie::getValue).orElseThrow(() -> new InvalidTokenException("Refresh token missing"));

        Map<String, String> tokens = authServiceImpl.refreshToken(refreshToken);
        response.addCookie(cookieService.createRefreshTokenCookie(tokens.get("refreshToken")));
        return ResponseEntity.ok(Map.of("accessToken", tokens.get("accessToken")));
    }

    @GetMapping("/me")
    public ResponseEntity<?> me(@AuthenticationPrincipal User currentUser){
        return ResponseEntity.ok(Map.of("id", currentUser.getId(), "email", currentUser.getUsername(), "name", currentUser.getName()));
    }
}
