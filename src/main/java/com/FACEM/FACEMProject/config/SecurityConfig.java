package com.FACEM.FACEMProject.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.server.context.SecurityContextServerWebExchangeWebFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain SecrurityFilter(HttpSecurity http) throws  Exception{
    http
            .authorizeHttpRequests(auth -> auth
                    .requestMatchers("/css/**","/js/**","/img/**").permitAll()
                    .requestMatchers("/admin").permitAll()
                    .requestMatchers("/admin/config").hasRole("admin")
                    .requestMatchers("/admin/saveRole").hasRole("admin")
                    .requestMatchers("/admin/userAll").hasRole("admin")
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
