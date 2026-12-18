# clone-tabnews-ia

Implementacao do curso de agentes de IA

Para executar localmente:

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Banco de dados local

Se ainda não tiver um `.env.development`, copie o modelo e preencha
`POSTGRES_PASSWORD` com uma senha local antes de iniciar o banco.

```bash
cp .env.development.example .env.development
```

Inicie o PostgreSQL 19.0 e aguarde o banco ficar disponível.

```bash
docker compose up -d --wait
```

Conecte-se a `127.0.0.1:5432` com o banco, o usuário e a senha definidos no
`.env.development`. Os dados ficam no volume Docker `postgres_data`.

Na Vercel, configure `DATABASE_URL` com a URL de conexão do Neon nos ambientes
Preview e Production. Quando preenchida, ela tem prioridade sobre as
credenciais separadas. O SSL fica habilitado por padrão para a URL e o driver
respeita o `sslmode` informado nela.

## Testes

Com o PostgreSQL em execução, use `npm test`. O comando gera o build de
produção e executa os testes E2E contra um servidor Next.js real com as
credenciais do `.env.development`.

`GET /api/v1/status` retorna `updated_at` em UTC no formato ISO 8601 e
`dependencies.database` com a versão, o limite e a contagem de conexões de
clientes no PostgreSQL. A contagem inclui a conexão usada pela própria rota.
