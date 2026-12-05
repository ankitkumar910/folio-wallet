package com.ankitkumar.foliowallet.entity;

import com.ankitkumar.foliowallet.enums.Role;
import com.ankitkumar.foliowallet.enums.UserStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class AppUser {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;
    private String lastName;

    @OneToOne(mappedBy = "user")
    private Account account;


    @Max(value = 10,message = "a phone number can't exceed size 10.")
    private String phone;

    @Min(value = 1, message = "age must be greater than 0.")
    private int age;

    @Column(nullable = false, unique = true, updatable = false)
    private String email;

    private String hashedPassword;
    private String address;


    private String country;

    @Column(nullable = false)
    @Enumerated(value = EnumType.STRING)
    private UserStatus userStatus;

    @Column(nullable = false)
    @Enumerated(value = EnumType.STRING)
    private Role role;

    private final LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

}
