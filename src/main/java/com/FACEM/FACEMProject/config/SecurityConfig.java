package com.FACEM.FACEMProject.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;


@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain SecrurityFilter(HttpSecurity http) throws  Exception{
    http
            .authorizeHttpRequests(auth -> auth
                    .requestMatchers("/api/**").permitAll()
                    .requestMatchers("/css/**","/js/**","/img/**","/assets/**").permitAll()
                    .requestMatchers("/", "/index.html", "/*.html").permitAll()
                    .requestMatchers("/admin").permitAll()
                    .requestMatchers("/admin/**").hasRole("admin")
                    .anyRequest().authenticated()
            )
            .formLogin(form -> form
                    .loginPage("/admin")
                    .loginProcessingUrl("/admin")
                    .defaultSuccessUrl("/admin/dashboard",true)
                    .failureUrl("/admin?error")
                    .permitAll()
            );

    return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }
}
