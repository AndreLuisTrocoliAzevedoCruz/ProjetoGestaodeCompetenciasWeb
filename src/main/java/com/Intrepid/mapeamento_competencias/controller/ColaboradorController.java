package com.Intrepid.mapeamento_competencias.controller;

import com.Intrepid.mapeamento_competencias.dto.AlterarSenhaRequest;
import com.Intrepid.mapeamento_competencias.entity.Colaborador;
import com.Intrepid.mapeamento_competencias.service.ColaboradorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/colaboradores")
public class ColaboradorController {

    private final ColaboradorService service;

    @Autowired
    public ColaboradorController(ColaboradorService service) {
        this.service = service;
    }

    @PostMapping("/cadastrar")
    public ResponseEntity<Colaborador> cadastrar(@RequestBody Colaborador colaborador) {
        try {
            Colaborador salvo = service.salvar(colaborador);
            return ResponseEntity.ok(salvo);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/listar")
    public List<Colaborador> listar() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Colaborador> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Colaborador> atualizar(@PathVariable Long id, @RequestBody Colaborador atualizado) {
        return service.atualizar(id, atualizado)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        if (service.excluir(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // NOVO ENDPOINT: Buscar por usuário (para login)
    @GetMapping("/usuario/{usuario}")
    public ResponseEntity<Colaborador> buscarPorUsuario(@PathVariable String usuario) {
        return service.buscarPorUsuario(usuario)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // NOVO ENDPOINT: Alterar senha
    @PutMapping("/{id}/senha")
    public ResponseEntity<String> alterarSenha(@PathVariable Long id, @RequestBody AlterarSenhaRequest request) {
        try {
            boolean sucesso = service.alterarSenha(id, request);

            if (sucesso) {
                return ResponseEntity.ok("Senha alterada com sucesso!");
            } else {
                return ResponseEntity.status(401).body("Senha atual incorreta ou colaborador não encontrado!");
            }
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Erro interno ao alterar senha!");
        }
    }
}