class PortalFuncionario {
    constructor() {
        this.usuarioLogado = null;
        this.init();
    }

    async init() {
        const usuarioSalvo = sessionStorage.getItem('usuarioLogado');

        if (!usuarioSalvo) {
            alert('Acesso não autorizado! Faça login novamente.');
            window.location.href = '/login-funcionario';
            return;
        }

        this.usuarioLogado = JSON.parse(usuarioSalvo);
        this.carregarDadosUsuario();
        this.configurarEventos();
    }

    carregarDadosUsuario() {
        document.getElementById('userName').textContent = this.usuarioLogado.nome.split(' ')[0];
        document.getElementById('userFullName').textContent = this.usuarioLogado.nome;
        document.getElementById('userAge').textContent = `${this.usuarioLogado.idade} anos`;
        document.getElementById('userSalary').textContent = this.formatarMoeda(this.usuarioLogado.salario);
        document.getElementById('userSetor').textContent = this.usuarioLogado.setor || 'Não informado';
        document.getElementById('userLocal').textContent = this.usuarioLogado.localTrabalho || 'Não informado';
        document.getElementById('userUsername').textContent = this.usuarioLogado.usuario;

        this.carregarCompetencias();
        this.carregarProgresso(); // ← ADICIONADO AQUI
    }

