package com.Intrepid.mapeamento_competencias.controller;

import com.Intrepid.mapeamento_competencias.entity.Curso;
import com.Intrepid.mapeamento_competencias.service.CursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cursos")
public class CursoController {

    @Autowired
    private CursoService cursoService;

    @GetMapping
    public List<Curso> listarCursos() {
        return cursoService.listarCursosAtivos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Curso> buscarCurso(@PathVariable Long id) {
        return cursoService.buscarCursoPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Endpoint de teste
    @GetMapping("/teste")
    public String teste() {
        return "✅ API de Cursos funcionando!";
    }
}