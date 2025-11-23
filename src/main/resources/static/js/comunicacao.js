// Sistema Principal de Comunicação
class SistemaComunicacao {
    constructor() {
        this.usuarioLogado = null;
        this.canalAtual = 'geral';
        this.init();
    }

    async init() {
        await this.carregarUsuario();
        this.configurarNavegacao();
        this.configurarEventos();
        this.carregarDadosIniciais();
    }

    async carregarUsuario() {
        const usuarioSalvo = sessionStorage.getItem('usuarioLogado');

        if (!usuarioSalvo) {
            alert('Acesso não autorizado! Faça login novamente.');
            window.location.href = '/login-funcionario';
            return;
        }

        this.usuarioLogado = JSON.parse(usuarioSalvo);
        document.getElementById('userName').textContent = this.usuarioLogado.nome.split(' ')[0];
    }

    configurarNavegacao() {
        // Navegação por abas
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();

                // Remover active de todos
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                document.querySelectorAll('.comunicacao-section').forEach(section => section.classList.remove('active'));

                // Adicionar active no selecionado
                item.classList.add('active');
                const tabId = item.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');

                // Atualizar URL
                window.history.pushState(null, null, `#${tabId}`);
            });
        });

        // Canais do chat
        document.querySelectorAll('.channel').forEach(channel => {
            channel.addEventListener('click', () => {
                document.querySelectorAll('.channel').forEach(c => c.classList.remove('active'));
                channel.classList.add('active');
                this.canalAtual = channel.getAttribute('data-channel');
                this.carregarMensagensCanal();
            });
        });

        // Verificar hash da URL
        const hash = window.location.hash.substring(1);
        if (hash) {
            const tabItem = document.querySelector(`[data-tab="${hash}"]`);
            if (tabItem) tabItem.click();
        }
    }

    configurarEventos() {
        // Envio de mensagens
        document.getElementById('sendMessage').addEventListener('click', () => this.enviarMensagem());

        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.enviarMensagem();
            }
        });

        // Filtros de tickets
        document.getElementById('filterStatus').addEventListener('change', () => {
            this.filtrarTickets();
        });
    }

    async carregarDadosIniciais() {
        await this.carregarTickets();
        await this.carregarAvisos();
        await this.carregarForum();
        this.carregarMensagensCanal();
    }

    async enviarMensagem() {
        const input = document.getElementById('messageInput');
        const texto = input.value.trim();

        if (!texto) return;

        // Simular envio (substituir por API real depois)
        this.adicionarMensagem({
            id: Date.now(),
            sender: this.usuarioLogado.nome,
            senderSetor: this.usuarioLogado.setor,
            content: texto,
            timestamp: new Date(),
            type: 'sent'
        });

        input.value = '';

        // Simular resposta automática
        setTimeout(() => {
            this.simularResposta();
        }, 1000 + Math.random() * 2000);
    }

    adicionarMensagem(mensagem) {
        const container = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');

        messageDiv.className = `message ${mensagem.type}`;
        messageDiv.innerHTML = `
            <div class="message-avatar">${this.getAvatar(mensagem.sender)}</div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${mensagem.sender}${mensagem.senderSetor ? ` (${mensagem.senderSetor})` : ''}</span>
                    <span class="message-time">${this.formatarHora(mensagem.timestamp)}</span>
                </div>
                <div class="message-text">${this.escapeHtml(mensagem.content)}</div>
            </div>
        `;

        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;

        // Animação
        messageDiv.style.animation = 'messageSlide 0.3s ease-out';
    }

    simularResposta() {
        const respostas = [
            "Entendi! Vou verificar isso para você.",
            "Obrigado pela informação!",
            "Alguém mais pode ajudar com isso?",
            "Já passei pelo mesmo problema, vou te ajudar!",
            "Interessante! Como você resolveu?"
        ];

        const respondedores = [
            { nome: "João Silva", setor: "TI", avatar: "💻" },
            { nome: "Maria Santos", setor: "RH", avatar: "👥" },
            { nome: "Pedro Costa", setor: "Vendas", avatar: "💰" },
            { nome: "Ana Oliveira", setor: "Marketing", avatar: "📊" }
        ];

        const resposta = respostas[Math.floor(Math.random() * respostas.length)];
        const respondedor = respondedores[Math.floor(Math.random() * respondedores.length)];

        this.adicionarMensagem({
            id: Date.now(),
            sender: respondedor.nome,
            senderSetor: respondedor.setor,
            content: resposta,
            timestamp: new Date(),
            type: 'received'
        });
    }

    carregarMensagensCanal() {
        const container = document.getElementById('chatMessages');

        // Limpar mensagens (manter apenas as iniciais na primeira vez)
        if (!this.mensagensCarregadas) {
            this.mensagensCarregadas = true;
            return;
        }

        // Simular carregamento de mensagens do canal
        container.innerHTML = `
            <div class="message-day">Carregando mensagens do canal ${this.canalAtual}...</div>
        `;

        setTimeout(() => {
            container.innerHTML = `
                <div class="message-day">Hoje</div>
                <div class="message received">
                    <div class="message-avatar">💻</div>
                    <div class="message-content">
                        <div class="message-header">
                            <span class="message-sender">João Silva (TI)</span>
                            <span class="message-time">10:30</span>
                        </div>
                        <div class="message-text">
                            Bem-vindos ao canal ${this.canalAtual}! Como posso ajudar?
                        </div>
                    </div>
                </div>
            `;
        }, 500);
    }

    async carregarTickets() {
        try {
            // Simular chamada API
            const tickets = [
                {
                    id: 1,
                    titulo: "Problema com login no sistema",
                    categoria: "💻 Suporte Técnico",
                    status: "ABERTO",
                    data: "há 2 horas",
                    descricao: "Não consigo acessar o sistema com minhas credenciais..."
                },
                {
                    id: 2,
                    titulo: "Dúvida sobre benefícios",
                    categoria: "👥 RH",
                    status: "EM_ANDAMENTO",
                    data: "há 1 dia",
                    descricao: "Gostaria de saber sobre o plano de saúde..."
                }
            ];

            this.exibirTickets(tickets);
            document.getElementById('ticketsCount').textContent = tickets.length;

        } catch (error) {
            console.error('Erro ao carregar tickets:', error);
        }
    }

    exibirTickets(tickets) {
        const container = document.getElementById('ticketsList');

        if (tickets.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <span class="empty-icon">🆘</span>
                    <h4>Nenhum ticket encontrado</h4>
                    <p>Crie seu primeiro ticket de ajuda!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = tickets.map(ticket => `
            <div class="ticket-card ${ticket.status.toLowerCase().replace('_', '')}">
                <div class="ticket-header">
                    <span class="ticket-title">${ticket.titulo}</span>
                    <span class="ticket-status ${ticket.status.toLowerCase().replace('_', '')}">
                        ${ticket.status.replace('_', ' ')}
                    </span>
                </div>
                <div class="ticket-info">
                    <span class="ticket-category">${ticket.categoria}</span>
                    <span class="ticket-date">${ticket.data}</span>
                </div>
                <div class="ticket-preview">
                    ${ticket.descricao}
                </div>
                <div class="ticket-actions">
                    <button class="btn-secondary" onclick="sistemaComunicacao.verTicket(${ticket.id})">
                        Ver Detalhes
                    </button>
                </div>
            </div>
        `).join('');
    }

    filtrarTickets() {
        const filtro = document.getElementById('filterStatus').value;
        // Implementar filtro real quando tiver API
        console.log('Filtrando tickets por:', filtro);
    }

    async carregarAvisos() {
        // Dados mock - substituir por API
        const avisos = [
            {
                titulo: "🚀 Novo Sistema de Competências",
                data: "Hoje, 09:00",
                conteudo: "Estamos lançando o novo sistema de mapeamento de competências! Todos os funcionários devem completar seu perfil até sexta-feira.",
                autor: "Departamento de RH",
                tag: "📋 Obrigatório",
                tipo: "importante"
            },
            {
                titulo: "💡 Dica do Dia: E-Learn",
                data: "Ontem, 14:30",
                conteudo: "Lembrem-se de acessar a plataforma E-Learn para desenvolver novas competências! Cursos disponíveis: Java, React, Python e mais!",
                autor: "Equipe de Treinamento",
                tag: "🎓 Desenvolvimento",
                tipo: "informativo"
            }
        ];

        this.exibirAvisos(avisos);
    }

    exibirAvisos(avisos) {
        const container = document.querySelector('.avisos-list');
        container.innerHTML = avisos.map(aviso => `
            <div class="aviso-card ${aviso.tipo}">
                <div class="aviso-header">
                    <span class="aviso-titulo">${aviso.titulo}</span>
                    <span class="aviso-data">${aviso.data}</span>
                </div>
                <div class="aviso-conteudo">
                    <p>${aviso.conteudo}</p>
                </div>
                <div class="aviso-footer">
                    <span class="aviso-autor">Por: ${aviso.autor}</span>
                    <span class="aviso-tag">${aviso.tag}</span>
                </div>
            </div>
        `).join('');
    }

    async carregarForum() {
        // Dados mock - substituir por API
        const discussoes = [
            {
                titulo: "Melhores práticas para código limpo",
                respostas: 15,
                autor: "Carlos Developer",
                data: "há 2 dias",
                categoria: "💻 Desenvolvimento",
                preview: "Compartilhem suas dicas para manter o código organizado e legível..."
            },
            {
                titulo: "Como equilibrar trabalho e estudo?",
                respostas: 8,
                autor: "Ana Silva",
                data: "há 1 dia",
                categoria: "👥 Carreira",
                preview: "Estou fazendo cursos no E-Learn mas tá difícil conciliar com o trabalho..."
            }
        ];

        this.exibirForum(discussoes);
        document.getElementById('forumCount').textContent = discussoes.length;
    }

    exibirForum(discussoes) {
        const container = document.querySelector('.discussoes-list');
        container.innerHTML = discussoes.map(discussao => `
            <div class="discussao-card">
                <div class="discussao-header">
                    <span class="discussao-titulo">${discussao.titulo}</span>
                    <span class="discussao-respostas">💬 ${discussao.respostas} respostas</span>
                </div>
                <div class="discussao-info">
                    <span class="discussao-autor">Por: ${discussao.autor}</span>
                    <span class="discussao-data">${discussao.data}</span>
                    <span class="discussao-categoria">${discussao.categoria}</span>
                </div>
                <div class="discussao-preview">
                    ${discussao.preview}
                </div>
            </div>
        `).join('');
    }

    // Métodos utilitários
    getAvatar(nome) {
        const avatares = ['👤', '💻', '👥', '💰', '📊', '🎨', '📦', '⚙️'];
        return avatares[nome.length % avatares.length];
    }

    formatarHora(data) {
        return new Date(data).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    verTicket(id) {
        alert(`Visualizando ticket #${id} - Funcionalidade em desenvolvimento!`);
    }
}

// Modal functions
function abrirNovoTicket() {
    document.getElementById('modalTicket').style.display = 'block';
}

function fecharModalTicket() {
    document.getElementById('modalTicket').style.display = 'none';
    document.getElementById('formTicket').reset();
}

function criarNovaDiscussao() {
    alert('Funcionalidade de criar nova discussão em desenvolvimento!');
}

// Inicializar sistema
let sistemaComunicacao;

document.addEventListener('DOMContentLoaded', () => {
    sistemaComunicacao = new SistemaComunicacao();

    // Configurar modal
    document.getElementById('formTicket').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Ticket enviado com sucesso! Em breve entraremos em contato.');
        fecharModalTicket();
    });

    // Fechar modal ao clicar fora
    document.getElementById('modalTicket').addEventListener('click', (e) => {
        if (e.target.id === 'modalTicket') {
            fecharModalTicket();
        }
    });
});