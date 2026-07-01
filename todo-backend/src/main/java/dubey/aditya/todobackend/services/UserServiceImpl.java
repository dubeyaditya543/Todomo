package dubey.aditya.todobackend.services;

import dubey.aditya.todobackend.dtos.user.UserPasswordRequestDto;
import dubey.aditya.todobackend.dtos.user.UserProfileUpdateRequestDto;
import dubey.aditya.todobackend.dtos.user.UserProfileUpdateResponseDto;
import dubey.aditya.todobackend.entities.User;
import dubey.aditya.todobackend.exception.ResourceNotFoundException;
import dubey.aditya.todobackend.exception.WrongOldPasswordException;
import dubey.aditya.todobackend.repositories.UserRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class UserServiceImpl {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public UserProfileUpdateResponseDto userProfileUpdate(User user, UserProfileUpdateRequestDto userProfileUpdateRequestDto){
        User userToUpdate = userRepository.findById(user.getId()).orElse(null);
        if(userToUpdate == null){
            throw new ResourceNotFoundException("User with given id not found");
        }
        if(userProfileUpdateRequestDto.name() != null && !userProfileUpdateRequestDto.name().isBlank() && !userToUpdate.getName().equals(userProfileUpdateRequestDto.name())){
            userToUpdate.setName(userProfileUpdateRequestDto.name());
        }
        if(userProfileUpdateRequestDto.email() != null && !userProfileUpdateRequestDto.email().isBlank() && !userToUpdate.getUsername().equals(userProfileUpdateRequestDto.email())){
            userToUpdate.setUsername(userProfileUpdateRequestDto.email());
        }
        User savedUser = userRepository.save(userToUpdate);
        return new UserProfileUpdateResponseDto(savedUser.getId(), savedUser.getName(), savedUser.getUsername(), savedUser.getUpdatedAt());
    }

    @Transactional
    public void updateUserPassword(User user, UserPasswordRequestDto userPasswordRequestDto){
        User userToUpdate = userRepository.findById(user.getId()).orElse(null);
        if(userToUpdate == null){
            throw new ResourceNotFoundException("User with id not found");
        }
        if(!passwordEncoder.matches(userPasswordRequestDto.oldPassword(), user.getPassword())){
            throw new WrongOldPasswordException("Invalid old password");
        }
        if(passwordEncoder.matches(userPasswordRequestDto.oldPassword(), userPasswordRequestDto.newPassword())){
            throw new RuntimeException("Old and new passwords can't be same");
        }
        userToUpdate.setPassword(passwordEncoder.encode(userPasswordRequestDto.newPassword()));
        userRepository.save(userToUpdate);
    }
}
