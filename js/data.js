/* =========================================================
   RR Delivery Pizzaria — dados do site
   Edite aqui: contato, preços, sabores e ingredientes.
   ========================================================= */

window.RR = window.RR || {};

RR.config = {
  nome: "RR Delivery Pizzaria",
  // Número no formato internacional, só dígitos (55 + DDD + número).
  // Troque pelo número do WhatsApp da pizzaria se for diferente do fixo.
  whatsapp: "554333472049",
  telefoneExibicao: "(43) 3347-2049",
  telefoneLink: "tel:+554333472049",
  endereco: "R. Víctor Salvador, 85 - Jardim Imagawa, Londrina - PR, 86080-480",
  bairro: "Jardim Imagawa",
  desde: 2006,
  // Dias fechados (0 = domingo, 1 = segunda, 2 = terça ...)
  diasFechados: [1, 2],
  // Horário de funcionamento. Deixe null se não quiser mostrar.
  // Exemplo: { abre: "18:00", fecha: "23:30" }
  horario: null,
  facebook: "",
  instagram: ""
};

/* Fotos reais das pizzas (opcional)
   Coloque as fotos em img/pizzas/ e ligue aqui o sabor ao arquivo.
   Ex.: calabresa: "img/pizzas/calabresa.jpg"
   Sabores sem foto continuam com a pizza desenhada. */
RR.fotos = {
};

/* Faixas de preço (como no cardápio impresso) */
RR.tiers = {
  t61: { nome: "Tradicionais", grande: 61, big: 72, promo: true },
  t63: { nome: "Clássicas da Casa", grande: 63, big: 74 },
  t64: { nome: "Saborosas", grande: 64, big: 75 },
  t65: { nome: "Favoritas", grande: 65, big: 76 },
  t66: { nome: "Especiais", grande: 66, big: 77 },
  t67: { nome: "Premium", grande: 67, big: 78 },
  t70: { nome: "Assinatura RR", grande: 70, big: 81 },
  t71: { nome: "Gourmet", grande: 71, big: 82 },
  doce: { nome: "Doces", grande: 67, big: 78 }
};

/* Ingredientes: nome bonito + emoji (o desenho fica em pizza.js) */
RR.ingredientes = {
  mussarela:   { nome: "Mussarela", emoji: "🧀" },
  calabresa:   { nome: "Calabresa", emoji: "🌭", carne: true },
  calabresa_picada: { nome: "Calabresa picada", emoji: "🌭", carne: true },
  pepperoni:   { nome: "Pepperoni", emoji: "🍕", carne: true },
  cebola:      { nome: "Cebola", emoji: "🧅" },
  oregano:     { nome: "Orégano", emoji: "🌿" },
  azeitona:    { nome: "Azeitona", emoji: "🫒" },
  azeitona_fatiada: { nome: "Azeitona fatiada", emoji: "🫒" },
  presunto:    { nome: "Presunto", emoji: "🍖", carne: true },
  presunto_picado: { nome: "Presunto picado", emoji: "🍖", carne: true },
  tomate:      { nome: "Tomate", emoji: "🍅" },
  tomate_seco: { nome: "Tomate seco", emoji: "🍅" },
  milho:       { nome: "Milho", emoji: "🌽" },
  catupiry:    { nome: "Catupiry", emoji: "🥛" },
  pimenta:     { nome: "Pimenta", emoji: "🌶️" },
  alho:        { nome: "Alho frito", emoji: "🧄" },
  lombo:       { nome: "Lombo", emoji: "🥩", carne: true },
  atum:        { nome: "Atum", emoji: "🐟", carne: true },
  ovos:        { nome: "Ovos", emoji: "🥚" },
  ervilha:     { nome: "Ervilha", emoji: "🫛" },
  rucula:      { nome: "Rúcula", emoji: "🥬" },
  azeite:      { nome: "Azeite", emoji: "💧" },
  frango:      { nome: "Frango", emoji: "🍗", carne: true },
  champignon:  { nome: "Champignon", emoji: "🍄" },
  palmito:     { nome: "Palmito", emoji: "🌴" },
  bacon:       { nome: "Bacon", emoji: "🥓", carne: true },
  pimentao:    { nome: "Pimentão", emoji: "🫑" },
  queijo_minas:{ nome: "Queijo minas", emoji: "🧀" },
  provolone:   { nome: "Provolone", emoji: "🧀" },
  parmesao:    { nome: "Parmesão", emoji: "🧀" },
  manjericao:  { nome: "Manjericão", emoji: "🌿" },
  brocolis:    { nome: "Brócolis", emoji: "🥦" },
  aliche:      { nome: "Aliche", emoji: "🐟", carne: true },
  goiabada:    { nome: "Goiabada", emoji: "🍬" },
  leite_condensado: { nome: "Leite condensado", emoji: "🥛" },
  beijinho:    { nome: "Beijinho", emoji: "🥥" },
  coco:        { nome: "Coco ralado", emoji: "🥥" },
  brigadeiro:  { nome: "Brigadeiro", emoji: "🍫" },
  granulado:   { nome: "Chocolate granulado", emoji: "🍫" }
};

