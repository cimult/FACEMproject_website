package com.FACEM.FACEMProject.controller;

import com.FACEM.FACEMProject.entity.Role;
import com.FACEM.FACEMProject.entity.User;
import com.FACEM.FACEMProject.repository.RoleRepository;
import com.FACEM.FACEMProject.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class AdminController {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private RoleRepository roleRepository;
    @GetMapping("/admin/dashboard")
    public String adminPage(){
        return "adminPage";
    }

    @GetMapping("/admin/config")
    public String adminRole(Model model){
        model.addAttribute("user",new User());
        model.addAttribute("roles",roleRepository.findAll());
        return "adminRole";
    }

    @PostMapping("/admin/saveRole")
    public String saveRole(@ModelAttribute("role") Role role, RedirectAttributes redirectAttributes){
        try {
            roleRepository.save(role);
            redirectAttributes.addFlashAttribute("successRole", "Le rôle a été enregistré avec succès !");
        }catch (Exception e){
            redirectAttributes.addFlashAttribute("errorRole", "Une erreur est survenue lors de l'enregistrement du rôle.");
        }
        return "redirect:/admin/config";
    }
    @GetMapping("/admin/userAll")
    public String userAll(Model model){
        model.addAttribute("users",userRepository.findAll());
        return "userAll";
    }
}
