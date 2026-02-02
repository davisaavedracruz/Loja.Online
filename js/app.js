// Guarda o valor total do carrinho
let total = 0;

// Função chamada quando clica em "Adicionar"
function adicionar() {

  // Pega o produto selecionado
  let produto = document.getElementById("produto").value;
  
  // Pega a quantidade digitada
  let quantidade = document.getElementById("quantidade").value;

  // Se a quantidade for vazia ou menor que 1, para tudo
  if (quantidade <= 0 || quantidade === "") {
    alert("Digite uma quantidade válida!");
    return;
  }

  // Separa nome e preço do produto
  // Ex: "Celular - R$1400"
  let nomeProduto = produto.split(" - ")[0];
  let precoProduto = produto.split("R$")[1];

  // Converte o preço para número
  precoProduto = Number(precoProduto);

  // Calcula o subtotal desse item
  let subtotal = precoProduto * quantidade;

  // Soma no total geral
  total += subtotal;

  // Cria um novo item no carrinho
  let lista = document.getElementById("lista-produtos");

  lista.innerHTML += `
    <section class="carrinho__produtos__produto">
      <span class="texto-azul">${quantidade}x</span> 
      ${nomeProduto} 
      <span class="texto-azul">R$${subtotal}</span>
    </section>
  `;

  // Atualiza o total na tela
  document.getElementById("valor-total").innerText = `R$${total}`;

  // Limpa o campo quantidade
  document.getElementById("quantidade").value = "";
}

// Função chamada quando clica em "Limpar"
function limpar() {

  // Zera o total
  total = 0;

  // Limpa a lista de produtos
  document.getElementById("lista-produtos").innerHTML = "";

  // Reseta o valor total na tela
  document.getElementById("valor-total").innerText = "R$0";

  // Limpa o campo quantidade
  document.getElementById("quantidade").value = "";
}