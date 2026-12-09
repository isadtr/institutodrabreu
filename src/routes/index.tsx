import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CountUp } from "../components/count-up";
import { Reveal } from "../components/reveal";
import { projetos } from "../lib/projetos";
import { Instagram, INSTAGRAM_URL } from "../components/instagram";
import logo from "../assets/logoida-crop.png";
import instituto from "../assets/instituto.jpeg";
import drAbreu from "../assets/drAbreu.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Instituto Doutor Abreu — Acolhimento, saúde mental e inclusão" },
      {
        name: "description",
        content:
          "Instituição sem fins lucrativos dedicada ao acolhimento, cuidado em saúde mental, neurologia e projetos de inclusão social.",
      },
      { property: "og:title", content: "Instituto Doutor Abreu" },
      {
        property: "og:description",
        content: "Acolhimento, saúde mental, neurologia e inclusão social.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Sobre", "#sobre"],
  ["Áreas", "#areas"],
  ["Fundador", "#fundador"],
  ...(projetos.length ? ([["Projetos", "#projetos"]] as const) : []),
  ["Como ajudar", "#ajudar"],
  ["Contato", "#contato"],
] as const;

const areas = [
  {
    t: "Acolhimento",
    d: "Escuta qualificada e um espaço seguro para pessoas e famílias em momentos de vulnerabilidade.",
    i: "M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z",
  },
  {
    t: "Saúde mental",
    d: "Atendimento psicológico e psiquiátrico, grupos terapêuticos e prevenção ao sofrimento emocional.",
    i: "M9 3a5 5 0 0 0-5 5c0 2 1 3 1 5v3h4v3h6v-4a6 6 0 0 0-6-12z",
  },
  {
    t: "Neurologia",
    d: "Avaliação e acompanhamento neurológico, com foco em diagnóstico precoce e reabilitação.",
    i: "M4 12h4l2-5 4 10 2-5h4",
  },
  {
    t: "Inclusão social",
    d: "Projetos educativos, culturais e de geração de renda para pessoas com deficiência e suas famílias.",
    i: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20a6 6 0 0 1 12 0M12 20a6 6 0 0 1 10 0",
  },
];

const stats = [
  ["+1.200", "pessoas acolhidas por ano"],
  ["+40", "profissionais e voluntários"],
  ["12", "projetos sociais ativos"],
  ["100%", "gratuito para quem atendemos"],
];

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.1L2 22l5.04-1.32A9.94 9.94 0 1 0 12.04 2zm0 18.1a8.15 8.15 0 0 1-4.15-1.14l-.3-.18-3 .79.8-2.92-.2-.31a8.14 8.14 0 1 1 6.85 3.76zm4.47-6.1c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.17-.28.19-.53.06-.25-.12-1.03-.38-1.96-1.2-.73-.65-1.22-1.45-1.36-1.69-.14-.25-.02-.38.1-.5.11-.11.25-.28.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

