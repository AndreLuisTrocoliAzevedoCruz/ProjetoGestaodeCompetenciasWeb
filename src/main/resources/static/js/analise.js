// Estado dos filtros
let filtrosAtivos = {
    busca: '',
    setores: [],
    local: '',
    competencia: '',
    nivel: '',
    salario: '',
    status: ''
};

let todosColaboradores = [];

// Alternar visibilidade dos filtros avançados
function toggleFiltrosAvancados() {
    const sidebar = document.getElementById('filtrosSidebar');
    sidebar.style.display = sidebar.style.display === 'none' ? 'block' : 'none';
}

// Alternar entre abas de análise
function mostrarAnalise(tipo) {
    // Esconder todas as abas
    document.querySelectorAll('.analise-tab').forEach(tab => {
        tab.style.display = 'none';
    });

    // Remover classe active de todos os botões
    document.querySelectorAll('.btn-analise').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar aba selecionada e ativar botão
    document.getElementById(`analise${tipo.charAt(0).toUpperCase() + tipo.slice(1)}`).style.display = 'block';
    event.target.classList.add('active');
}

// Aplicar filtros
function aplicarFiltros() {
    console.log('Aplicando filtros...');

    // Coletar valores dos filtros CORRETAMENTE
    filtrosAtivos = {
        busca: document.getElementById('buscaRapida').value,
        setores: Array.from(document.getElementById('filtroSetor').selectedOptions).map(opt => opt.value),
        local: document.getElementById('filtroLocal').value,
        competencia: document.getElementById('filtroCompetencia').value,
        nivel: document.getElementById('filtroNivel').value,
        salario: document.getElementById('filtroSalario').value,
        status: document.getElementById('filtroStatus').value
    };

    console.log('Filtros ativos:', filtrosAtivos);
    atualizarFiltrosAtivos();
    carregarResultados();
}

// Limpar todos os filtros
function limparFiltros() {
    document.getElementById('buscaRapida').value = '';
    document.getElementById('filtroSetor').selectedIndex = -1;
    document.getElementById('filtroLocal').value = '';
    document.getElementById('filtroCompetencia').value = '';
    document.getElementById('filtroNivel').value = '';
    document.getElementById('filtroSalario').value = '';
    document.getElementById('filtroStatus').value = '';

    filtrosAtivos = {
        busca: '',
        setores: [],
        local: '',
        competencia: '',
        nivel: '',
        salario: '',
        status: ''
    };

    atualizarFiltrosAtivos();
    carregarResultados();
}

// Atualizar display dos filtros ativos
function atualizarFiltrosAtivos() {
    const container = document.getElementById('listaFiltrosAtivos');
    const filtros = [];

    if (filtrosAtivos.busca) {
        filtros.push(`<span class="filtro-ativo">Busca: "${filtrosAtivos.busca}"</span>`);
    }

    if (filtrosAtivos.setores.length > 0) {
        filtros.push(`<span class="filtro-ativo">Setores: ${filtrosAtivos.setores.join(', ')}</span>`);
    }

    if (filtrosAtivos.local) {
        filtros.push(`<span class="filtro-ativo">Local: "${filtrosAtivos.local}"</span>`);
    }

    if (filtrosAtivos.competencia) {
        filtros.push(`<span class="filtro-ativo">Competência: "${filtrosAtivos.competencia}"</span>`);
    }

    if (filtrosAtivos.nivel) {
        filtros.push(`<span class="filtro-ativo">Nível: ${filtrosAtivos.nivel}</span>`);
    }

    if (filtrosAtivos.salario) {
        filtros.push(`<span class="filtro-ativo">Salário: ${filtrosAtivos.salario}</span>`);
    }

    if (filtrosAtivos.status) {
        filtros.push(`<span class="filtro-ativo">Status: ${filtrosAtivos.status === 'true' ? 'Ativos' : 'Inativos'}</span>`);
    }

    if (filtros.length === 0) {
        container.innerHTML = '<span class="filtro-vazio">Nenhum filtro aplicado</span>';
    } else {
        container.innerHTML = filtros.join('');
    }
}

