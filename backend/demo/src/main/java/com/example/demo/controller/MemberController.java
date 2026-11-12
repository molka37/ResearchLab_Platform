package com.example.demo.controller;

import com.example.demo.entity.Membre;
import com.example.demo.service.MemberService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/membres")
@AllArgsConstructor
@CrossOrigin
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
}