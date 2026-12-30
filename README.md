# MFBeat

App web para criar bases e músicas inteiras no celular, sem precisar saber música.

![MFBeat](logo/mfbeat-capa.png)

## O que faz
- **Modo Fácil:** estilos prontos (funk, trap, lo-fi, sertanejo, rock, pop, pagode, city pop e em branco), base por clima, grade de bateria, acordes com um toque, notas sempre na escala, efeitos com mais/menos e tutorial.
- **Modo Profissional:** várias trilhas, piano roll, mixer (volume, pan, reverb, eco, mudo, solo), swing, intensidade, escolha de escala e tom.
- Música com partes (intro, verso, refrão, ponte, final), tocar ao vivo e gravar, gravar voz por cima.
- Desfazer e refazer, biblioteca de projetos, link e código para compartilhar.
- Exporta MP3, faixas separadas (.zip) e **Texto para IA** (descrição completa da batida para uma IA analisar).

## Como rodar
É um único `index.html` com os sons em `s/`. Os sons precisam de um servidor HTTP:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Bibliotecas carregadas por CDN: [Tone.js 15.1.22](https://tonejs.github.io/) e [lamejs 1.2.1](https://github.com/zhuker/lamejs) (MP3).

## Sons e créditos
- Piano, violões, baixo, contrabaixo, violino, violoncelo, harpa, órgão, flauta, saxofone, trompete, trompa, clarinete e xilofone: [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments), de Nicholaus Brosowsky, licença CC-BY 3.0.
- Bateria 808: TR-808 de Michael Fischer / Technopolis (uso livre).
- Bateria acústica: sons do [Sonic Pi](https://github.com/sonic-pi-net/sonic-pi/tree/main/etc/samples) vindos do Freesound, domínio público (CC0), via [kringel-samples](https://github.com/Gradigang-Solutions/kringel-samples).

Os arquivos foram convertidos para MP3 mono de 96 kbps e cortados com fade.

## Observações
- Dentro do Claude o microfone é bloqueado; a voz entra por arquivo de áudio. Rodando no seu próprio servidor (HTTPS), o navegador pode liberar o microfone.
- O link de compartilhar usa o banco de dados do Claude e só funciona na versão publicada lá.
