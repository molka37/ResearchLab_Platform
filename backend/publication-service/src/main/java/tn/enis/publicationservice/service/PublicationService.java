package tn.enis.publicationservice.service;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tn.enis.publicationservice.dao.PublicationDao;
import tn.enis.publicationservice.entity.Publication;
import java.util.List;

@Service
@AllArgsConstructor
public class PublicationService {

    private final PublicationDao dao;

    public List<Publication> findAll() { return dao.findAll(); }

    public Publication findById(Long id) {
        return dao.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Publication introuvable : " + id));
    }

    public List<Publication> findByType(String type) { return dao.findByType(type); }
    public List<Publication> findByAnnee(int annee)  { return dao.findByAnnee(annee); }

    public Publication add(Publication p) { return dao.save(p); }

    public Publication update(Long id, Publication p) {
        findById(id);
        p.setId(id);
        return dao.save(p);
    }

    public void delete(Long id) {
        findById(id);
        dao.deleteById(id);
    }
}