package com.FACEM.FACEMProject.repository;

import com.FACEM.FACEMProject.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoleRepository extends JpaRepository <Role,Long> {
}
