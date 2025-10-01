const botaoNao = document.getElementById("nao");

// Função para teleportar o botão "Não"
function teleportar() {
  const largura = window.innerWidth - botaoNao.offsetWidth;
  const altura = window.innerHeight - botaoNao.offsetHeight;
  const x = Math.floor(Math.random() * largura);
  const y = Math.floor(Math.random() * altura);
  botaoNao.style.left = x + "px";
  botaoNao.style.top = y + "px";
}

// Teleporta quando clica
botaoNao.addEventListener("click", teleportar);

// Teleporta quando tenta passar o mouse
botaoNao.addEventListener("mouseenter", teleportar);
