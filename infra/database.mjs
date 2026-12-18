import pg from "pg";

const connectionString = process.env.DATABASE_URL;

export const databaseConfig = {
  ...(connectionString
    ? { connectionString, ssl: true, enableChannelBinding: true }
    : {
        host: process.env.PGHOST ?? "127.0.0.1",
        database: process.env.POSTGRES_DB,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
      }),
  connectionTimeoutMillis: 3_000,
  statement_timeout: 3_000,
};

export const database = new pg.Pool(databaseConfig);

database.on("error", (error) => {
  console.error("Conexão ociosa com o PostgreSQL interrompida", error.code);
});
