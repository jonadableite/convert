// Cotação de moedas. do dia.
const USD = 4.86;
const EUR = 5.32;
const GBP = 6.21;

// Obtendo os elementos do DOM.
const form = document.querySelector("form");
const amountInput = document.getElementById("amount");
const currencySelect = document.getElementById("currency");
const footer = document.querySelector("main footer");
const result = document.getElementById("result");

// Manipulando o input amount para receber somente números.
amountInput.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;
  amountInput.value = amountInput.value.replace(hasCharactersRegex, "");
});

// Captando o evento do submit (enviar) do formulário.
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currencySelect.value) {
    case "USD":
      convertCurrency(amountInput.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amountInput.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amountInput.value, GBP, "£");
      break;
  }
};

// Função para formatar o valor em reais.
function formatCurrencyBRL(value) {
  // Converte para número para utilizar o toLocaleString para formatar o valor no padrão BRL.
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Função para converter a moeda.
function convertCurrency(amount, price, symbol) {
  try {
    // Exibindo a cotação da moeda selecionada.
    description.textContent = `${symbol} 1 = R$ ${formatCurrencyBRL(price)}`;

    // Calculando o total da conversão.
    let total = amount * price;

    // Verificando se o total é um número.
    if (isNaN(total)) {
      return alert("Valor inválido, por favor, digite um valor numérico.");
    }
    // Exibe o resultado total.
    result.textContent = `${formatCurrencyBRL(total)} Reais`;
    // Aplicando a classe show-result no footer para exibir o resultado.
    footer.classList.add("show-result");
  } catch (error) {
    console.error(error);

    // Removendo a classe show-result no footer para esconder o resultado.
    footer.classList.remove("show-result");
    alert("Erro ao converter a moeda. Por favor, tente novamente mais tarde.");
  }
}
