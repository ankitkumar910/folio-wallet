package com.ankitkumar.foliowallet.dto.response;


import com.ankitkumar.foliowallet.enums.AccountStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AccountResponseDto {

    private Long id;

    private String accountNumber;

    private String currency;

    private double balance;

    private AccountStatus accountStatus;

    private Long walletId;

    private Long userId;
}