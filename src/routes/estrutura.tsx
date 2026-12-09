import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "../components/gallery";
import logo from "../assets/logoida-crop.png";
import instituto from "../assets/instituto.jpeg";

export const Route = createFileRoute("/estrutura")({
  head: () => ({
    meta: [
      { title: "Nossa estrutura — Instituto Doutor Abreu" },
      {
        name: "description",
        content: "Conheça o espaço e a estrutura do Instituto Doutor Abreu em fotos.",
      },
    ],
  }),
  component: Estrutura,
});

// Fotos: coloque arquivos em src/assets/estrutura/ (jpg, jpeg, png, webp).
// Ordem alfabética pelo nome. Sem fotos, mostra a fachada.
const fotos = Object.entries(
  import.meta.glob("../assets/estrutura/*.{jpg,jpeg,png,webp}", {
    eager: true,
    import: "default",
  }) as Record<string, string>,
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({
    src,
    alt: (path.split("/").pop() ?? "").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
  }));
const estrutura = fotos.length
  ? fotos
  : [{ src: instituto, alt: "Fachada do Instituto Doutor Abreu" }];

function Estrutura() {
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
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            ← Voltar ao início
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <p className="text-sm font-bold uppercase tracking-widest text-accent">Estrutura</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
          Conheça nosso espaço
        </h1>
        <Gallery images={estrutura} />
      </main>
    </div>
  );
}
