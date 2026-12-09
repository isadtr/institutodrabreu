// Projetos: cada projeto = uma pasta em src/assets/ com `capa.*` (imagem do card)
// e `foto-01.*`, `foto-02.*`... (galeria). Para novo projeto, adicione uma entrada em `projetos`.
const imgs = (files: Record<string, string>) =>
  Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));

function projeto(id: string, nome: string, files: Record<string, string>) {
  const todas = imgs(files);
  const capa = todas.find(([path]) => /\/capa\.[^/]+$/.test(path))?.[1];
  const fotos = todas
    .filter(([path]) => !/\/capa\.[^/]+$/.test(path))
    .map(([, src], i) => ({ src, alt: `${nome} — foto ${i + 1}` }));
  return { id, nome, capa: capa ?? fotos[0]?.src, fotos };
}

export const projetos = [
  projeto(
    "instituto-incluso",
    "Projeto Instituto Incluso",
    import.meta.glob("../assets/projeto-instituto-incluso/*.{jpg,jpeg,png,webp}", {
      eager: true,
      import: "default",
    }) as Record<string, string>,
  ),
  projeto(
    "abracando-a-neurodiversidade-infantil",
    "Projeto Abraçando a Neurodiversidade Infantil",
    import.meta.glob(
      "../assets/projeto-abracando-a-neurodiversidade-infantil/*.{jpg,jpeg,png,webp}",
      {
        eager: true,
        import: "default",
      },
    ) as Record<string, string>,
  ),
].filter((p) => p.fotos.length > 0);

export const getProjeto = (id: string) => projetos.find((p) => p.id === id);
