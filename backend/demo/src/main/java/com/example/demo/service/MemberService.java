package com.example.demo.service;

import com.example.demo.dao.MemberDao;
import com.example.demo.dao.EtudiantDao;

import com.example.demo.entity.Enseignant;
import com.example.demo.entity.Membre;
import com.example.demo.exception.ResourceNotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class MemberService {

    private final MemberDao memberDao;
    private final EtudiantDao etudiantDao;

    public List<Membre> findAll() {
        return memberDao.findAll();
    }

    public Membre findById(Long id) {
        return memberDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Membre introuvable : " + id));
    }

    public Membre findByCin(String cin) {
        Membre m = memberDao.findByCin(cin);
        if (m == null) throw new ResourceNotFoundException("Membre introuvable (cin) : " + cin);
        return m;
    }

    public Membre findByEmail(String email) {
        return memberDao.findByEmail(email);
    }

    public List<Membre> findByNom(String nom) {
        return memberDao.findByNom(nom);
    }

    @Transactional
    public void delete(Long id) {
        Membre m = findById(id);
        if (m instanceof Enseignant) {
            etudiantDao.findByEncadrantId(id).forEach(e -> e.setEncadrant(null));
        }
        memberDao.delete(m);
    }
}