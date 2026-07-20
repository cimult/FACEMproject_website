package com.FACEM.FACEMProject.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "club_projects")
@Data
public class ClubProject {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String desc;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "club_id", nullable = false)
    private Club club;
}
