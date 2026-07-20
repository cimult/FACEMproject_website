package com.FACEM.FACEMProject.controller;

import com.FACEM.FACEMProject.service.ArticleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ArticleApiController {
    @Autowired
    private ArticleService articleService;

    @GetMapping("/articles")
    public List<Map<String, Object>> getArticles() {
        return articleService.findAll().stream()
                .map(articleService::toDto)
                .toList();
    }

    @GetMapping("/articles/{slug}")
    public ResponseEntity<Map<String, Object>> getArticle(@PathVariable String slug) {
        var article = articleService.findBySlug(slug);
        if (article == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(articleService.toDto(article));
    }
}
