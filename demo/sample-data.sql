-- Comprehensive Sample Data for Trainer Dashboard
USE COURSE_DB;

-- Clear existing data (optional - be careful in production)
-- DELETE FROM enrollments;
-- DELETE FROM assessments;
-- DELETE FROM schedules;
-- DELETE FROM courses;
-- DELETE FROM trainers;
-- DELETE FROM users;

-- Insert Users (including trainers)
INSERT INTO users (id, username, email, password_hash, role, phone_number, is_active, email_verified, created_date) VALUES 
(1, 'trainer1', 'trainer1@example.com', 'hashed_password123', 'TRAINER', '9500732410', true, true, NOW()),
(2, 'trainer2', 'trainer2@example.com', 'hashed_password123', 'TRAINER', '9500732411', true, true, NOW()),
(3, 'student1', 'student1@example.com', 'hashed_password123', 'STUDENT', '9500732412', true, true, NOW()),
(4, 'student2', 'student2@example.com', 'hashed_password123', 'STUDENT', '9500732413', true, true, NOW()),
(5, 'student3', 'student3@example.com', 'hashed_password123', 'STUDENT', '9500732414', true, true, NOW()),
(6, 'admin', 'admin@example.com', 'hashed_password123', 'ADMIN', '9500732415', true, true, NOW());

-- Insert Trainers
INSERT INTO trainers (id, user_id, professional_name, qualifications, specializations, years_experience, certifications, bio, hourly_rate, approval_status, created_date) VALUES 
(1, 1, 'John Smith', 'MSc Computer Science, PhD Software Engineering', 'Java, Spring Boot, Microservices', 8, 'Oracle Certified Professional, AWS Solutions Architect', 'Experienced software engineer with expertise in enterprise applications', 75.00, 'APPROVED', NOW()),
(2, 2, 'Sarah Johnson', 'BSc Computer Science, MSc Web Development', 'React, JavaScript, Frontend Development', 5, 'React Developer Certification, Google Developer Certification', 'Frontend specialist with passion for modern web technologies', 65.00, 'APPROVED', NOW());

-- Insert Courses
INSERT INTO courses (id, title, description, status, trainer_id, created_at) VALUES 
(1, 'Advanced Java Programming', 'Comprehensive course on advanced Java concepts including multithreading, collections, and design patterns', 'ACTIVE', 1, NOW()),
(2, 'Spring Boot Development', 'Learn to build robust web applications using Spring Boot framework', 'ACTIVE', 1, NOW()),
(3, 'Frontend Development with React', 'Master React.js for building modern user interfaces', 'ACTIVE', 2, NOW()),
(4, 'Database Design and SQL', 'Learn database design principles and SQL programming', 'ACTIVE', 1, NOW()),
(5, 'DevOps and Cloud Computing', 'Learn AWS, Azure, Docker, and Kubernetes for modern deployment', 'ACTIVE', 2, NOW()),
(6, 'Mobile App Development', 'Build mobile applications using React Native', 'ACTIVE', 2, NOW());

-- Insert Assessments
INSERT INTO assessments (id, course_id, title, description, total_marks, type) VALUES 
(1, 1, 'Java Fundamentals Quiz', 'Test your knowledge of Java basics and object-oriented programming', 50, 'QUIZ'),
(2, 1, 'Advanced Java Assignment', 'Implement a multi-threaded application with proper synchronization', 100, 'ASSIGNMENT'),
(3, 2, 'Spring Boot Project', 'Build a complete REST API using Spring Boot', 150, 'PROJECT'),
(4, 2, 'Spring Framework Test', 'Comprehensive test on Spring Framework concepts', 75, 'TEST'),
(5, 3, 'React Component Assignment', 'Create reusable React components with proper state management', 80, 'ASSIGNMENT'),
(6, 3, 'Frontend Development Quiz', 'Quiz on React hooks, context, and modern JavaScript', 60, 'QUIZ'),
(7, 4, 'Database Design Project', 'Design and implement a complete database schema', 120, 'PROJECT'),
(8, 5, 'DevOps Practical Test', 'Deploy an application using Docker and AWS', 100, 'PRACTICAL'),
(9, 6, 'Mobile App Development Assignment', 'Build a complete mobile application', 200, 'PROJECT');

-- Insert Schedules
INSERT INTO schedules (id, course_id, topic, start_time, end_time, meeting_link) VALUES 
(1, 1, 'Introduction to Java Programming', '2024-01-15 10:00:00', '2024-01-15 12:00:00', 'https://meet.google.com/abc-defg-hij'),
(2, 1, 'Object-Oriented Programming Concepts', '2024-01-17 10:00:00', '2024-01-17 12:00:00', 'https://meet.google.com/abc-defg-hij'),
(3, 1, 'Advanced Java Features', '2024-01-19 10:00:00', '2024-01-19 12:00:00', 'https://meet.google.com/abc-defg-hij'),
(4, 2, 'Spring Boot Introduction', '2024-01-16 14:00:00', '2024-01-16 16:00:00', 'https://meet.google.com/xyz-uvw-rst'),
(5, 2, 'REST API Development', '2024-01-18 14:00:00', '2024-01-18 16:00:00', 'https://meet.google.com/xyz-uvw-rst'),
(6, 3, 'React Basics and Components', '2024-01-15 16:00:00', '2024-01-15 18:00:00', 'https://meet.google.com/mno-pqr-uvw'),
(7, 3, 'State Management in React', '2024-01-17 16:00:00', '2024-01-17 18:00:00', 'https://meet.google.com/mno-pqr-uvw'),
(8, 4, 'Database Design Principles', '2024-01-20 10:00:00', '2024-01-20 12:00:00', 'https://meet.google.com/abc-defg-hij'),
(9, 5, 'Docker and Containerization', '2024-01-21 14:00:00', '2024-01-21 16:00:00', 'https://meet.google.com/xyz-uvw-rst'),
(10, 6, 'React Native Fundamentals', '2024-01-22 16:00:00', '2024-01-22 18:00:00', 'https://meet.google.com/mno-pqr-uvw');

-- Insert Enrollments
INSERT INTO enrollments (id, user_id, course_id, enrollment_date, status) VALUES 
(1, 3, 1, '2024-01-10 09:00:00', 'ENROLLED'),
(2, 4, 1, '2024-01-10 10:30:00', 'ENROLLED'),
(3, 5, 1, '2024-01-10 11:15:00', 'ENROLLED'),
(4, 3, 2, '2024-01-11 08:45:00', 'ENROLLED'),
(5, 4, 2, '2024-01-11 09:20:00', 'ENROLLED'),
(6, 3, 3, '2024-01-12 14:00:00', 'ENROLLED'),
(7, 5, 3, '2024-01-12 15:30:00', 'ENROLLED'),
(8, 4, 4, '2024-01-13 10:00:00', 'ENROLLED'),
(9, 5, 5, '2024-01-13 11:45:00', 'ENROLLED'),
(10, 3, 6, '2024-01-14 16:00:00', 'ENROLLED');

-- Verify the data
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Trainers', COUNT(*) FROM trainers
UNION ALL
SELECT 'Courses', COUNT(*) FROM courses
UNION ALL
SELECT 'Assessments', COUNT(*) FROM assessments
UNION ALL
SELECT 'Schedules', COUNT(*) FROM schedules
UNION ALL
SELECT 'Enrollments', COUNT(*) FROM enrollments;
