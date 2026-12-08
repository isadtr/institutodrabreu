import { useCallback, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

export type GalleryImage = { src: string; alt: string };

const btn =
  "absolute z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-2xl leading-none text-white transition hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);
  const n = images.length;

  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const current = index === null ? null : images[index];

  return (
    <>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map(({ src, alt }, i) => (
          <li key={src} className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ampliar foto: ${alt}`}
              className="block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <img src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
            onTouchStart={(e) => setTouchX(e.touches[0]?.clientX ?? null)}
            onTouchEnd={(e) => {
              const x = e.changedTouches[0]?.clientX;
              if (touchX !== null && x !== undefined && Math.abs(x - touchX) > 50) go(x < touchX ? 1 : -1);
              setTouchX(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 outline-none sm:p-12"
            onClick={(e) => e.target === e.currentTarget && setIndex(null)}
          >
            <Dialog.Title className="sr-only">{current?.alt}</Dialog.Title>
            {current && <img src={current.src} alt={current.alt} className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />}
            <Dialog.Close aria-label="Fechar" className={`${btn} right-4 top-4`}>×</Dialog.Close>
            {n > 1 && (
              <>
                <button type="button" aria-label="Foto anterior" onClick={() => go(-1)} className={`${btn} left-3 top-1/2 -translate-y-1/2 sm:left-5`}>‹</button>
                <button type="button" aria-label="Próxima foto" onClick={() => go(1)} className={`${btn} right-3 top-1/2 -translate-y-1/2 sm:right-5`}>›</button>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
                  {(index ?? 0) + 1} / {n}
                </span>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
