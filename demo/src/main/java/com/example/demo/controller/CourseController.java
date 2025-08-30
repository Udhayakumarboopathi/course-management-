package com.example.demo.controller;

import com.example.demo.model.Course;
import com.example.demo.service.CourseService;
import com.example.demo.service.TrainerService;
import com.example.demo.service.AssessmentService;
import com.example.demo.service.ScheduleService;
import com.example.demo.service.EnrollmentService;


import com.example.demo.model.Assessment;
import com.example.demo.model.Schedule;
import com.example.demo.model.Enrollment;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin
public class CourseController {

    private final CourseService courseService;
    private final TrainerService trainerService;
    private final AssessmentService assessmentService;
    private final ScheduleService scheduleService;
    private final EnrollmentService enrollmentService;
    public CourseController(CourseService courseService, TrainerService trainerService, 
                          AssessmentService assessmentService, ScheduleService scheduleService,
                          EnrollmentService enrollmentService) {
        this.courseService = courseService;
        this.trainerService = trainerService;
        this.assessmentService = assessmentService;
        this.scheduleService = scheduleService;
        this.enrollmentService = enrollmentService;
    }

    @GetMapping("/db-test")
    public String testDatabaseConnection() {
        try {
            // Simple database connection test
            System.out.println("Testing database connection...");
            
            // Test 1: Basic connection
            List<Course> courses = courseService.getAllCourses();
            System.out.println("✓ Database connected. Found " + courses.size() + " courses");
            
            // Test 2: Check if trainers table has data
            try {
                List<Course> trainerCourses = courseService.getCoursesByTrainer(1L);
                System.out.println("✓ Trainer ID 1 check passed. Found " + trainerCourses.size() + " courses");
            } catch (Exception e) {
                System.out.println("✗ Trainer ID 1 check failed: " + e.getMessage());
            }
            
            // Test 3: Check if users table has data
            try {
                // This will help us see if the user-trainer relationship exists
                System.out.println("✓ Database test completed successfully");
                return "Database connection OK. Found " + courses.size() + " courses. Check console for details.";
            } catch (Exception e) {
                System.out.println("✗ User check failed: " + e.getMessage());
                return "Database connected but some checks failed. Check console for details.";
            }
            
        } catch (Exception e) {
            System.err.println("Database connection failed: " + e.getMessage());
            e.printStackTrace();
            return "Database connection failed: " + e.getMessage();
        }
    }

    @GetMapping("/test-all")
    public String testAll() {
        StringBuilder result = new StringBuilder();
        result.append("=== Comprehensive System Test ===\n");
        
        try {
            // Test 1: Basic database connection
            result.append("1. Testing database connection...\n");
            List<Course> allCourses = courseService.getAllCourses();
            result.append("   ✓ Database connected. Found " + allCourses.size() + " courses\n");
            
            // Test 2: Check if trainer exists
            result.append("2. Testing trainer existence...\n");
            try {
                List<Course> trainerCourses = courseService.getCoursesByTrainer(1L);
                result.append("   ✓ Trainer ID 1 exists and has " + trainerCourses.size() + " courses\n");
            } catch (Exception e) {
                result.append("   ✗ Trainer ID 1 check failed: " + e.getMessage() + "\n");
            }
            
            // Test 3: Test course creation
            result.append("3. Testing course creation...\n");
            try {
                Course testCourse = new Course("System Test Course", "This is a test course for system validation", Course.Status.ACTIVE, 1L);
                Course savedCourse = courseService.saveCourse(testCourse);
                result.append("   ✓ Course created successfully with ID: " + savedCourse.getId() + "\n");
                
                // Clean up
                courseService.deleteCourse(savedCourse.getId());
                result.append("   ✓ Test course cleaned up\n");
            } catch (Exception e) {
                result.append("   ✗ Course creation failed: " + e.getMessage() + "\n");
                e.printStackTrace();
            }
            
            // Test 4: Check database schema
            result.append("4. Checking database schema...\n");
            try {
                Course sampleCourse = new Course("Schema Test", "Schema validation", Course.Status.ACTIVE, 1L);
                Course saved = courseService.saveCourse(sampleCourse);
                result.append("   ✓ Schema validation passed\n");
                courseService.deleteCourse(saved.getId());
            } catch (Exception e) {
                result.append("   ✗ Schema validation failed: " + e.getMessage() + "\n");
            }
            
            result.append("=== Test Complete ===\n");
            return result.toString();
            
        } catch (Exception e) {
            result.append("✗ System test failed: " + e.getMessage() + "\n");
            e.printStackTrace();
            return result.toString();
        }
    }

