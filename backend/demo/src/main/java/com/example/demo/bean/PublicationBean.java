package com.example.demo.bean;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PublicationBean {
    private Long id;
    private String type;
    private String titre;
    private String lien;
    private Date date;
    private String sourcepdf;
}