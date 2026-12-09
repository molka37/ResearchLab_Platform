package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@AllArgsConstructor
@NoArgsConstructor
public class Membre_Evenement {

    @EmbeddedId
    private Membre_Evt_Id id;

    @ManyToOne
    @MapsId("membre_id")
    private Membre membre;
}