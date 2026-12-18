import { database } from "../../../../infra/database.mjs";

export const dynamic = "force-dynamic";

const headers = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const { rows } = await database.query(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections,
        count(*)::integer AS opened_connections
      FROM pg_stat_activity
      WHERE backend_type = 'client backend'
    `);

    return Response.json(
      {
        updated_at: new Date().toISOString(),
        dependencies: { database: rows[0] },
      },
      { headers },
    );
  } catch (error) {
    console.error("Falha ao consultar o status do PostgreSQL", error.code);
    return Response.json(
      { error: "Banco de dados indisponível." },
      { status: 503, headers },
    );
  }
}
