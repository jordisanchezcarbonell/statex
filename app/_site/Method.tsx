"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { method } from "./content";
import { caps, muted } from "./ui";

type Data = typeof method;

/**
 * Cuatro fases en secuencia real, cada una con lo que queda por escrito (trazabilidad).
 * En escritorio, un escenario fijado: la línea roja recorre las cuatro fases al bajar y el
 * contador del retest sube hasta los meses que dura. En móvil, o con movimiento reducido,
 * la lista de siempre con la línea roja en el filete.
 */
export function Method({ data = method }: { data?: Data }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && <MethodStage data={data} />}
      <div className={reduce ? undefined : "lg:hidden"}>
        <MethodList data={data} animate={!reduce} />
      </div>
      <p className="m-0 mt-14 max-w-[60ch] border-l-2 border-(--h-ivory) pl-5 text-[clamp(1.05rem,1.4vw,1.2rem)] leading-[1.5] lg:ml-[calc(25%+0.625rem)]">
        {data.rule}
      </p>
    </>
  );
}

// ─── Escenario (escritorio) ──────────────────────────────────────────────────

// Recorrido en zigzag ascendente: cada tramo une dos fases. Coordenadas del viewBox 640×420.
const NODES = [
  { x: 40, y: 360, lx: 40, ly: 396 },
  { x: 200, y: 250, lx: 180, ly: 226 },
  { x: 360, y: 290, lx: 340, ly: 324 },
  { x: 600, y: 60, lx: 600, ly: 34, end: true },
] as const;
const LEGS = NODES.slice(1).map((n, i) => `M${NODES[i].x} ${NODES[i].y} L${n.x} ${n.y}`);
const RAIL = `M${NODES.map((n) => `${n.x} ${n.y}`).join(" L")}`;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

