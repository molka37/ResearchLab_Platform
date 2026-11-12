package com.example.demo.dao;

import com.example.demo.entity.Enseignant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EnseignantDao extends JpaRepository<Enseignant, Long> {
    List<Enseignant> findByGrade(String grade);
    List<Enseignant> findByEtablissement(String etablissement);
}