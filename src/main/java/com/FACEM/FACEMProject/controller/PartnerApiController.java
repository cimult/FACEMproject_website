package com.FACEM.FACEMProject.controller;

import com.FACEM.FACEMProject.service.PartnerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PartnerApiController {
    @Autowired
    private PartnerService partnerService;

    @GetMapping("/partners")
    public List<Map<String, Object>> getPartners() {
        return partnerService.findAll().stream()
                .map(partnerService::toDto)
                .toList();
    }
}
