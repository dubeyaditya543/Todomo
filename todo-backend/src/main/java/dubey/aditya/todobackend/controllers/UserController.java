package dubey.aditya.todobackend.controllers;

import dubey.aditya.todobackend.dtos.user.UserPasswordRequestDto;
import dubey.aditya.todobackend.dtos.user.UserProfileUpdateRequestDto;
import dubey.aditya.todobackend.dtos.user.UserProfileUpdateResponseDto;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.services.UserServiceImpl;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {
    private final UserServiceImpl userServiceImpl;

    @PatchMapping("/update-profile")
    public ResponseEntity<UserProfileUpdateResponseDto> updateUserProfile(@AuthenticationPrincipal User user, @Valid @RequestBody UserProfileUpdateRequestDto userProfileUpdateRequestDto){
        return ResponseEntity.ok(userServiceImpl.userProfileUpdate(user, userProfileUpdateRequestDto));
    }

    @PatchMapping("/update-password")
    public ResponseEntity<Void> updateUserPassword(@AuthenticationPrincipal User user, @Valid @RequestBody UserPasswordRequestDto userPasswordRequestDto){
        userServiceImpl.updateUserPassword(user, userPasswordRequestDto);
        return ResponseEntity.noContent().build();
    }
}
