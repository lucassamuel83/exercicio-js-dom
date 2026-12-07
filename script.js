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