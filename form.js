
const STORAGE_KEY = 'alunos_escola';

const form = document.querySelector('#aluno-form');
const idField = document.querySelector('#aluno-id');
const nomeField = document.querySelector('#nome');
const emailField = document.querySelector('#email');
const turmaField = document.querySelector('#turma');
const dataNascimentoField = document.querySelector('#dataNascimento');
const formTitle = document.querySelector('#form-title');
const message = document.querySelector('#message');


function carregarStorage() {
  const dados = localStorage.getItem(STORAGE_KEY);
  if (dados) {
    return JSON.parse(dados);
  }
  return [];
}


function salvarStorage(alunos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(alunos));
  console.log('💾 Dados salvos no localStorage:', alunos.length, 'alunos');
}


function gerarProximoId(alunos) {
  if (alunos.length === 0) return 1001;
  return Math.max(...alunos.map(a => a.id)) + 1;
}


function showMessage(text, type = 'success') {
  if (!message) return;
  message.textContent = text;
  message.className = type === 'success' ? 'alert alert-success' : 'alert alert-danger';
  message.style.display = 'block';
  setTimeout(() => { message.style.display = 'none'; }, 3000);
}


function carregarAluno(id) {
  try {

    const alunos = carregarStorage();
    const aluno = alunos.find(a => a.id == id);

    if (aluno) {
      idField.value = aluno.id;
      nomeField.value = aluno.nome;
      emailField.value = aluno.email;
      turmaField.value = aluno.turma;
      dataNascimentoField.value = aluno.dataNascimento || '';
      formTitle.textContent = 'Editar Aluno';
      console.log('✏️ Carregado para edição:', aluno);
    } else {
      showMessage('Aluno não encontrado', 'error');
      setTimeout(() => location.href = 'index.html', 2000);
    }



  } catch (e) {
    console.error('Erro:', e);
    showMessage('Erro ao carregar dados', 'error');
  }
}


function salvarAluno(e) {
  e.preventDefault();


  const alunoData = {
    nome: nomeField.value.trim(),
    email: emailField.value.trim(),
    turma: turmaField.value,
    dataNascimento: dataNascimentoField.value
  };

  if (!alunoData.nome || !alunoData.email || !alunoData.turma) {
    showMessage('Preencha todos os campos obrigatórios', 'error');
    return;
  }

  try {
    const alunos = carregarStorage();

    if (idField.value) {
      const id = parseInt(idField.value);
      const index = alunos.findIndex(a => a.id === id);

      if (index !== -1) {
        alunos[index] = { id, ...alunoData };
        salvarStorage(alunos);
        console.log('✅ Aluno atualizado:', alunos[index]);
        showMessage('Aluno atualizado com sucesso', 'success');
        setTimeout(() => location.href = 'index.html', 700);


      }
    } else {

      const novoId = gerarProximoId(alunos);
      const novoAluno = { id: novoId, ...alunoData };
      alunos.push(novoAluno);
      salvarStorage(alunos);
      console.log('✅ Novo aluno criado:', novoAluno);
      showMessage('Aluno cadastrado com sucesso', 'success');
      setTimeout(() => location.href = 'index.html', 700);


    }
  } catch (e) {
    console.error('Erro:', e);
    showMessage('Erro ao salvar dados', 'error');
  }
}


document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 Sistema iniciado - form.html');
  form.addEventListener('submit', salvarAluno);
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  if (id) {
    console.log('📝 Modo edição - ID:', id);
    carregarAluno(id);
  } else {
    console.log('➕ Modo criação');
  }
});