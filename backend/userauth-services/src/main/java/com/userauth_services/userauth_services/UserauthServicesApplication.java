package com.userauth_services.userauth_services;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.beans.factory.annotation.Autowired;

import com.userauth_services.userauth_services.Model.Pojo.UserProfile;
import com.userauth_services.userauth_services.Model.repositories.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class UserauthServicesApplication {

	public static void main(String[] args) {
		SpringApplication.run(UserauthServicesApplication.class, args);
	}

	// Create a simple demo user at startup if it doesn't exist. Dev-only convenience.
	@Bean
	public CommandLineRunner createDemoUser(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			String demoEmail = "demo@demo.com";
			if (userRepository.findByEmail(demoEmail).isEmpty()) {
				// Generate a simple numeric userId if possible
				Long maxId = null;
				try {
					maxId = userRepository.findMaxUserId();
				} catch (Exception e) {
					// ignore if DB doesn't support findMaxUserId
				}

				String newId = (maxId == null) ? "1000" : String.valueOf(maxId + 1);

				UserProfile demo = new UserProfile();
				demo.setUserId(newId);
				demo.setEmail(demoEmail);
				// demo password: demo123
				demo.setPassword(passwordEncoder.encode("demo123"));
				demo.setFullName("Demo Admin");
				demo.setContactNumber("0000000000");
				demo.setAddress("Demo Address");
				demo.setUserRole("ADMIN");

				userRepository.save(demo);
				System.out.println("Demo user created: email='" + demoEmail + "' password='demo123' role=ADMIN");
			} else {
				System.out.println("Demo user already exists or email taken: demo@demo.com");
			}
		};
	}

}
