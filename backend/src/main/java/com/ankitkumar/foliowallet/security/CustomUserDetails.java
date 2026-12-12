package com.ankitkumar.foliowallet.security;

import com.ankitkumar.foliowallet.entity.AppUser;
import com.ankitkumar.foliowallet.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.NonNull;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Component
@Builder
@AllArgsConstructor
@Lazy
public class CustomUserDetails implements UserDetails {


    private AppUser appUser;


    @Override
    public @NonNull Collection<? extends GrantedAuthority> getAuthorities() {

        Role role = appUser.getRole();

        List<SimpleGrantedAuthority> authorities = new ArrayList<>();

        authorities.add(new SimpleGrantedAuthority(role.name()));

        return authorities;
    }

    @Override
    public @Nullable String getPassword() {
        return appUser.getHashedPassword();
    }

    @Override
    public @NonNull String getUsername() {
        return appUser.getEmail();
    }

}