/* Sabores — transcritos do cardápio da pizzaria */
const OA = ["oregano", "azeitona"];
RR.sabores = [
  // R$ 61 / 72 — os "10 sabores grande a R$ 61"
  { id: "calabresa", nome: "Calabresa", tier: "t61", ing: ["mussarela", "calabresa", "cebola", ...OA] },
  { id: "napolitana", nome: "Napolitana", tier: "t61", ing: ["mussarela", "presunto", "tomate", ...OA] },
  { id: "milho-verde", nome: "Milho Verde", tier: "t61", ing: ["mussarela", "milho", ...OA] },
  { id: "catupiry", nome: "Catupiry", tier: "t61", ing: ["mussarela", "catupiry", "tomate", ...OA] },
  { id: "mussarela", nome: "Mussarela", tier: "t61", ing: ["mussarela", "tomate", ...OA] },
  { id: "mexicana", nome: "Mexicana", tier: "t61", ing: ["mussarela", "calabresa_picada", "pimenta", "cebola", ...OA] },
  { id: "americana", nome: "Americana", tier: "t61", ing: ["mussarela", "presunto", "catupiry", "tomate", ...OA] },
  { id: "alho-e-oleo", nome: "Alho e Óleo", tier: "t61", ing: ["mussarela", "alho", ...OA] },
  { id: "calabresa-milho", nome: "Calabresa c/ Milho", tier: "t61", ing: ["mussarela", "calabresa", "milho", ...OA] },
  { id: "baiana", nome: "Baiana", tier: "t61", ing: ["mussarela", "presunto_picado", "pimenta", ...OA] },

  // R$ 63 / 74
  { id: "frango-mussarela", nome: "Frango c/ Mussarela", tier: "t63", ing: ["mussarela", "frango", ...OA] },
  { id: "marguerita-simples", nome: "Marguerita Simples", tier: "t63", ing: ["mussarela", "manjericao", "tomate", ...OA] },
  { id: "brocolis-simples", nome: "Brócolis Simples", tier: "t63", ing: ["mussarela", "brocolis", "azeite", ...OA] },
  { id: "aliche", nome: "Aliche", tier: "t63", ing: ["mussarela", "aliche", "tomate", "cebola", ...OA] },
  { id: "pepperoni", nome: "Pepperoni", tier: "t63", ing: ["mussarela", "pepperoni", ...OA] },
  { id: "romeu-julieta", nome: "Romeu e Julieta", tier: "t63", doce: true, ing: ["mussarela", "goiabada", "leite_condensado"] },

  // R$ 64 / 75
  { id: "lombo", nome: "Lombo", tier: "t64", ing: ["mussarela", "lombo", ...OA] },
  { id: "da-nona", nome: "Da Nona", tier: "t64", ing: ["mussarela", "atum", "milho", "cebola", ...OA] },
  { id: "fiorentina", nome: "Fiorentina", tier: "t64", ing: ["mussarela", "catupiry", "calabresa", ...OA] },
  { id: "atum", nome: "Atum", tier: "t64", ing: ["mussarela", "atum", "cebola", ...OA] },
  { id: "brasileirinha", nome: "Brasileirinha", tier: "t64", ing: ["mussarela", "calabresa", "ovos", "cebola", ...OA] },
  { id: "luzitana", nome: "Luzitana", tier: "t64", ing: ["mussarela", "ovos", "ervilha", "cebola", ...OA] },
  { id: "rucula-tomate-seco", nome: "Rúcula c/ Tomate Seco", tier: "t64", ing: ["mussarela", "rucula", "tomate_seco", "azeite", ...OA] },

  // R$ 65 / 76
  { id: "frango-catupiry", nome: "Frango c/ Catupiry", tier: "t65", ing: ["mussarela", "frango", "catupiry", ...OA] },
  { id: "italiana", nome: "Italiana", tier: "t65", ing: ["mussarela", "lombo", "calabresa", ...OA] },
  { id: "champignon", nome: "Champignon", tier: "t65", ing: ["mussarela", "champignon", ...OA] },
  { id: "palmito", nome: "Palmito", tier: "t65", ing: ["mussarela", "palmito", ...OA] },
  { id: "paris", nome: "Paris", tier: "t65", ing: ["mussarela", "presunto", "calabresa", ...OA] },
  { id: "galeta", nome: "Galeta", tier: "t65", ing: ["mussarela", "frango", "milho", "cebola", ...OA] },
  { id: "atum-catupiry", nome: "Atum c/ Catupiry", tier: "t65", ing: ["mussarela", "atum", "catupiry", "cebola", ...OA] },
  { id: "bacon", nome: "Bacon", tier: "t65", ing: ["mussarela", "bacon", ...OA] },

  // R$ 66 / 77
  { id: "portuguesa", nome: "Portuguesa", tier: "t66", ing: ["mussarela", "presunto", "tomate", "pimentao", "ovos", "cebola", "ervilha", ...OA] },
  { id: "lombo-catupiry", nome: "Lombo c/ Catupiry", tier: "t66", ing: ["mussarela", "lombo", "catupiry", ...OA] },
  { id: "cinco-queijos", nome: "Cinco Queijos", tier: "t66", ing: ["mussarela", "queijo_minas", "provolone", "catupiry", "parmesao", ...OA] },
  { id: "frango-palmito", nome: "Frango c/ Palmito", tier: "t66", ing: ["mussarela", "frango", "palmito", ...OA] },
  { id: "champignon-catupiry", nome: "Champignon c/ Catupiry", tier: "t66", ing: ["mussarela", "champignon", "catupiry", ...OA] },
  { id: "vegetariana", nome: "Vegetariana", tier: "t66", ing: ["mussarela", "palmito", "milho", "ervilha", "champignon", "tomate", ...OA] },
  { id: "bom-apetito", nome: "Bom Apetito", tier: "t66", ing: ["mussarela", "lombo", "bacon", "tomate", ...OA] },

  // R$ 67 / 78
  { id: "do-mar", nome: "Do Mar", tier: "t67", ing: ["mussarela", "atum", "ervilha", "ovos", "palmito", "cebola", ...OA] },
  { id: "francesinha", nome: "Francesinha", tier: "t67", ing: ["mussarela", "presunto", "bacon", "champignon", "tomate", "parmesao", ...OA] },
  { id: "mista", nome: "Mista", tier: "t67", ing: ["mussarela", "presunto", "ovos", "palmito", "calabresa", "milho", "cebola", ...OA] },
  { id: "especial", nome: "Especial", tier: "t67", ing: ["mussarela", "frango", "catupiry", "lombo", ...OA] },
  { id: "siciliana", nome: "Siciliana", tier: "t67", ing: ["mussarela", "atum", "champignon", "catupiry", ...OA] },
  { id: "diplomata", nome: "Diplomata", tier: "t67", ing: ["mussarela", "frango", "catupiry", "champignon", ...OA] },
  { id: "florenca", nome: "Florença", tier: "t67", ing: ["mussarela", "presunto", "lombo", "palmito", ...OA] },
  { id: "veneza", nome: "Veneza", tier: "t67", ing: ["mussarela", "palmito", "catupiry", "atum", ...OA] },
  { id: "espanhola", nome: "Espanhola", tier: "t67", ing: ["mussarela", "frango", "catupiry", "palmito", ...OA] },

  // R$ 70 / 81
  { id: "rr-vip", nome: "RR VIP", tier: "t70", destaque: true, ing: ["mussarela", "frango", "catupiry", "bacon", "lombo", ...OA] },
  { id: "executiva", nome: "Executiva", tier: "t70", ing: ["mussarela", "presunto", "champignon", "lombo", "catupiry", ...OA] },

  // R$ 71 / 82
  { id: "presidente", nome: "Presidente", tier: "t71", ing: ["mussarela", "champignon", "tomate_seco", "azeitona_fatiada", "lombo", "oregano"] },
  { id: "marguerita-top", nome: "Marguerita Top", tier: "t71", ing: ["mussarela", "tomate_seco", "champignon", "palmito", "manjericao", "oregano"] },
  { id: "brocolis-premium", nome: "Brócolis Premium", tier: "t71", ing: ["mussarela", "champignon", "brocolis", "catupiry", "azeite", ...OA] },

  // Doces R$ 67 / 78
  { id: "beijinho", nome: "Beijinho", tier: "doce", doce: true, ing: ["mussarela", "beijinho", "coco"] },
  { id: "brigadeiro", nome: "Brigadeiro", tier: "doce", doce: true, ing: ["mussarela", "brigadeiro", "granulado"] }
];

RR.sabores.forEach(s => {
  s.doce = !!s.doce;
  s.veg = !s.doce && s.ing.every(i => !(RR.ingredientes[i] && RR.ingredientes[i].carne));
});

RR.byId = id => RR.sabores.find(s => s.id === id);
RR.preco = (sabor, tamanho) => RR.tiers[sabor.tier][tamanho];
RR.brl = v => "R$ " + v.toFixed(2).replace(".", ",");
