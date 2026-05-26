package com.FACEM.FACEMProject.controller;


import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class LoginController {
    @GetMapping("/admin")
    public String loginPage(@RequestParam(value = "error",required = false) String error, Model model){
        if(error!=null){
            model.addAttribute("errorMessage","Identifiants incorrects. Veuillez réessayer.");
        }
        return "login";
    }
}
