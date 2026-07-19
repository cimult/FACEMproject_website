package com.FACEM.FACEMProject.service;

import com.FACEM.FACEMProject.entity.User;
import com.FACEM.FACEMProject.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.Optional;
@Service
public class UserServise implements UserDetailsService {
    @Autowired
    private UserRepository UserRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    public void saveUser(User user){
        String passwordbrut=user.getPassword();
        String passwordhash=passwordEncoder.encode(passwordbrut);
        user.setPassword(passwordhash);
        user.setIs_active(true);
        UserRepository.save(user);

    }

    public boolean passwordCorrect(String password1,String password2){
        if(password1==null || password2==null){
            return false;
        }
        else
            return password1.equals(password2);

    }


    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user=UserRepository.findByEmail(email)
                .orElseThrow(() ->new UsernameNotFoundException("Auncun Utulisateur trouve avec cette email"+email));
        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().getNom())
                .build();

    }
}
