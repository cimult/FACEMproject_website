package com.FACEM.FACEMProject;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@SpringBootApplication
public class FacemProjectApplication {

	public static void main(String[] args) {
		SpringApplication.run(FacemProjectApplication.class, args);
	}

	@Bean
	public CommandLineRunner initUser(JdbcTemplate jdbcTemplate) {
		return args -> {
			String email = "admin@gmail.com";
			// creation et verification du user admin par defaut
			Integer count = jdbcTemplate.queryForObject(
					"SELECT COUNT(*) FROM users WHERE email = ?", Integer.class, email);
			if (count == 0) {
				String password = new BCryptPasswordEncoder().encode("1234");

				jdbcTemplate.update(
						"INSERT INTO users (nom, prenon, email, password, id_role, sexe) VALUES (?, ?, ?, ?, ?, ?)",
						"Admin",
						"System",
						email,
						password,
						1,
						"M"
				);
				System.out.println("Utilisateur administrateur créé avec succès.");
			}
		};
	}
}