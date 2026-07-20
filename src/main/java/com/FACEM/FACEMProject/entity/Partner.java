package com.FACEM.FACEMProject.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "partners")
@Data
public class Partner {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String type;

    @Column(name = "description", columnDefinition = "TEXT")
    private String desc;
}
