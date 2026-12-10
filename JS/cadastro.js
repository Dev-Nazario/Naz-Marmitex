(() => {

  const form = document.querySelector("form");
  const botao = document.querySelector("button");
  const telefone = document.querySelector("#telefone");
  const senha = document.querySelector("#senha");
  const confirmar = document.querySelector("#confirmar-senha");
  const modal = document.querySelector("#modal");
  const fechar = document.querySelector("#fechar");

  botao.addEventListener("click", () => {

    const numeros = telefone.value.replace(/\D/g, "");

    telefone.setCustomValidity(numeros.length < 10 ? "Informe o telefone com DDD." : "");
    confirmar.setCustomValidity(confirmar.value !== senha.value ? "As senhas não são iguais." : "");

  });

  form.addEventListener("submit", (evento) => {

    evento.preventDefault();

    modal.classList.add("aberto");

  });

  fechar.addEventListener("click", () => {

    modal.classList.remove("aberto");

    form.reset();

  });
  
})();
