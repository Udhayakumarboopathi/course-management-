package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.beans.factory.annotation.Autowired;
import com.example.demo.service.CourseService;
import com.example.demo.model.Course;

@SpringBootApplication
public class DemoApplication {


	
	public static void main(String[] args) {
		SpringApplication.run(DemoApplication.class, args);
	}

	@Bean
	public CommandLineRunner initDatabase(CourseService courseService) {
		return args -> {
			try {
				System.out.println("=== Database Initialization Check ===");
				long courseCount = courseService.getAllCourses().size();
				System.out.println("Database connected successfully. Found " + courseCount + " courses.");
				System.out.println("=== Database Check Complete ===");
			} catch (Exception e) {
				System.err.println("Database initialization failed: " + e.getMessage());
				e.printStackTrace();
			}
		};
	}
}
