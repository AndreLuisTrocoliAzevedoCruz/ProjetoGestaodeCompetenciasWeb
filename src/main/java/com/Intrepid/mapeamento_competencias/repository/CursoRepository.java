package com.Intrepid.mapeamento_competencias.repository;

import com.Intrepid.mapeamento_competencias.entity.Curso;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CursoRepository extends JpaRepository<Curso, Long> {
    List<Curso> findByAtivoTrue();
    List<Curso> findByCompetenciaRelacionadaAndAtivoTrue(String competencia);
}