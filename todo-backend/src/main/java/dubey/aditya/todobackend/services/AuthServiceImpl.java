package dubey.aditya.todobackend.services;

import dubey.aditya.todobackend.dtos.auth.LoginRequestDto;
import dubey.aditya.todobackend.dtos.auth.AuthResponse;
import dubey.aditya.todobackend.dtos.auth.SignupRequestDto;
import dubey.aditya.todobackend.dtos.auth.SignupResponseDto;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.exception.InvalidTokenException;
import dubey.aditya.todobackend.exception.UserAlreadyExist;
import dubey.aditya.todobackend.repositories.UserRepository;
import dubey.aditya.todobackend.security.JwtService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Transactional
    public SignupResponseDto signup(SignupRequestDto signupRequestDto){
        if(userRepository.existsByUsername(signupRequestDto.email())){
            throw new UserAlreadyExist("User already exist");
        }

        User newUser = User.builder()
                .name(signupRequestDto.name())
                .username(signupRequestDto.email())
                .password(passwordEncoder.encode(signupRequestDto.password()))
                .todoList(new ArrayList<>())
                .build();
        User savedUser = userRepository.save(newUser);
        return new SignupResponseDto(savedUser.getId(), savedUser.getName(), savedUser.getUsername(), savedUser.getCreatedAt());
    }

    public AuthResponse login(LoginRequestDto loginRequestDto){
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(loginRequestDto.email(), loginRequestDto.password())
        );
        User user = userRepository.findByUsername(loginRequestDto.email()).orElseThrow(() -> new UsernameNotFoundException("User not found"));

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        return new AuthResponse(accessToken, refreshToken);
    }

    public Map<String, String> refreshToken(String refreshToken){
        String username = jwtService.extractUsername(refreshToken);
        User user = userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("User not found"));

        if(!jwtService.isTokenValid(refreshToken, user)){
            throw new InvalidTokenException("Invalid refresh token");
        }

        return Map.of("accessToken", jwtService.generateAccessToken(user), "refreshToken", jwtService.generateRefreshToken(user));
    }
}
