package com.Intrepid.mapeamento_competencias.repository;

import com.Intrepid.mapeamento_competencias.entity.Questao;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestaoRepository extends JpaRepository<Questao, Long> {
    List<Questao> findByCursoId(Long cursoId);
}