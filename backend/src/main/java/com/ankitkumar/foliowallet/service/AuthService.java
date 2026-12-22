package com.ankitkumar.foliowallet.service;

import com.ankitkumar.foliowallet.dto.request.UserLoginRequestDto;
import com.ankitkumar.foliowallet.dto.response.UserLoginResponseDto;
import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.exception.ResourceNotFoundException;
import com.ankitkumar.foliowallet.repository.AppUserRepository;
import com.ankitkumar.foliowallet.security.CustomUserDetails;
import jakarta.servlet.http.HttpSession;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.stereotype.Service;

import java.net.UnknownServiceException;
import java.util.Collections;
import java.util.Objects;

@Service
@AllArgsConstructor
@Lazy
public class AuthService {
    private AppUserRepository appUserRepository;
    private PasswordEncoder passwordEncoder;
    private SecurityContextRepository securityContextRepository;


    public UserLoginResponseDto userLogin(UserLoginRequestDto userLoginRequestDto, HttpServletRequest request, HttpServletResponse response) {

        if(!appUserRepository
                .existsByEmail(userLoginRequestDto
                        .getEmail())) throw new ResourceNotFoundException("User isn't found with email " + userLoginRequestDto.getEmail());

        AppUser appUser = appUserRepository.findByEmail(userLoginRequestDto.getEmail()).orElseThrow();

        if(passwordEncoder.matches(userLoginRequestDto.getPassword(), appUser.getHashedPassword())){

            SecurityContext context = SecurityContextHolder.createEmptyContext();

            CustomUserDetails customUserDetails = new CustomUserDetails(appUser);

            Authentication authentication = new  UsernamePasswordAuthenticationToken(customUserDetails,"", Collections.singleton(new SimpleGrantedAuthority(appUser.getRole().name())));
            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);

            securityContextRepository.saveContext(context, request, response);

            // Ensure a session is created and capture its actual ID
            HttpSession session = request.getSession(true);
            String sessionId = session.getId();

            return UserLoginResponseDto.builder().JSESSIONID(sessionId).build();
        }

        throw  new IllegalArgumentException("Username or password is invalid.");


    }

    public void logOut() {

        SecurityContext context = SecurityContextHolder.getContext();

        Authentication authentication = context.getAuthentication();

        if(authentication != null && authentication.isAuthenticated()){

            authentication.setAuthenticated(false);

        }else {
            throw  new ResourceNotFoundException("User is not authorized.");
        }

    }



    public static String getCurrentUserEmail(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null || !authentication.isAuthenticated())
            throw new UsernameNotFoundException("User is not authorized.");

        String email = ((CustomUserDetails) (Objects.requireNonNull(authentication.getPrincipal()))).getUsername();


        return email;
    }
}
