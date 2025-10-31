
// trocar nome de cartao ao mudar o input de nome
const nomeInput = document.getElementById("nome-input");
const cartaoNome = document.getElementById("cartao-nome");

nomeInput.addEventListener("input", function(event){
    cartaoNome.textContent = event.target.value;
})


// mudar cor de cartao quando clica nos botões de troca
const card = document.getElementById("cartao");

const buttonBlue = document.getElementById("btn-azul");
const buttonGreen = document.getElementById("btn-verde");

buttonBlue.addEventListener("click", (event) => {
    if(card.classList.contains("fundo-verde")){
        card.classList.remove("fundo-verde");
    }

    card.classList.add("fundo-azul");
})

buttonGreen.addEventListener("click", (event) => {
    if(card.classList.contains("fundo-azul")){
        card.classList.remove("fundo-azul");
    }

    card.classList.add("fundo-verde");
})


// alterar o estilo de fonte quando clicaco do botao #btn-fonte
const buttonFontAlternative = document.getElementById("btn-fonte");

buttonFontAlternative.addEventListener("click", () => {
    card.classList.toggle("fonte-alternativa");
});


// mudar ícone quando alterado a seleção
const selectImage = document.getElementById("imagem-select");
const cardImage = document.getElementById("cartao-img");

selectImage.addEventListener("change", (event) => {
    cardImage.setAttribute('src', event.target.value);
});


// adicionar habilidade quando clicado ao botao #btn-adicionar
const inputHability = document.getElementById("habilidade-input");
const buttonAddHability = document.getElementById("btn-adicionar");
const listHability = document.getElementById("lista-habilidades");

buttonAddHability.addEventListener("click", (event) => {
    const hability = document.createElement("li");
    hability.textContent = inputHability.value;

    listHability.appendChild(hability);
    inputHability.value = "";
});