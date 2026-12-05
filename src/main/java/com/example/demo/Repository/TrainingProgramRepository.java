
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.Model.TrainingProgram;

@Repository
public interface TrainingProgramRepository
        extends JpaRepository<TrainingProgram, Long> {

}