function MethodStage({ data }: { data: Data }) {
  const ref = useRef<HTMLDivElement>(null);
  const legRefs = useRef<(SVGPathElement | null)[]>([]);
  const riderRef = useRef<SVGCircleElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.0005 });
  // Margen al principio y al final para que la primera y la última fase se lean quietas.
  const u = useTransform(p, (v) => clamp((v - 0.06) / 0.86) * LEGS.length);
  const [active, setActive] = useState(0);
  const [months, setMonths] = useState(0);
  const steps = data.steps;

  useMotionValueEvent(u, "change", (v) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.round(v)));
    setActive((a) => (a === next ? a : next));
    const m = Math.round(ease(clamp(v - (LEGS.length - 1))) * data.retest.months);
    setMonths((x) => (x === m ? x : m));
    // El punto rojo viaja con la punta de la línea.
    const i = Math.min(LEGS.length - 1, Math.floor(v));
    const path = legRefs.current[i];
    if (path && riderRef.current) {
      const pt = path.getPointAtLength(path.getTotalLength() * ease(clamp(v - i)));
      riderRef.current.setAttribute("cx", String(pt.x));
      riderRef.current.setAttribute("cy", String(pt.y));
    }
  });

  const step = steps[active];

  return (
    <div ref={ref} className="relative hidden h-[340svh] lg:block">
      <div className="sticky top-0 grid h-svh grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-14 pt-20">
        {/* Para lectores de pantalla, las cuatro fases completas; lo visual cambia con el scroll. */}
        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={s.name}>
              <h3>Fase {i + 1}: {s.name}</h3>
              <p>{s.text}</p>
              <p>{data.recordLabel}: {s.record}</p>
            </li>
          ))}
        </ol>

        <div aria-hidden="true">
          <span className="block text-[clamp(2.75rem,4vw,4rem)] font-extralight leading-none tabular-nums tracking-[-0.04em] text-(--h-titanium)">
            {String(active + 1).padStart(2, "0")}
            <span className="text-(--h-ivory)/25"> / {String(steps.length).padStart(2, "0")}</span>
          </span>
          <motion.div key={step.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
            <p className={`m-0 mt-8 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none tracking-[-0.01em] ${caps}`}>{step.name}</p>
            <p className={`m-0 mt-4 max-w-[38ch] text-[17px] leading-[1.6] ${muted}`}>{step.text}</p>
            <p className="m-0 mt-8 max-w-[38ch] border-t border-(--h-line) pt-4 text-[14px]">
              <span className={`block text-[13px] ${muted}`}>{data.recordLabel}</span>
              <span className="mt-1 block">{step.record}</span>
            </p>
          </motion.div>
          <div className="mt-10 flex gap-1.5">
            {steps.map((s, i) => (
              <span key={s.name} className={`h-0.5 w-10 transition-colors duration-300 ${i <= active ? "bg-(--h-ivory)" : "bg-(--h-line)"}`} />
            ))}
          </div>
        </div>

        <div aria-hidden="true" className="relative">
          <svg viewBox="0 0 640 420" className="h-auto w-full overflow-visible">
            <path d={RAIL} fill="none" stroke="var(--h-line)" strokeWidth={1} />
            {LEGS.map((d, i) => (
              <Leg key={d} d={d} i={i} u={u} ref={(el) => { legRefs.current[i] = el; }} />
            ))}
            {NODES.map((n, i) => (
              <circle
                key={i}
                cx={n.x}
                cy={n.y}
                r={7}
                className="transition-[fill,stroke] duration-300"
                fill={i <= active ? "var(--h-ivory)" : "var(--h-ink)"}
                stroke={i <= active ? "var(--h-ivory)" : "var(--h-titanium)"}
              />
            ))}
            {steps.map((s, i) => (
              <text
                key={s.name}
                x={NODES[i].lx}
                y={NODES[i].ly}
                textAnchor={"end" in NODES[i] ? "end" : "start"}
                className="text-[13px] font-medium uppercase tracking-[0.12em]"
                fill={i <= active ? "var(--h-ivory)" : "var(--h-titanium)"}
              >
                {s.name}
              </text>
            ))}
            <circle ref={riderRef} cx={NODES[0].x} cy={NODES[0].y} r={5} fill="var(--h-red)" />
          </svg>
          <p className="absolute bottom-0 right-0 m-0 text-right">
            <span className={`block text-[13px] ${muted}`}>{data.retest.label}</span>
            <span className="mt-1 block text-[2.5rem] font-light leading-none tabular-nums tracking-[-0.03em]">
              {months}
              <span className="text-(--h-titanium)"> / {data.retest.months} {data.retest.unit}</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Leg({ d, i, u, ref }: { d: string; i: number; u: MotionValue<number>; ref: (el: SVGPathElement | null) => void }) {
  const length = useTransform(u, (v) => ease(clamp(v - i)));
  return <motion.path ref={ref} d={d} fill="none" stroke="var(--h-red)" strokeWidth={2} style={{ pathLength: length }} />;
}

// ─── Lista (móvil y movimiento reducido) ─────────────────────────────────────

function MethodList({ data, animate }: { data: Data; animate: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="relative mt-16 lg:mt-24">
      <div aria-hidden="true" className="absolute left-0 top-0 hidden h-px w-full bg-(--h-line) lg:block">
        <motion.div className="h-px origin-left bg-(--h-red)" style={{ scaleX: animate ? progress : 1 }} />
      </div>
      <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-(--h-line) lg:hidden">
        <motion.div className="h-full w-px origin-top bg-(--h-red)" style={{ scaleY: animate ? progress : 1 }} />
      </div>

      <ol ref={ref} className="m-0 grid list-none gap-12 p-0 pl-8 lg:grid-cols-4 lg:gap-0 lg:pl-0">
        {data.steps.map((s, i) => (
          <li key={s.name} className="flex flex-col lg:border-l lg:border-(--h-line) lg:px-8 lg:pt-10 lg:first:border-l-0 lg:first:pl-0">
            <span aria-hidden="true" className="block text-[clamp(2.75rem,4vw,4rem)] font-extralight leading-none tabular-nums tracking-[-0.04em] text-(--h-titanium)">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={`m-0 mt-6 text-[1.2rem] tracking-[0.01em] ${caps}`}>
              <span className="sr-only">Fase {i + 1}: </span>
              {s.name}
            </h3>
            <p className={`m-0 mt-3 max-w-[36ch] leading-[1.6] ${muted}`}>{s.text}</p>
            <p className="m-0 mt-6 border-t border-(--h-line) pt-4 text-[14px] lg:mt-auto">
              <span className={`block text-[13px] ${muted}`}>{data.recordLabel}</span>
              <span className="mt-1 block">{s.record}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
