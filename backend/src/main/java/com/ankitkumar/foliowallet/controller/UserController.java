package com.ankitkumar.foliowallet.controller;

import com.ankitkumar.foliowallet.dto.request.UserRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.UserRegisterResponseDto;
import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class UserController {

    private UserService userService;

    @GetMapping("/me")
    public ResponseEntity<AppUser> getMe() {


        return ResponseEntity.ok(userService.findMyProfile());
    }

    @PostMapping("")
    public ResponseEntity<UserRegisterResponseDto> createProfile(@RequestBody @Validated UserRegistrationDto userRegistrationDto){

    UserRegisterResponseDto responseDto  = userService.createUser(userRegistrationDto);

      return ResponseEntity.status(HttpStatus.CREATED).body(responseDto);

    }
}
