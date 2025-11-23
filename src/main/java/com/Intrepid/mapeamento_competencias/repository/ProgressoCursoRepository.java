package com.Intrepid.mapeamento_competencias.repository;

import com.Intrepid.mapeamento_competencias.entity.ProgressoCurso;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ProgressoCursoRepository extends JpaRepository<ProgressoCurso, Long> {
    List<ProgressoCurso> findByColaboradorId(Long colaboradorId);
    Optional<ProgressoCurso> findByColaboradorIdAndCursoId(Long colaboradorId, Long cursoId);
    boolean existsByColaboradorIdAndCursoIdAndConcluidoTrue(Long colaboradorId, Long cursoId);
}