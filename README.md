# Sistema de Gestão

Aplicação SPA desenvolvida com React para consultar pessoas, funcionários e gerentes. A navegação entre as páginas é feita com React Router.

## Requisitos

- Node.js
- npm

## Como executar

Na pasta do projeto, instale as dependências e inicie a aplicação:

```bash
npm install
npm start
```

O aplicativo ficará disponível em `http://localhost:3000`.

## Páginas

- `/` — página inicial com exemplos e filtro por idade.
- `/pessoas` — lista funcionários e gerentes.
- `/funcionarios` — lista funcionários e permite filtrar maiores e menores de 18 anos.
- `/gerentes` — mostra os gerentes e permite selecionar funcionários cadastrados para suas equipes.

## Estrutura

- `src/components` — componentes reutilizáveis, como cards, navegação e rodapé.
- `src/data` — dados de exemplo de funcionários e gerentes.
- `src/pages` — páginas e CSS Modules.
- `src/assets` — imagens locais usadas nos cards.

Os estilos das páginas usam CSS Modules; `src/index.css` contém estilos globais. Os dados são exemplos mantidos no código. As equipes dos gerentes não são salvas depois que a página é recarregada.



## Outros comandos

```bash
npm test
npm run build
```

- `npm test` executa os testes.
- `npm run build` gera a versão de produção na pasta `build`.
