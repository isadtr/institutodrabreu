import logo from "../assets/logoida-crop.png";

export const INSTAGRAM_HANDLE = "institutodoutorabreu";
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ig = "bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_50%,#6228d7_100%)]";

export function Instagram() {
  return (
    <section id="instagram" className="mx-auto max-w-6xl px-5 py-24">
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-[2rem] border bg-card p-8 text-center shadow-sm md:p-10">
        <div className={`absolute inset-x-0 top-0 h-28 ${ig} opacity-90`} aria-hidden="true" />
        <div className={`relative mx-auto mt-8 h-28 w-28 rounded-full p-1 ${ig}`}>
          <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-3 ring-4 ring-white">
            <img src={logo} alt="" className="w-full object-contain" loading="lazy" />
          </div>
        </div>
        <p className="mt-5 text-sm font-bold uppercase tracking-widest text-accent">Instagram</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-primary md:text-3xl">
          @{INSTAGRAM_HANDLE}
        </h2>
        <p className="mt-3 text-muted-foreground">
          Bastidores, eventos e ações do instituto. Acompanhe de perto o nosso trabalho.
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`group mt-6 inline-flex items-center justify-center gap-2 rounded-full ${ig} px-7 py-3.5 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg`}
        >
          <InstagramIcon className="h-5 w-5" />
          Seguir no Instagram
          <span aria-hidden="true" className="transition group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
