package dubey.aditya.todobackend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class WrongOldPasswordException extends RuntimeException {
    public WrongOldPasswordException(String message){
        super(message);
    }
}