function Index() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src={logo}
              alt="Instituto Doutor Abreu"
              className="h-12 w-auto"
              width={779}
              height={475}
            />
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
            {nav.map(([l, h]) => (
              <a
                key={h}
                href={h}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                {l}
              </a>
            ))}
            <a
              href="#ajudar"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              Doe agora
            </a>
          </nav>
          <button
            className="rounded-md p-2 text-primary md:hidden"
            aria-expanded={menu}
            aria-label="Abrir menu"
            onClick={() => setMenu(!menu)}
          >
            <Icon d={menu ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </button>
        </div>
        {menu && (
          <nav aria-label="Menu móvel" className="border-t px-5 pb-4 md:hidden">
            {nav.map(([l, h]) => (
              <a
                key={h}
                href={h}
                onClick={() => setMenu(false)}
                className="block py-3 font-semibold text-foreground"
              >
                {l}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="conteudo">
        <section id="inicio" className="relative overflow-hidden">
          <div
            className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-lavender-soft blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
            <div className="anim-fade-up">
              <h1 className="text-4xl font-semibold leading-[1.1] text-primary md:text-6xl">
                Cuidar da mente é cuidar da vida inteira
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Oferecemos acolhimento, cuidado em saúde mental, acompanhamento neurológico e
                projetos de inclusão social para quem mais precisa — com respeito, ciência e afeto.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#contato"
                  className="rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Buscar atendimento
                </a>
                <a
                  href="#ajudar"
                  className="rounded-full border-2 border-primary px-7 py-3.5 font-bold text-primary transition hover:bg-secondary"
                >
                  Quero ajudar
                </a>
              </div>
            </div>
            <div className="anim-fade-up relative mx-auto w-full max-w-sm [animation-delay:150ms]">
              <div
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-lavender"
                aria-hidden="true"
              />
              <div className="relative flex aspect-square w-full items-center justify-center rounded-[2rem] bg-white p-6 shadow-xl">
                <img
                  src={logo}
                  alt="Instituto Doutor Abreu"
                  className="w-full object-contain"
                  fetchPriority="high"
                  width={779}
                  height={475}
                />
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Nosso impacto" className="bg-primary text-primary-foreground">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4">
            {stats.map(([n, l], i) => (
              <Reveal key={l} delay={i * 90} className="text-center">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl font-semibold">
                  <CountUp value={n ?? ""} />
                </dd>
                <dd className="mt-1 text-sm opacity-85">{l}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        <section id="sobre" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Quem somos</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
              Um lugar onde ninguém é atendido sozinho
            </h2>
          </Reveal>
          <div className="mt-12 grid items-stretch gap-12 md:grid-cols-2">
            <Reveal className="h-full">
              <img
                src={instituto}
                alt="Fachada do Instituto Doutor Abreu"
                loading="lazy"
                width={1024}
                height={1024}
                className="aspect-square h-full w-full rounded-[2rem] object-cover shadow-xl md:aspect-auto md:min-h-[28rem]"
              />
            </Reveal>
            <Reveal
              delay={120}
              className="flex flex-col justify-between gap-8 text-lg leading-relaxed text-muted-foreground"
            >
              <div>
                <h3 className="text-xl font-semibold text-primary">Histórico</h3>
                <p className="mt-1.5">
                  O Instituto Doutor Abreu é uma entidade constituída como associação privada, sem
                  finalidade econômica, criada em 02 de fevereiro de 2021. Tem como atividade
                  principal o tratamento de patologias psicossociais com atendimento humanizado e o
                  tratamento de crianças neurodivergentes.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary">Missão Institucional</h3>
                <p className="mt-1.5">
                  Proporcionar dignidade aos nossos assistidos, diminuindo a desigualdade social
                  através de políticas de cuidados e diagnósticos.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-primary">Estrutura técnica</h3>
                <p className="mt-1.5">
                  Possuímos uma equipe multifuncional com neuropediatra, psiquiatra, assistentes
                  sociais, psicóloga, enfermeiros e técnicos de enfermagem.
                </p>
                <Link
                  to="/estrutura"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Conheça nossa estrutura <span aria-hidden>→</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="areas" className="bg-muted py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-widest text-accent">
                Áreas de atuação
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
                Cuidado integral, em quatro frentes
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {areas.map((a, i) => (
                <Reveal
                  as="article"
                  delay={i * 90}
                  key={a.t}
                  className="group rounded-2xl border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lavender-soft text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon d={a.i} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-primary">{a.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{a.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="fundador" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Fundador</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
              A história por trás do Instituto
            </h2>
          </Reveal>
          <Reveal
            as="article"
            className="mt-14 grid items-center gap-8 md:grid-cols-[16rem_1fr] md:gap-12"
          >
            <div>
              <img
                src={drAbreu}
                alt="Dr. Abreu Filho"
                loading="lazy"
                width={1024}
                height={1024}
                className="aspect-square w-full max-w-64 rounded-full object-cover shadow-lg ring-4 ring-lavender-soft"
              />
              <h3 className="mt-5 text-xl font-semibold text-primary">Dr. Abreu Filho</h3>
              <p className="mt-0.5 font-semibold text-accent">Psiquiatria</p>
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Presidente Fundador, o médico Manoel Moreira de Abreu Filho, médico psiquiatra,
              natural de Pedro II, mas radicado em Parnaíba, na qual foi contemplado com o título de
              cidadania pública, foi o idealizador dessa Instituição que presta serviço público
              suplementar para o seu povo, com 54 anos de profissão na área da medicina psiquiátrica
              e neurológica, um entusiasta de projetos sociais e principalmente pelo SUS, com o
              pensamento humanista, e comprometido com os mais vulneráveis.
            </p>
          </Reveal>
        </section>

        {projetos.length > 0 && (
          <section id="projetos" className="bg-muted py-20 md:py-28">
            <div className="mx-auto max-w-6xl px-5">
              <Reveal className="text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-accent">Projetos</p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
                  Conheça nossos projetos
                </h2>
              </Reveal>
              <ul className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
                {projetos.map((p) => (
                  <li key={p.id} className="flex">
                    <Link
                      to="/projetos/$id"
                      params={{ id: p.id }}
                      className="group flex w-full flex-col overflow-hidden rounded-3xl bg-primary shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span className="block aspect-square overflow-hidden">
                        <img
                          src={p.capa}
                          alt={p.nome}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex flex-1 items-center justify-between gap-3 p-4 text-primary-foreground">
                        <span className="text-sm opacity-80">{p.fotos.length} fotos</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 rounded-full bg-background px-3 py-2 text-sm font-bold text-primary transition group-hover:bg-accent group-hover:text-accent-foreground"
                        >
                          Ver →
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-4xl px-5 py-20 md:py-28 text-center">
          <blockquote>
            <p className="font-display text-2xl leading-snug text-primary md:text-3xl">
              “Cheguei sem saber a quem recorrer. Aqui encontrei escuta, tratamento e uma rede de
              apoio para toda a minha família.”
            </p>
            <footer className="mt-6 font-semibold text-muted-foreground">
              Mãe de um paciente atendido pelo Instituto
            </footer>
          </blockquote>
        </section>

        <section id="ajudar" className="scroll-mt-6 px-5 pb-24">
          <Reveal className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-primary p-10 text-primary-foreground md:grid-cols-[1.3fr_1fr] md:p-14">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Sua ajuda transforma vidas</h2>
              <p className="mt-4 text-lg opacity-90">
                Somos mantidos por doações e parcerias. Cada contribuição garante consultas,
                terapias e projetos gratuitos.
              </p>
            </div>
            <div className="grid gap-3">
              {[
                ["Doe", "Contribuição única ou mensal"],
                ["Seja voluntário", "Doe seu tempo e talento"],
                ["Seja parceiro", "Empresas e instituições"],
              ].map(([t, d]) => (
                <a
                  key={t}
                  href="#contato"
                  className="flex items-center justify-between rounded-xl bg-primary-foreground/10 px-5 py-4 transition hover:bg-primary-foreground/20"
                >
                  <span>
                    <strong className="block">{t}</strong>
                    <span className="text-sm opacity-80">{d}</span>
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal>
          <Instagram />
        </Reveal>

        <section id="contato" className="bg-muted py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-accent">Contato</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-primary md:text-5xl">
                Fale com a gente
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Busca atendimento, quer ajudar ou tem dúvidas? Estamos em Parnaíba (PI), com
                atendimento integrado em saúde mental e questões psicossociais.
              </p>
              <ul className="mt-8 space-y-3 font-semibold">
                <li>📍 R. Pedro II, 1557 - SALA 02 — Centro, Parnaíba - PI, CEP 64200-240</li>
                <li>
                  📞{" "}
                  <a href="tel:+558633223644" className="hover:text-primary">
                    (86) 3322-3644
                  </a>
                </li>
                <li>
                  📱{" "}
                  <a href="https://wa.me/5586999853153" className="hover:text-primary">
                    (86) 99985-3153
                  </a>{" "}
                  ·{" "}
                  <a href="https://wa.me/5586995677913" className="hover:text-primary">
                    (86) 99567-7913
                  </a>
                </li>
                <li>🕘 Segunda a sexta, das 7h30 às 18h</li>
                <li>
                  📷{" "}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    @institutodoutorabreu
                  </a>{" "}
                  no Instagram
                </li>
              </ul>
            </Reveal>
            <Reveal
              delay={120}
              className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-card p-8 text-center shadow-sm"
            >
              <WhatsAppIcon className="h-16 w-16 text-[#25D366]" />
              <p className="font-display text-2xl text-primary">Chame no WhatsApp</p>
              <p className="text-muted-foreground">Clique e fale direto com a nossa equipe.</p>
              {[
                ["5586999853153", "(86) 99985-3153"],
                ["5586995677913", "(86) 99567-7913"],
              ].map(([n, l]) => (
                <a
                  key={n}
                  href={`https://wa.me/${n}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir WhatsApp ${l}`}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] py-3.5 font-bold text-white transition hover:bg-[#1ebe5a]"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  {l}
                </a>
              ))}
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Instituto Doutor Abreu</p>
          <p>
            Em caso de crise, ligue <strong className="text-primary">CVV 188</strong> (24h,
            gratuito)
          </p>
        </div>
      </footer>
    </div>
  );
}
