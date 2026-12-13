package com.ankitkumar.foliowallet.service;

import com.ankitkumar.foliowallet.dto.request.UserRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.UserRegisterResponseDto;
import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.enums.Role;
import com.ankitkumar.foliowallet.enums.UserStatus;
import com.ankitkumar.foliowallet.exception.UserNotFoundException;
import com.ankitkumar.foliowallet.repository.AppUserRepository;
import com.ankitkumar.foliowallet.security.CustomUserDetails;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Service
@AllArgsConstructor
public class UserService {

    private AppUserRepository appUserRepository;

    private PasswordEncoder passwordEncoder;

    public UserRegisterResponseDto createUser(UserRegistrationDto userRegistrationDto) {

        AppUser appUser = AppUser.builder().firstName(userRegistrationDto.getFirstName()).lastName(userRegistrationDto.getLastName()).email(userRegistrationDto.getEmail()).address(userRegistrationDto.getAddress()).age(Integer.parseInt(userRegistrationDto.getAge())).userStatus(UserStatus.EMAIL_VERIFICATION_PENDING).country(userRegistrationDto.getCountry()).role(Role.USER).hashedPassword(passwordEncoder.encode(userRegistrationDto.getPassword())).phone(userRegistrationDto.getPhone()).build();

        AppUser registeredAppUser = appUserRepository.save(appUser);

        return UserRegisterResponseDto.builder().message("User registered successfully.").appUser(registeredAppUser).build();

    }

    public AppUser findMyProfile() {

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated())
            throw new UsernameNotFoundException("User is not authorized.");

        String email = ((CustomUserDetails) (Objects.requireNonNull(authentication.getPrincipal()))).getUsername();


        return appUserRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("Username is invalid."));


    }
}
