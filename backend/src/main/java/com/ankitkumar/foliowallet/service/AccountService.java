package com.ankitkumar.foliowallet.service;

import com.ankitkumar.foliowallet.dto.request.AccountRegistrationDto;
import com.ankitkumar.foliowallet.dto.response.AccountRegistrationResponseDto;
import com.ankitkumar.foliowallet.dto.response.AccountResponseDto;
import com.ankitkumar.foliowallet.entity.Account;
import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.enums.AccountStatus;
import com.ankitkumar.foliowallet.exception.ResourceNotFoundException;
import com.ankitkumar.foliowallet.repository.AccountRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
@AllArgsConstructor
public class AccountService {

    private final UserService userService;
    private final AccountRepository
            accountRepository;


    @Transactional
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

    public AccountResponseDto getMyAccount() {

        AppUser appUser = userService.findMyProfile();

        long userId = appUser.getId();

        Account account = accountRepository.findByUser_Id(appUser.getId()).orElseThrow(() ->  new ResourceNotFoundException("Account not found."));

        AccountResponseDto accountResponseDto = AccountResponseDto
                .builder()
                .id(account.getId())
                .accountNumber(account.getAccountNumber())
                .accountStatus(account.getAccountStatus())
                .walletId(account.getWalletId() != null ? account.getWalletId().getId() : null)
                .currency(account.getCurrency())
                .balance(account.getBalance())
                .userId(account.getUser().getId())
                .build();

        return accountResponseDto;

    }
}
