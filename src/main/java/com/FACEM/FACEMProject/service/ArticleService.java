package com.FACEM.FACEMProject.service;

import com.FACEM.FACEMProject.entity.Article;
import com.FACEM.FACEMProject.repository.ArticleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ArticleService {
    @Autowired
    private ArticleRepository articleRepository;

    public List<Article> findAll() {
        return articleRepository.findAll();
    }

    public Article findBySlug(String slug) {
        return articleRepository.findBySlug(slug).orElse(null);
    }

    public Map<String, Object> toDto(Article article) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("id", article.getSlug());
        map.put("title", article.getTitle());
        map.put("category", article.getCategory());
        map.put("excerpt", article.getExcerpt());
        map.put("author", article.getAuthor());
        map.put("date", article.getDate());
        map.put("readTime", article.getReadTime());
        map.put("gradient", List.of(article.getGradientA(), article.getGradientB()));
        map.put("spotlight", article.getSpotlight());
        map.put("content", article.getContent());
        return map;
    }

    public void save(Article article) {
        articleRepository.save(article);
    }
}
