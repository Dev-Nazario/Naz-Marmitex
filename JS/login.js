(() => {
  const form = document.querySelector("form");
  const modal = document.querySelector("#modal");
  const fechar = document.querySelector("#fechar");

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    modal.classList.add("aberto");
  });

  fechar.addEventListener("click", () => {
    modal.classList.remove("aberto");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 300);
  });
})();
