package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
public class Membre_Publication {

    @EmbeddedId
    private Membre_Pub_Id id;

    @ManyToOne
    @MapsId("auteur_id")
    private Membre auteur;
}