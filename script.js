const botaoMensagem = document.getElementById("botaoMensagem")
const mensagem = document.getElementById("mensagem")

const aprendizados = [
    {
        tema: 'HTML'
        pergunta: 'Qual é a diferença entre id e class?'
        resposta: 'O id identifica um unico elemento. A class pode ser usada em vários elementos'
        entendimento: 'Entendi que o uso do id para algo especifico e class oara repetir estilos'
    },
    {
        tema: 'CSS'
        pergunta: 'Quando usar o flexbox e grid?'
        resposta: 'Flexbox organiza elemnentos em uma direção. Grid organiza elementos em linhas e colunas'
        entendimento: 'Entendi que grid é melhor para montar areas com varios cards'
    },
    {
        tema: 'JavaScript'
        pergunta: 'Para que serve uma função?'
        resposta: 'Uma função guarda um conjunto de comandos que podem ser executados quando forem chamados'
        entendimento: 'Entendi que funções ajudam a organizar e reaproveitar código'
    }
]

function alterarTexto(){
    // mensagem.textContent = "Bem-vindo ao meu portfólio! Este projeto foi criado com HTML, CSS e JavaScript."
    alert('Bem-vindo ao meu portfólio! Este projeto foi criado com HTML, CSS e JavaScript.')
}

function mostrarTecnologias(tecnologia){
    const texto = document.getElementById("tecnologiaSelecionada");

    texto.textContent = "Você selecionou: " + tecnologia;

}

document.body.classList.toggle('light-mode');

function renderizarAprendizados(lista){
    const listaAprendizados = document.getElementById("listaAprendizados")
    const contadorAprendizados = document.getElementById("contadorAprendizados")

    if(!listaAprendizados || !contadorAprendizados){

        return;
    }

    listaAprendizados.innerHTML = "";
    
    for(let cont = 0; cont < lista.length; cont++){
        listaAprendizados.innerHTML += `
        <article class="aprendizado">
            <span>${lista[cont].tema}</span>
            <h3>${lista[cont].pergunta}</h3>
            <p><strong>Resposta:</strong> ${lista[cont].resposta}</p>
            <p><strong>O que entendi:</strong> ${lista[cont].entendimento}</p>
        </article>
    `
    }

    contadorAprendizados.textContent = "Total de Aprendizados: " + lista.length
}

renderizarAprendizados(aprendizados)