# JF Conhecimento e Poder

Biblioteca digital com catálogo de livros em PDF e leitor integrado.

## Estrutura

- `index.html`: ponto de entrada da aplicação.
- `assets/css/style.css`: estilos e identidade visual.
- `assets/js/app.js`: catálogo, leitor PDF, destaques e interações.
- `assets/imagens/`: imagens de fundo e recursos visuais.
- `assets/imagens/capas/`: capas ilustradas personalizadas.
- `livros/filosofia/`: obras de filosofia, ética, política e estratégia.
- `livros/literatura/`: romances, contos, aventura, mistério, teatro e ficção.
- `livros/desenvolvimento-pessoal/`: liderança e desenvolvimento pessoal.
- `livros/financas/`: obras de finanças e educação financeira.
- `livros/outros/`: obras de outras áreas.

## Tecnologias

- HTML, CSS e JavaScript (ES Modules).
- PDF.js 4.10.38 para renderização e leitura de PDFs.
- Google Fonts para tipografia.

## Manutenção

Os registros dos livros ficam no início de `assets/js/app.js`, no array `books`.
Cada registro possui um caminho `file` relativo à raiz do site. Ao adicionar um PDF,
adicione o arquivo à pasta de categoria correspondente e atualize o registro no catálogo.

O projeto é publicado pelo GitHub Pages a partir da branch `main`.