// Aplicar lógica de filtros (CORRIGIDA)
function aplicarFiltrosLogicamente(colaboradores) {
    return colaboradores.filter(colab => {
        // Filtro de busca textual
        if (filtrosAtivos.busca) {
            const busca = filtrosAtivos.busca.toLowerCase();
            const matchNome = colab.nome.toLowerCase().includes(busca);
            const matchUsuario = colab.usuario.toLowerCase().includes(busca);
            const matchCompetencias = colab.competencias?.some(comp =>
                comp.tipo.toLowerCase().includes(busca)
            ) || false;
            const matchLocal = colab.localTrabalho?.toLowerCase().includes(busca) || false;

            if (!matchNome && !matchUsuario && !matchCompetencias && !matchLocal) {
                return false;
            }
        }

        // Filtro por setor
        if (filtrosAtivos.setores.length > 0 && !filtrosAtivos.setores.includes(colab.setor)) {
            return false;
        }

        // Filtro por local (TEXTO LIVRE)
        if (filtrosAtivos.local && !colab.localTrabalho?.toLowerCase().includes(filtrosAtivos.local.toLowerCase())) {
            return false;
        }

        // Filtro por competência
        if (filtrosAtivos.competencia && !colab.competencias?.some(comp =>
            comp.tipo.toLowerCase().includes(filtrosAtivos.competencia.toLowerCase())
        )) {
            return false;
        }

        // Filtro por nível
        if (filtrosAtivos.nivel && !colab.competencias?.some(comp =>
            comp.nivel === filtrosAtivos.nivel
        )) {
            return false;
        }

        // Filtro por salário (CORRIGIDO)
        if (filtrosAtivos.salario) {
            const salario = colab.salario;
            switch(filtrosAtivos.salario) {
                case '3000-4000':
                    if (salario < 3000 || salario > 4000) return false;
                    break;
                case '4001-5000':
                    if (salario < 4001 || salario > 5000) return false;
                    break;
                case '5001-6000':
                    if (salario < 5001 || salario > 6000) return false;
                    break;
                case '6001+':
                    if (salario < 6001) return false;
                    break;
            }
        }

        // Filtro por status
        if (filtrosAtivos.status && colab.ativo.toString() !== filtrosAtivos.status) {
            return false;
        }

        return true;
    });
}

// Atualizar métricas (CORRIGIDA)
function atualizarMetricas(todos, filtrados) {
    document.getElementById('totalColaboradores').textContent = todos.length;

    // Encontrar setor mais comum
    const setores = todos.reduce((acc, colab) => {
        if (colab.setor) {
            acc[colab.setor] = (acc[colab.setor] || 0) + 1;
        }
        return acc;
    }, {});

    const setorPrincipal = Object.keys(setores).length > 0
        ? Object.keys(setores).reduce((a, b) => setores[a] > setores[b] ? a : b)
        : 'N/A';
    document.getElementById('setorPrincipal').textContent = setorPrincipal;

    // Encontrar local mais comum
    const locais = todos.reduce((acc, colab) => {
        if (colab.localTrabalho) {
            acc[colab.localTrabalho] = (acc[colab.localTrabalho] || 0) + 1;
        }
        return acc;
    }, {});

    const localPrincipal = Object.keys(locais).length > 0
        ? Object.keys(locais).reduce((a, b) => locais[a] > locais[b] ? a : b)
        : 'N/A';
    document.getElementById('localPrincipal').textContent = localPrincipal;

    // Encontrar competência mais comum
    const competencias = todos.reduce((acc, colab) => {
        colab.competencias?.forEach(comp => {
            acc[comp.tipo] = (acc[comp.tipo] || 0) + 1;
        });
        return acc;
    }, {});

    const competenciaTop = Object.keys(competencias).length > 0
        ? Object.keys(competencias).reduce((a, b) => competencias[a] > competencias[b] ? a : b)
        : 'N/A';
    document.getElementById('competenciaTop').textContent = competenciaTop;
}

// Carregar resultados (CORRIGIDO)
async function carregarResultados() {
    const resultadosGrid = document.getElementById('resultadosGrid');
    const semResultados = document.getElementById('semResultados');

    try {
        // Mostrar loading
        resultadosGrid.innerHTML = `
            <div class="loading-resultados">
                <div class="loading-spinner">⏳</div>
                <p>Carregando colaboradores...</p>
            </div>
        `;

        // Buscar todos os colaboradores
        const response = await fetch('/colaboradores/listar');
        const colaboradores = await response.json();
        todosColaboradores = colaboradores;

        // Aplicar filtros
        const resultadosFiltrados = aplicarFiltrosLogicamente(colaboradores);

        // Atualizar métricas CORRETAMENTE
        atualizarMetricas(colaboradores, resultadosFiltrados);

        // Atualizar contador
        document.getElementById('contadorResultados').textContent =
            `Mostrando ${resultadosFiltrados.length} de ${colaboradores.length} colaboradores`;

        // Mostrar resultados ou mensagem de vazio
        if (resultadosFiltrados.length === 0) {
            resultadosGrid.style.display = 'none';
            semResultados.style.display = 'block';
        } else {
            resultadosGrid.style.display = 'grid';
            semResultados.style.display = 'none';
            resultadosGrid.innerHTML = resultadosFiltrados.map(colab => criarCardColaborador(colab)).join('');
        }

    } catch (error) {
        console.error('Erro ao carregar resultados:', error);
        resultadosGrid.innerHTML = '<p style="color: red; text-align: center;">Erro ao carregar colaboradores</p>';
    }
}

