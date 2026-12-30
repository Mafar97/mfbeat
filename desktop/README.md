# MFBeat para Windows (.exe)

Empacota a versão pronta do app com Electron, com sons, Tone.js, lamejs e a fonte embutidos (funciona offline).

1. `node build-web.js` gera a versão pública minificada em `../../mfbeat-app` (ajuste os caminhos no topo do arquivo).
2. Copie `index.html`, `s/` e `logo/` dessa versão para `app/web/`, troque as URLs do CDN por `lib/Tone.js` e `lib/lame.min.js` e coloque as fontes Archivo em `app/web/fonts/`.
3. `npm install` e `npx electron-builder --win portable --x64`.
4. Para pôr o ícone no MFBeat.exe interno sem Wine: `node set-icon.mjs` e depois `npx electron-builder --win portable --x64 --prepackaged dist/win-unpacked`.
