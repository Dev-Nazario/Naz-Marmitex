(() => {
  const CHAVE_SACOLA = "sacolaNaz";

  const botoesAdicionar = document.querySelectorAll(".marmita .botao button");
  const modalAviso = document.querySelector("#modal");
  const mensagemModal = document.querySelector("#mensagem");
  const botaoFecharModal = document.querySelector("#fechar");
  const campoBusca = document.querySelector("#pesquisa");

  const obterSacola = () => {

    try 
    {

      const dadosSalvos = JSON.parse(localStorage.getItem(CHAVE_SACOLA));

      return Array.isArray(dadosSalvos) ? dadosSalvos : [];

    } 

    catch 
    {
      return [];
    }

  };

  const salvarNaSacola = (novoItem) => {

    const sacolaAtual = obterSacola();

    sacolaAtual.push(novoItem);

    localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacolaAtual));

  };

  const abrirModalAviso = (texto) => {

    if (!modalAviso || !mensagemModal) return;

    mensagemModal.textContent = texto;

    modalAviso.style.display = "flex";

  };

  const fecharModalAviso = () => {

    if (!modalAviso) return;

    modalAviso.style.display = "none";

  };

  const extrairDadosMarmita = (botao) => {

    const card = botao.closest(".marmita");

    if (!card) return null;

    const nomeElemento = card.querySelector(".t2 p");

    const precoElemento = card.querySelector(".preco p");

    if (!nomeElemento || !precoElemento) return null;

    const nome = nomeElemento.textContent.trim();

    const precoNumerico = parseFloat(

      precoElemento.textContent.trim().replace(",", ".")

    );

    if (!nome || Number.isNaN(precoNumerico)) return null;

    return { nome, preco: precoNumerico };

  };

  const aoClicarAdicionar = (evento) => {
    const itemMarmita = extrairDadosMarmita(evento.currentTarget);
    if (!itemMarmita) return;

    salvarNaSacola(itemMarmita);
    abrirModalAviso(`${itemMarmita.nome} foi adicionado à sua sacola!`);
  };

  const filtrarMarmitas = () => {
    if (!campoBusca) return;

    const termoBusca = campoBusca.value.trim().toLowerCase();
    const marmitas = document.querySelectorAll(".marmita");

    marmitas.forEach((marmita) => {

      const titulo = marmita.querySelector(".t2")?.textContent.toLowerCase() || "";

      const descricao =

        marmita.querySelector(".paragrafo")?.textContent.toLowerCase() || "";

      const corresponde =
        titulo.includes(termoBusca) || descricao.includes(termoBusca);


      marmita.style.display = corresponde ? "flex" : "none";

    });

  };

  if (botaoFecharModal) {

    botaoFecharModal.addEventListener("click", fecharModalAviso);

  }

  botoesAdicionar.forEach((botao) => {

    botao.addEventListener("click", aoClicarAdicionar);

  });

  if (campoBusca) {

    campoBusca.addEventListener("input", filtrarMarmitas);
    
  }
})();
