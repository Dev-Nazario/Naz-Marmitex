(() => {
  const CHAVE_SACOLA = "sacolaNaz";

  const formMarmita = document.querySelector(".montagem");
  const precoElemento = document.querySelector("#preco");
  const modalAviso = document.querySelector("#modal");
  const mensagemModal = document.querySelector("#mensagem");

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

  const salvarNaSacola = (novoItem) => {

    const sacolaAtual = obterSacola();

    sacolaAtual.push(novoItem);

    localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacolaAtual));

  };


  const abrirModalAviso = (texto) => {

    if (!modalAviso || !mensagemModal) return;

    mensagemModal.textContent = texto;

    modalAviso.showModal();

  };

  const atualizarPreviaPreco = () => {

    const tamanhoSelecionado = document.querySelector(
      'input[name="tamanho"]:checked'
    );

    if (!tamanhoSelecionado || !precoElemento) return;

    const valor = parseFloat(tamanhoSelecionado.value);
    if (Number.isNaN(valor)) return;

    precoElemento.value = formatarMoeda(valor);

  };

  const montarItemPersonalizado = () => {

    const tamanhoSelecionado = document.querySelector(
      'input[name="tamanho"]:checked'
    );

    const proteinaSelecionada = document.querySelector(
      'input[name="proteina"]:checked'
    );

    const acompsMarcados = document.querySelectorAll(
      'input[name="acompanhamento"]:checked'
    );


    if (!tamanhoSelecionado || !proteinaSelecionada) return null;

    const preco = parseFloat(tamanhoSelecionado.value);

    if (Number.isNaN(preco)) return null;

    const acompanhamentos = Array.from(acompsMarcados).map((item) =>
      item.value.trim()
    );
    const nomeTamanho = tamanhoSelecionado.dataset.nome || tamanhoSelecionado.value;

    const textoAcomps =
      acompanhamentos.length > 0 ? acompanhamentos.join(", ") : "Sem acompanhamentos";

    return {

      nome: `Marmita ${nomeTamanho} (${proteinaSelecionada.value} + ${textoAcomps})`,
      preco,
    };

  };

  const aoAdicionarMarmitaMontada = (evento) => {

    evento.preventDefault();

    const marmitaMontada = montarItemPersonalizado();
    if (!marmitaMontada) return;

    salvarNaSacola(marmitaMontada);
    abrirModalAviso("Sua marmita personalizada foi adicionada à sacola!");

  };

  if (formMarmita) {

    formMarmita.addEventListener("change", atualizarPreviaPreco);

    formMarmita.addEventListener("submit", aoAdicionarMarmitaMontada);

  }

  atualizarPreviaPreco();
  
})();
