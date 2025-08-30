package com.example.demo.service;

import com.example.demo.model.Assessment;
import com.example.demo.repository.AssessmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;

    public Assessment createAssessment(Assessment assessment) {
        return assessmentRepository.save(assessment);
    }

    public List<Assessment> getAllAssessments() {
        return assessmentRepository.findAll();
    }

    public Optional<Assessment> getAssessmentById(Long id) {
        return assessmentRepository.findById(id);
    }

    public List<Assessment> getAssessmentsByCourseId(Long courseId) {
        return assessmentRepository.findByCourseId(courseId);
    }

    public Assessment updateAssessment(Long id, Assessment updated) {
        return assessmentRepository.findById(id).map(existing -> {
            existing.setTitle(updated.getTitle());
            existing.setDescription(updated.getDescription());
            existing.setTotalMarks(updated.getTotalMarks());
            existing.setType(updated.getType());
            return assessmentRepository.save(existing);
        }).orElse(null);
    }

    public void deleteAssessment(Long id) {
        assessmentRepository.deleteById(id);
    }
}
