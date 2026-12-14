# RR Delivery Pizzaria — site

Site estático (HTML + CSS + JavaScript puro, sem build) da RR Delivery Pizzaria, Jardim Imagawa, Londrina.

## Como abrir
Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
```

Para publicar, basta subir a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel…).

## Onde editar
- `js/data.js` — **WhatsApp**, telefone, endereço, dias fechados, horário, preços e sabores.
- `js/pizza.js` — desenho de cada ingrediente da "Pizza viva".
- `css/style.css` — cores e visual.
- `js/app.js` — interações (montador, cardápio, roleta, pedido).

## Recursos
- Pizza no topo girando, que solta uma fatia com queijo derretendo e troca de sabor ao toque
- "Pizza viva": cada ingrediente cai na massa ao escolher o sabor, com meio a meio
- Cardápio com filtro por categoria e "bateu vontade de…" por ingrediente
- Roleta de sabores
- Carrinho que monta a mensagem e envia o pedido pronto no WhatsApp
- Brasas, vapor, forno à lenha animado, efeitos 3D; respeita "reduzir movimento"