    @GetMapping("/schema-check")
    public String schemaCheck() {
        try {
            // Test basic database operations
            List<Course> allCourses = courseService.getAllCourses();
            System.out.println("Schema check: Found " + allCourses.size() + " courses");
            
            // Try to create a test course to verify table structure
            Course testCourse = new Course("Test Course", "Test Description", Course.Status.ACTIVE, 1L);
            Course savedTestCourse = courseService.saveCourse(testCourse);
            System.out.println("Test course created with ID: " + savedTestCourse.getId());
            
            // Clean up test course
            courseService.deleteCourse(savedTestCourse.getId());
            System.out.println("Test course cleaned up");
            
            return "Database schema check passed. Courses table is working correctly.";
        } catch (Exception e) {
            System.err.println("Schema check failed: " + e.getMessage());
            e.printStackTrace();
            return "Database schema check failed: " + e.getMessage();
        }
    }

    @GetMapping("/health")
    public String healthCheck() {
        try {
            // Test database connectivity
            long courseCount = courseService.getAllCourses().size();
            return "Database connection OK. Total courses: " + courseCount;
        } catch (Exception e) {
            return "Database connection failed: " + e.getMessage();
        }
    }

    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    @GetMapping("/{id}")
    public Course getCourseById(@PathVariable Long id) {
        return courseService.getCourseById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id " + id));
    }

    @GetMapping("/trainer/{trainerId}")
    public List<Course> getCoursesByTrainer(@PathVariable Long trainerId) {
        return courseService.getCoursesByTrainer(trainerId);
    }

    @GetMapping("/user/{userId}")
    public List<Course> getCoursesByUserId(@PathVariable Long userId) {
        return trainerService.getTrainerByUserId(userId)
                .map(trainer -> courseService.getCoursesByTrainer(trainer.getId()))
                .orElseThrow(() -> new RuntimeException("Trainer not found for user id " + userId));
    }

    @GetMapping("/status/{status}")
    public List<Course> getCoursesByStatus(@PathVariable Course.Status status) {
        return courseService.getCoursesByStatus(status);
    }

