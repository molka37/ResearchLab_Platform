package tn.enis.publicationservice.dao;

import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import tn.enis.publicationservice.entity.Publication;
import java.util.List;

public interface PublicationDao extends JpaRepository<Publication, Long> {
    List<Publication> findByType(String type);

    @Query("select p from Publication p where year(p.date) = :annee")
    List<Publication> findByAnnee(@Param("annee") int annee);
}