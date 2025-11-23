package com.Intrepid.mapeamento_competencias.service;

import com.Intrepid.mapeamento_competencias.entity.Curso;
import com.Intrepid.mapeamento_competencias.entity.Questao;
import com.Intrepid.mapeamento_competencias.repository.CursoRepository;
import com.Intrepid.mapeamento_competencias.repository.QuestaoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CursoService {

    @Autowired
    private CursoRepository cursoRepository;

    @Autowired
    private QuestaoRepository questaoRepository;

    public List<Curso> listarCursosAtivos() {
        return cursoRepository.findByAtivoTrue();
    }

    public List<Curso> listarCursosPorCompetencia(String competencia) {
        return cursoRepository.findByCompetenciaRelacionadaAndAtivoTrue(competencia);
    }

    public Optional<Curso> buscarCursoPorId(Long id) {
        return cursoRepository.findById(id);
    }

    public List<Questao> buscarQuestoesDoCurso(Long cursoId) {
        return questaoRepository.findByCursoId(cursoId);
    }

    public Curso salvarCurso(Curso curso) {
        return cursoRepository.save(curso);
    }

    public Questao salvarQuestao(Questao questao) {
        return questaoRepository.save(questao);
    }
}