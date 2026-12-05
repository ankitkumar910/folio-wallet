package com.ankitkumar.foliowallet.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@NoArgsConstructor
@Getter
public class UserRegistrationDto {


    @NotEmpty(message = "First name is required.")
    private String firstName;
    private String lastName;
    @Size(min = 9,message = "Please enter a valid phone number without country code. Only 10 digits are allowed. ")
    private String phone;

    @NotEmpty(message = "Age is required.")
    private String age;

    @NotEmpty(message = "Email is required.")
    @Email(message = "Please provide a valid email address.")
    private String email;

    private String address;

    @NotEmpty(message = "Country is required.")
    private String country;


}
