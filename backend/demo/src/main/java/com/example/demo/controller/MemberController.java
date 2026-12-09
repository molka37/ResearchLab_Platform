package com.example.demo.controller;

import com.example.demo.entity.Membre;
import com.example.demo.service.MemberService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/membres")
@AllArgsConstructor
public class MemberController {

    private final MemberService service;

    @GetMapping
    public List<Membre> findMembres() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Membre findOneMemberById(@PathVariable("id") Long id) {
        return service.findById(id);
    }

    @GetMapping("/search/cin")
    public Membre findByCin(@RequestParam("cin") String cin) {
        return service.findByCin(cin);
    }

    @GetMapping("/search/email")
    public Membre findByEmail(@RequestParam("email") String email) {
        return service.findByEmail(email);
    }

    @GetMapping("/search/nom")
    public List<Membre> findByNom(@RequestParam("nom") String nom) {
        return service.findByNom(nom);
    }

    @DeleteMapping("/{id}")
    public void deleteMembre(@PathVariable("id") Long id) {
        service.delete(id);
    }

    // ===== Chapitre 4 =====

    /** Récupérer un membre avec ses publications, outils et événements. */
    @GetMapping("/fullmember/{id}")
    public Membre findAFullMember(@PathVariable("id") Long id) {
        Membre mbr = service.findById(id);
        mbr.setPubs(service.findPublicationparauteur(id));
        mbr.setOutils(service.findOutilparmembre(id));
        mbr.setEvenements(service.findEvenementparmembre(id));
        return mbr;
    }

    /** Affecter une publication à un auteur. */
    @PutMapping("/{idauteur}/publications/{idpub}")
    public void affecterPublication(@PathVariable("idauteur") Long idauteur,
                                    @PathVariable("idpub") Long idpub) {
        service.affecterauteurTopublication(idauteur, idpub);
    }

    /** Affecter un outil à un membre. */
    @PutMapping("/{idmembre}/outils/{idoutil}")
    public void affecterOutil(@PathVariable("idmembre") Long idmembre,
                              @PathVariable("idoutil") Long idoutil) {
        service.affecterMembreToOutil(idmembre, idoutil);
    }

    /** Inscrire un membre à un événement. */
    @PutMapping("/{idmembre}/evenements/{idevt}")
    public void affecterEvenement(@PathVariable("idmembre") Long idmembre,
                                  @PathVariable("idevt") Long idevt) {
        service.affecterMembreToEvenement(idmembre, idevt);
    }
}