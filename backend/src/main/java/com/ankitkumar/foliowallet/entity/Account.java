package com.ankitkumar.foliowallet.entity;

import com.ankitkumar.foliowallet.enums.AccountStatus;
import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@Builder
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(nullable = true, unique = true)
    private Wallet walletId;

    @Column(unique = true, nullable = true)
    private String accountNumber;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(nullable = false)
    private AppUser user;

    @Size(max = 2, min = 2, message = "Please provide a valid currency code.")
    private String currency;


    @Column(nullable = false)
    private double balance = 0.0;


    @Enumerated(value = EnumType.STRING)
    private AccountStatus accountStatus;

    @OneToMany(mappedBy = "account")
    private List<Ledger> ledgers = new ArrayList<>();

    @OneToMany(mappedBy = "sender")
    private List<PaymentTransaction> sendPayments;

    @OneToMany(mappedBy = "receiver")
    private List<PaymentTransaction> receivedPayments;


}
