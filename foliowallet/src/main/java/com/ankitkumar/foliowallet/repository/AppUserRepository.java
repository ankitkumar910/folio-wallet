package com.ankitkumar.foliowallet.repository;

import com.ankitkumar.foliowallet.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AppUserRepository extends JpaRepository<AppUser,Long> {


}
