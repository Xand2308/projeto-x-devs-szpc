/*
OBJETIVO 1 - Quando clicarmos na seta de avançar temos que mostrar o proximo cartão da lista.
  - Passo - 1 - Dar um jeito de pegar o elemento HTML da seta avançar.
  - Passo - 2 - Dar um jeito de indentificar o clique do usuário na seta avançar.
  - Passo - 3 - fazer aparacer o proximo cartão da lista .
  - Passo - 4 - Buscar o cartão que está selecionado e esconder.
  
OBJETIVO 2 - Quando clicarmos na seta de voltar temos que mostrar o cartão anterior da lista.
  - Passo - 1 - Dar um jeito de pegar o elemento HTML da seta voltar.
  - Passo - 2 - Dar um jeito de identificar o clique do usuário ba seta voltar.
  - Passo - 3 - Fazer aparecer o cartão anterior na lista.
  - Passo - 4 - Buscar o cartão que esta selecionado e esconder.  
 
*/

const btnAvancar = document.getElementById("btn-avancar");
const btnVoltar = document.getElementById("btn-voltar");
let cartaoAtual = 0;

const cartoes = document.querySelectorAll(".cartao");

btnAvancar.addEventListener("click", function () {
  const ehUltimoCartao = cartaoAtual === cartoes.length - 1;
  if (ehUltimoCartao) return;

  esconderCartaoSelecionado();

  cartaoAtual++;
  mostrarCartao();
});

btnVoltar.addEventListener("click", function () {
  const ehPrimeiroCartao = cartaoAtual === 0;
  if (ehPrimeiroCartao) return;

  esconderCartaoSelecionado();

  cartaoAtual--;
  mostrarCartao();
});

function mostrarCartao() {
  cartoes[cartaoAtual].classList.add("selecionado");
}

function esconderCartaoSelecionado() {
  const cartaoSelecionado = document.querySelector(".selecionado");
  cartaoSelecionado.classList.remove("selecionado");
}
