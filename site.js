const menu = document.getElementById("menu");
const conteudo = document.getElementById("conteudo");

function el(tag, texto, classe) {
  const e = document.createElement(tag);
  if (texto) e.textContent = texto;
  if (classe) e.className = classe;
  return e;
}

function link(href, texto, classe) {
  const a = el("a", texto, classe);
  a.href = href;
  return a;
}

const dataBR = d => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

menu.append(link("#", "Todos"));
for (const [chave, s] of Object.entries(SECOES)) menu.append(link("#secao/" + chave, s.nome));

function cartao(t) {
  const s = SECOES[t.secao];
  const a = link("#texto/" + t.id, "", "cartao");
  a.style.setProperty("--cor", s.cor);
  const resumo = t.corpo.length > 140 ? t.corpo.slice(0, 140).trim() + "…" : t.corpo;
  a.append(el("span", "✦ " + s.nome, "selo"), el("h2", t.titulo), el("p", resumo), el("time", dataBR(t.data)));
  return a;
}

function mostrar() {
  const [tipo, valor] = location.hash.slice(1).split("/");
  conteudo.replaceChildren();
  const texto = tipo === "texto" && TEXTOS.find(t => t.id === valor);

  if (texto) {
    const s = SECOES[texto.secao];
    const art = el("article");
    art.style.setProperty("--cor", s.cor);
    art.append(link("#secao/" + texto.secao, "← " + s.nome, "voltar"), el("h2", texto.titulo), el("time", dataBR(texto.data)));
    for (const p of texto.corpo.split(/\n\s*\n/)) art.append(el("p", p.trim()));
    art.append(el("div", "✧ ✦ ✧", "divisor"));
    conteudo.append(art);
  } else {
    const secao = tipo === "secao" ? SECOES[valor] : null;
    if (secao) conteudo.append(el("p", secao.descricao, "descricao"));
    const lista = TEXTOS.filter(t => !secao || t.secao === valor);
    const grade = el("div", "", "grade");
    grade.append(...lista.map(cartao));
    conteudo.append(lista.length ? grade : el("p", "Ainda não há textos nesta seção.", "descricao"));
  }

  const atual = texto ? "#secao/" + texto.secao : location.hash || "#";
  for (const a of menu.children) a.classList.toggle("ativo", a.getAttribute("href") === atual);
  window.scrollTo(0, 0);
}

// estrelas cintilantes
const ceu = document.getElementById("estrelas");
for (let i = 0; i < 70; i++) {
  const e = el("span");
  e.style.left = Math.random() * 100 + "%";
  e.style.top = Math.random() * 100 + "%";
  e.style.animationDelay = Math.random() * 5 + "s";
  ceu.append(e);
}

window.addEventListener("hashchange", mostrar);
mostrar();
