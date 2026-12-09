package com.example.demo.dao;

import com.example.demo.entity.Membre_Evenement;
import com.example.demo.entity.Membre_Evt_Id;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface MembreEvtRepository extends JpaRepository<Membre_Evenement, Membre_Evt_Id> {

    @Query("select m from Membre_Evenement m where m.id.membre_id = :x")
    List<Membre_Evenement> findevtId(@Param("x") Long membreId);
}