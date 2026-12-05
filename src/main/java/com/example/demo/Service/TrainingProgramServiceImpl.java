
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.TrainingProgramDAOImpl;
import com.example.demo.Model.TrainingProgram;

@Service
public class TrainingProgramServiceImpl {

    private final TrainingProgramDAOImpl dao;

    public TrainingProgramServiceImpl(TrainingProgramDAOImpl dao) {
        this.dao = dao;
    }

    public TrainingProgram addProgram(TrainingProgram program) {
        return dao.saveProgram(program);
    }

    public List<TrainingProgram> getAllPrograms() {
        return dao.getAllPrograms();
    }

    public TrainingProgram getProgramById(Long id) {
        return dao.getProgramById(id)
                .orElseThrow(() ->
                    new RuntimeException("Training Program not found"));
    }

    public TrainingProgram updateProgram(Long id, TrainingProgram program) {

        TrainingProgram existing = getProgramById(id);

        existing.setProgramName(program.getProgramName());
        existing.setTechnology(program.getTechnology());
        existing.setCourseLevel(program.getCourseLevel());
        existing.setDurationWeeks(program.getDurationWeeks());
        existing.setTotalHours(program.getTotalHours());
        existing.setCourseFee(program.getCourseFee());
        existing.setTrainerName(program.getTrainerName());
        existing.setProgramStatus(program.getProgramStatus());

        return dao.updateProgram(existing);
    }

    public void deleteProgram(Long id) {
        getProgramById(id);
        dao.deleteProgram(id);
    }
}
