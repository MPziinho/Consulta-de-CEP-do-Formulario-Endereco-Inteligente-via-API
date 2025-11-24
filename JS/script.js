const cepInput = document.querySelector("#cep");
const logradouroInput = document.querySelector("#logradouro");
const bairroInput = document.querySelector("#bairro");
const cidadeInput = document.querySelector("#cidade");
const ufInput = document.querySelector("#uf");


cepInput.addEventListener("blur", () => {
  const cep = cepInput.value.trim();

  if (cep.length !== 8 || isNaN(cep)) {
    alert("CEP inválido! Digite apenas os 8 números.");
    return;
  }


  const url = `https://viacep.com.br/ws/${cep}/json/`;
});