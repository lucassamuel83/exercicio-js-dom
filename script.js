const idade = 17;

if (idade >= 18) {
    console.log("A pessoa é maior de idade.");
} else {
    console.log("A pessoa é menor de idade.");
}


for (let i = 1; i <= 10; i++) {
    console.log(i);
}


const tecnologias = ["HTML", "CSS", "JavaScript", "Git"];

tecnologias.forEach(function(tech) {
    console.log(tech);
});


const titulo = document.querySelector("h1");
const botao = document.querySelector("button");

botao.addEventListener("click", function() {
    titulo.textContent = "O texto foi alterado com sucesso!";
});


const minhaCaixa = document.querySelector(".caixa");
const btnToggle = document.querySelector("#btnToggle");

btnToggle.addEventListener("click", function() {
    minhaCaixa.classList.toggle("ativa");
});


const input = document.querySelector("#meuInput");
const btnLer = document.querySelector("#btnLer");
const paragrafo = document.querySelector("#resultado");

btnLer.addEventListener("click", function() {
    paragrafo.textContent = input.value;
});


const inputIdade = document.querySelector("#inputIdade");
const btnVerificar = document.querySelector("#btnVerificar");
const resultadoIdade = document.querySelector("#resultadoIdade");

btnVerificar.addEventListener("click", function() {
    const valorIdade = Number(inputIdade.value);

    if (valorIdade >= 18) {
        resultadoIdade.textContent = "Acesso liberado";
    } else {
        resultadoIdade.textContent = "Acesso negado";
    }
});


const btnAddSimples = document.querySelector("#btnAddSimples");
const listaSimples = document.querySelector("#listaSimples");

btnAddSimples.addEventListener("click", function() {
    const novoItem = document.createElement("li");
    novoItem.textContent = "Novo item";
    listaSimples.appendChild(novoItem);
});


const inputItem = document.querySelector("#inputItem");
const btnAdicionar = document.querySelector("#btnAdicionar");
const listaTarefas = document.querySelector("#listaTarefas");

btnAdicionar.addEventListener("click", function() {
    const texto = inputItem.value.trim();

    if (texto !== "") {
        const li = document.createElement("li");
        li.textContent = texto;

        // Extra: ao clicar no próprio item, ele remove-se da tela
        li.addEventListener("click", function() {
            li.remove();
        });

        listaTarefas.appendChild(li);
        inputItem.value = "";
    }
});


const formulario = document.querySelector("#meuFormulario");
const inputNome = document.querySelector("#inputNome");
const feedbackForm = document.querySelector("#feedbackForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    feedbackForm.textContent = "Confirmação recebida! Olá, " + inputNome.value + ".";
    formulario.reset();
});