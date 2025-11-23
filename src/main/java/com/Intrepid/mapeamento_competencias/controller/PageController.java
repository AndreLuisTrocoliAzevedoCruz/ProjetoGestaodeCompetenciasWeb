package com.Intrepid.mapeamento_competencias.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    @GetMapping("/")
    public String home() {
        return "forward:/html/index.html";
    }

    @GetMapping("/paineladministrador")
    public String painelAdmin() {
        return "forward:/html/PainelAdministrador.html";
    }

    @GetMapping("/login-funcionario")
    public String loginFuncionario() {
        return "forward:/html/login-funcionario.html";
    }

    @GetMapping("/portal-funcionario")
    public String portalFuncionario() {
        return "forward:/html/portal-funcionario.html";
    }

    @GetMapping("/analise")
    public String analise() {
        return "forward:/html/analise.html";
    }

    @GetMapping("/elearn")
    public String elearn() {
        return "forward:/html/elearn.html";
    }

    // NOVO ENDPOINT PARA O PORTAL DE COMUNICAÇÃO
    @GetMapping("/portal-comunicacao")
    public String portalComunicacao() {
        return "forward:/html/portal-comunicacao.html";
    }
}