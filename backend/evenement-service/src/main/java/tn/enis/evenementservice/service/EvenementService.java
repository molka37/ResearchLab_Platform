package tn.enis.evenementservice.service;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tn.enis.evenementservice.dao.EvenementDao;
import tn.enis.evenementservice.entity.Evenement;
import java.util.Date;
import java.util.List;

@Service
@AllArgsConstructor
public class EvenementService {

    private final EvenementDao dao;

    public List<Evenement> findAll() { return dao.findAll(); }

    public Evenement findById(Long id) {
        return dao.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Evenement introuvable : " + id));
    }

    public List<Evenement> findUpcoming() { return dao.findByDateAfterOrderByDateAsc(new Date()); }

    public Evenement add(Evenement e) { return dao.save(e); }

    public Evenement update(Long id, Evenement e) {
        findById(id);
        e.setId(id);
        return dao.save(e);
    }

    public void delete(Long id) {
        findById(id);
        dao.deleteById(id);
    }
}