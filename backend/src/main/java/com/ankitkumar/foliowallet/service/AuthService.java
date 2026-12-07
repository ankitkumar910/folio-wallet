package com.ankitkumar.foliowallet.service;

import com.ankitkumar.foliowallet.dto.request.UserLoginRequestDto;
import com.ankitkumar.foliowallet.dto.response.UserLoginResponseDto;
import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.exception.UserNotFoundException;
import com.ankitkumar.foliowallet.repository.AppUserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.net.UnknownServiceException;

@Service
@AllArgsConstructor
public class AuthService {
    private AppUserRepository appUserRepository;
    public UserLoginResponseDto userLogin(UserLoginRequestDto userLoginRequestDto) {
        if(!appUserRepository
                .existsByEmail(userLoginRequestDto
                        .getEmail())) throw new UserNotFoundException("User isn't found with email "+userLoginRequestDto.getEmail());

        AppUser appUser = appUserRepository.findByEmail(userLoginRequestDto.getEmail()).orElseThrow();

        return UserLoginResponseDto.builder().accessToken("random-access-token").build();
    }
}
