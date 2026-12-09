package com.example.demo.service;

import com.example.demo.dao.EnseignantDao;
import com.example.demo.dao.EtudiantDao;
import com.example.demo.entity.Enseignant;
import com.example.demo.entity.Etudiant;
import com.example.demo.exception.ResourceNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@AllArgsConstructor
public class EnseignantService {

    private final EnseignantDao enseignantDao;
    private final EtudiantDao etudiantDao;
    private final MemberService memberService;

    public Enseignant add(Enseignant e) {
        return enseignantDao.save(e);
    }

    public Enseignant update(Long id, Enseignant e) {
        Enseignant ancien = findById(id);
        e.setId(id);

        if (e.getPassword() == null) e.setPassword(ancien.getPassword());
        if (e.getCv() == null)       e.setCv(ancien.getCv());
        if (e.getPhoto() == null)    e.setPhoto(ancien.getPhoto());

        return enseignantDao.saveAndFlush(e);
    }

    public List<Enseignant> findAll() {
        return enseignantDao.findAll();
    }

    public Enseignant findById(Long id) {
        return enseignantDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enseignant introuvable : " + id));
    }

    public List<Enseignant> findByGrade(String grade) {
        return enseignantDao.findByGrade(grade);
    }

    public List<Enseignant> findByEtablissement(String etablissement) {
        return enseignantDao.findByEtablissement(etablissement);
    }

    public List<Etudiant> findEtudiants(Long idEnseignant) {
        findById(idEnseignant);
        return etudiantDao.findByEncadrantId(idEnseignant);
    }

    @Transactional
    public void delete(Long id) {
        Enseignant ens = findById(id);
        // détacher les étudiants encadrés pour éviter l'erreur de clé étrangère
        etudiantDao.findByEncadrantId(id).forEach(e -> e.setEncadrant(null));
        // supprimer ses liens (publications, outils, événements)
        memberService.supprimerLiens(id);
        enseignantDao.delete(ens);
    }
}