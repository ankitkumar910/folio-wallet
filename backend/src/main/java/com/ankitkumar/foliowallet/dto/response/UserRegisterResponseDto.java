package com.ankitkumar.foliowallet.dto.response;

import com.ankitkumar.foliowallet.entity.AppUser;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Builder
@Getter
public class UserRegisterResponseDto {

    private String message;
    private final   LocalDateTime createdAt = LocalDateTime.now();
    private AppUser appUser;

}
