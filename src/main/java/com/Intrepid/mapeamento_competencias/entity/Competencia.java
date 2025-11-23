package com.Intrepid.mapeamento_competencias.entity;

public class Competencia {
    private String tipo;
    private String nivel;

    // Construtores
    public Competencia() {}

    public Competencia(String tipo, String nivel) {
        this.tipo = tipo;
        this.nivel = nivel;
    }

    // Getters e Setters
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }

    public String getNivel() { return nivel; }
    public void setNivel(String nivel) { this.nivel = nivel; }

    @Override
    public String toString() {
        return "Competencia{" +
                "tipo='" + tipo + '\'' +
                ", nivel='" + nivel + '\'' +
                '}';
    }
}