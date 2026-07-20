package com.FACEM.FACEMProject.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "articles")
@Data
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String title;

    private String category;

    @Column(name = "excerpt", columnDefinition = "TEXT")
    private String excerpt;

    private String author;
    private String date;
    private String readTime;

    @Column(length = 10)
    private String gradientA;
    @Column(length = 10)
    private String gradientB;

    private Boolean spotlight = false;

    @ElementCollection
    @CollectionTable(name = "article_content", joinColumns = @JoinColumn(name = "article_id"))
    @Column(name = "paragraph", columnDefinition = "TEXT")
    private List<String> content = new ArrayList<>();
}
