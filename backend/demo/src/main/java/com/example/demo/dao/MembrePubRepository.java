package com.example.demo.dao;

import com.example.demo.entity.Membre_Pub_Id;
import com.example.demo.entity.Membre_Publication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface MembrePubRepository extends JpaRepository<Membre_Publication, Membre_Pub_Id> {

    @Query("select m from Membre_Publication m where m.id.auteur_id = :x")
    List<Membre_Publication> findpubId(@Param("x") Long autId);
}