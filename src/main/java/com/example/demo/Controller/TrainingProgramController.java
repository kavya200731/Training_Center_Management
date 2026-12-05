
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.TrainingProgram;
import com.example.demo.Service.TrainingProgramServiceImpl;

@RestController
@RequestMapping("/api/training-programs")
@CrossOrigin(origins = "*")
public class TrainingProgramController {

    private final TrainingProgramServiceImpl service;

    public TrainingProgramController(TrainingProgramServiceImpl service) {
        this.service = service;
    }

    
    @PostMapping
    public ResponseEntity<TrainingProgram> addProgram(
            @RequestBody TrainingProgram program) {
        return ResponseEntity.ok(service.addProgram(program));
    }


    @GetMapping
    public ResponseEntity<List<TrainingProgram>> getAllPrograms() {
        return ResponseEntity.ok(service.getAllPrograms());
    }

    
    @GetMapping("/{id}")
    public ResponseEntity<TrainingProgram> getProgramById(
            @PathVariable Long id) {
        return ResponseEntity.ok(service.getProgramById(id));
    }

    
    @PutMapping("/{id}")
    public ResponseEntity<TrainingProgram> updateProgram(
            @PathVariable Long id,
            @RequestBody TrainingProgram program) {
        return ResponseEntity.ok(service.updateProgram(id, program));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProgram(@PathVariable Long id) {
        service.deleteProgram(id);
        return ResponseEntity.ok("Training Program deleted successfully");
    }
}
