// Funcionalidades específicas do Chat
class ChatManager {
    constructor(sistemaComunicacao) {
        this.sistema = sistemaComunicacao;
        this.mensagens = [];
        this.init();
    }

    init() {
        this.configurarWebSocket();
        this.configurarAtalhos();
    }

    configurarWebSocket() {
        // Simular conexão WebSocket (substituir por real depois)
        console.log('Conectando ao chat...');

        // Simular mensagens em tempo real
        setInterval(() => {
            this.simularMensagemEntrada();
        }, 30000); // A cada 30 segundos
    }

    configurarAtalhos() {
        // Atalho Ctrl+Enter para enviar
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                this.sistema.enviarMensagem();
            }
        });
    }

    simularMensagemEntrada() {
        if (Math.random() > 0.7) { // 30% de chance
            const mensagens = [
                "Alguém pode me ajudar com o relatório mensal?",
                "Lembrando da reunião às 15h!",
                "Novo curso disponível no E-Learn: Gestão de Projetos!",
                "Alguém sabe como exportar os dados do sistema?",
                "Problema resolvido no servidor, tudo normalizado!"
            ];

            const usuarios = [
                { nome: "João Silva", setor: "TI" },
                { nome: "Maria Santos", setor: "RH" },
                { nome: "Pedro Costa", setor: "Vendas" },
                { nome: "Ana Oliveira", setor: "Marketing" }
            ];

            const mensagem = mensagens[Math.floor(Math.random() * mensagens.length)];
            const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];

            this.sistema.adicionarMensagem({
                id: Date.now(),
                sender: usuario.nome,
                senderSetor: usuario.setor,
                content: mensagem,
                timestamp: new Date(),
                type: 'received'
            });
        }
    }

    // Outras funcionalidades do chat podem ser adicionadas aqui
}