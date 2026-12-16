// Seções do site. A "cor" é usada nos detalhes de cada seção.
const SECOES = {
  firmamento: { nome: "Firmamento", descricao: "Fé, teologia e Sagrada Escritura", cor: "#e8c36a" },
  orbitas:    { nome: "Órbitas",    descricao: "Filosofia e as perguntas que sempre voltam", cor: "#6fd0c8" },
  nebulosas:  { nome: "Nebulosas",  descricao: "Poesias e meditações", cor: "#c79be8" },
  cometas:    { nome: "Cometas",    descricao: "Reflexões breves", cor: "#f2955c" },
  stella:     { nome: "Stella Maris", descricao: "Textos sobre Nossa Senhora", cor: "#8fb8f5" }
};

// Para publicar um texto, copie um bloco { ... }, cole no topo da lista e edite.
// Entre os parágrafos, deixe uma linha em branco.
// O "id" não pode se repetir (use letras minúsculas e hífens).
const TEXTOS = [
  {
    id: "o-corredor",
    secao: "nebulosas",
    titulo: "O corredor e o Céu",
    data: "2026-12-16",
    corpo: `Há dentro de nós um desejo de correr. Queremos ser livres, ir além dos nossos limites e, quando algo se quebra, recomeçar. Nesta meditação vamos olhar para esse corredor, que no fundo somos cada um de nós. Primeiro veremos para onde corremos, depois as curvas do caminho e, por fim, a causa pela qual vale a pena sofrer.

Primeiro, devemos perguntar o que é ser uma alma livre. Muitas vezes pensamos que é não dar satisfação a ninguém e acelerar para onde quisermos. Porém, quem corre sem saber aonde vai apenas se cansa. São Paulo nos diz: "Correi de tal maneira que o consigais" (1Cor 9,24). Aqui vemos que a corrida do cristão tem uma meta, e essa meta é o Céu. Santo Agostinho assim afirma: "Fizeste-nos para ti, e inquieto está o nosso coração enquanto não repousa em ti"¹. Assim sendo, essa inquietação que nos faz procurar sempre é o próprio Deus nos chamando. Somos livres de verdade quando escolhemos o bem que nos leva até Ele.

Agora veremos as curvas. Nós planejamos a pista inteira, imaginamos cada reta, e de repente surge a doença, a perda, o fracasso. Ayrton Senna, que conhecia bem as curvas, disse certa vez: "Somos insignificantes. Por mais que você programe sua vida, a qualquer momento tudo pode mudar"². Com essas palavras, percebemos que não temos o controle de tudo. Mas podemos completar o que ele diz: sozinhos somos pequenos, porém não somos insignificantes para Deus, que nos amou até a Cruz. Por isso, aquilo que chamamos de destino não é uma força cega. É a Providência de um Pai, que respeita a nossa liberdade e sabe tirar o bem até das curvas mais fechadas (cf. Rm 8,28).

Por fim, chegamos ao sofrimento. Como seria bom, pensamos, se pudéssemos escolher por que sofrer! Na verdade, quase nunca escolhemos a cruz que vamos carregar, mas podemos escolher por quem vamos carregá-la. A mesma dor que, fechada em si, nos revolta, quando é unida à de Cristo, se torna oferta. Como diz o Senhor: "Se alguém quer vir após mim, renuncie a si mesmo, tome a sua cruz cada dia e siga-me" (Lc 9,23). Aqui está a causa pela qual vale a pena sofrer: o amor de Deus e a salvação das almas.

E se quebrarmos no meio da corrida? Vamos recomeçar. Temos o sacramento da Confissão, onde Deus nos levanta e nos devolve à pista. O santo não é aquele que nunca saiu do traçado, e sim aquele que sempre voltou. No túmulo de Senna está escrito que nada pode nos separar do amor de Deus, palavras inspiradas em São Paulo (cf. Rm 8,38-39). Essa é a nossa segurança.

Hoje, portanto, podemos nos perguntar: para onde estou correndo? Qual curva ainda não aceitei? Por quem estou oferecendo as minhas dores? Façamos um propósito concreto, entregando a Deus, pelas mãos de Nossa Senhora, aquilo que mais nos pesa. E corramos, com os olhos fixos em Jesus (cf. Hb 12,1-2), até a bandeirada final.

¹ Santo Agostinho, Confissões, I, 1.
² Frase atribuída a uma entrevista à revista Veja, setembro de 1985, conforme o site Pensador.`
  }
];
