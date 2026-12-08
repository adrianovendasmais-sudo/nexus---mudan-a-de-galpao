# Transferência do Galpão — PWA (Paraíba Plast)

App estático (sem build). Fala com o Apps Script pelo endereço `/exec` e guarda dados/gravações no aparelho para uso offline.

## Publicar (GitHub → Cloudflare Pages)
1. Suba estes arquivos para a raiz do repositório (ou para uma pasta, ex.: `pwa/`).
2. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → escolha o repositório.
3. Configuração: Framework preset **None** · Build command **(vazio)** · Build output directory **/** (ou `pwa`, se estiver numa pasta).
4. Cada `git push` publica uma nova versão automaticamente.

## Endereço do Apps Script
Edite `config.js`: `window.API_URL = 'https://script.google.com/macros/s/XXXX/exec';`
(ou deixe vazio e cada aparelho informa na tela de login).

## Atualizar o app
- Trocou o `index.html`? Faça push. Para forçar a renovação nos celulares, altere a constante `V` em `sw.js`.
- Mantenha `Code.gs` e `index.html` na mesma versão (o painel avisa se divergirem).

## Arquivos
`index.html` · `manifest.webmanifest` · `sw.js` · `config.js` · `_headers` (cache do Cloudflare) · ícones `.png`
