package com.FACEM.FACEMProject.service;

import com.FACEM.FACEMProject.entity.Role;
import com.FACEM.FACEMProject.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class RoleService {
    @Autowired
    private RoleRepository roleRepository;
    public void saveRole(Role role){
        roleRepository.save(role);
    }
}
