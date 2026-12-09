package tn.enis.evenementservice.controller;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.enis.evenementservice.entity.Evenement;
import tn.enis.evenementservice.service.EvenementService;
import java.util.List;

@RestController
@RequestMapping("/evenements")
@AllArgsConstructor
public class EvenementController {

    private final EvenementService service;

    @GetMapping
    public List<Evenement> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Evenement one(@PathVariable("id") Long id) { return service.findById(id); }

    @GetMapping("/avenir")
    public List<Evenement> upcoming() { return service.findUpcoming(); }

    @PostMapping
    public Evenement create(@RequestBody Evenement e) { return service.add(e); }

    @PutMapping("/{id}")
    public Evenement update(@PathVariable("id") Long id, @RequestBody Evenement e) {
        return service.update(id, e);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) { service.delete(id); }
}