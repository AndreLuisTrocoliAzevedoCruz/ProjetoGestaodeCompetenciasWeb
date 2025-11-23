package com.Intrepid.mapeamento_competencias.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "questoes")
public class Questao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pergunta;
    private String opcaoA;
    private String opcaoB;
    private String opcaoC;
    private String opcaoD;
    private String respostaCorreta;

    @ManyToOne
    @JoinColumn(name = "curso_id")
    private Curso curso;

    // Construtores, Getters e Setters
    public Questao() {}

    public Questao(String pergunta, String opcaoA, String opcaoB, String opcaoC,
                   String opcaoD, String respostaCorreta, Curso curso) {
        this.pergunta = pergunta;
        this.opcaoA = opcaoA;
        this.opcaoB = opcaoB;
        this.opcaoC = opcaoC;
        this.opcaoD = opcaoD;
        this.respostaCorreta = respostaCorreta;
        this.curso = curso;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPergunta() { return pergunta; }
    public void setPergunta(String pergunta) { this.pergunta = pergunta; }

    public String getOpcaoA() { return opcaoA; }
    public void setOpcaoA(String opcaoA) { this.opcaoA = opcaoA; }

    public String getOpcaoB() { return opcaoB; }
    public void setOpcaoB(String opcaoB) { this.opcaoB = opcaoB; }

    public String getOpcaoC() { return opcaoC; }
    public void setOpcaoC(String opcaoC) { this.opcaoC = opcaoC; }

    public String getOpcaoD() { return opcaoD; }
    public void setOpcaoD(String opcaoD) { this.opcaoD = opcaoD; }

    public String getRespostaCorreta() { return respostaCorreta; }
    public void setRespostaCorreta(String respostaCorreta) { this.respostaCorreta = respostaCorreta; }

    public Curso getCurso() { return curso; }
    public void setCurso(Curso curso) { this.curso = curso; }
}