    formatarMoeda(valor) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    }

    carregarCompetencias() {
        const competenciasContainer = document.getElementById('competenciasList');

        if (!this.usuarioLogado.competencias || this.usuarioLogado.competencias.length === 0) {
            competenciasContainer.innerHTML = '<div class="loading">Nenhuma competência cadastrada</div>';
            return;
        }

        const competenciasHTML = this.usuarioLogado.competencias.map(comp => `
            <div class="competencia-item">
                <div class="competencia-info">
                    <h3>${comp.tipo}</h3>
                    <small>Nível ${comp.nivel}</small>
                </div>
                <span class="competencia-nivel">${this.getNivelDescricao(comp.nivel)}</span>
            </div>
        `).join('');

        competenciasContainer.innerHTML = competenciasHTML;
    }

    getNivelDescricao(nivel) {
        const niveis = {
            'D': 'Iniciante',
            'C': 'Básico',
            'B': 'Intermediário',
            'A': 'Avançado',
            'S': 'Especialista'
        };
        return niveis[nivel] || nivel;
    }

    // NOVO MÉTODO: Carregar progresso do E-Learn
    async carregarProgresso() {
        try {
            const response = await fetch(`/api/elearn/colaborador/${this.usuarioLogado.id}/progresso`);
            if (response.ok) {
                const progresso = await response.json();
                this.exibirProgresso(progresso);
            }
        } catch (error) {
            console.error('Erro ao carregar progresso:', error);
            this.exibirProgresso([]);
        }
    }

    // NOVO MÉTODO: Exibir progresso na tela
    exibirProgresso(progresso) {
        const container = document.getElementById('progressoContainer');

        if (!progresso || progresso.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 1rem; color: #7f8c8d;">
                    <p>🎯 Você ainda não iniciou nenhum curso no E-Learn</p>
                    <a href="/elearn" class="btn-primary" style="margin-top: 0.5rem; display: inline-block;">
                        🚀 Comece agora mesmo!
                    </a>
                </div>
            `;
            return;
        }

        const progressoHTML = progresso.map(item => `
            <div class="progresso-item ${item.concluido ? 'concluido' : ''}">
                <div class="progresso-header">
                    <span class="progresso-curso">${item.curso.titulo}</span>
                    <span class="progresso-status ${item.concluido ? 'concluido' : ''}">
                        ${item.concluido ? '✅ Concluído' : '📚 Em Andamento'}
                    </span>
                </div>
                ${item.concluido ?
            `<div class="progresso-nota">${item.nota}%</div>
                     <div class="progresso-data">
                        Concluído em: ${new Date(item.dataConclusao).toLocaleDateString('pt-BR')}
                     </div>
                     <button class="btn-primary" onclick="portalFuncionario.verCertificado(${item.curso.id})" style="margin-top: 0.5rem; padding: 8px 16px; font-size: 0.9rem;">
                        📜 Ver Certificado
                     </button>` :
            `<div class="progresso-data">
                        Iniciado em: ${new Date(item.dataInicio).toLocaleDateString('pt-BR')}
                     </div>
                     <a href="/elearn" class="btn-primary" style="margin-top: 0.5rem; padding: 8px 16px; font-size: 0.9rem; display: inline-block;">
                        ➡️ Continuar curso
                     </a>`
        }
            </div>
        `).join('');

        container.innerHTML = progressoHTML;
    }

    // NOVO MÉTODO: Ver certificado
    async verCertificado(cursoId) {
        try {
            const response = await fetch(`/api/elearn/colaborador/${this.usuarioLogado.id}/certificado/${cursoId}`);
            const temCertificado = await response.json();

            if (temCertificado) {
                const progresso = await this.buscarProgressoCurso(cursoId);
                this.emitirCertificado(progresso);
            } else {
                alert('Você ainda não concluiu este curso!');
            }
        } catch (error) {
            console.error('Erro ao verificar certificado:', error);
            alert('Erro ao verificar certificado.');
        }
    }

    // NOVO MÉTODO: Buscar progresso específico do curso
    async buscarProgressoCurso(cursoId) {
        try {
            const response = await fetch(`/api/elearn/colaborador/${this.usuarioLogado.id}/progresso`);
            const progresso = await response.json();
            return progresso.find(p => p.curso.id === cursoId && p.concluido);
        } catch (error) {
            console.error('Erro ao buscar progresso:', error);
            return null;
        }
    }

    // NOVO MÉTODO: Emitir certificado
    emitirCertificado(progresso) {
        if (!progresso) return;

        const curso = progresso.curso;
        const certificadoHTML = `
            <div style="padding: 2rem; text-align: center; background: white; border: 3px solid gold; border-radius: 15px; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #2c3e50; margin-bottom: 1rem;">🎓 Certificado de Conclusão</h1>
                <p style="font-size: 1.2rem; margin-bottom: 2rem;">Certificamos que</p>
                <h2 style="color: #667eea; margin-bottom: 2rem; font-size: 1.8rem;">${this.usuarioLogado.nome}</h2>
                <p style="font-size: 1.1rem; margin-bottom: 2rem;">
                    concluiu com êxito o curso de<br>
                    <strong style="font-size: 1.3rem;">${curso.titulo}</strong>
                </p>
                <p style="margin-bottom: 1rem;">
                    Competência adquirida: <strong>${curso.competenciaRelacionada} ${curso.nivelConcedido}</strong>
                </p>
                <p style="margin-bottom: 2rem;">
                    Nota: <strong>${progresso.nota}%</strong> |
                    Concluído em: ${new Date(progresso.dataConclusao).toLocaleDateString('pt-BR')}
                </p>
                <div style="border-top: 2px solid #ccc; padding-top: 1rem;">
                    <p>Sistema de Competências - E-Learn Platform</p>
                </div>
            </div>
        `;

        const novaJanela = window.open('', '_blank');
        novaJanela.document.write(`
            <html>
                <head>
                    <title>Certificado - ${curso.titulo}</title>
                    <style>
                        body {
                            font-family: 'Segoe UI', Arial, sans-serif;
                            padding: 2rem;
                            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            min-height: 100vh;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        }
                        @media print {
                            body {
                                margin: 0;
                                background: white;
                            }
                        }
                    </style>
                </head>
                <body>${certificadoHTML}</body>
            </html>
        `);
        novaJanela.document.close();
    }

configurarEventos() {
    // Eventos existentes...
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Deseja realmente sair do sistema?')) {
            sessionStorage.removeItem('usuarioLogado');
            window.location.href = '/login-funcionario';
        }
    });

    document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.alterarSenha();
    });

    // ⭐⭐ NOVO EVENTO ADICIONADO AQUI ⭐⭐
    document.getElementById('btnAcessarComunicacao').addEventListener('click', () => {
        this.acessarPortalComunicacao();
    });
}

// ⭐⭐ NOVO MÉTODO ADICIONADO AQUI ⭐⭐
acessarPortalComunicacao() {
    // Salva o usuário no sessionStorage para o portal de comunicação
    sessionStorage.setItem('usuarioComunicacao', JSON.stringify(this.usuarioLogado));

    // Redireciona para o portal de comunicação
    window.location.href = '/portal-comunicacao';
}

    async alterarSenha() {
        const senhaAtual = document.getElementById('currentPassword').value;
        const novaSenha = document.getElementById('newPassword').value;
        const confirmarSenha = document.getElementById('confirmPassword').value;

        if (senhaAtual !== this.usuarioLogado.senha) {
            alert('Senha atual incorreta!');
            return;
        }

        if (novaSenha !== confirmarSenha) {
            alert('As novas senhas não coincidem!');
            return;
        }

        if (!/^\d{5}$/.test(novaSenha)) {
            alert('A nova senha deve conter exatamente 5 dígitos numéricos!');
            return;
        }

        try {
            const response = await fetch(`/colaboradores/${this.usuarioLogado.id}/senha`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    senhaAtual: senhaAtual,
                    novaSenha: novaSenha
                })
            });

            if (response.ok) {
                alert('Senha alterada com sucesso!');
                this.usuarioLogado.senha = novaSenha;
                sessionStorage.setItem('usuarioLogado', JSON.stringify(this.usuarioLogado));
                document.getElementById('changePasswordForm').reset();
            } else {
                throw new Error('Erro ao alterar senha');
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao alterar senha. Tente novamente.');
        }
    }
}

// Variável global para acesso externo
let portalFuncionario;

document.addEventListener('DOMContentLoaded', () => {
    portalFuncionario = new PortalFuncionario();
});