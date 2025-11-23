class PlataformaElearn {
    constructor() {
        this.usuarioLogado = null;
        this.cursos = [];
        this.progresso = [];
        this.cursoAtual = null;
        this.progressoAtual = null;
        this.questoesAtual = [];
        this.tempoRestante = 1800; // 30 minutos em segundos
        this.timerInterval = null;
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
        await this.carregarCursos();
        await this.carregarProgresso();
        this.configurarEventos();
    }

    async carregarCursos() {
        try {
            console.log('📚 Buscando cursos da API...');

            const response = await fetch('/api/elearn/cursos');
            console.log('📡 Status da resposta:', response.status);

            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
            }

            // Tenta parsear o JSON mas com tratamento de erro específico
            const responseText = await response.text();
            console.log('📄 Resposta bruta:', responseText.substring(0, 200) + '...'); // Mostra só o início

            let cursos;
            try {
                cursos = JSON.parse(responseText);
            } catch (parseError) {
                console.error('❌ Erro ao parsear JSON:', parseError);

                // Tenta extrair cursos do JSON quebrado
                cursos = this.tentarExtrairCursosDoJSONQuebrado(responseText);
                if (!cursos) {
                    throw new Error('JSON inválido da API');
                }
            }

            // Normaliza a estrutura dos cursos (pode vir em formatos diferentes)
            cursos = this.normalizarEstruturaCursos(cursos);

            console.log('✅ Cursos normalizados:', cursos);

            if (!cursos || !Array.isArray(cursos)) {
                throw new Error('Resposta inválida da API - não é um array');
            }

            this.cursos = cursos;
            this.exibirCursos();

        } catch (error) {
            console.error('❌ Erro ao carregar cursos:', error);
            this.mostrarErroDetalhado(error);
        }
    }

