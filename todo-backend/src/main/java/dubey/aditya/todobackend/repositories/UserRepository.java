package dubey.aditya.todobackend.repositories;

import dubey.aditya.todobackend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByUsername(String email);

    boolean existsByUsername(String email);
}