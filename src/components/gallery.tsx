import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { src: string; alt: string };

const arrow =
  "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-primary shadow-lg transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-0 sm:flex";

// Carrossel em largura total. Swipe nativo (scroll-snap), setas, teclado, miniaturas.
export function Gallery({ images }: { images: GalleryImage[] }) {
  const n = images.length;
  const [index, setIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);

  const goTo = useCallback(
    (i: number) => {
      const el = scroller.current;
      if (!el) return;
      const t = Math.max(0, Math.min(n - 1, i));
      el.scrollTo({ left: t * el.clientWidth, behavior: "smooth" });
    },
    [n],
  );

  // Descobre o slide atual a partir do scroll.
  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el || !el.clientWidth) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  // Mantém a miniatura ativa visível, sem rolar a página.
  useEffect(() => {
    const s = strip.current;
    const t = thumbs.current[index];
    if (!s || !t) return;
    s.scrollTo({ left: t.offsetLeft - s.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
  }, [index]);

  return (
    <section aria-roledescription="carrossel" aria-label="Galeria de fotos" className="mt-10">
      <div
        className="relative"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") goTo(index - 1);
          if (e.key === "ArrowRight") goTo(index + 1);
        }}
      >
        <div
          ref={scroller}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-3xl bg-muted shadow-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map(({ src, alt }, i) => (
            <figure
              key={src}
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${n}`}
              className="flex h-[60vh] w-full shrink-0 snap-center snap-always items-center justify-center md:h-[75vh]"
            >
              <img
                src={src}
                alt={alt}
                loading={i < 2 ? "eager" : "lazy"}
                draggable={false}
                className="h-full w-full select-none object-contain"
              />
            </figure>
          ))}
        </div>

        {n > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className={`${arrow} left-4`}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Próxima foto"
              disabled={index === n - 1}
              onClick={() => goTo(index + 1)}
              className={`${arrow} right-4`}
            >
              ›
            </button>
          </>
        )}

        <span
          aria-live="polite"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-sm font-semibold text-white backdrop-blur"
        >
          {index + 1} / {n}
        </span>
      </div>

      {n > 1 && (
        <div
          ref={strip}
          className="relative mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map(({ src }, i) => (
            <button
              key={src}
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              aria-label={`Ir para foto ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl transition sm:h-20 sm:w-20 ${
                i === index
                  ? "opacity-100 ring-2 ring-primary ring-offset-2"
                  : "opacity-50 hover:opacity-90"
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
