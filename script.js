const formulario = document.getElementById('meuFormulario');
const inputNome = document.getElementById('nomeCompleto');
const inputEmail = document.getElementById('email');
const erroNome = document.getElementById('erroNome');
const erroEmail = document.getElementById('erroEmail');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    let formularioValido = true;

    if (inputNome.value.trim() === '') {
        erroNome.textContent = 'O nome completo é obrigatório.';
        inputNome.classList.add('input-erro');
        formularioValido = false;
    } else if (inputNome.value.trim().length < 3) {
        erroNome.textContent = 'O nome deve ter pelo menos 3 letras.';
        inputNome.classList.add('input-erro');
        formularioValido = false;
    } else {
        erroNome.textContent = '';
        inputNome.classList.remove('input-erro');
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (inputEmail.value.trim() === '') {
        erroEmail.textContent = 'O e-mail é obrigatório.';
        inputEmail.classList.add('input-erro');
        formularioValido = false;
    } else if (!regexEmail.test(inputEmail.value.trim())) {
        erroEmail.textContent = 'Por favor, insira um e-mail válido (ex: seu@email.com).';
        inputEmail.classList.add('input-erro');
        formularioValido = false;
    } else {
        erroEmail.textContent = '';
        inputEmail.classList.remove('input-erro');
    }

    if (formularioValido) {
        alert('Formulário enviado com sucesso!');
        formulario.reset();
    }
});

const btnAumentar = document.getElementById('aumentarFonte');
const btnDiminuir = document.getElementById('diminuirFonte');
const container = document.querySelector('.container');
let tamanhoFonteAtual = 16;

const atualizarTamanhoTexto = (novoTamanho) => {
    container.style.fontSize = `${novoTamanho}px`;
    inputNome.style.fontSize = `${novoTamanho}px`;
    inputEmail.style.fontSize = `${novoTamanho}px`;
    btnAumentar.style.fontSize = `${novoTamanho * 0.8}px`;
    btnDiminuir.style.fontSize = `${novoTamanho * 0.8}px`;
};

btnAumentar.addEventListener('click', () => {
    if (tamanhoFonteAtual < 24) {
        tamanhoFonteAtual += 2;
        atualizarTamanhoTexto(tamanhoFonteAtual);
    }
});

btnDiminuir.addEventListener('click', () => {
    if (tamanhoFonteAtual > 14) {
        tamanhoFonteAtual -= 2;
        atualizarTamanhoTexto(tamanhoFonteAtual);
    }
});