// Criar card de colaborador
function criarCardColaborador(colab) {
    const competenciasHTML = colab.competencias && colab.competencias.length > 0
        ? colab.competencias.map(comp =>
            `<span class="competencia-badge">${comp.tipo} (${comp.nivel})</span>`
        ).join('')
        : '<span class="competencia-badge">Sem competências</span>';

    return `
        <div class="colaborador-card">
            <div class="colaborador-header">
                <div>
                    <div class="colaborador-nome">${colab.nome}</div>
                    <div class="colaborador-info">${colab.idade} anos • ${colab.usuario}</div>
                </div>
            </div>
            <div>
                <span class="colaborador-setor">${colab.setor || 'Sem setor'}</span>
                <span class="colaborador-local">${colab.localTrabalho || 'Sem local'}</span>
            </div>
            <div class="colaborador-info">
                <strong>Salário:</strong> ${formatarMoeda(colab.salario)}
            </div>
            <div class="competencias-list">
                ${competenciasHTML}
            </div>
        </div>
    `;
}

// Formatar moeda
function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

// Análise de Orçamento
function realizarAnaliseOrcamento() {
    const orcamentoMaximo = parseFloat(document.getElementById('orcamentoMaximo').value);

    if (!orcamentoMaximo) {
        alert('Por favor, informe o orçamento máximo!');
        return;
    }

    const colaboradoresFiltrados = aplicarFiltrosLogicamente(todosColaboradores);

    if (colaboradoresFiltrados.length === 0) {
        alert('Não há colaboradores para analisar! Ajuste os filtros primeiro.');
        return;
    }

    const custoTotal = colaboradoresFiltrados.reduce((sum, colab) => sum + colab.salario, 0);
    const diferencaOrcamento = custoTotal - orcamentoMaximo;
    const percentualOrcamento = (custoTotal / orcamentoMaximo) * 100;
    const orcamentoEstourado = diferencaOrcamento > 0;

    const html = `
        <div class="analise-card orcamento ${orcamentoEstourado ? '' : 'positivo'}">
            <h4>💰 ${orcamentoEstourado ? '⚠️' : '✅'} Situação Orçamentária</h4>
            <div class="analise-metrica ${orcamentoEstourado ? 'negativo' : 'positivo'}">
                ${formatarMoeda(custoTotal)} / ${formatarMoeda(orcamentoMaximo)}
            </div>
            <div class="analise-descricao">
                ${orcamentoEstourado
        ? `Estourando orçamento em <strong>${formatarMoeda(diferencaOrcamento)}</strong> (${percentualOrcamento.toFixed(1)}% do planejado)`
        : `Dentro do orçamento! <strong>${formatarMoeda(-diferencaOrcamento)}</strong> disponíveis`
    }
            </div>
            <div class="analise-descricao">
                <strong>${colaboradoresFiltrados.length} colaboradores</strong> analisados
            </div>
            ${orcamentoEstourado ?
        '<div class="alerta">💡 <strong>Recomendação:</strong> Considere reduzir a equipe, realocar para outros setores ou revisar o orçamento</div>' :
        '<div class="sugestao">✅ <strong>Excelente!</strong> Orçamento saudável! Pode considerar expansão ou investimento em treinamentos</div>'
    }
        </div>
    `;

    document.getElementById('resultadosOrcamento').innerHTML = html;
}

