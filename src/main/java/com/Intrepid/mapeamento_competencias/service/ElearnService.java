package com.Intrepid.mapeamento_competencias.service;

import com.Intrepid.mapeamento_competencias.entity.*;
import com.Intrepid.mapeamento_competencias.repository.ColaboradorRepository;
import com.Intrepid.mapeamento_competencias.repository.ProgressoCursoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ElearnService {

    @Autowired
    private ProgressoCursoRepository progressoCursoRepository;

    @Autowired
    private ColaboradorRepository colaboradorRepository;

    @Autowired
    private CursoService cursoService;

    @Transactional
    public ProgressoCurso iniciarCurso(Long colaboradorId, Long cursoId) {
        Optional<Colaborador> colaboradorOpt = colaboradorRepository.findById(colaboradorId);
        Optional<Curso> cursoOpt = cursoService.buscarCursoPorId(cursoId);

        if (colaboradorOpt.isPresent() && cursoOpt.isPresent()) {
            // Verifica se já existe progresso
            Optional<ProgressoCurso> progressoExistente =
                    progressoCursoRepository.findByColaboradorIdAndCursoId(colaboradorId, cursoId);

            if (progressoExistente.isPresent()) {
                return progressoExistente.get();
            }

            // Cria novo progresso
            ProgressoCurso progresso = new ProgressoCurso(colaboradorOpt.get(), cursoOpt.get());
            return progressoCursoRepository.save(progresso);
        }
        throw new RuntimeException("Colaborador ou curso não encontrado");
    }

    @Transactional
    public ProgressoCurso finalizarCurso(Long progressoId, int nota, Map<String, String> respostas) {
        Optional<ProgressoCurso> progressoOpt = progressoCursoRepository.findById(progressoId);

        if (progressoOpt.isPresent()) {
            ProgressoCurso progresso = progressoOpt.get();

            // Verifica se a nota é suficiente para aprovação (mínimo 70%)
            int totalQuestoes = cursoService.buscarQuestoesDoCurso(progresso.getCurso().getId()).size();
            int notaMinima = (int) Math.ceil(totalQuestoes * 0.7);

            if (nota >= notaMinima) {
                progresso.setConcluido(true);
                progresso.setNota(nota);
                progresso.setDataConclusao(LocalDateTime.now());

                // Adiciona competência ao colaborador
                adicionarCompetenciaAoColaborador(progresso.getColaborador(), progresso.getCurso());
            } else {
                progresso.setConcluido(false);
                progresso.setNota(nota);
            }

            return progressoCursoRepository.save(progresso);
        }
        throw new RuntimeException("Progresso não encontrado");
    }

    private void adicionarCompetenciaAoColaborador(Colaborador colaborador, Curso curso) {
        List<Competencia> competencias = colaborador.getCompetencias();

        // Verifica se já tem a competência
        boolean competenciaExistente = competencias.stream()
                .anyMatch(comp -> comp.getTipo().equalsIgnoreCase(curso.getCompetenciaRelacionada()));

        if (!competenciaExistente) {
            // Adiciona nova competência
            Competencia novaCompetencia = new Competencia(
                    curso.getCompetenciaRelacionada(),
                    curso.getNivelConcedido()
            );
            competencias.add(novaCompetencia);
            colaborador.setCompetencias(competencias);
            colaboradorRepository.save(colaborador);
        }
    }

    public List<ProgressoCurso> buscarProgressoDoColaborador(Long colaboradorId) {
        return progressoCursoRepository.findByColaboradorId(colaboradorId);
    }

    public Optional<ProgressoCurso> buscarProgressoPorId(Long progressoId) {
        return progressoCursoRepository.findById(progressoId);
    }

    public boolean verificarCertificacao(Long colaboradorId, Long cursoId) {
        return progressoCursoRepository.existsByColaboradorIdAndCursoIdAndConcluidoTrue(colaboradorId, cursoId);
    }
}