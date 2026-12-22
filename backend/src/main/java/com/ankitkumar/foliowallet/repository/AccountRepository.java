package com.ankitkumar.foliowallet.repository;

import com.ankitkumar.foliowallet.entity.Account;
import com.ankitkumar.foliowallet.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public  interface  AccountRepository extends JpaRepository<Account,Long> {

    Optional<Account> findByUser_Id(long userId);
}
