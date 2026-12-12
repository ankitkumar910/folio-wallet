package com.ankitkumar.foliowallet.dto.request;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@NoArgsConstructor
@Getter
public class UserRegistrationDto {


    @NotBlank(message = "First name is required.")
    private String firstName;
    private String lastName;
    @Size(min = 9, message = "Please enter a valid phone number without country code. Only 10 digits are allowed. ")
    private String phone;

    @NotBlank(message = "Age is required.")
    private String age;

    @NotBlank(message = "Email is required.")
    @Email(message = "Please provide a valid email address.")
    private String email;

    @NotBlank(message = "Password is required.")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^\\w\\s])[\\x21-\\x7E]{8,72}$",
            message = "Password must be at least 8 characters long and contain an uppercase letter, a lowercase letter, a number, and a special character."
    )
    private String password;

    private String address;

    @NotBlank(message = "Country is required.")
    private String country;


}
