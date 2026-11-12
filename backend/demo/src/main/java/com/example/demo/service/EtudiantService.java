package com.example.demo.service;

import com.example.demo.dao.EnseignantDao;
import com.example.demo.dao.EtudiantDao;
import com.example.demo.entity.Enseignant;
import com.example.demo.entity.Etudiant;
import com.example.demo.exception.ResourceNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class EtudiantService {

    private final EtudiantDao etudiantDao;
    private final EnseignantDao enseignantDao;

    public Etudiant add(Etudiant e) {
        return etudiantDao.save(e);
    }

    public Etudiant update(Long id, Etudiant e) {
        Etudiant ancien = findById(id);
        e.setId(id);

        if (e.getPassword() == null)  e.setPassword(ancien.getPassword());
        if (e.getEncadrant() == null) e.setEncadrant(ancien.getEncadrant());
        if (e.getCv() == null)        e.setCv(ancien.getCv());
        if (e.getPhoto() == null)     e.setPhoto(ancien.getPhoto());

        return etudiantDao.saveAndFlush(e);
    }
    public List<Etudiant> findAll() {
        return etudiantDao.findAll();
    }

    public Etudiant findById(Long id) {
        return etudiantDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Étudiant introuvable : " + id));
    }

    public List<Etudiant> findByDiplome(String diplome) {
        return etudiantDao.findByDiplome(diplome);
    }

    public List<Etudiant> findByEncadrant(Long idEnseignant) {
        return etudiantDao.findByEncadrantId(idEnseignant);
    }

    public Etudiant affecterEncadrant(Long idEtudiant, Long idEnseignant) {
        Etudiant etd = findById(idEtudiant);
        Enseignant ens = enseignantDao.findById(idEnseignant)
                .orElseThrow(() -> new ResourceNotFoundException("Enseignant introuvable : " + idEnseignant));
        etd.setEncadrant(ens);
        return etudiantDao.save(etd);
    }
}