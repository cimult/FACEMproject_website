package com.FACEM.FACEMProject.controller;

import com.FACEM.FACEMProject.entity.Role;
import com.FACEM.FACEMProject.entity.User;
import com.FACEM.FACEMProject.repository.RoleRepository;
import com.FACEM.FACEMProject.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Optional;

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

    @PostMapping("/admin/user")
    public String showUser(@RequestParam("id") Long id, Model model, RedirectAttributes redirectAttributes) {
        if (id == null) {
            redirectAttributes.addFlashAttribute("errorRole", "Aucun utilisateur sélectionné.");
            return "redirect:/admin/userAll";
        }
        try {
            var user = userRepository.findById(id).orElse(null);

            if (user == null) {
                redirectAttributes.addFlashAttribute("errorRole", "Cet utilisateur n'existe pas.");
                return "redirect:/admin/userAll";
            }

            model.addAttribute("userid", user);
            return "userID";

        } catch (Exception e) {
            redirectAttributes.addFlashAttribute("errorRole", "Une erreur technique est survenue.");
            return "redirect:/admin/userAll";
        }
    }
    @GetMapping("/admin/blog")
    public String blogAll(){
        return "blogAll";
    }
    @GetMapping("/admin/addBlog")
    public String addBlog(){
        return "addBlog";
    }
    @GetMapping("/admin/acmAll")
    public String acmAll(){
        return "acmAll";
    }
    @GetMapping("/admin/personel")
    public String personel(){
        return "personel";
    }
    @GetMapping("/admin/addArchive")
    public String addArchive(){
        return "addArchive";
    }

    @GetMapping("/admin/archiveAll")
    public String ArchiveAll(){
        return "archiveAll";
    }

}
