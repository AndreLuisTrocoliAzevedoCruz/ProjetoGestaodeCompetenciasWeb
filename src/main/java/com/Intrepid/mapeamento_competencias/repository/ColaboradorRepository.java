package com.Intrepid.mapeamento_competencias.repository;

import com.Intrepid.mapeamento_competencias.entity.Colaborador;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ColaboradorRepository extends JpaRepository<Colaborador, Long> {

    // NOVA CONSULTA: Buscar usuário único
    Optional<Colaborador> findByUsuario(String usuario);

    // CONSULTA EXISTENTE (precisa ser implementada)
    @Query("SELECT MAX(c.id) FROM Colaborador c")
    Optional<Long> findMaxId();

    // NOVA CONSULTA: Listar apenas ativos
    @Query("SELECT c FROM Colaborador c WHERE c.ativo = true")
    List<Colaborador> findByAtivoTrue();
}