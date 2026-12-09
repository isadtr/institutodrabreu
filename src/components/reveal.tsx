import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Fade-up ao entrar na tela. Sem JS (ou antes de hidratar) o conteúdo fica visível.
// Só esconde elementos que estão abaixo da dobra, então não há "piscada" no que já está à vista.
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "article" | "li" | "section";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    el.dataset["reveal"] = "hidden";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          requestAnimationFrame(() => (el.dataset["reveal"] = "shown"));
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined = delay ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    // @ts-expect-error polymorphic ref
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
