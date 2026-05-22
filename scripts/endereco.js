const form = document.getElementById("formEndereco");

const cep = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const numero = document.getElementById("numero");
const uf = document.getElementById("uf");


// Máscara automática CEP
cep.addEventListener("input", (e) => {
  let valor = e.target.value.replace(/\D/g, "");

  valor = valor.replace(/^(\d{5})(\d)/, "$1-$2");

  e.target.value = valor;
});


// UF maiúsculo automático
uf.addEventListener("input", (e) => {
  e.target.value = e.target.value.toUpperCase();
});


// Apenas números no campo número
numero.addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/\D/g, "");
});


// Submit formulário
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Regex CEP
  const regexCep = /^(\d{5})-(\d{3})$/;

  // Regex UF
  const regexUf = /^[A-Z]{2}$/;


  // Validação CEP
  if (!cep.value.trim()) {
    alert("O campo CEP é obrigatório.");
    return;
  }

  if (!regexCep.test(cep.value)) {
    alert("CEP inválido. Utilize o formato 00000-000.");
    return;
  }


  // Validação Logradouro
  if (!logradouro.value.trim()) {
    alert("O campo Logradouro é obrigatório.");
    return;
  }

  if (logradouro.value.trim().length < 5) {
    alert("O logradouro deve possuir no mínimo 5 caracteres.");
    return;
  }


  // Validação Número
  if (!numero.value.trim()) {
    alert("O campo Número é obrigatório.");
    return;
  }

  if (isNaN(numero.value)) {
    alert("O campo Número deve conter apenas dígitos.");
    return;
  }


  // Validação UF
  if (!uf.value.trim()) {
    alert("O campo UF é obrigatório.");
    return;
  }

  if (!regexUf.test(uf.value)) {
    alert("UF inválida. Utilize apenas 2 letras maiúsculas.");
    return;
  }


  // Sucesso
  alert("Endereço cadastrado com sucesso");
});