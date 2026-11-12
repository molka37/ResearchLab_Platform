package com.example.demo.entity;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Entity
@DiscriminatorValue("ens")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @SuperBuilder
public class Enseignant extends Membre {

    private String grade;
    private String etablissement;
}