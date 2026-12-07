package com.ankitkumar.foliowallet.entity;

import com.ankitkumar.foliowallet.enums.WalletStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
public class Wallet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false,unique = true)
    private String walletNumber;

    @JoinColumn(nullable = false, unique = true)
    @OneToOne
    private AppUser appUser;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "wallet_status", joinColumns = @JoinColumn(name = "wallet_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "wallet_status")
    private List<WalletStatus> walletStatus;


    private final LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

}
