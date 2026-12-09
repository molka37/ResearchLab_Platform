package com.example.demo.entity;

import com.example.demo.bean.EvenementBean;
import com.example.demo.bean.OutilBean;
import com.example.demo.bean.PublicationBean;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.io.Serializable;
import java.util.Collection;
import java.util.Date;

@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "type_mbr", discriminatorType = DiscriminatorType.STRING, length = 3)
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor @SuperBuilder
public abstract class Membre implements Serializable {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String cin;
    private String nom;
    private String prenom;

    @Temporal(TemporalType.DATE)
    private Date dateNaissance;

    @Lob
    private byte[] photo;
    private String cv;

    @Column(unique = true)
    private String email;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    // Non persistants : remplis à la demande via Feign (endpoint fullmember)
    @Transient
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Collection<PublicationBean> pubs;

    @Transient
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Collection<OutilBean> outils;

    @Transient
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Collection<EvenementBean> evenements;
}