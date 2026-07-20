package com.FACEM.FACEMProject.service;

import com.FACEM.FACEMProject.entity.Club;
import com.FACEM.FACEMProject.repository.ClubRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ClubService {
    @Autowired
    private ClubRepository clubRepository;

    public List<Club> findAll() {
        return clubRepository.findAll();
    }

    public Club findBySlug(String slug) {
        return clubRepository.findBySlug(slug).orElse(null);
    }

    public Map<String, Object> toDto(Club club) {
        Map<String, Object> map = new java.util.LinkedHashMap<>();
        map.put("id", club.getSlug());
        map.put("name", club.getName());
        map.put("category", club.getCategory());
        map.put("tag", club.getTag());
        map.put("gradient", List.of(club.getGradientA(), club.getGradientB()));
        map.put("summary", club.getSummary());
        map.put("description", club.getDescription());
        map.put("members", club.getMembers());
        map.put("founded", club.getFounded());
        map.put("tags", club.getTags());
        map.put("meetings", club.getMeetings());
        map.put("projects", club.getProjects().stream().map(p -> {
            Map<String, Object> m = new java.util.LinkedHashMap<>();
            m.put("name", p.getName());
            m.put("desc", p.getDesc());
            return m;
        }).collect(Collectors.toList()));
        map.put("timeline", club.getTimeline().stream().map(e -> {
            Map<String, Object> m = new java.util.LinkedHashMap<>();
            m.put("title", e.getTitle());
            m.put("place", e.getPlace());
            m.put("desc", e.getDesc());
            m.put("when", e.getWhen());
            return m;
        }).collect(Collectors.toList()));
        return map;
    }

    public void save(Club club) {
        clubRepository.save(club);
    }
}
