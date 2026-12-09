package com.example.demo.dao;

import com.example.demo.entity.Membre_Outil;
import com.example.demo.entity.Membre_Outil_Id;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface MembreOutilRepository extends JpaRepository<Membre_Outil, Membre_Outil_Id> {

    @Query("select m from Membre_Outil m where m.id.membre_id = :x")
    List<Membre_Outil> findoutilId(@Param("x") Long membreId);
}