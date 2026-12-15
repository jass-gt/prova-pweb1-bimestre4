const form = document.getElementById("formProduto");
const promocao = document.getElementById("promocao");
const descontoInput = document.getElementById("desconto");
const msgSucesso = document.getElementById("mensagem-sucesso");

// Habilita / desabilita desconto
promocao.addEventListener("change", function() {
  descontoInput.disabled = !promocao.checked;
  if (!promocao.checked) {
    descontoInput.value = "";
    descontoInput.classList.remove("erro");
    document.getElementById("erro-desconto").textContent = "";
  }
});

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Não recarrega a página
  let valido = true;
  msgSucesso.textContent = "";
  msgSucesso.style.display = "none";

  function mostrarErro(campoId, erroId, mensagem) {
    const campo = document.getElementById(campoId);
    document.getElementById(erroId).textContent = mensagem;
    campo.classList.add("erro");
    valido = false;
  }

  function limparErro(campoId, erroId) {
    const campo = document.getElementById(campoId);
    document.getElementById(erroId).textContent = "";
    campo.classList.remove("erro");
  }

  // 1. Nome - obrigatório, mínimo 3 caracteres
  const nome = document.getElementById("nome").value.trim();
  if (nome === "") {
    mostrarErro("nome", "erro-nome", "O campo Nome do produto é obrigatório.");
  } else if (nome.length < 3) {
    mostrarErro("nome", "erro-nome", "O Nome do produto deve ter no mínimo 3 caracteres.");
  } else {
    limparErro("nome", "erro-nome");
  }

  // 2. Preço - obrigatório, número maior que zero
  const precoValor = document.getElementById("preco").value;
  const preco = Number(precoValor);
  if (precoValor === "") {
    mostrarErro("preco", "erro-preco", "O campo Preço é obrigatório.");
  } else if (isNaN(preco) || preco <= 0) {
    mostrarErro("preco", "erro-preco", "O Preço deve ser um número maior que zero.");
  } else {
    limparErro("preco", "erro-preco");
  }

  // 3. Quantidade - inteiro maior ou igual a zero
  const qtdValor = document.getElementById("quantidade").value;
  const qtd = Number(qtdValor);
  if (qtdValor === "") {
    mostrarErro("quantidade", "erro-quantidade", "O campo Quantidade é obrigatório.");
  } else if (!Number.isInteger(qtd) || qtd < 0) {
    mostrarErro("quantidade", "erro-quantidade", "A Quantidade deve ser um número inteiro maior ou igual a zero.");
  } else {
    limparErro("quantidade", "erro-quantidade");
  }

  // 4. Categoria - obrigatório escolher uma
  const categoria = document.getElementById("categoria").value;
  if (categoria === "") {
    mostrarErro("categoria", "erro-categoria", "Selecione uma Categoria.");
  } else {
    limparErro("categoria", "erro-categoria");
  }

  // 5. SKU - obrigatório, formato AAA-9999
  const sku = document.getElementById("sku").value.trim().toUpperCase();
  document.getElementById("sku").value = sku;
  const regexSKU = /^[A-Z]{3}-\d{4}$/;
  if (sku === "") {
    mostrarErro("sku", "erro-sku", "O campo Código (SKU) é obrigatório.");
  } else if (!regexSKU.test(sku)) {
    mostrarErro("sku", "erro-sku", "O SKU deve estar no formato AAA-9999 (3 letras, hífen e 4 dígitos). Ex: CAM-1234");
  } else {
    limparErro("sku", "erro-sku");
  }

  // 6. Data de validade - obrigatória e futura
  const validadeValor = document.getElementById("validade").value;
  if (validadeValor === "") {
    mostrarErro("validade", "erro-validade", "O campo Data de validade é obrigatório.");
  } else {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataValidade = new Date(validadeValor + "T00:00:00");
    if (dataValidade <= hoje) {
      mostrarErro("validade", "erro-validade", "A Data de validade deve ser uma data futura.");
    } else {
      limparErro("validade", "erro-validade");
    }
  }

  // 7. Desconto - se promoção marcada, obrigatório 1 a 90
  if (promocao.checked) {
    const descValor = descontoInput.value;
    const desc = Number(descValor);
    if (descValor === "") {
      mostrarErro("desconto", "erro-desconto", "O campo % de desconto é obrigatório quando Em promoção está marcado.");
    } else if (isNaN(desc) || desc < 1 || desc > 90) {
      mostrarErro("desconto", "erro-desconto", "O % de desconto deve ser entre 1 e 90.");
    } else {
      limparErro("desconto", "erro-desconto");
    }
  } else {
    limparErro("desconto", "erro-desconto");
  }

  // Sucesso só se tudo estiver válido
  if (valido) {
    msgSucesso.textContent = `Produto "${nome}" cadastrado com sucesso!`;
    msgSucesso.style.display = "block";
  }
});
