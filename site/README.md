# Pokémon Adopt — build estático

Build estático preparado para GitHub Pages a partir dos arquivos públicos do site `pkmn-adopt.netlify.app`. A alteração incluída remove os textos de ajuda sob a barra de irrigação na aba Jardim, mantendo os controles de irrigação e replantio.

## Hospedagem

Este repositório serve os arquivos diretamente por GitHub Pages. O endpoint Netlify `/.netlify/functions/item-catalog` não faz parte deste build estático; o catálogo base local continua disponível, mas sincronização/edição global do catálogo depende de backend e não é suportada pelo Pages.

## Execução local

Sirva esta pasta com um servidor HTTP estático (por exemplo, `python3 -m http.server 8000`) e abra `http://localhost:8000/`.
