package com.ankitkumar.foliowallet.service;

import com.ankitkumar.foliowallet.dto.request.AccountRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.AccountRegistrationResponseDto;
import com.ankitkumar.foliowallet.entity.Account;
import com.ankitkumar.foliowallet.enums.AccountStatus;
import com.ankitkumar.foliowallet.repository.AccountRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
@AllArgsConstructor
public class AccountService {

    private final UserService userService;
    private final AccountRepository
            accountRepository;

    public AccountRegistrationResponseDto createAccount(AccountRegistrationDto accountRegistrationDto) {

        long userId = accountRegistrationDto.getUserId();
        if (userId == 0) throw new RuntimeException("User ID is required.");
        if (!userService.findMyProfile().getId().equals(userId))
            throw new RuntimeException("You are not authorized to create an account.");

        Account account = Account.builder()
                .user(userService.findMyProfile())
                .accountNumber(null)
                .balance(accountRegistrationDto.getBalance())
                .currency(accountRegistrationDto.getCurrency())
                .receivedPayments(new ArrayList<>())
                .accountStatus(AccountStatus.PENDING_VERIFICATION)
                .ledgers(new ArrayList<>())
                .walletId(null)
                .sendPayments(new ArrayList<>())
                .build();


        account = accountRepository.save(account);

        String accountNumber = generateAccountNumber(account.getId(), account.getUser().getId());
        account.setAccountNumber(accountNumber);


        return AccountRegistrationResponseDto.builder()
                .walletId(null)
                .accountNumber(String.valueOf(account.getId()))
                .accountStatus(AccountStatus.PENDING_VERIFICATION)
                .userId(account.getUser().getId())
                .currency(account.getCurrency())
                .id(account.getId())
                .accountNumber(account.getAccountNumber())
                .balance(account.getBalance())
                .build();
    }

    private String generateAccountNumber(Long accountId, Long userId) {

        return String.format("%012d", accountId);
    }
}