// NOVO MÉTODO: Tenta extrair cursos de JSON quebrado
    tentarExtrairCursosDoJSONQuebrado(jsonText) {
        try {
            console.log('🔧 Tentando extrair cursos de JSON quebrado...');

            // Tenta encontrar arrays de cursos no JSON
            const arrayMatch = jsonText.match(/\[.*\]/);
            if (arrayMatch) {
                const arrayStr = arrayMatch[0];
                return JSON.parse(arrayStr);
            }

            // Tenta encontrar objetos com propriedade "curso"
            const cursoMatch = jsonText.match(/"curso"\s*:\s*\{[^}]*\}/g);
            if (cursoMatch) {
                const cursos = cursoMatch.map(match => {
                    const cursoStr = match.replace(/"curso"\s*:\s*/, '');
                    return JSON.parse(cursoStr);
                });
                return cursos;
            }

            return null;
        } catch (e) {
            console.error('❌ Falha ao extrair cursos:', e);
            return null;
        }
    }

    normalizarEstruturaCursos(cursos) {
        if (!cursos) return [];

        // Se é um array, retorna direto
        if (Array.isArray(cursos)) {
            return cursos;
        }

        // Se é um objeto, tenta extrair arrays de dentro
        if (typeof cursos === 'object') {
            // Procura por propriedades que sejam arrays
            for (let key in cursos) {
                if (Array.isArray(cursos[key])) {
                    console.log(`📦 Encontrado array em propriedade: ${key}`);
                    return cursos[key];
                }
            }

            // Se não encontrou array, tenta usar o objeto como curso único
            return [cursos];
        }

        return [];
    }

    mostrarErroDetalhado(error) {
        const container = document.getElementById('cursosGrid');
        container.innerHTML = `
        <div class="error" style="text-align: center; padding: 2rem; color: #e74c3c;">
            <h3>😕 Problema de Comunicação com a API</h3>
            <p><strong>Erro:</strong> ${error.message}</p>
            <div style="margin-top: 1rem; font-size: 0.9rem; color: #7f8c8d;">
                <p>A API retornou um formato inválido. Usando cursos locais...</p>
            </div>
            <div style="margin-top: 1.5rem;">
                <button class="btn-primary" onclick="elearn.carregarCursos()" style="margin: 0.5rem;">
                    🔄 Tentar API Novamente
                </button>
                <button class="btn-secondary" onclick="elearn.carregarCursosEmergencia()" style="margin: 0.5rem;">
                    🚨 Usar Cursos Locais
                </button>
            </div>
        </div>
    `;

        // Carrega cursos de emergência automaticamente após 2 segundos
        setTimeout(() => {
            this.carregarCursosEmergencia();
        }, 2000);
    }

    async carregarCursosEmergencia() {
        try {
            console.log('🚨 Carregando cursos de emergência...');

            // Cursos fixos como fallback
            this.cursos = [
                {
                    id: 1,
                    titulo: "Java para Iniciantes",
                    descricao: "Aprenda os fundamentos da linguagem Java desde os conceitos básicos até orientação a objetos.",
                    competenciaRelacionada: "Java",
                    nivelRequerido: "D",
                    nivelConcedido: "C",
                    duracaoMinutos: 120,
                    urlImagem: "☕",
                    ativo: true
                },
                {
                    id: 2,
                    titulo: "Spring Boot Essentials",
                    descricao: "Domine o framework Spring Boot para criar aplicações Java robustas e eficientes.",
                    competenciaRelacionada: "Spring Boot",
                    nivelRequerido: "C",
                    nivelConcedido: "B",
                    duracaoMinutos: 180,
                    urlImagem: "🌱",
                    ativo: true
                },
                {
                    id: 3,
                    titulo: "React.js Moderno",
                    descricao: "Aprenda React com hooks, componentes funcionais e as melhores práticas atuais.",
                    competenciaRelacionada: "React",
                    nivelRequerido: "C",
                    nivelConcedido: "B",
                    duracaoMinutos: 150,
                    urlImagem: "⚛️",
                    ativo: true
                },
                {
                    id: 4,
                    titulo: "Python para Data Science",
                    descricao: "Domine Python, pandas e numpy para análise de dados e ciência de dados.",
                    competenciaRelacionada: "Python",
                    nivelRequerido: "B",
                    nivelConcedido: "A",
                    duracaoMinutos: 200,
                    urlImagem: "🐍",
                    ativo: true
                },
                {
                    id: 5,
                    titulo: "SQL e Modelagem de Dados",
                    descricao: "Aprenda SQL, modelagem relacional e otimização de consultas.",
                    competenciaRelacionada: "Banco de Dados",
                    nivelRequerido: "C",
                    nivelConcedido: "B",
                    duracaoMinutos: 160,
                    urlImagem: "🗄️",
                    ativo: true
                }
            ];

            console.log('✅ Cursos de emergência carregados:', this.cursos);
            this.exibirCursos();

        } catch (error) {
            console.error('❌ Erro ao carregar cursos de emergência:', error);
            alert('Erro crítico: Não foi possível carregar os cursos.');
        }
    }

    async carregarProgresso() {
        try {
            const response = await fetch(`/api/elearn/colaborador/${this.usuarioLogado.id}/progresso`);
            this.progresso = await response.json();
        } catch (error) {
            console.error('Erro ao carregar progresso:', error);
        }
    }

    exibirCursos() {
        const container = document.getElementById('cursosGrid');

        if (this.cursos.length === 0) {
            container.innerHTML = '<div class="loading">Nenhum curso disponível no momento.</div>';
            return;
        }

        const cursosHTML = this.cursos.map(curso => {
            const progressoCurso = this.progresso.find(p => p.curso.id === curso.id);
            const jaConcluido = progressoCurso?.concluido;
            const emAndamento = progressoCurso && !progressoCurso.concluido;

            return `
                <div class="curso-card">
                    <div class="curso-image">
                        ${this.getEmojiCurso(curso.competenciaRelacionada)}
                    </div>
                    <h3>${curso.titulo}</h3>
                    <p class="curso-descricao">${curso.descricao}</p>
                    
                    <div class="curso-info">
                        <span class="curso-nivel">${this.getNivelDescricao(curso.nivelRequerido)}</span>
                        <span class="curso-duracao">⏱️ ${curso.duracaoMinutos} min</span>
                    </div>
                    
                    <div class="curso-competencia">
                        🎯 ${curso.competenciaRelacionada} → ${this.getNivelDescricao(curso.nivelConcedido)}
                    </div>

                    ${jaConcluido ?
                `<div class="curso-status aprovado">
                            ✅ Concluído - Nota: ${progressoCurso.nota}%
                        </div>` :
                emAndamento ?
                    `<button class="btn-primary" onclick="elearn.continuarCurso(${curso.id}, ${progressoCurso.id})">
                            ➡️ Continuar Curso
                        </button>` :
                    `<button class="btn-primary" onclick="elearn.iniciarCurso(${curso.id})">
                            🚀 Iniciar Curso
                        </button>`
            }
                </div>
            `;
        }).join('');

        container.innerHTML = cursosHTML;
    }

    exibirMeusCursos() {
        const container = document.getElementById('progressoGrid');

        if (this.progresso.length === 0) {
            container.innerHTML = '<div class="loading">Você ainda não iniciou nenhum curso.</div>';
            return;
        }

        const progressoHTML = this.progresso.map(progresso => {
            const curso = progresso.curso;
            return `
                <div class="progresso-card ${progresso.concluido ? 'concluido' : ''}">
                    <div class="progresso-header">
                        <h3>${curso.titulo}</h3>
                        <span class="progresso-status ${progresso.concluido ? 'concluido' : ''}">
                            ${progresso.concluido ? '✅ Concluído' : '📚 Em Andamento'}
                        </span>
                    </div>
                    
                    <div class="curso-competencia">
                        🎯 ${curso.competenciaRelacionada}
                    </div>
                    
                    ${progresso.concluido ?
                `<div class="progresso-nota aprovado">${progresso.nota}%</div>
                         <p>Concluído em: ${new Date(progresso.dataConclusao).toLocaleDateString('pt-BR')}</p>
                         <button class="btn-primary" onclick="elearn.verCertificado(${curso.id})">
                            📜 Ver Certificado
                         </button>` :
                `<p>Iniciado em: ${new Date(progresso.dataInicio).toLocaleDateString('pt-BR')}</p>
                         <button class="btn-primary" onclick="elearn.continuarCurso(${curso.id}, ${progresso.id})">
                            ➡️ Continuar Estudo
                         </button>`
            }
                </div>
            `;
        }).join('');

        container.innerHTML = progressoHTML;
    }

    async iniciarCurso(cursoId) {
        try {
            const response = await fetch(`/api/elearn/cursos/${cursoId}/iniciar?colaboradorId=${this.usuarioLogado.id}`, {
                method: 'POST'
            });

            if (response.ok) {
                const progresso = await response.json();
                await this.carregarProgresso();
                this.abrirCurso(cursoId, progresso.id);
            } else {
                throw new Error('Erro ao iniciar curso');
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao iniciar curso. Tente novamente.');
        }
    }

    continuarCurso(cursoId, progressoId) {
        this.abrirCurso(cursoId, progressoId);
    }

    async abrirCurso(cursoId, progressoId) {
        try {
            // Buscar dados do curso
            const responseCurso = await fetch(`/api/elearn/cursos/${cursoId}`);
            this.cursoAtual = await responseCurso.json();

            // Buscar questões
            const responseQuestoes = await fetch(`/api/elearn/cursos/${cursoId}/questoes`);
            this.questoesAtual = await responseQuestoes.json();

            this.progressoAtual = this.progresso.find(p => p.id === progressoId);

            // Mostrar seção do curso
            document.getElementById('cursosSection').style.display = 'none';
            document.getElementById('meusCursosSection').style.display = 'none';
            document.getElementById('cursoSection').style.display = 'block';

            // Atualizar header do curso
            document.getElementById('cursoTitulo').textContent = this.cursoAtual.titulo;
            document.getElementById('cursoInfo').innerHTML = `
                <div class="curso-info-detailed">
                    <span class="curso-nivel">${this.getNivelDescricao(this.cursoAtual.nivelRequerido)}</span>
                    <span class="curso-duracao">⏱️ ${this.cursoAtual.duracaoMinutos} min</span>
                    <span class="curso-competencia">🎯 ${this.cursoAtual.competenciaRelacionada}</span>
                </div>
            `;

            // Resetar módulos
            this.mostrarModuloEstudo();

        } catch (error) {
            console.error('Erro ao abrir curso:', error);
            alert('Erro ao carregar curso. Tente novamente.');
        }
    }

    mostrarModuloEstudo() {
        document.getElementById('moduloEstudo').style.display = 'block';
        document.getElementById('moduloProva').style.display = 'none';
        document.getElementById('moduloResultado').style.display = 'none';
    }

    async iniciarProva() {
        if (this.questoesAtual.length === 0) {
            alert('Não há questões disponíveis para este curso.');
            return;
        }

        document.getElementById('moduloEstudo').style.display = 'none';
        document.getElementById('moduloProva').style.display = 'block';

        this.exibirQuestoes();
        this.iniciarTimer();
    }

    exibirQuestoes() {
        const container = document.getElementById('questoesContainer');

        const questoesHTML = this.questoesAtual.map((questao, index) => `
            <div class="questao-item">
                <h4>Questão ${index + 1}</h4>
                <p>${questao.pergunta}</p>
                <div class="opcoes-questao">
                    <label class="opcao-label">
                        <input type="radio" name="questao_${questao.id}" value="A" required>
                        <span>A) ${questao.opcaoA}</span>
                    </label>
                    <label class="opcao-label">
                        <input type="radio" name="questao_${questao.id}" value="B">
                        <span>B) ${questao.opcaoB}</span>
                    </label>
                    <label class="opcao-label">
                        <input type="radio" name="questao_${questao.id}" value="C">
                        <span>C) ${questao.opcaoC}</span>
                    </label>
                    <label class="opcao-label">
                        <input type="radio" name="questao_${questao.id}" value="D">
                        <span>D) ${questao.opcaoD}</span>
                    </label>
                </div>
            </div>
        `).join('');

        container.innerHTML = questoesHTML;
    }

    iniciarTimer() {
        this.tempoRestante = 1800; // 30 minutos
        this.atualizarTimer();

        this.timerInterval = setInterval(() => {
            this.tempoRestante--;
            this.atualizarTimer();

            if (this.tempoRestante <= 0) {
                this.finalizarProvaAutomaticamente();
            }
        }, 1000);
    }

    atualizarTimer() {
        const minutos = Math.floor(this.tempoRestante / 60);
        const segundos = this.tempoRestante % 60;
        document.getElementById('provaTimer').textContent =
            `Tempo: ${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;

        // Mudar cor quando o tempo estiver acabando
        if (this.tempoRestante < 300) { // 5 minutos
            document.getElementById('provaTimer').style.background = '#e74c3c';
        }
    }

    finalizarProvaAutomaticamente() {
        clearInterval(this.timerInterval);
        alert('Tempo esgotado! Sua prova será enviada automaticamente.');
        this.finalizarProva();
    }

    async finalizarProva() {
        clearInterval(this.timerInterval);

        const form = document.getElementById('formProva');
        const formData = new FormData(form);
        const respostas = {};
        let acertos = 0;

        // Calcular nota
        this.questoesAtual.forEach(questao => {
            const respostaUsuario = formData.get(`questao_${questao.id}`);
            if (respostaUsuario === questao.respostaCorreta) {
                acertos++;
            }
            respostas[questao.id] = respostaUsuario || '';
        });

        const nota = Math.round((acertos / this.questoesAtual.length) * 100);

        try {
            const response = await fetch(`/api/elearn/progresso/${this.progressoAtual.id}/finalizar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    respostas: respostas,
                    nota: nota
                })
            });

            if (response.ok) {
                const resultado = await response.json();
                this.mostrarResultado(nota, acertos, resultado.concluido);
                await this.carregarProgresso();
            } else {
                throw new Error('Erro ao finalizar prova');
            }
        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao enviar prova. Tente novamente.');
        }
    }

    mostrarResultado(nota, acertos, aprovado) {
        document.getElementById('moduloProva').style.display = 'none';
        document.getElementById('moduloResultado').style.display = 'block';

        const resultadoHTML = `
            <div class="nota-final ${aprovado ? 'aprovado' : 'reprovado'}">
                ${nota}%
            </div>
            <p>Você acertou <strong>${acertos} de ${this.questoesAtual.length}</strong> questões</p>
            
            ${aprovado ?
            `<div class="certificado">
                    <h4>🎉 Parabéns! Você foi aprovado!</h4>
                    <p>Competência <strong>${this.cursoAtual.competenciaRelacionada} ${this.cursoAtual.nivelConcedido}</strong> 
                    adicionada ao seu perfil.</p>
                    <button class="btn-primary" onclick="elearn.verCertificado(${this.cursoAtual.id})">
                        📜 Emitir Certificado
                    </button>
                </div>` :
            `<div class="alerta">
                    <h4>📚 Estude um pouco mais</h4>
                    <p>Você precisa de pelo menos 70% para ser aprovado. Tente novamente!</p>
                    <button class="btn-primary" onclick="elearn.reiniciarProva()">
                        🔄 Refazer Prova
                    </button>
                </div>`
        }
            
            <button class="btn-secondary" onclick="elearn.voltarParaCursos()">
                ← Voltar aos Cursos
            </button>
        `;

        document.getElementById('resultadoContent').innerHTML = resultadoHTML;
    }

    reiniciarProva() {
        this.mostrarModuloEstudo();
    }

    async verCertificado(cursoId) {
        // Verificar se tem certificado
        const response = await fetch(`/api/elearn/colaborador/${this.usuarioLogado.id}/certificado/${cursoId}`);
        const temCertificado = await response.json();

        if (temCertificado) {
            const progresso = this.progresso.find(p => p.curso.id === cursoId && p.concluido);
            this.emitirCertificado(progresso);
        } else {
            alert('Você ainda não concluiu este curso!');
        }
    }

    emitirCertificado(progresso) {
        const curso = progresso.curso;
        const certificadoHTML = `
            <div style="padding: 2rem; text-align: center; background: white; border: 3px solid gold; border-radius: 15px;">
                <h1 style="color: #2c3e50; margin-bottom: 1rem;">🎓 Certificado de Conclusão</h1>
                <p style="font-size: 1.2rem; margin-bottom: 2rem;">Certificamos que</p>
                <h2 style="color: #667eea; margin-bottom: 2rem;">${this.usuarioLogado.nome}</h2>
                <p style="font-size: 1.1rem; margin-bottom: 2rem;">
                    concluiu com êxito o curso de<br>
                    <strong>${curso.titulo}</strong>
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
                        body { font-family: Arial, sans-serif; padding: 2rem; }
                        @media print { body { margin: 0; } }
                    </style>
                </head>
                <body>${certificadoHTML}</body>
            </html>
        `);
        novaJanela.document.close();
    }

    voltarParaCursos() {
        document.getElementById('cursoSection').style.display = 'none';
        document.getElementById('cursosSection').style.display = 'block';
        document.getElementById('meusCursosSection').style.display = 'none';

        this.cursoAtual = null;
        this.questoesAtual = [];
        clearInterval(this.timerInterval);

        this.carregarCursos();
    }

    mostrarMeusCursos() {
        document.getElementById('cursosSection').style.display = 'none';
        document.getElementById('meusCursosSection').style.display = 'block';
        document.getElementById('cursoSection').style.display = 'none';

        this.exibirMeusCursos();
    }

    configurarEventos() {
        document.getElementById('btnMeusCursos').addEventListener('click', () => {
            this.mostrarMeusCursos();
        });

        document.getElementById('formProva').addEventListener('submit', (e) => {
            e.preventDefault();
            if (confirm('Tem certeza que deseja finalizar a prova?')) {
                this.finalizarProva();
            }
        });

        // Voltar para cursos disponíveis ao clicar no logo
        document.querySelector('.elearn-header h1').addEventListener('click', () => {
            this.voltarParaCursos();
        });
    }

    getEmojiCurso(competencia) {
        const emojis = {
            'Java': '☕',
            'JavaScript': '📜',
            'Python': '🐍',
            'React': '⚛️',
            'Spring Boot': '🌱',
            'Banco de Dados': '🗄️',
            'Git': '📚',
            'HTML/CSS': '🎨'
        };
        return emojis[competencia] || '📖';
    }

    getNivelDescricao(nivel) {
        const niveis = {
            'D': 'Iniciante',
            'C': 'Básico',
            'B': 'Intermediário',
            'A': 'Avançado',
            'S': 'Especialista'
        };
        return `${nivel} - ${niveis[nivel] || nivel}`;
    }
}

// Inicializar plataforma
let elearn;

document.addEventListener('DOMContentLoaded', () => {
    elearn = new PlataformaElearn();
});