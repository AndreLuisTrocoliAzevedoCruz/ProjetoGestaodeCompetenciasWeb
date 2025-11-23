package com.Intrepid.mapeamento_competencias.entity;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "colaboradores")
public class Colaborador {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private int idade;
    private double salario;

    @Column(columnDefinition = "TEXT")
    private String competenciasJson;

    // NOVOS CAMPOS
    private String setor;
    private String localTrabalho;

    // CAMPOS DE LOGIN
    private String usuario;
    private String senha;
    private boolean ativo = true;

    // Construtores
    public Colaborador() {}

    public Colaborador(String nome, int idade, double salario, String setor, String localTrabalho) {
        this.nome = nome;
        this.idade = idade;
        this.salario = salario;
        this.setor = setor;
        this.localTrabalho = localTrabalho;
        this.ativo = true;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public int getIdade() { return idade; }
    public void setIdade(int idade) { this.idade = idade; }

    public double getSalario() { return salario; }
    public void setSalario(double salario) { this.salario = salario; }

    public String getCompetenciasJson() { return competenciasJson; }
    public void setCompetenciasJson(String competenciasJson) { this.competenciasJson = competenciasJson; }

    // NOVOS GETTERS/SETTERS
    public String getSetor() { return setor; }
    public void setSetor(String setor) { this.setor = setor; }

    public String getLocalTrabalho() { return localTrabalho; }
    public void setLocalTrabalho(String localTrabalho) { this.localTrabalho = localTrabalho; }

    // GETTERS/SETTERS DE LOGIN
    public String getUsuario() { return usuario; }
    public void setUsuario(String usuario) { this.usuario = usuario; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }

    public boolean isAtivo() { return ativo; }
    public void setAtivo(boolean ativo) { this.ativo = ativo; }

    // Métodos JSON para competências
    public List<Competencia> getCompetencias() {
        if (competenciasJson == null) return new ArrayList<>();
        try {
            ObjectMapper mapper = new ObjectMapper();
            return mapper.readValue(competenciasJson,
                    mapper.getTypeFactory().constructCollectionType(List.class, Competencia.class));


        } catch (Exception e) {
            return new ArrayList<>();
        }
    }

    public void setCompetencias(List<Competencia> competencias) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            this.competenciasJson = mapper.writeValueAsString(competencias);
        } catch (Exception e) {
            this.competenciasJson = "[]";
        }
    }
}