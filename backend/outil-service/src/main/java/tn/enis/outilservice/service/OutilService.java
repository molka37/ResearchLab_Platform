package tn.enis.outilservice.service;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tn.enis.outilservice.dao.OutilDao;
import tn.enis.outilservice.entity.Outil;

import java.util.List;

@Service
@AllArgsConstructor
public class OutilService {

    private final OutilDao dao;

    public List<Outil> findAll() {
        return dao.findAll();
    }

    public Outil findById(Long id) {
        return dao.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "Outil introuvable : " + id));
    }

    public Outil add(Outil o) {
        return dao.save(o);
    }

    public Outil update(Long id, Outil o) {
        findById(id);
        o.setId(id);
        return dao.save(o);
    }

    public void delete(Long id) {
        findById(id);
        dao.deleteById(id);
    }
}