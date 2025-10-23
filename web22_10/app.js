// ===== CONFIGURAÇÃO INICIAL =====
// Pegue sua chave gratuita em: http://www.omdbapi.com/apikey.aspx
const CHAVE_API = "3a79fbb6";
const URL_BASE = "https://www.omdbapi.com/";

// ===== CONEXÃO COM O HTML =====
const campoBusca = document.getElementById("campo-busca");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");

// ===== VARIÁVEIS DE CONTROLE =====
let termoAtor = "";      // Texto digitado pelo usuário (agora para ator)
let paginaAtual = 1;     // Página de resultados (a API retorna 10 por página)

// ===== FUNÇÃO DO BOTÃO "BUSCAR" =====
function buscarAtores() {
  termoAtor = campoBusca.value.trim(); // remove espaços extras
  paginaAtual = 1;                     // sempre começa da página 1
  pesquisarAtores();                   // chama a função que faz a requisição
}

// ===== FUNÇÃO DO BOTÃO "PRÓXIMA PÁGINA" =====
function proximaPagina() {
  paginaAtual++;
  pesquisarAtores();
}

// ===== FUNÇÃO DO BOTÃO "ANTERIOR" =====
function paginaAnterior() {
  if (paginaAtual > 1) {
    paginaAtual--;
    pesquisarAtores();
  }
}

// ===== FUNÇÃO PRINCIPAL DE PESQUISA =====
async function pesquisarAtores() {
  // Valida se o campo está vazio
  if (!termoAtor) {
    mensagemStatus.textContent = "Digite o nome de um ator/atriz para pesquisar.";
    listaResultados.innerHTML = "";
    return;
  }

  // Mostra mensagem de carregando
  mensagemStatus.textContent = `🔄 Buscando filmes de ${termoAtor}, aguarde...`;
  listaResultados.innerHTML = "";

  try {
    // Monta a URL com a chave e o termo buscado. O parâmetro 's' (search)
    // é usado para buscar o termo em qualquer campo, incluindo o nome do ator.
    const url = `${URL_BASE}?apikey=${CHAVE_API}&s=${encodeURIComponent(termoAtor)}&page=${paginaAtual}`;
    alert(url);

    // Faz a chamada na API
    const resposta = await fetch(url);
    const dados = await resposta.json();

    // Verifica se encontrou algo
    if (dados.Response === "False") {
      mensagemStatus.textContent = `Nenhum filme encontrado para o(a) ator/atriz "${termoAtor}".`;
      listaResultados.innerHTML = "";
      return;
    }

    // Mostra os filmes na tela (o resultado ainda são filmes)
    exibirFilmes(dados.Search);
    mensagemStatus.textContent = `Página ${paginaAtual} — mostrando filmes com "${termoAtor}"`;

  } catch (erro) {
    console.error(erro);
    mensagemStatus.textContent = "❌ Erro ao buscar dados. Verifique sua conexão.";
  }
}

// ===== FUNÇÃO PARA MOSTRAR FILMES (MANTIDA, pois o resultado ainda são títulos) =====
function exibirFilmes(filmes) {
  listaResultados.innerHTML = ""; // limpa os resultados anteriores

  filmes.forEach(filme => {
    // Cria o container do card
    const div = document.createElement("div");
    div.classList.add("card");

    // Se não houver pôster, usa uma imagem padrão
    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/300x450?text=Sem+Poster";

    // Monta o HTML do card
    div.innerHTML = `
      <img src="${poster}" alt="Pôster do filme ${filme.Title}">
      <h3>${filme.Title}</h3>
      <p>Ano: ${filme.Year}</p>
    `;

    // Adiciona o card dentro da lista
    listaResultados.appendChild(div);
  });
}