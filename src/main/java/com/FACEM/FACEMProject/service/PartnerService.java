package com.FACEM.FACEMProject.service;

import com.FACEM.FACEMProject.entity.Partner;
import com.FACEM.FACEMProject.repository.PartnerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PartnerService {
    @Autowired
    private PartnerRepository partnerRepository;

    public List<Partner> findAll() {
        return partnerRepository.findAll();
    }

    public Map<String, Object> toDto(Partner partner) {
        Map<String, Object> map = new LinkedHashMap<>();
        map.put("name", partner.getName());
        map.put("type", partner.getType());
        map.put("desc", partner.getDesc());
        return map;
    }

    public void save(Partner partner) {
        partnerRepository.save(partner);
    }
}