// Análise de Competências
function realizarAnaliseCompetencias() {
    const competenciasExigidas = document.getElementById('competenciasExigidas').value
        .split(',')
        .map(comp => comp.trim())
        .filter(comp => comp.length > 0);
    const nivelMinimo = document.getElementById('nivelMinimo').value;

    if (competenciasExigidas.length === 0) {
        alert('Por favor, informe as competências exigidas!');
        return;
    }

    const colaboradoresFiltrados = aplicarFiltrosLogicamente(todosColaboradores);

    if (colaboradoresFiltrados.length === 0) {
        alert('Não há colaboradores para analisar! Ajuste os filtros primeiro.');
        return;
    }

    const analiseCompetencias = competenciasExigidas.map(competencia => {
        const colaboradoresComCompetencia = colaboradoresFiltrados.filter(colab =>
            colab.competencias?.some(comp =>
                comp.tipo.toLowerCase().includes(competencia.toLowerCase()) &&
                comp.nivel >= nivelMinimo
            )
        );

        return {
            competencia,
            quantidade: colaboradoresComCompetencia.length,
            suficiente: colaboradoresComCompetencia.length >= Math.ceil(colaboradoresFiltrados.length * 0.3)
        };
    });

    const competenciasComProblema = analiseCompetencias.filter(comp => !comp.suficiente);

    const html = `
        <div class="analise-card competencias">
            <h4>🎯 Análise de Competências</h4>
            <div class="analise-descricao">
                Avaliando <strong>${competenciasExigidas.length} competências</strong> em <strong>${colaboradoresFiltrados.length} colaboradores</strong>
            </div>
            
            ${analiseCompetencias.map(comp => `
                <div class="competencia-status">
                    <span class="competencia-nome">${comp.competencia}</span>
                    <span class="competencia-contagem ${comp.suficiente ? 'suficiente' : 'insuficiente'}">
                        ${comp.quantidade} / ${Math.ceil(colaboradoresFiltrados.length * 0.3)}
                    </span>
                </div>
            `).join('')}
            
            ${competenciasComProblema.length > 0 ?
        `<div class="alerta">
                    ⚠️ <strong>Atenção:</strong> ${competenciasComProblema.length} competência(s) com coverage insuficiente<br>
                    <small>Recomendado: pelo menos 30% da equipe com cada competência no nível ${nivelMinimo}+</small>
                </div>` :
        '<div class="sugestao">✅ <strong>Perfeito!</strong> Todas as competências estão bem distribuídas na equipe</div>'
    }
        </div>
    `;

    document.getElementById('resultadosCompetencias').innerHTML = html;
}

// Análise do Perfil da Equipe
function realizarAnaliseEquipe() {
    const colaboradoresFiltrados = aplicarFiltrosLogicamente(todosColaboradores);

    if (colaboradoresFiltrados.length === 0) {
        alert('Não há colaboradores para analisar! Ajuste os filtros primeiro.');
        return;
    }

    const custoTotal = colaboradoresFiltrados.reduce((sum, colab) => sum + colab.salario, 0);
    const mediaSalarial = custoTotal / colaboradoresFiltrados.length;

    // Distribuição por setor
    const setores = colaboradoresFiltrados.reduce((acc, colab) => {
        acc[colab.setor] = (acc[colab.setor] || 0) + 1;
        return acc;
    }, {});

    const setorPrincipal = Object.keys(setores).reduce((a, b) => setores[a] > setores[b] ? a : b, 'N/A');

    const html = `
        <div class="analise-card equipe">
            <h4>👥 Perfil da Equipe</h4>
            <div class="analise-metrica neutro">${colaboradoresFiltrados.length} colaboradores</div>
            <div class="analise-descricao">
                <strong>Custo total:</strong> ${formatarMoeda(custoTotal)}<br>
                <strong>Média salarial:</strong> ${formatarMoeda(mediaSalarial)}<br>
                <strong>Setor principal:</strong> ${setorPrincipal}<br>
                <strong>Representatividade:</strong> ${((colaboradoresFiltrados.length / todosColaboradores.length) * 100).toFixed(1)}% da empresa
            </div>
            
            <div class="analise-descricao" style="margin-top: 1rem;">
                <strong>Distribuição por Setor:</strong><br>
                ${Object.entries(setores).map(([setor, qtd]) =>
        `• ${setor}: ${qtd} (${((qtd / colaboradoresFiltrados.length) * 100).toFixed(1)}%)`
    ).join('<br>')}
            </div>
            
            <div class="sugestao">
                📊 <strong>Insight:</strong> Esta equipe representa um custo mensal de ${formatarMoeda(custoTotal)} 
                com média de ${formatarMoeda(mediaSalarial)} por colaborador
            </div>
        </div>
    `;

    document.getElementById('resultadosEquipe').innerHTML = html;
}

// Exportar resultados
function exportarResultados() {
    alert('Funcionalidade de exportação será implementada em breve! 📤');
}

// Inicializar página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página de análise carregada!');
    carregarResultados();

    // Event listener para busca em tempo real
    document.getElementById('buscaRapida').addEventListener('input', function() {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            aplicarFiltros();
        }, 500);
    });
});