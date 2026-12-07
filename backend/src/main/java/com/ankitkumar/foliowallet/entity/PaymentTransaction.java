package com.ankitkumar.foliowallet.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.hibernate.mapping.ToOne;

import java.time.LocalDateTime;


@Entity
@Getter
@AllArgsConstructor
public class PaymentTransaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(nullable = false)
    private Account sender;

    @ManyToOne(cascade = CascadeType.ALL)
    @JoinColumn(nullable = false)
    private Account receiver;

    @Column(nullable = false)
    private double amount;
    private final LocalDateTime createdAt = LocalDateTime.now();
}
