package com.ankitkumar.foliowallet.dto.response;

import com.ankitkumar.foliowallet.enums.Role;
import com.ankitkumar.foliowallet.enums.UserStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public class AppUserDto {

    private String firstName;
    private String lastName;
    private String accountNumber;
    private String address;
    private String phone;
    private int age;
    private String email;
    private String country;
    private UserStatus userStatus;
    private Role role;
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;
}
