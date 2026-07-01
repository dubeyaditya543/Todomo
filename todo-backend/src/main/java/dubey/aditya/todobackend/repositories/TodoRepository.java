package dubey.aditya.todobackend.repositories;

import dubey.aditya.todobackend.entities.Todo;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface TodoRepository extends JpaRepository<Todo, UUID> {
    List<Todo> findAllByUser_Id(UUID id, Sort sort);
}