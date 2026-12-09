import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Gallery } from "../components/gallery";
import { getProjeto } from "../lib/projetos";
import logo from "../assets/logoida-crop.png";

export const Route = createFileRoute("/projetos/$id")({
  loader: ({ params }) => {
    const projeto = getProjeto(params.id);
    if (!projeto) throw notFound();
    return { nome: projeto.nome };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.nome ?? "Projeto"} — Instituto Doutor Abreu` },
      { name: "description", content: `Fotos e informações do ${loaderData?.nome ?? "projeto"}.` },
    ],
  }),
  component: ProjetoPage,
});

function ProjetoPage() {
  const { id } = Route.useParams();
  const projeto = getProjeto(id);
  if (!projeto) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Instituto Doutor Abreu"
              className="h-12 w-auto"
              width={779}
              height={475}
            />
          </Link>
          <Link
            to="/"
            hash="projetos"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            ← Todos os projetos
          </Link>
        </div>
      </header>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-12 text-center md:flex-row md:gap-12 md:py-16 md:text-left">
          <img
            src={projeto.capa}
            alt=""
            className="h-44 w-44 shrink-0 rounded-3xl object-cover shadow-2xl ring-4 ring-white/20 md:h-56 md:w-56"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-widest opacity-80">Projeto</p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {projeto.nome.replace(/^Projeto\s+/, "")}
            </h1>
            <p className="mt-3 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">
              {projeto.fotos.length} fotos
            </p>
          </div>
        </div>
      </section>
      <main className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <Gallery images={projeto.fotos} />
      </main>
    </div>
  );
}
