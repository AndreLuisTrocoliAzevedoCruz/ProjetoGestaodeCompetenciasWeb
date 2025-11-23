package com.Intrepid.mapeamento_competencias.service;

import com.Intrepid.mapeamento_competencias.dto.AlterarSenhaRequest;
import com.Intrepid.mapeamento_competencias.entity.Colaborador;
import com.Intrepid.mapeamento_competencias.repository.ColaboradorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class ColaboradorService {

    @Autowired
    private ColaboradorRepository colaboradorRepository;

    // LISTA DE SETORES PRÉ-DEFINIDOS
    private static final String[] SETORES_PREDEFINIDOS = {
            "Marketing", "TI", "RH", "Vendas", "Produção",
            "Logística", "Design", "Administrativo", "Financeiro",
            "Atendimento", "Operações", "Qualidade", "Outro"
    };

    public String[] getSetoresPredefinidos() {
        return SETORES_PREDEFINIDOS;
    }

    public Colaborador salvar(Colaborador colaborador) {
        // Gera credenciais apenas para novos colaboradores (sem ID)
        if (colaborador.getId() == null) {
            String usuario = gerarUsuarioUnico();
            String senha = gerarSenha(5); // 5 dígitos

            colaborador.setUsuario(usuario);
            colaborador.setSenha(senha);
            colaborador.setAtivo(true);
        }
        return colaboradorRepository.save(colaborador);
    }

    public List<Colaborador> listarTodos() {
        return colaboradorRepository.findAll();
    }

    public Optional<Colaborador> buscarPorId(Long id) {
        return colaboradorRepository.findById(id);
    }

    public Optional<Colaborador> atualizar(Long id, Colaborador atualizado) {
        return colaboradorRepository.findById(id)
                .map(existente -> {
                    existente.setNome(atualizado.getNome());
                    existente.setIdade(atualizado.getIdade());
                    existente.setSalario(atualizado.getSalario());
                    existente.setCompetenciasJson(atualizado.getCompetenciasJson());
                    // NOVOS CAMPOS
                    existente.setSetor(atualizado.getSetor());
                    existente.setLocalTrabalho(atualizado.getLocalTrabalho());
                    // NÃO atualiza usuario/senha na edição
                    return colaboradorRepository.save(existente);
                });
    }

    public boolean excluir(Long id) {
        if (colaboradorRepository.existsById(id)) {
            colaboradorRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public boolean alterarSenha(Long id, AlterarSenhaRequest request) {
        Optional<Colaborador> colaboradorOpt = colaboradorRepository.findById(id);

        if (colaboradorOpt.isPresent()) {
            Colaborador colaborador = colaboradorOpt.get();

            if (!colaborador.getSenha().equals(request.getSenhaAtual())) {
                return false;
            }

            if (!request.getNovaSenha().matches("\\d{5}")) {
                throw new IllegalArgumentException("A nova senha deve conter exatamente 5 dígitos numéricos");
            }

            colaborador.setSenha(request.getNovaSenha());
            colaboradorRepository.save(colaborador);
            return true;
        }

        return false;
    }

    private String gerarUsuarioUnico() {
        Long proximoId = colaboradorRepository.findMaxId().orElse(0L) + 1;
        String usuarioBase = "user" + String.format("%03d", proximoId);

        int tentativas = 0;
        String usuarioFinal = usuarioBase;
        while (colaboradorRepository.findByUsuario(usuarioFinal).isPresent() && tentativas < 10) {
            usuarioFinal = "user" + String.format("%03d", proximoId + tentativas);
            tentativas++;
        }

        return usuarioFinal;
    }

    private String gerarSenha(int digitos) {
        Random random = new Random();
        StringBuilder senha = new StringBuilder();
        for (int i = 0; i < digitos; i++) {
            senha.append(random.nextInt(10));
        }
        return senha.toString();
    }

    public Optional<Colaborador> buscarPorUsuario(String usuario) {
        return colaboradorRepository.findByUsuario(usuario);
    }
}