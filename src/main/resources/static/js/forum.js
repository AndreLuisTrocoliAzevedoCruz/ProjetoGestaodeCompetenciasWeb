// Gestão do Fórum de Discussões
class ForumManager {
    constructor(sistemaComunicacao) {
        this.sistema = sistemaComunicacao;
        this.discussoes = [];
    }

    async criarDiscussao(dados) {
        try {
            const novaDiscussao = {
                id: Date.now(),
                ...dados,
                respostas: 0,
                data: 'Agora mesmo',
                autor: this.sistema.usuarioLogado.nome
            };

            this.discussoes.unshift(novaDiscussao);
            this.sistema.exibirForum(this.discussoes);

            return novaDiscussao;
        } catch (error) {
            console.error('Erro ao criar discussão:', error);
            throw error;
        }
    }

    async adicionarResposta(discussaoId, resposta) {
        const discussaoIndex = this.discussoes.findIndex(d => d.id === discussaoId);
        if (discussaoIndex !== -1) {
            this.discussoes[discussaoIndex].respostas++;
            this.sistema.exibirForum(this.discussoes);
        }
    }
}