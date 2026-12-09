import { useEffect, useRef, useState } from "react";

// Anima "+1.200", "+40", "12", "100%" contando de 0 até o valor ao entrar na tela.
// SSR / sem JS / "reduzir movimento": mostra o valor final.
export function CountUp({
  value,
  duration = 1600,
  className = "",
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const m = value.match(/^(\D*)([\d.]+)(\D*)$/);
  const prefix = m?.[1] ?? "";
  const target = m ? Number((m[2] ?? "0").replace(/\./g, "")) : 0;
  const suffix = m?.[3] ?? "";
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !m || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = n === null ? target : n;
  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      <span aria-hidden="true">
        {prefix}
        {shown.toLocaleString("pt-BR")}
        {suffix}
      </span>
    </span>
  );
}
