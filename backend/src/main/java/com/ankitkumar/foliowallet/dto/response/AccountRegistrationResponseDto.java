package com.ankitkumar.foliowallet.dto.response;


import com.ankitkumar.foliowallet.enums.AccountStatus;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccountRegistrationResponseDto {

    private Long id;

    @NotBlank(message = "Account number is required")
    private String accountNumber;

    private Long userId;

    @Size(max = 2, min = 2, message = "Please provide a valid currency code.")
    private String currency;

    @DecimalMin(value = "0.0", inclusive = true, message = "Balance must not be negative")
    private double balance;

    private AccountStatus accountStatus;

    private Long walletId;
}