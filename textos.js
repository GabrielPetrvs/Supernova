// Seções do site. A "cor" é usada nos detalhes de cada seção.
const SECOES = {
  firmamento: { nome: "Firmamento", descricao: "Fé, teologia e Sagrada Escritura", cor: "#e8c36a" },
  orbitas:    { nome: "Órbitas",    descricao: "Filosofia e as perguntas que sempre voltam", cor: "#6fd0c8" },
  nebulosas:  { nome: "Nebulosas",  descricao: "Poesias", cor: "#c79be8" },
  cometas:    { nome: "Cometas",    descricao: "Reflexões breves", cor: "#f2955c" },
  stella:     { nome: "Stella Maris", descricao: "Textos sobre Nossa Senhora", cor: "#8fb8f5" }
};

// Para publicar um texto, copie um bloco { ... }, cole no topo da lista e edite.
// Entre os parágrafos, deixe uma linha em branco.
// O "id" não pode se repetir (use letras minúsculas e hífens).
const TEXTOS = [
  {
    id: "exemplo-firmamento",
    secao: "firmamento",
    titulo: "Os céus narram",
    data: "2026-12-16",
    corpo: `Este é um texto de exemplo. Apague-o e coloque aqui o seu primeiro texto.

Para começar um novo parágrafo, basta deixar uma linha em branco.`
  },
  {
    id: "exemplo-orbitas",
    secao: "orbitas",
    titulo: "Em torno da verdade",
    data: "2026-12-16",
    corpo: `Este é um texto de exemplo para a seção de filosofia.`
  }
];
