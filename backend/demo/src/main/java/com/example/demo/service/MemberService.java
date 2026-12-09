package com.example.demo.service;

import com.example.demo.bean.EvenementBean;
import com.example.demo.bean.OutilBean;
import com.example.demo.bean.PublicationBean;
import com.example.demo.dao.EtudiantDao;
import com.example.demo.dao.MemberDao;
import com.example.demo.dao.MembreEvtRepository;
import com.example.demo.dao.MembreOutilRepository;
import com.example.demo.dao.MembrePubRepository;
import com.example.demo.entity.*;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.proxy.EvenementProxyService;
import com.example.demo.proxy.OutilProxyService;
import com.example.demo.proxy.PublicationProxyService;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@AllArgsConstructor
public class MemberService {

    private final MemberDao memberDao;
    private final EtudiantDao etudiantDao;
    private final MembrePubRepository membrepubrepository;
    private final MembreOutilRepository membreoutilrepository;
    private final MembreEvtRepository membreevtrepository;
    private final PublicationProxyService proxy;
    private final OutilProxyService outilproxy;
    private final EvenementProxyService evenementproxy;

    public List<Membre> findAll() {
        return memberDao.findAll();
    }

    public Membre findById(Long id) {
        return memberDao.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Membre introuvable : " + id));
    }

    public Membre findByCin(String cin) {
        Membre m = memberDao.findByCin(cin);
        if (m == null) throw new ResourceNotFoundException("Membre introuvable (cin) : " + cin);
        return m;
    }

    public Membre findByEmail(String email) {
        return memberDao.findByEmail(email);
    }

    public List<Membre> findByNom(String nom) {
        return memberDao.findByNom(nom);
    }

    @Transactional
    public void delete(Long id) {
        Membre m = findById(id);
        if (m instanceof Enseignant) {
            etudiantDao.findByEncadrantId(id).forEach(e -> e.setEncadrant(null));
        }
        supprimerLiens(id);
        memberDao.delete(m);
    }

    /** Supprime les lignes des tables d'association d'un membre (clés étrangères). */
    public void supprimerLiens(Long idMembre) {
        membrepubrepository.deleteAll(membrepubrepository.findpubId(idMembre));
        membreoutilrepository.deleteAll(membreoutilrepository.findoutilId(idMembre));
        membreevtrepository.deleteAll(membreevtrepository.findevtId(idMembre));
    }

    public List<Membre> findAllById(List<Long> ids) {
        return memberDao.findAllById(ids);
    }

    // ===== Publications =====

    public void affecterauteurTopublication(Long idauteur, Long idpub) {
        Membre mbr = findById(idauteur);
        if (proxy.findPublicationById(idpub) == null) {
            throw new ResourceNotFoundException(
                    "Publication introuvable ou publication-service indisponible : " + idpub);
        }
        Membre_Publication mbs = new Membre_Publication();
        mbs.setAuteur(mbr);
        mbs.setId(new Membre_Pub_Id(idpub, idauteur));
        membrepubrepository.save(mbs);
    }

    public List<PublicationBean> findPublicationparauteur(Long idauteur) {
        List<PublicationBean> pubs = new ArrayList<>();
        membrepubrepository.findpubId(idauteur).forEach(s -> {
            PublicationBean p = proxy.findPublicationById(s.getId().getPublication_id());
            if (p != null) pubs.add(p);
        });
        return pubs;
    }

    // ===== Outils =====

    public void affecterMembreToOutil(Long idmembre, Long idoutil) {
        Membre mbr = findById(idmembre);
        if (outilproxy.findOutilById(idoutil) == null) {
            throw new ResourceNotFoundException(
                    "Outil introuvable ou outil-service indisponible : " + idoutil);
        }
        Membre_Outil mo = new Membre_Outil();
        mo.setMembre(mbr);
        mo.setId(new Membre_Outil_Id(idoutil, idmembre));
        membreoutilrepository.save(mo);
    }

    public List<OutilBean> findOutilparmembre(Long idmembre) {
        List<OutilBean> outils = new ArrayList<>();
        membreoutilrepository.findoutilId(idmembre).forEach(s -> {
            OutilBean o = outilproxy.findOutilById(s.getId().getOutil_id());
            if (o != null) outils.add(o);
        });
        return outils;
    }

    // ===== Événements =====

    public void affecterMembreToEvenement(Long idmembre, Long idevt) {
        Membre mbr = findById(idmembre);
        if (evenementproxy.findEvenementById(idevt) == null) {
            throw new ResourceNotFoundException(
                    "Événement introuvable ou evenement-service indisponible : " + idevt);
        }
        Membre_Evenement me = new Membre_Evenement();
        me.setMembre(mbr);
        me.setId(new Membre_Evt_Id(idevt, idmembre));
        membreevtrepository.save(me);
    }

    public List<EvenementBean> findEvenementparmembre(Long idmembre) {
        List<EvenementBean> evts = new ArrayList<>();
        membreevtrepository.findevtId(idmembre).forEach(s -> {
            EvenementBean e = evenementproxy.findEvenementById(s.getId().getEvenement_id());
            if (e != null) evts.add(e);
        });
        return evts;
    }
}