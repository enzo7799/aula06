const cliente = {
  nome: document.querySelector("#nome").value,
  Cpf: document.querySelector("#Cpf").value,
  formulario: document.querySelector("#form-cliente")
}
const endereco = {
  cep: document.querySelector("#cep"),
  logradouro: document.querySelector("#logradouro"),
  bairro: document.querySelector("#bairro"),
  numero: document.querySelector("#numero"),
  cidade: document.querySelector("#cidade"),
  complemento: document.querySelector("#complemento"),
  Uf: document.querySelector("#Uf"),
};
cliente.formulario.addEventListener("submit" , (evento) => {
  evento.preventDefault();
  console.log(cliente.nome);
  console.log(cliente.cpf);
});

async function consultaCEP(cep) {
  const url = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const resposta = await url.json();

  const dadosDoCep = {
    logradouro: resposta.logradouro,
    complemento:resposta.complemento,
    bairro: resposta.bairro,
    localidade: resposta.localidade,
    estado: resposta.estado,
   numero: resposta.numero,
   cep: resposta.cep,
  }
console.log(dadosDoCep)
return dadosDoCep
  

  // //   return  resposta
}

consultaCEP(cep)

 

