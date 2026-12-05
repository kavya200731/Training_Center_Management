
package com.example.demo.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.Model.TrainingProgram;
import com.example.demo.Repository.TrainingProgramRepository;

@Component
public class TrainingProgramDAOImpl {

    private final TrainingProgramRepository repository;

    public TrainingProgramDAOImpl(TrainingProgramRepository repository) {
        this.repository = repository;
    }

    public TrainingProgram saveProgram(TrainingProgram program) {
        return repository.save(program);
    }

    public List<TrainingProgram> getAllPrograms() {
        return repository.findAll();
    }

    public Optional<TrainingProgram> getProgramById(Long id) {
        return repository.findById(id);
    }

    public TrainingProgram updateProgram(TrainingProgram program) {
        return repository.save(program);
    }

    public void deleteProgram(Long id) {
        repository.deleteById(id);
    }
}
