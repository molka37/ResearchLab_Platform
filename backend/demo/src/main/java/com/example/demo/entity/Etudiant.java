package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.util.Date;

@Entity
@DiscriminatorValue("etd")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @SuperBuilder
public class Etudiant extends Membre {

    @Temporal(TemporalType.DATE)
    private Date dateInscription;
    private String sujet;
    private String diplome;

    @ManyToOne
    private Enseignant encadrant;
}