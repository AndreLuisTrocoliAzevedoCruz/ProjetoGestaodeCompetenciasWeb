document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value.trim();
    const senha = document.getElementById('senha').value;

    if (!usuario || !senha) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    try {
        console.log('Tentando login:', usuario);

        // Primeiro, busca o colaborador pelo usuário
        const response = await fetch(`/colaboradores/usuario/${usuario}`);

        if (!response.ok) {
            throw new Error('Usuário não encontrado!');
        }

        const colaborador = await response.json();
        console.log('Colaborador encontrado:', colaborador);

        // Verifica a senha
        if (colaborador.senha === senha) {
            if (colaborador.ativo) {
                // ✅ LOGIN BEM-SUCEDIDO - Redirecionar para o portal
                sessionStorage.setItem('usuarioLogado', JSON.stringify(colaborador));
                window.location.href = '/portal-funcionario';
            } else {
                alert('Conta desativada. Entre em contato com o administrador.');
            }
        } else {
            alert('Senha incorreta!');
        }

    } catch (error) {
        console.error('Erro no login:', error);
        alert('Erro ao fazer login: ' + error.message);
    }
});