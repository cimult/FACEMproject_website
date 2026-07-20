package com.FACEM.FACEMProject.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "club_events")
@Data
public class ClubEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String place;

    @Column(name = "description", columnDefinition = "TEXT")
    private String desc;

    @Column(name = "event_when")
    private String when;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "club_id", nullable = false)
    private Club club;
}
