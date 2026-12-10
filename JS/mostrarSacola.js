(() => {
  const CHAVE_SACOLA = "sacolaNaz";
  const NUMERO_WHATSAPP = "5519994076189";

  const listaSacolaElemento = document.querySelector(".lista");
  const valorTotalElemento = document.querySelector("#valor");
  const botaoLimpar = document.querySelector("#btn-limpar");
  const botaoFinalizar = document.querySelector("#btn-finalizar");
  const modalAviso = document.querySelector("#modal");
  const mensagemModal = document.querySelector("#mensagem");
  const botaoFecharModal = document.querySelector("#fechar");

  const formatarMoeda = (valor) => valor.toFixed(2).replace(".", ",");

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

  const salvarSacola = (itens) => {

    localStorage.setItem(CHAVE_SACOLA, JSON.stringify(itens));

  };

  const calcularTotalSacola = (itens) =>
    itens.reduce((acumulador, item) => {

      const preco = Number(item.preco);

      return acumulador + (Number.isNaN(preco) ? 0 : preco);

    }, 0);

  const abrirModalAviso = (texto) => {

    if (!modalAviso || !mensagemModal) return;

    mensagemModal.textContent = texto;

    modalAviso.style.display = "flex";

  };

  const fecharModalAviso = () => {

    if (!modalAviso) return;

    modalAviso.style.display = "none";

  };

  const removerItemSacola = (indiceAlvo) => {

    const sacolaAtual = obterSacola();

    const novaSacola = sacolaAtual.filter((_, indice) => indice !== indiceAlvo);

    salvarSacola(novaSacola);

    renderizarSacola();

  };

  const criarElementoItemSacola = (item, indice) => {

    const container = document.createElement("div");
    container.classList.add("item-sacola");

    const titulo = document.createElement("strong");
    titulo.textContent = item.nome;

    const acoes = document.createElement("div");
    acoes.classList.add("acoes-item");

    const preco = document.createElement("span");
    preco.textContent = `R$ ${formatarMoeda(Number(item.preco) || 0)}`;

    const botaoRemover = document.createElement("button");
    botaoRemover.type = "button";
    botaoRemover.classList.add("btn-remover");
    botaoRemover.setAttribute("aria-label", `Remover ${item.nome}`);
    botaoRemover.addEventListener("click", () => removerItemSacola(indice));

    const iconeLixeira = document.createElement("i");
    iconeLixeira.classList.add("bi", "bi-trash");

    botaoRemover.appendChild(iconeLixeira);
    acoes.appendChild(preco);
    acoes.appendChild(botaoRemover);

    container.appendChild(titulo);
    container.appendChild(acoes);

    return container;
    
  };

  const renderizarSacola = () => {
    if (!listaSacolaElemento || !valorTotalElemento) return;

    const itens = obterSacola();
    listaSacolaElemento.textContent = "";

    if (itens.length === 0) {
      const avisoVazia = document.createElement("p");
      avisoVazia.classList.add("sacola-vazia");
      avisoVazia.textContent = "Sua sacola está vazia.";
      listaSacolaElemento.appendChild(avisoVazia);
      valorTotalElemento.textContent = formatarMoeda(0);
      return;
    }

    itens.forEach((item, indice) => {
      listaSacolaElemento.appendChild(criarElementoItemSacola(item, indice));
    });

    const total = calcularTotalSacola(itens);
    valorTotalElemento.textContent = formatarMoeda(total);
  };

  const montarMensagemWhatsApp = (itens, total) => {
    const linhasItens = itens.map((item) => `- ${item.nome}`).join("\n");
    return [
      "Olá! Gostaria de fazer o pedido na NAZ MARMITEX:",
      linhasItens,
      `\nTotal: R$ ${formatarMoeda(total)}`,
    ].join("\n");
  };

  const aoLimparSacola = () => {
    localStorage.removeItem(CHAVE_SACOLA);
    renderizarSacola();
  };

  const aoFinalizarPedido = () => {
    const itens = obterSacola();
    if (itens.length === 0) {
      abrirModalAviso(
        "Sua sacola está vazia! Adicione uma marmita antes de finalizar."
      );
      return;
    }

    const total = calcularTotalSacola(itens);
    const mensagem = montarMensagemWhatsApp(itens, total);
    const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(
      mensagem
    )}`;

    window.open(urlWhatsApp, "_blank");
  };

  if (botaoFecharModal) {
    botaoFecharModal.addEventListener("click", fecharModalAviso);
  }

  if (botaoLimpar) {
    botaoLimpar.addEventListener("click", aoLimparSacola);
  }

  if (botaoFinalizar) {
    botaoFinalizar.addEventListener("click", aoFinalizarPedido);
  }

  renderizarSacola();
})();
