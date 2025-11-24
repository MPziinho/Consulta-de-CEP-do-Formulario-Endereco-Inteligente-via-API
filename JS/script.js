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


  fetch(url)
    .then(response => response.json())
    .then(data => {

      if (data.erro) {
        alert("CEP não encontrado!");
        return;
      }

      logradouroInput.value = data.logradouro;
      bairroInput.value = data.bairro;
      cidadeInput.value = data.localidade;
      ufInput.value = data.uf;

    })
    .catch(error => {
      console.error("Erro ao consultar API ViaCEP:", error);
      alert("Erro ao buscar o endereço. Tente novamente.");
    });
});