package com.ankitkumar.foliowallet.controller;

import com.ankitkumar.foliowallet.dto.request.AccountRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.AccountRegistrationResponseDto;
import com.ankitkumar.foliowallet.service.AccountService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/account")
@AllArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @PostMapping("")
    public ResponseEntity<AccountRegistrationResponseDto> createAccount(@RequestBody @Validated AccountRegistrationDto accountRegistrationDto) {


        return ResponseEntity.ok(accountService.createAccount(accountRegistrationDto));

    }
}
