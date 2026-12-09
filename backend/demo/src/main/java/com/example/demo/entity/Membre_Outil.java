package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
public class Membre_Outil {

    @EmbeddedId
    private Membre_Outil_Id id;

    @ManyToOne
    @MapsId("membre_id")
    private Membre membre;
}