package tn.enis.outilservice.controller;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.enis.outilservice.entity.Outil;
import tn.enis.outilservice.service.OutilService;
import java.util.List;

@RestController
@RequestMapping("/outils")
@AllArgsConstructor
public class OutilController {

    private final OutilService service;

    @GetMapping
    public List<Outil> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Outil one(@PathVariable("id") Long id) { return service.findById(id); }

    @PostMapping
    public Outil create(@RequestBody Outil o) { return service.add(o); }

    @PutMapping("/{id}")
    public Outil update(@PathVariable("id") Long id, @RequestBody Outil o) {
        return service.update(id, o);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) { service.delete(id); }
}