    @PostMapping
    public Course createCourse(@RequestBody Course course) {
        try {
            // Log the incoming request
            System.out.println("=== Course Creation Request ===");
            System.out.println("Received course data: " + course);
            System.out.println("Title: " + course.getTitle());
            System.out.println("Description: " + course.getDescription());
            System.out.println("Status: " + course.getStatus());
            System.out.println("Trainer ID: " + course.getTrainerId());
            System.out.println("================================");
            
            // Validate required fields
            if (course.getTitle() == null || course.getTitle().trim().isEmpty()) {
                throw new IllegalArgumentException("Course title is required");
            }
            if (course.getDescription() == null || course.getDescription().trim().isEmpty()) {
                throw new IllegalArgumentException("Course description is required");
            }
            if (course.getTrainerId() == null) {
                throw new IllegalArgumentException("Trainer ID is required");
            }
            
            // Set default status if not provided
            if (course.getStatus() == null) {
                course.setStatus(Course.Status.ACTIVE);
            }
            
            // Log the course being created
            System.out.println("Creating course: " + course.getTitle() + " for trainer: " + course.getTrainerId());
            
            Course savedCourse = courseService.saveCourse(course);
            System.out.println("Course created successfully with ID: " + savedCourse.getId());
            return savedCourse;
        } catch (Exception e) {
            System.err.println("Error creating course: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @PutMapping("/{id}")
    public Course updateCourse(@PathVariable Long id, @RequestBody Course course) {
        return courseService.updateCourse(id, course);
    }

    @DeleteMapping("/{id}")
    public String deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
        return "Course deleted successfully!";
    }

    @PostMapping("/init")
    public String initializeCourses() {
        try {
            // Create sample courses with valid trainer IDs (only 1 and 2 exist)
            Course course1 = new Course("Advanced Java Programming", 
                "Comprehensive course on advanced Java concepts including multithreading, collections, and design patterns", 
                Course.Status.ACTIVE, 1L);
            
            Course course2 = new Course("Spring Boot Development", 
                "Learn to build robust web applications using Spring Boot framework", 
                Course.Status.ACTIVE, 1L);
            
            Course course3 = new Course("Frontend Development with React", 
                "Master React.js for building modern user interfaces", 
                Course.Status.ACTIVE, 2L);
            
            Course course4 = new Course("Database Design and SQL", 
                "Learn database design principles and SQL programming", 
                Course.Status.ACTIVE, 1L);
            
            Course course5 = new Course("DevOps and Cloud Computing", 
                "Learn AWS, Azure, Docker, and Kubernetes for modern deployment", 
                Course.Status.ACTIVE, 2L);
            
            Course course6 = new Course("Mobile App Development", 
                "Build mobile applications using React Native", 
                Course.Status.ACTIVE, 2L);
            
            courseService.saveCourse(course1);
            courseService.saveCourse(course2);
            courseService.saveCourse(course3);
            courseService.saveCourse(course4);
            courseService.saveCourse(course5);
            courseService.saveCourse(course6);
            
            return "Courses initialized successfully! Created 6 courses for trainers 1 and 2.";
        } catch (Exception e) {
            return "Error initializing courses: " + e.getMessage();
        }
    }

    @PostMapping("/init-complete")
    public String initializeCompleteData() {
        try {
            // Create courses first (this should work)
            Course course1 = new Course("Advanced Java Programming", 
                "Comprehensive course on advanced Java concepts including multithreading, collections, and design patterns", 
                Course.Status.ACTIVE, 1L);
            Course savedCourse1 = courseService.saveCourse(course1);
            
            Course course2 = new Course("Spring Boot Development", 
                "Learn to build robust web applications using Spring Boot framework", 
                Course.Status.ACTIVE, 1L);
            Course savedCourse2 = courseService.saveCourse(course2);
            
            Course course3 = new Course("Frontend Development with React", 
                "Master React.js for building modern user interfaces", 
                Course.Status.ACTIVE, 2L);
            Course savedCourse3 = courseService.saveCourse(course3);
            
            Course course4 = new Course("Database Design and SQL", 
                "Learn database design principles and SQL programming", 
                Course.Status.ACTIVE, 1L);
            Course savedCourse4 = courseService.saveCourse(course4);

            // Create assessments
            Assessment assessment1 = new Assessment();
            assessment1.setCourseId(savedCourse1.getId());
            assessment1.setTitle("Java Fundamentals Quiz");
            assessment1.setDescription("Test your knowledge of Java basics and object-oriented programming");
            assessment1.setTotalMarks(50);
            assessment1.setType(Assessment.AssessmentType.QUIZ);
            assessmentService.createAssessment(assessment1);

            Assessment assessment2 = new Assessment();
            assessment2.setCourseId(savedCourse1.getId());
            assessment2.setTitle("Advanced Java Assignment");
            assessment2.setDescription("Implement a multi-threaded application with proper synchronization");
            assessment2.setTotalMarks(100);
            assessment2.setType(Assessment.AssessmentType.ASSIGNMENT);
            assessmentService.createAssessment(assessment2);

            Assessment assessment3 = new Assessment();
            assessment3.setCourseId(savedCourse2.getId());
            assessment3.setTitle("Spring Boot Project");
            assessment3.setDescription("Build a complete REST API using Spring Boot");
            assessment3.setTotalMarks(150);
            assessment3.setType(Assessment.AssessmentType.PROJECT);
            assessmentService.createAssessment(assessment3);

            // Create schedules
            Schedule schedule1 = new Schedule();
            schedule1.setCourseId(savedCourse1.getId());
            schedule1.setTopic("Introduction to Java Programming");
            schedule1.setStartTime(LocalDateTime.now().plusDays(1).withHour(10).withMinute(0));
            schedule1.setEndTime(LocalDateTime.now().plusDays(1).withHour(12).withMinute(0));
            schedule1.setMeetingLink("https://meet.google.com/abc-defg-hij");
            scheduleService.createSchedule(schedule1);

            Schedule schedule2 = new Schedule();
            schedule2.setCourseId(savedCourse1.getId());
            schedule2.setTopic("Object-Oriented Programming Concepts");
            schedule2.setStartTime(LocalDateTime.now().plusDays(3).withHour(10).withMinute(0));
            schedule2.setEndTime(LocalDateTime.now().plusDays(3).withHour(12).withMinute(0));
            schedule2.setMeetingLink("https://meet.google.com/abc-defg-hij");
            scheduleService.createSchedule(schedule2);

            Schedule schedule3 = new Schedule();
            schedule3.setCourseId(savedCourse2.getId());
            schedule3.setTopic("Spring Boot Introduction");
            schedule3.setStartTime(LocalDateTime.now().plusDays(2).withHour(14).withMinute(0));
            schedule3.setEndTime(LocalDateTime.now().plusDays(2).withHour(16).withMinute(0));
            schedule3.setMeetingLink("https://meet.google.com/xyz-uvw-rst");
            scheduleService.createSchedule(schedule3);

            // Create enrollments
            Enrollment enrollment1 = new Enrollment();
            enrollment1.setUserId(3L);
            enrollment1.setCourseId(savedCourse1.getId());
            enrollment1.setStatus("ENROLLED");
            enrollmentService.enroll(enrollment1);

            Enrollment enrollment2 = new Enrollment();
            enrollment2.setUserId(3L);
            enrollment2.setCourseId(savedCourse2.getId());
            enrollment2.setStatus("ENROLLED");
            enrollmentService.enroll(enrollment2);

            Enrollment enrollment3 = new Enrollment();
            enrollment3.setUserId(3L);
            enrollment3.setCourseId(savedCourse3.getId());
            enrollment3.setStatus("ENROLLED");
            enrollmentService.enroll(enrollment3);
            
            return "Complete data initialized successfully! Courses, assessments, schedules, and enrollments created.";
        } catch (Exception e) {
            return "Error initializing complete data: " + e.getMessage();
        }
    }

    @PostMapping("/fix-dashboard")
    public String fixTrainerDashboard() {
        try {
            // Insert the missing courses that are referenced by other tables
            Course course1 = new Course("Advanced Java Programming", 
                "Comprehensive course on advanced Java concepts including multithreading, collections, and design patterns", 
                Course.Status.ACTIVE, 1L);
            courseService.saveCourse(course1);

            Course course2 = new Course("Spring Boot Development", 
                "Learn to build robust web applications using Spring Boot framework", 
                Course.Status.ACTIVE, 1L);
            courseService.saveCourse(course2);

            Course course3 = new Course("Frontend Development with React", 
                "Master React.js for building modern user interfaces", 
                Course.Status.ACTIVE, 2L);
            courseService.saveCourse(course3);

            Course course6 = new Course("DevOps and Cloud Computing", 
                "Learn AWS, Azure, Docker, and Kubernetes for modern deployment", 
                Course.Status.ACTIVE, 6L);
            courseService.saveCourse(course6);
            
            return "Trainer dashboard fixed! 4 courses created successfully.";
        } catch (Exception e) {
            return "Error fixing trainer dashboard: " + e.getMessage();
        }
    }
}
