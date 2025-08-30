
-- Insert missing courses to fix trainer dashboard
USE COURSE_DB;

-- Insert courses that are referenced by other tables
INSERT INTO courses (id, title, description, status, trainer_id, created_at) VALUES 
(1, 'Advanced Java Programming', 'Comprehensive course on advanced Java concepts including multithreading, collections, and design patterns', 'ACTIVE', 1, NOW()),
(2, 'Spring Boot Development', 'Learn to build robust web applications using Spring Boot framework', 'ACTIVE', 1, NOW()),
(3, 'Frontend Development with React', 'Master React.js for building modern user interfaces', 'ACTIVE', 2, NOW()),
(6, 'DevOps and Cloud Computing', 'Learn AWS, Azure, Docker, and Kubernetes for modern deployment', 'ACTIVE', 6, NOW());

-- Verify the insertions
SELECT * FROM courses;
