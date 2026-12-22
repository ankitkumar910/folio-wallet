package com.ankitkumar.foliowallet.controller;

import com.ankitkumar.foliowallet.dto.request.UserLoginRequestDto;
import com.ankitkumar.foliowallet.dto.response.UserLoginResponseDto;
import com.ankitkumar.foliowallet.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@AllArgsConstructor
public class AuthController {

    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<UserLoginResponseDto> userLogin(@RequestBody @Validated UserLoginRequestDto userLoginRequestDto, HttpServletRequest request,HttpServletResponse response){
        UserLoginResponseDto userLoginResponseDto = authService.userLogin(userLoginRequestDto,request,response);

        response.setHeader("JSESSIONID",userLoginResponseDto.getJSESSIONID());

        return ResponseEntity.ok(userLoginResponseDto);
    }

    @PostMapping("/logout")
    public ResponseEntity.HeadersBuilder<?> logOut(){

         authService.logOut();
                return ResponseEntity.noContent();

    }
}
