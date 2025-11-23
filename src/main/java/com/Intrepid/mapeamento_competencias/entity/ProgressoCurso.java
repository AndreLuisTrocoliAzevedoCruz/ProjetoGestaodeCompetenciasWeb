package com.Intrepid.mapeamento_competencias.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "progresso_cursos")
public class ProgressoCurso {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "colaborador_id")
    private Colaborador colaborador;

    @ManyToOne
    @JoinColumn(name = "curso_id")
    private Curso curso;

    private boolean concluido;
    private int nota;
    private LocalDateTime dataInicio;
    private LocalDateTime dataConclusao;

    // Construtores, Getters e Setters
    public ProgressoCurso() {}

    public ProgressoCurso(Colaborador colaborador, Curso curso) {
        this.colaborador = colaborador;
        this.curso = curso;
        this.concluido = false;
        this.dataInicio = LocalDateTime.now();
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Colaborador getColaborador() { return colaborador; }
    public void setColaborador(Colaborador colaborador) { this.colaborador = colaborador; }

    public Curso getCurso() { return curso; }
    public void setCurso(Curso curso) { this.curso = curso; }

    public boolean isConcluido() { return concluido; }
    public void setConcluido(boolean concluido) { this.concluido = concluido; }

    public int getNota() { return nota; }
    public void setNota(int nota) { this.nota = nota; }

    public LocalDateTime getDataInicio() { return dataInicio; }
    public void setDataInicio(LocalDateTime dataInicio) { this.dataInicio = dataInicio; }

    public LocalDateTime getDataConclusao() { return dataConclusao; }
    public void setDataConclusao(LocalDateTime dataConclusao) { this.dataConclusao = dataConclusao; }
}