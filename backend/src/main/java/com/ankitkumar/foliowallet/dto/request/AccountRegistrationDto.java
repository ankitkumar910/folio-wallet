package com.ankitkumar.foliowallet.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AccountRegistrationDto {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotBlank(message = "Currency code is required")
    @Size(max = 2, min = 2, message = "Please provide a valid currency code.")
    private String currency;

    @NotNull(message = "Initial balance is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "Balance must not be negative")
    private double balance = 0.0;
}