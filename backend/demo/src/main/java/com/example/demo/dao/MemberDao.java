package com.example.demo.dao;

import com.example.demo.entity.Membre;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MemberDao extends JpaRepository<Membre, Long> {
    Membre findByCin(String cin);
    Membre findByEmail(String email);
    List<Membre> findByNom(String nom);
    List<Membre> findByNomStartingWith(String caractere);
}