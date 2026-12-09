package tn.enis.evenementservice.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import tn.enis.evenementservice.entity.Evenement;
import java.util.Date;
import java.util.List;

public interface EvenementDao extends JpaRepository<Evenement, Long> {
    List<Evenement> findByDateAfterOrderByDateAsc(Date date);
}