// ===== SISTEMA PAINEL ADMIN MODERNIZADO =====
class PainelAdmin {
    constructor() {
        this.competencias = [];
        this.editando = false;
        this.init();
    }

    init() {
        this.configurarEventos();
        this.carregarColaboradores();
        console.log('🚀 Painel Admin modernizado inicializado');
    }

    configurarEventos() {
        // Evento do formulário principal
        document.getElementById('colaboradorForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.salvarColaborador();
        });

        // Evento para adicionar competência
        document.querySelector('button[onclick*="adicionarCompetencia"]').addEventListener('click', () => {
            this.adicionarCompetencia();
        });

        // Evento para cancelar edição
        document.getElementById('btnCancelar').addEventListener('click', () => {
            this.cancelarEdicao();
        });

        // Enter para adicionar competência
        document.getElementById('competenciaTipo').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.adicionarCompetencia();
            }
        });

        // Melhorias de UX
        this.configurarAnimatons();
    }

    configurarAnimatons() {
        // Efeito de ripple nos botões
        document.addEventListener('click', (e) => {
            if (e.target.matches('button')) {
                this.criarEfeitoRipple(e);
            }
        });

        // Animações de entrada para novos cards
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1 && node.classList?.contains('colaborador-card')) {
                        node.style.animation = 'fadeInUp 0.4s ease-out';
                    }
                });
            });
        });

        observer.observe(document.getElementById('listaColaboradores'), {
            childList: true,
            subtree: true
        });
    }

    criarEfeitoRipple(event) {
        const button = event.target;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
        circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);

        // Remove o ripple após a animação
        setTimeout(() => {
            circle.remove();
        }, 600);
    }

    // Formatação de moeda
    formatarMoeda(valor) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);
    }

    // Adicionar competência à lista
    adicionarCompetencia() {
        const tipo = document.getElementById('competenciaTipo').value.trim();
        const nivel = document.getElementById('competenciaNivel').value;

        if (!tipo) {
            this.mostrarNotificacao('Digite o tipo da competência!', 'warning');
            return;
        }

        this.competencias.push({ tipo, nivel });
        this.atualizarListaCompetencias();

        // Limpar campo e focar novamente
        document.getElementById('competenciaTipo').value = '';
        document.getElementById('competenciaTipo').focus();

        this.mostrarNotificacao('Competência adicionada com sucesso!', 'success');
    }

    // Atualizar lista visual de competências
    atualizarListaCompetencias() {
        const lista = document.getElementById('listaCompetencias');
        lista.innerHTML = '';

        if (this.competencias.length === 0) {
            lista.innerHTML = '<div class="loading">Nenhuma competência adicionada</div>';
            return;
        }

        this.competencias.forEach((comp, index) => {
            const div = document.createElement('div');
            div.className = 'competencia-item';
            div.innerHTML = `
                <div>
                    <strong>${comp.tipo}</strong>
                    <span style="color: var(--text-light); font-size: 0.8rem; margin-left: 0.5rem;">
                        Nível ${comp.nivel}
                    </span>
                </div>
                <button onclick="painelAdmin.removerCompetencia(${index})"
                        style="background: var(--error-color); padding: 0.5rem; border-radius: 6px;">
                    🗑️
                </button>
            `;
            lista.appendChild(div);
        });
    }

    // Remover competência da lista
    removerCompetencia(index) {
        this.competencias.splice(index, 1);
        this.atualizarListaCompetencias();
        this.mostrarNotificacao('Competência removida', 'info');
    }

    // Salvar/Atualizar colaborador
    async salvarColaborador() {
        const id = document.getElementById('editId').value;
        const nome = document.getElementById('nome').value;
        const idade = parseInt(document.getElementById('idade').value);
        const salario = parseFloat(document.getElementById('salario').value);
        const setor = document.getElementById('setor').value;
        const localTrabalho = document.getElementById('localTrabalho').value;

        // Validações
        if (!nome || !idade || !salario) {
            this.mostrarNotificacao('Preencha todos os campos obrigatórios!', 'warning');
            return;
        }

        if (salario < 0) {
            this.mostrarNotificacao('Salário não pode ser negativo!', 'warning');
            return;
        }

        const colaborador = {
            nome,
            idade,
            salario,
            setor,
            localTrabalho,
            competencias: this.competencias.map(comp => ({
                tipo: comp.tipo,
                nivel: comp.nivel
            }))
        };

        try {
            let response;
            if (this.editando) {
                response = await fetch(`/colaboradores/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(colaborador)
                });
            } else {
                response = await fetch('/colaboradores/cadastrar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(colaborador)
                });
            }

            if (response.ok) {
                const resultado = await response.json();
                this.mostrarNotificacao(
                    this.editando ? 'Colaborador atualizado com sucesso!' : 'Colaborador cadastrado com sucesso!',
                    'success'
                );
                this.limparFormulario();
                this.carregarColaboradores();
            } else {
                throw new Error('Erro ao salvar colaborador');
            }
        } catch (error) {
            console.error('Erro:', error);
            this.mostrarNotificacao('Erro ao salvar colaborador!', 'error');
        }
    }

    // Carregar lista de colaboradores
    async carregarColaboradores() {
        try {
            const response = await fetch('/colaboradores/listar');

            if (!response.ok) {
                throw new Error('Erro ao carregar colaboradores');
            }

            const colaboradores = await response.json();
            this.exibirColaboradores(colaboradores);

        } catch (error) {
            console.error('Erro ao carregar colaboradores:', error);
            this.mostrarNotificacao('Erro ao carregar colaboradores!', 'error');
        }
    }

    // Exibir colaboradores na lista
    exibirColaboradores(colaboradores) {
        const lista = document.getElementById('listaColaboradores');

        if (colaboradores.length === 0) {
            lista.innerHTML = `
                <div class="loading">
                    <p>📝 Nenhum colaborador cadastrado ainda.</p>
                    <p style="font-size: 0.9rem; color: var(--text-light); margin-top: 0.5rem;">
                        Use o formulário acima para adicionar o primeiro colaborador.
                    </p>
                </div>
            `;
            return;
        }

        lista.innerHTML = colaboradores.map(colab => this.criarCardColaborador(colab)).join('');
    }

    // Criar card de colaborador
    criarCardColaborador(colab) {
        const competenciasHTML = colab.competencias && colab.competencias.length > 0
            ? colab.competencias.map(comp =>
                `<span class="competencia-badge">${comp.tipo} - Nível ${comp.nivel}</span>`
            ).join('')
            : '<span class="competencia-badge" style="background: var(--text-light);">Sem competências</span>';

        return `
            <div class="colaborador-card">
                <h3>${colab.nome}</h3>
                <div class="colaborador-info">
                    <p><strong>Idade:</strong> ${colab.idade} anos</p>
                    <p><strong>Salário:</strong> ${this.formatarMoeda(colab.salario)}</p>
                    <p><strong>Setor:</strong> ${colab.setor || 'Não informado'}</p>
                    <p><strong>Local:</strong> ${colab.localTrabalho || 'Não informado'}</p>
                </div>
                <div class="competencias-list">
                    ${competenciasHTML}
                </div>
                <div class="acoes">
                    <button class="btn-editar" onclick="painelAdmin.editarColaborador(${colab.id})">
                        ✏️ Editar
                    </button>
                    <button class="btn-excluir" onclick="painelAdmin.excluirColaborador(${colab.id})">
                        🗑️ Excluir
                    </button>
                </div>
            </div>
        `;
    }

    // Editar colaborador
    async editarColaborador(id) {
        try {
            const response = await fetch(`/colaboradores/${id}`);

            if (!response.ok) {
                throw new Error('Erro ao carregar colaborador');
            }

            const colaborador = await response.json();

            // Preencher formulário
            document.getElementById('editId').value = colaborador.id;
            document.getElementById('nome').value = colaborador.nome;
            document.getElementById('idade').value = colaborador.idade;
            document.getElementById('salario').value = colaborador.salario;
            document.getElementById('setor').value = colaborador.setor || '';
            document.getElementById('localTrabalho').value = colaborador.localTrabalho || '';

            // Carregar competências
            this.competencias = colaborador.competencias || [];
            this.atualizarListaCompetencias();

            this.editando = true;
            document.getElementById('btnSalvar').innerHTML = '💾 Atualizar Colaborador';
            document.getElementById('btnCancelar').classList.remove('hidden');

            // Scroll para o formulário
            document.querySelector('.form-section').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            this.mostrarNotificacao('Modo edição ativado', 'info');

        } catch (error) {
            console.error('Erro ao carregar colaborador:', error);
            this.mostrarNotificacao('Erro ao carregar colaborador!', 'error');
        }
    }

    // Excluir colaborador
    async excluirColaborador(id) {
        if (!confirm('Tem certeza que deseja excluir este colaborador?\nEsta ação não pode ser desfeita.')) {
            return;
        }

        try {
            const response = await fetch(`/colaboradores/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                this.mostrarNotificacao('Colaborador excluído com sucesso!', 'success');
                this.carregarColaboradores();
            } else {
                throw new Error('Erro ao excluir colaborador');
            }
        } catch (error) {
            console.error('Erro ao excluir colaborador:', error);
            this.mostrarNotificacao('Erro ao excluir colaborador!', 'error');
        }
    }

    // Cancelar edição
    cancelarEdicao() {
        this.limparFormulario();
        this.mostrarNotificacao('Edição cancelada', 'info');
    }

    // Limpar formulário
    limparFormulario() {
        document.getElementById('colaboradorForm').reset();
        document.getElementById('editId').value = '';
        this.competencias = [];
        this.atualizarListaCompetencias();
        this.editando = false;
        document.getElementById('btnSalvar').innerHTML = '💾 Salvar Colaborador';
        document.getElementById('btnCancelar').classList.add('hidden');
    }

    // Sistema de notificações
    mostrarNotificacao(mensagem, tipo = 'info') {
        // Remove notificação anterior se existir
        const notificacaoAnterior = document.querySelector('.notificacao');
        if (notificacaoAnterior) {
            notificacaoAnterior.remove();
        }

        const cores = {
            success: 'var(--success-color)',
            error: 'var(--error-color)',
            warning: 'var(--warning-color)',
            info: 'var(--accent-color)'
        };

        const icones = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        const notificacao = document.createElement('div');
        notificacao.className = 'notificacao';
        notificacao.innerHTML = `
            <div style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${cores[tipo]};
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: var(--shadow-lg);
                z-index: 1000;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: slideInRight 0.3s ease-out;
            ">
                <span>${icones[tipo]}</span>
                <span>${mensagem}</span>
            </div>
        `;

        document.body.appendChild(notificacao);

        // Remove após 3 segundos
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.style.animation = 'slideOutRight 0.3s ease-in';
                setTimeout(() => notificacao.remove(), 300);
            }
        }, 3000);
    }
}

// Inicializar quando o DOM estiver pronto
let painelAdmin;

document.addEventListener('DOMContentLoaded', () => {
    painelAdmin = new PainelAdmin();

    // Adicionar estilos para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }

        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }

        button {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
});

// Funções globais para os onclick do HTML
function adicionarCompetencia() {
    painelAdmin.adicionarCompetencia();
}

function carregarColaboradores() {
    painelAdmin.carregarColaboradores();
}

function cancelarEdicao() {
    painelAdmin.cancelarEdicao();
}