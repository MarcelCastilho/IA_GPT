const aprendizados = [
    {
        tema: 'HTML',
        pergunta: 'Qual é a diferença entre id e class?',
        resposta: 'O id identifica um único elemento. A class pode ser usada em vários elementos.',
        entendimento: 'Entendi que o id é para algo específico e a class pode ser reaproveitada.'
    },
    {
        tema: 'CSS',
        pergunta: 'Quando usar flexbox e grid?',
        resposta: 'Flexbox organiza elementos em uma direção. Grid organiza em linhas e colunas.',
        entendimento: 'Entendi que grid é melhor para montar áreas com vários cards.'
    },
    {
        tema: 'JavaScript',
        pergunta: 'Para que serve uma função?',
        resposta: 'Uma função guarda um conjunto de comandos que podem ser executados quando forem chamados.',
        entendimento: 'Entendi que funções ajudam a organizar e reaproveitar código.'
    }
];

function alterarTexto() {
    const mensagem = document.getElementById('mensagem');

    if (!mensagem) {
        return;
    }

    mensagem.textContent = 'Bem-vindo ao meu portfólio! Este projeto foi criado com HTML, CSS e JavaScript.';
}

function mostrarTecnologias(tecnologia) {
    const texto = document.getElementById('tecnologiaSelecionada');

    if (!texto) {
        return;
    }

    texto.textContent = 'Você selecionou: ' + tecnologia;
}

function renderizarAprendizados(lista) {
    const listaAprendizados = document.getElementById('listaAprendizados');
    const contadorAprendizados = document.getElementById('contadorAprendizados');

    if (!listaAprendizados) {
        return;
    }

    listaAprendizados.innerHTML = '';

    lista.forEach((item) => {
        listaAprendizados.innerHTML += `
            <article class="aprendizado">
                <span>${item.tema}</span>
                <h3>${item.pergunta}</h3>
                <p><strong>Resposta:</strong> ${item.resposta}</p>
                <p><strong>O que entendi:</strong> ${item.entendimento}</p>
            </article>
        `;
    });

    if (contadorAprendizados) {
        contadorAprendizados.textContent = 'Total de Aprendizados: ' + lista.length;
    }
}

function filtrarAprendizados(tema) {
    const filtro = tema.toLowerCase();

    if (filtro === 'todos') {
        renderizarAprendizados(aprendizados);
        return;
    }

    const filtrados = aprendizados.filter((item) => item.tema.toLowerCase() === filtro);
    renderizarAprendizados(filtrados);
}

function mostrarOcultarAprendizados() {
    const listaAprendizados = document.getElementById('listaAprendizados');
    const botaoAprendizados = document.getElementById('botaoAprendizados');

    if (!listaAprendizados || !botaoAprendizados) {
        return;
    }

    listaAprendizados.classList.toggle('oculto');

    if (listaAprendizados.classList.contains('oculto')) {
        botaoAprendizados.textContent = 'Mostrar Aprendizados';
    } else {
        botaoAprendizados.textContent = 'Ocultar Aprendizados';
    }
}

function adicionarAprendizado(evento) {
    evento.preventDefault();

    const campoTema = document.getElementById('tema');
    const campoPergunta = document.getElementById('pergunta');
    const campoResposta = document.getElementById('resposta');
    const campoEntendimento = document.getElementById('entendimento');

    if (!campoTema || !campoPergunta || !campoResposta || !campoEntendimento) {
        return false;
    }

    if (
        campoTema.value.trim() === '' ||
        campoPergunta.value.trim() === '' ||
        campoResposta.value.trim() === '' ||
        campoEntendimento.value.trim() === ''
    ) {
        alert('Preencha todos os campos antes de adicionar.');
        return false;
    }

    const novoAprendizado = {
        tema: campoTema.value.trim(),
        pergunta: campoPergunta.value.trim(),
        resposta: campoResposta.value.trim(),
        entendimento: campoEntendimento.value.trim()
    };

    aprendizados.push(novoAprendizado);
    renderizarAprendizados(aprendizados);

    campoPergunta.value = '';
    campoResposta.value = '';
    campoEntendimento.value = '';
    campoTema.value = '';

    return false;
}

const THEME_KEY = 'portfolio-tema';

function atualizarTextoBotaoAparencia() {
    const botaoAparencia = document.getElementById('botao-aparencia');

    if (!botaoAparencia) {
        return;
    }

    const estaClaro = document.body.classList.contains('light-mode');
    botaoAparencia.textContent = estaClaro ? '☀️ Aparência' : '🌙 Aparência';
}

function aplicarTema(estaClaro) {
    document.body.classList.toggle('light-mode', estaClaro);
    localStorage.setItem(THEME_KEY, estaClaro ? 'light' : 'dark');
    atualizarTextoBotaoAparencia();
}

function alternarTema() {
    const estaClaro = !document.body.classList.contains('light-mode');
    aplicarTema(estaClaro);
}

function inicializarTema() {
    const temaSalvo = localStorage.getItem(THEME_KEY);

    if (temaSalvo === 'light') {
        aplicarTema(true);
    } else if (temaSalvo === 'dark') {
        aplicarTema(false);
    } else {
        aplicarTema(false);
    }

    const botaoAparencia = document.getElementById('botao-aparencia');

    if (!botaoAparencia) {
        return;
    }

    botaoAparencia.addEventListener('click', alternarTema);
}

renderizarAprendizados(aprendizados);
inicializarTema();