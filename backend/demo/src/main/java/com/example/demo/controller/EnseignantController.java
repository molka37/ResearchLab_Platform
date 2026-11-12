package com.example.demo.controller;

import com.example.demo.entity.Enseignant;
import com.example.demo.entity.Etudiant;
import com.example.demo.service.EnseignantService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/membres/enseignant")
@AllArgsConstructor
@CrossOrigin
public class EnseignantController {

    private final EnseignantService service;

    @PostMapping
    public Enseignant add(@RequestBody Enseignant e) {
        return service.add(e);
    }

    @GetMapping
    public List<Enseignant> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Enseignant findById(@PathVariable("id") Long id) {
        return service.findById(id);
    }

    @GetMapping("/search/grade")
    public List<Enseignant> findByGrade(@RequestParam("grade") String grade) {
        return service.findByGrade(grade);
    }

    @GetMapping("/search/etablissement")
    public List<Enseignant> findByEtablissement(@RequestParam("etablissement") String etablissement) {
        return service.findByEtablissement(etablissement);
    }

    @GetMapping("/{id}/etudiants")
    public List<Etudiant> etudiants(@PathVariable("id") Long id) {
        return service.findEtudiants(id);
    }

    @PutMapping("/{id}")
    public Enseignant update(@PathVariable("id") Long id, @RequestBody Enseignant e) {
        return service.update(id, e);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) {
        service.delete(id);
    }
}