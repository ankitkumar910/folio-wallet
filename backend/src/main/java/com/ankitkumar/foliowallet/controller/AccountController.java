package com.ankitkumar.foliowallet.controller;

import com.ankitkumar.foliowallet.dto.request.AccountRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.AccountRegistrationResponseDto;
import com.ankitkumar.foliowallet.dto.response.AccountResponseDto;
import com.ankitkumar.foliowallet.service.AccountService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/account")
@AllArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping("")
    public ResponseEntity<AccountRegistrationResponseDto> createAccount(@RequestBody @Validated AccountRegistrationDto accountRegistrationDto) {


        return ResponseEntity.ok(accountService.createAccount(accountRegistrationDto));

    }

    @GetMapping("/me")
    public ResponseEntity<AccountResponseDto> getMyAccount(){

        AccountResponseDto accountResponseDto = accountService.getMyAccount();

        return ResponseEntity.ok(accountResponseDto);
    }
}
