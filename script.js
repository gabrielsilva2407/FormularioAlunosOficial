
const STORAGE_KEY = 'alunos_escola';


const tbody = document.querySelector('#alunos-table tbody');
const loading = document.querySelector('#loading');
const message = document.querySelector('#message');


function carregarStorage() {
    const dados = localStorage.getItem(STORAGE_KEY);
    if (dados) {
        console.log('✅ Dados carregados do localStorage');
        return JSON.parse(dados);
    }
}


function salvarStorage(alunos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alunos));
    console.log('💾 Dados salvos no localStorage:', alunos.length, 'alunos');
}


function setLoading(on) {
    if (!loading) return;
    loading.style.display = on ? 'block' : 'none';
}


function showMessage(text, type = 'success') {
    if (!message) return;
    message.textContent = text;
    message.className = type === 'success' ? 'alert alert-success' : 'alert alert-danger';
    message.style.display = 'block';
    setTimeout(() => { message.style.display = 'none'; }, 3000);
}


function formatarData(data) {
    if (!data) return '-';
    try {
        return new Date(data + 'T00:00').toLocaleDateString('pt-BR');
    } catch (e) {
        return '-';
    }
}

function carregarAlunos() {
    setLoading(true);
    
    try {
        
        const alunos = carregarStorage();
        renderizar(alunos);
        
       
        
    } catch (e) {
        console.error('Erro:', e);
        showMessage('Erro ao carregar dados', 'error');
    } finally {
        setLoading(false);
    }
}

function renderizar(alunos) {
    tbody.innerHTML = '';
    
    if (!alunos || alunos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">Nenhum aluno cadastrado</td></tr>';
        return;
    }
    
    alunos.forEach(a => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${a.id}</td>
            <td>${a.nome}</td>
            <td>${a.email}</td>
            <td><span class="badge bg-info">${a.turma}</span></td>
            <td>${formatarData(a.dataNascimento)}</td>
            <td>
                <a class="btn btn-sm btn-primary" href="form.html?id=${a.id}">Editar</a>
                <button class="btn btn-sm btn-danger btn-delete" data-id="${a.id}" data-nome="${a.nome}">Excluir</button>
            </td>`;
        tbody.appendChild(tr);
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const nome = btn.dataset.nome;
            if (confirm(`Confirmar exclusão do aluno "${nome}"?`)) {
                excluirAluno(id);
            }
        });
    });
}


function excluirAluno(id) {
    setLoading(true);
    
    try {
        
        let alunos = carregarStorage();
        alunos = alunos.filter(a => a.id !== id);
        salvarStorage(alunos);
        showMessage('Aluno excluído com sucesso', 'success');
        carregarAlunos();
        
        
    } catch (e) {
        console.error('Erro:', e);
        showMessage('Erro ao excluir aluno', 'error');
    } finally {
        setLoading(false);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Sistema iniciado - index.html');
    carregarAlunos();
});