package tn.enis.publicationservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Publication {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;
    private String titre;
    private String lien;

    @Temporal(TemporalType.DATE)
    private Date date;

    private String sourcepdf;
}