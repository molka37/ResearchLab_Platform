package com.example.demo.controller;

import com.example.demo.entity.Etudiant;
import com.example.demo.service.EtudiantService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/membres/etudiant")
@AllArgsConstructor
@CrossOrigin
public class EtudiantController {

    private final EtudiantService service;

    @PostMapping
    public Etudiant add(@RequestBody Etudiant e) {
        return service.add(e);
    }

    @GetMapping
    public List<Etudiant> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Etudiant findById(@PathVariable("id") Long id) {
        return service.findById(id);
    }

    @GetMapping("/search/diplome")
    public List<Etudiant> findByDiplome(@RequestParam("diplome") String diplome) {
        return service.findByDiplome(diplome);
    }

    @PutMapping("/{id}")
    public Etudiant update(@PathVariable("id") Long id, @RequestBody Etudiant e) {
        return service.update(id, e);
    }

    @PutMapping("/{id}/encadrant/{idEns}")
    public Etudiant affecter(@PathVariable("id") Long id, @PathVariable("idEns") Long idEns) {
        return service.affecterEncadrant(id, idEns);
    }
}