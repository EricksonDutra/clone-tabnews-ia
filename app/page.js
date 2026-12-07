import Celebration from "./celebration";
import { Suspense } from "react";

export const revalidate = 60;

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1",
      {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return null;
    const total = response.headers.get("x-pagination-total-rows");
    if (total === null || !/^\d+$/.test(total)) return null;
    return Number(total);
  } catch {
    return null;
  }
}

async function ContentCount() {
  const total = await getTotalContents();

  return (
    <>
      <div className="stat-value">
        {total === null ? "—" : total.toLocaleString("pt-BR")}{" "}
        <span>conteúdos publicados</span>
      </div>
      {total === null && (
        <p className="unavailable">Contagem temporariamente indisponível.</p>
      )}
    </>
  );
}

export default function Home() {
  return (
    <main className="page">
      <Celebration />
      <div className="shell">
        <header className="header">
          <a
            className="brand"
            href="https://www.tabnews.com.br"
            aria-label="TabNews, site oficial"
          >
            <span className="brand-mark">
              T<span>.</span>
            </span>
            <span>TabNews</span>
          </a>
          <span className="header-note">UM ESPAÇO PARA QUEM CONSTRÓI</span>
        </header>

        <section className="content">
          <div className="status">
            <span /> SITE EM MANUTENÇÃO
          </div>
          <h1>
            Uma pausa para
            <br />
            <em>construir</em> algo melhor<span className="period">.</span>
          </h1>
          <p className="description">
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto.
          </p>
          <div className="divider" />
          <div className="bottom">
            <div className="stat">
              <span className="stat-label">CONHECIMENTO QUE NÃO PARA</span>
              <Suspense
                fallback={
                  <div className="stat-value">
                    — <span>conteúdos publicados</span>
                  </div>
                }
              >
                <ContentCount />
              </Suspense>
            </div>
            <a className="button" href="https://www.tabnews.com.br">
              Acessar o TabNews <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <footer>
          <span>FEITO PARA COMPARTILHAR.</span>
          <span>
            ENQUANTO ISSO, A COMUNIDADE CONTINUA{" "}
            <span className="heart">♥</span>
          </span>
        </footer>
      </div>
    </main>
  );
}
