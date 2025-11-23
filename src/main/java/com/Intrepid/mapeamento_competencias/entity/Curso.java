package com.Intrepid.mapeamento_competencias.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "cursos")
public class Curso {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;
    private String descricao;
    private String competenciaRelacionada;
    private String nivelRequerido;
    private String nivelConcedido;
    private int duracaoMinutos;
    private String urlImagem;
    private boolean ativo;

    @OneToMany(mappedBy = "curso", cascade = CascadeType.ALL)
    private List<Questao> questao;

    // Construtores, Getters e Setters
    public Curso() {}

    public Curso(String titulo, String descricao, String competenciaRelacionada,
                 String nivelRequerido, String nivelConcedido, int duracaoMinutos, String urlImagem) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.competenciaRelacionada = competenciaRelacionada;
        this.nivelRequerido = nivelRequerido;
        this.nivelConcedido = nivelConcedido;
        this.duracaoMinutos = duracaoMinutos;
        this.urlImagem = urlImagem;
        this.ativo = true;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public String getCompetenciaRelacionada() { return competenciaRelacionada; }
    public void setCompetenciaRelacionada(String competenciaRelacionada) { this.competenciaRelacionada = competenciaRelacionada; }

    public String getNivelRequerido() { return nivelRequerido; }
    public void setNivelRequerido(String nivelRequerido) { this.nivelRequerido = nivelRequerido; }

    public String getNivelConcedido() { return nivelConcedido; }
    public void setNivelConcedido(String nivelConcedido) { this.nivelConcedido = nivelConcedido; }

    public int getDuracaoMinutos() { return duracaoMinutos; }
    public void setDuracaoMinutos(int duracaoMinutos) { this.duracaoMinutos = duracaoMinutos; }

    public String getUrlImagem() { return urlImagem; }
    public void setUrlImagem(String urlImagem) { this.urlImagem = urlImagem; }

    public boolean isAtivo() { return ativo; }
    public void setAtivo(boolean ativo) { this.ativo = ativo; }

    public List<Questao> getQuestoes() { return questao; }
    public void setQuestoes(List<Questao> questao) { this.questao = questao; }
}