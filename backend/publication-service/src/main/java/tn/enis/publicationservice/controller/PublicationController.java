package tn.enis.publicationservice.controller;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import tn.enis.publicationservice.entity.Publication;
import tn.enis.publicationservice.service.PublicationService;
import java.util.List;

@RestController
@RequestMapping("/publications")
@AllArgsConstructor
public class PublicationController {

    private final PublicationService service;

    @GetMapping
    public List<Publication> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Publication one(@PathVariable("id") Long id) { return service.findById(id); }

    @GetMapping("/search/type")
    public List<Publication> byType(@RequestParam("type") String type) { return service.findByType(type); }

    @GetMapping("/search/annee")
    public List<Publication> byAnnee(@RequestParam("annee") int annee) { return service.findByAnnee(annee); }

    @PostMapping
    public Publication create(@RequestBody Publication p) { return service.add(p); }

    @PutMapping("/{id}")
    public Publication update(@PathVariable("id") Long id, @RequestBody Publication p) {
        return service.update(id, p);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) { service.delete(id); }
}