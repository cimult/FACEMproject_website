package com.FACEM.FACEMProject.controller;

import com.FACEM.FACEMProject.service.ClubService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ClubApiController {
    @Autowired
    private ClubService clubService;

    @GetMapping("/clubs")
    public List<Map<String, Object>> getClubs() {
        return clubService.findAll().stream()
                .map(clubService::toDto)
                .toList();
    }

    @GetMapping("/clubs/{slug}")
    public ResponseEntity<Map<String, Object>> getClub(@PathVariable String slug) {
        var club = clubService.findBySlug(slug);
        if (club == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(clubService.toDto(club));
    }
}
