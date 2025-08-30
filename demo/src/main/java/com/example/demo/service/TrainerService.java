package com.example.demo.service;

import com.example.demo.model.Trainer;
import com.example.demo.repository.TrainerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TrainerService {

    @Autowired
    private TrainerRepository trainerRepository;

    // Register a new trainer
    public Trainer registerTrainer(Trainer trainer) {
        trainer.setApprovalStatus(Trainer.ApprovalStatus.PENDING);
        return trainerRepository.save(trainer);
    }

    // Get all trainers
    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }

    // Get trainer by ID
    public Optional<Trainer> getTrainerById(Long id) {
        return trainerRepository.findById(id);
    }

    public Optional<Trainer> getTrainerByUserId(Long userId) {
        return trainerRepository.findByUserId(userId);
    }
    public boolean deleteTrainer(Long id) {
    if (trainerRepository.existsById(id)) {
        trainerRepository.deleteById(id);
        return true;
    }
    return false;
}


    // Update trainer profile
    public Trainer updateTrainer(Long id, Trainer updatedTrainer) {
        return trainerRepository.findById(id).map(existing -> {
            existing.setProfessionalName(updatedTrainer.getProfessionalName());
            existing.setQualifications(updatedTrainer.getQualifications());
            existing.setSpecializations(updatedTrainer.getSpecializations());
            existing.setYearsExperience(updatedTrainer.getYearsExperience());
            existing.setCertifications(updatedTrainer.getCertifications());
            existing.setBio(updatedTrainer.getBio());
            existing.setHourlyRate(updatedTrainer.getHourlyRate());
            return trainerRepository.save(existing);
        }).orElse(null);
    }

    // Approve trainer by admin
    public Trainer approveTrainer(Long id, Long approvedBy) {
        Optional<Trainer> optionalTrainer = trainerRepository.findById(id);
        if (optionalTrainer.isPresent()) {
            Trainer trainer = optionalTrainer.get();
            trainer.setApprovalStatus(Trainer.ApprovalStatus.APPROVED);
            trainer.setApprovedBy(approvedBy);
            trainer.setApprovalDate(LocalDateTime.now());
            return trainerRepository.save(trainer);
        }
        return null;
    }
}
