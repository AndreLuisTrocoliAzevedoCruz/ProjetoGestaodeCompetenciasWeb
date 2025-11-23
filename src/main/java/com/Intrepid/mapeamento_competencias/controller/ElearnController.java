package com.Intrepid.mapeamento_competencias.controller;

import com.Intrepid.mapeamento_competencias.entity.Curso;
import com.Intrepid.mapeamento_competencias.entity.ProgressoCurso;
import com.Intrepid.mapeamento_competencias.entity.Questao;
import com.Intrepid.mapeamento_competencias.service.CursoService;
import com.Intrepid.mapeamento_competencias.service.ElearnService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/elearn")
public class ElearnController {

    @Autowired
    private CursoService cursoService;

    @Autowired
    private ElearnService elearnService;

    // Listar cursos disponíveis - CORRIGIDO
    @GetMapping("/cursos")
    public ResponseEntity<List<Curso>> listarCursos() {
        try {
            List<Curso> cursos = cursoService.listarCursosAtivos();
            return ResponseEntity.ok(cursos);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    // Buscar curso específico
    @GetMapping("/cursos/{id}")
    public ResponseEntity<Curso> buscarCurso(@PathVariable Long id) {
        try {
            return cursoService.buscarCursoPorId(id)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    // Buscar questões do curso
    @GetMapping("/cursos/{id}/questoes")
    public ResponseEntity<List<Questao>> buscarQuestoes(@PathVariable Long id) {
        try {
            List<Questao> questoes = cursoService.buscarQuestoesDoCurso(id);
            return ResponseEntity.ok(questoes);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    // Iniciar um curso
    @PostMapping("/cursos/{cursoId}/iniciar")
    public ResponseEntity<ProgressoCurso> iniciarCurso(
            @PathVariable Long cursoId,
            @RequestParam Long colaboradorId) {
        try {
            ProgressoCurso progresso = elearnService.iniciarCurso(colaboradorId, cursoId);
            return ResponseEntity.ok(progresso);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Finalizar curso e calcular nota
    @PostMapping("/progresso/{progressoId}/finalizar")
    public ResponseEntity<ProgressoCurso> finalizarCurso(
            @PathVariable Long progressoId,
            @RequestBody Map<String, Object> request) {

        try {
            @SuppressWarnings("unchecked")
            Map<String, String> respostas = (Map<String, String>) request.get("respostas");
            int nota = (int) request.get("nota");

            ProgressoCurso progresso = elearnService.finalizarCurso(progressoId, nota, respostas);
            return ResponseEntity.ok(progresso);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Buscar progresso do colaborador
    @GetMapping("/colaborador/{colaboradorId}/progresso")
    public ResponseEntity<List<ProgressoCurso>> buscarProgresso(@PathVariable Long colaboradorId) {
        try {
            List<ProgressoCurso> progresso = elearnService.buscarProgressoDoColaborador(colaboradorId);
            return ResponseEntity.ok(progresso);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(null);
        }
    }

    // Verificar certificação
    @GetMapping("/colaborador/{colaboradorId}/certificado/{cursoId}")
    public ResponseEntity<Boolean> verificarCertificacao(
            @PathVariable Long colaboradorId,
            @PathVariable Long cursoId) {
        try {
            boolean certificado = elearnService.verificarCertificacao(colaboradorId, cursoId);
            return ResponseEntity.ok(certificado);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(false);
        }
    }

    // Endpoint de saúde da API
    @GetMapping("/health")
    public String health() {
        return "✅ E-Learn API funcionando!";
    }
}