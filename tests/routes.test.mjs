import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import pg from "pg";
import { afterAll, beforeAll, expect, test } from "vitest";
import { databaseConfig } from "../infra/database.mjs";

const require = createRequire(import.meta.url);
let server;
let serverClosed;
let baseUrl;

beforeAll(async () => {
  // Porta 0 deixa o sistema escolher uma porta livre para este servidor.
  server = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "0",
    ],
    {
      env: { ...process.env, NODE_ENV: "production", FORCE_COLOR: "0" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  serverClosed = new Promise((resolve) => server.once("close", resolve));

  baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    let errors = "";

    server.stdout.setEncoding("utf8").on("data", (chunk) => {
      output += chunk;
      const address = output.match(/Local:\s+(http:\/\/127\.0\.0\.1:\d+)\s/);
      if (address) resolve(address[1]);
    });
    server.stderr.setEncoding("utf8").on("data", (chunk) => {
      errors += chunk;
    });
    server.once("error", reject);
    server.once("close", (code, signal) => {
      reject(
        new Error(
          `O servidor Next.js encerrou (${signal ?? code}).\n${output}${errors}`,
        ),
      );
    });
  });
}, 15_000);

afterAll(async () => {
  server?.kill();
  await serverClosed;
});

test("a home retorna 200 e exibe Em construção", async () => {
  const response = await fetch(`${baseUrl}/`, { redirect: "manual" });
  const html = await response.text();
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];

  expect(response.status).toBe(200);
  expect(main).toMatch(/>\s*em construção\s*</i);
});

test("uma rota inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente`, {
    redirect: "manual",
  });
  await response.body?.cancel();

  expect(response.status).toBe(404);
});

test("o status reflete a hora e as conexões reais do PostgreSQL", async () => {
  const startedAt = Date.now();
  const initialResponse = await fetch(`${baseUrl}/api/v1/status`);
  expect(initialResponse.status).toBe(200);
  const initialStatus = await initialResponse.json();
  const updatedAt = new Date(initialStatus.updated_at);

  expect(updatedAt.toISOString()).toBe(initialStatus.updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(startedAt);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(Date.now());

  const client = new pg.Client(databaseConfig);
  try {
    await client.connect();
    const version = await client.query("SHOW server_version");
    const maxConnections = await client.query("SHOW max_connections");

    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);
    const status = await response.json();

    expect(status.dependencies.database).toEqual({
      version: version.rows[0].server_version,
      max_connections: Number(maxConnections.rows[0].max_connections),
      opened_connections:
        initialStatus.dependencies.database.opened_connections + 1,
    });
    expect(status.dependencies.database.opened_connections).toBeGreaterThan(1);
  } finally {
    await client.end();
  }
}, 15_000);

test("consulta o JSON da rota de status", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  await response.json();
});
