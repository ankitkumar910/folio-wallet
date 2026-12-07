package com.ankitkumar.foliowallet.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Setter
@NoArgsConstructor
@Getter
public class UserLoginRequestDto {

    @Email(message = "Enter a valid email.")
    private String email;
    @NotEmpty(message = "Password is required.")
    private String password;
    private LocalDateTime createdAt = LocalDateTime.now();
}
