package com.example.demo.controller;

import com.example.demo.model.Trainer;
import com.example.demo.service.TrainerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/trainers")
@CrossOrigin
public class TrainerController {

    @Autowired
    private TrainerService trainerService;

    // POST - Register new trainer
    @PostMapping
    public ResponseEntity<Trainer> registerTrainer(@RequestBody Trainer trainer) {
        Trainer saved = trainerService.registerTrainer(trainer);
        return ResponseEntity.ok(saved);
    }

    // GET - All trainers
    @GetMapping
    public ResponseEntity<List<Trainer>> getAllTrainers() {
        return ResponseEntity.ok(trainerService.getAllTrainers());
    }

    // GET - Trainer by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getTrainerById(@PathVariable Long id) {
        Optional<Trainer> trainer = trainerService.getTrainerById(id);
        return trainer.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET - Trainer by User ID
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getTrainerByUserId(@PathVariable Long userId) {
        Optional<Trainer> trainer = trainerService.getTrainerByUserId(userId);
        return trainer.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // PUT - Update trainer info
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTrainer(@PathVariable Long id, @RequestBody Trainer updatedTrainer) {
        Trainer updated = trainerService.updateTrainer(id, updatedTrainer);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    // PUT - Approve trainer (admin functionality)
    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approveTrainer(@PathVariable Long id, @RequestParam Long approvedBy) {
        Trainer approvedTrainer = trainerService.approveTrainer(id, approvedBy);
        return approvedTrainer != null ? ResponseEntity.ok(approvedTrainer) : ResponseEntity.notFound().build();
    }
    // DELETE - Delete trainer by ID
@DeleteMapping("/{id}")
public ResponseEntity<String> deleteTrainer(@PathVariable Long id) {
    boolean deleted = trainerService.deleteTrainer(id);
    if (deleted) {
        return ResponseEntity.ok("Trainer deleted successfully");
    } else {
        return ResponseEntity.notFound().build();
    }
}

}
