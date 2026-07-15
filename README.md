# Lúmina — site demonstrativo (clínica genérica)

Site estático (HTML/CSS/JS puro) de uma clínica de estética fictícia, feito para
**apresentação de venda**: mostra ao prospect como ficaria o site da clínica dele.
Não tem backend — o formulário de agendamento simula a confirmação na hora, então
a demo funciona até sem internet (só as fontes do Google precisam de conexão).

## Como abrir
Dê dois cliques no `index.html` — abre direto no navegador.
Ou, para servir localmente: `python -m http.server 8137` dentro da pasta.

## Arquivos
- `index.html` — estrutura da página (hero, tratamentos, depoimentos, planos, agendamento, FAQ, unidades)
- `style.css` — todo o visual; os design tokens ficam no `:root` no topo
- `script.js` — menu, animações de entrada, contadores e a lógica de agendamento (simulada)

## Personalizar para um cliente real (roteiro da demo)
1. **Nome e logo:** trocar `lúmina` no `index.html` (header e footer)
2. **Cores:** variáveis no topo do `style.css` — trocar `--gold`/`--dark` pela paleta da marca do cliente
3. **Textos, preços e unidades:** direto no `index.html`
4. **Horários de funcionamento:** `BUSINESS_HOURS` e `SLOT_MINUTES` no topo do `script.js`
5. **Agendamento real:** substituir o `setTimeout` no final do `script.js` pela
   integração (Firebase/API/WhatsApp) — a estrutura é a mesma do projeto Laserway

## Ponto de venda na apresentação
- O formulário responde na hora ("Agendamento recebido, {nome}!") — bom momento
  para dizer que a versão real cai direto no WhatsApp/painel da clínica.
- Respeita `prefers-reduced-motion` e funciona de 375px a desktop.
