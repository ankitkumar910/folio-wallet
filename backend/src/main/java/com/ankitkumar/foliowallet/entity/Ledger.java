package com.ankitkumar.foliowallet.entity;

import com.ankitkumar.foliowallet.enums.LedgerEntryType;
import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Entity
@Getter
@AllArgsConstructor
public class Ledger {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false,unique = true)
    String transactionId;

    @ManyToOne(cascade = CascadeType.ALL,fetch = FetchType.EAGER)
    @JoinColumn(nullable = false)
    private Account account;

    @Column(nullable = false)
    private LedgerEntryType entryType;

    @Column(nullable = false)
    private double amount;
    @Column(nullable = false)
    @Size(max =  2,min = 2, message = "Please provide a valid currency code.")
    private String currency;

    private final LocalDateTime createdAt = LocalDateTime.now();
}
