(() => {

  const pagina = location.pathname.split("/").pop() || "index.html";
  
  const link = document.querySelector(`.navbar a[href$="${pagina}"]`);

  if (link) {
    setTimeout(() => link.parentElement.classList.add("ativo"), 100);
  }
})();
