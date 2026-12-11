"use client";

import { Fragment, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { focus } from "./ui";

type Annotation = { match: string; label: string };

/**
 * Evidencia de un hallazgo con anotaciones: cada fragmento marcado lleva un recuadro discontinuo
 * y un número que remite a la leyenda de debajo. Los recuadros se dibujan al entrar en pantalla;
 * con movimiento reducido aparecen ya dibujados. La leyenda es texto real, en orden.
 */
export function Evidence({ lines, annotations = [], label }: { lines: string[]; annotations?: Annotation[]; label: string }) {
  const reduce = useReducedMotion();

  const renderLine = (line: string): ReactNode => {
    const i = annotations.findIndex((a) => line.includes(a.match));
    if (i === -1) return line;
    const a = annotations[i];
    const at = line.indexOf(a.match);
    return (
      <>
        {line.slice(0, at)}
        <span className="relative inline-block">
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 origin-left border border-dashed border-(--h-ivory)/60"
            initial={reduce ? false : { opacity: 0, scaleX: 0.5 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
          />
          {a.match}
        </span>
        <sup aria-hidden="true" className="ml-2.5 inline-flex h-4 min-w-4 items-center justify-center bg-(--h-ivory) px-1 align-[0.35em] text-[10px] font-semibold leading-none text-(--h-ink)">
          {i + 1}
        </sup>
        {line.slice(at + a.match.length)}
      </>
    );
  };

  return (
    <figure className="m-0">
      <figcaption className="text-[13px] text-(--h-stone)">{label}</figcaption>
      {/* Desplazable en horizontal: enfocable para poder recorrerlo con teclado. */}
      <pre tabIndex={0} role="region" aria-label={label} className={`m-0 mt-2 overflow-x-auto bg-(--h-ink) px-5 py-4 font-mono text-[13px] leading-[2] text-(--h-ivory) ${focus} focus-visible:outline-(--h-ink)`}>
        {lines.map((l, k) => (
          <Fragment key={k}>
            {renderLine(l)}
            {k < lines.length - 1 && "\n"}
          </Fragment>
        ))}
      </pre>
      {annotations.length > 0 && (
        <ol className="m-0 mt-4 grid list-none gap-2 p-0 text-[14px] leading-[1.4]">
          {annotations.map((a, i) => (
            <li key={a.label} className="flex items-baseline gap-3">
              <span aria-hidden="true" className="inline-flex h-4 min-w-4 items-center justify-center bg-(--h-ink) px-1 text-[10px] font-semibold leading-none text-(--h-ivory)">
                {i + 1}
              </span>
              <span>
                {a.label}
                <span className="sr-only">: {a.match}</span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </figure>
  );
}
