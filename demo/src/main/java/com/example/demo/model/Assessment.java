package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assessments")
public class Assessment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long courseId;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Integer totalMarks;

    @Enumerated(EnumType.STRING)
    private AssessmentType type = AssessmentType.QUIZ; // e.g., QUIZ, ASSIGNMENT, TEST
    
    public enum AssessmentType {
        QUIZ, ASSIGNMENT, PROJECT, TEST, PRACTICAL
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getTotalMarks() { return totalMarks; }
    public void setTotalMarks(Integer totalMarks) { this.totalMarks = totalMarks; }

    public AssessmentType getType() { return type; }
    public void setType(AssessmentType type) { this.type = type; }
}
