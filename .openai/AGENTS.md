# Contexto do projeto

- `clone-tabnews-ia` é uma implementação para um curso de agentes de IA.
- A aplicação usa Next.js 16.2.12 com App Router, React 19, JavaScript e CSS global em `app/globals.css`.
- A página inicial (`app/page.js`) exibe uma tela de «Em construção» e consulta a API pública do TabNews para mostrar a contagem de conteúdos publicados. O componente `app/celebration.js` exibe confetes no navegador e respeita a preferência por movimento reduzido.

## Comandos

- `npm install` instala as dependências. O npm registra as versões resolvidas em `package-lock.json`.
- `npm run dev` inicia o servidor de desenvolvimento em `http://localhost:3000`.
- `npm run build` gera a compilação de produção. `npm start` serve essa compilação.
- `npm run lint` executa o ESLint.
- `npm run format` aplica a formatação. `npm run format:check` verifica a formatação sem alterar os arquivos.

## Fluxo de trabalho com Git

- Siga o GitHub Flow. Antes de iniciar cada mudança, mude para a `main` e atualize-a com `git pull --ff-only origin main`. Crie uma branch de trabalho a partir dessa `main` atualizada.
- Envie a branch ao GitHub, abra um pull request com destino à `main` e faça o merge pelo pull request.
- Depois de confirmar o merge, atualize a `main` local e apague a branch de trabalho no repositório local e no `origin`.

## Testes E2E

- Toda rota precisa de um teste E2E que faça uma requisição HTTP ao servidor Next.js em execução. A suíte deve rodar com um PostgreSQL real, e os testes de rotas que usam o banco devem verificar o comportamento com conexões reais. Use o mesmo procedimento localmente e na CI, sem mocks do servidor ou do banco.

## Lint e formatação

- O ESLint 9 usa a configuração plana em `eslint.config.mjs` com `eslint-config-next/core-web-vitals`.
- O Prettier 3.10.1 usa as opções padrão em `.prettierrc`. O arquivo `.prettierignore` exclui saídas de compilação, arquivos de lock e diretórios de configuração do ambiente e das ferramentas.
