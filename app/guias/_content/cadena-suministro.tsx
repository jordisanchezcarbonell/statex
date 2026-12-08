import Link from "next/link";
import { focus, muted } from "../../_site/ui";
import { Section, prose } from "./shared";

// Los datos de la sección "Qué salió" son de una ejecución real de Bumblebee v0.2.0 en el equipo del
// fundador el 8 de diciembre de 2026, con los 15 catálogos del repositorio en esa versión.

const code = "my-5 overflow-x-auto rounded border border-(--h-line) bg-(--h-graphite) p-5 text-sm leading-[1.6]";

const results = [
  { what: "Tiempo del escaneo completo de la carpeta personal", value: "11 segundos" },
  { what: "Ficheros considerados", value: "1.427.874" },
  { what: "Registros de componentes", value: "132.192" },
  { what: "Paquetes distintos (nombre y versión)", value: "18.928" },
  { what: "Proyectos con dependencias", value: "2.239" },
  { what: "Registros de paquetes con scripts de instalación", value: "1.316" },
  { what: "Referencias a servidores MCP en configuraciones", value: "78" },
  { what: "Coincidencias con los 15 catálogos (1.103 entradas)", value: "0" },
];

export function SupplyChainGuide() {
  return (
    <>
      <div className={prose}>
        <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] leading-[1.6] text-(--h-ivory)">
          Cuando se publica que un paquete ha sido comprometido, la pregunta útil no es si tu aplicación en producción lo usa. Es cuántos portátiles de tu equipo lo tienen instalado ahora mismo. Esta guía explica cómo responderla en minutos con una herramienta abierta, qué obtuve al probarla en mi propio equipo y qué no te va a decir.
        </p>

        <Section id="g-cs-problema" title="Por qué mirar los equipos y no solo el servidor">
          <p>En un ataque a la cadena de suministro, alguien publica una versión maliciosa de un paquete legítimo o una extensión con nombre parecido a una conocida. El código se ejecuta donde se instala. Muchas veces ese sitio es el portátil de quien desarrolla, que es donde están las claves de acceso al repositorio, a la nube y a producción.</p>
          <p>Las herramientas habituales responden a otras preguntas:</p>
          <ul>
            <li>El <strong>inventario de componentes</strong> de una aplicación (SBOM) dice qué se desplegó, no qué hay en cada máquina.</li>
            <li>La <strong>protección del equipo</strong> (EDR) dice qué se ejecutó o qué conexiones hubo, no qué versiones hay instaladas en cada carpeta de proyecto.</li>
          </ul>
          <p>Lo que falta es el estado real del disco: ficheros de bloqueo de dependencias, metadatos de instalación, extensiones del editor y del navegador y configuraciones de herramientas de IA.</p>
        </Section>

        <Section id="g-cs-herramienta" title="Qué es Bumblebee">
          <p><a href="https://github.com/perplexityai/bumblebee" rel="noopener noreferrer"className={focus}>Bumblebee</a> es un escáner de código abierto (licencia Apache 2.0) publicado por Perplexity. Hace una sola cosa: recorre el disco, anota qué paquetes y extensiones encuentra y, si le das un catálogo de versiones comprometidas, marca las coincidencias exactas.</p>
          <ul>
            <li><strong>Solo lee.</strong> No ejecuta gestores de paquetes ni abre el código fuente. Lee ficheros de bloqueo, metadatos de instalación y manifiestos.</li>
            <li><strong>Qué cubre:</strong> npm, pnpm, Yarn, Bun, PyPI, Go, RubyGems, Composer, Homebrew, extensiones de editor (VS Code, Cursor, Windsurf, VSCodium), extensiones de navegador y configuraciones de servidores MCP.</li>
            <li><strong>Dónde funciona:</strong> macOS y Linux. No hay versión para Windows.</li>
            <li><strong>Cómo decide:</strong> compara ecosistema, nombre y versión exactos con el catálogo. No interpreta rangos ni busca comportamiento sospechoso.</li>
          </ul>
          <p>El repositorio incluye catálogos de campañas públicas recientes. En la versión 0.2.0 son 15 ficheros con 1.103 entradas. El propio repositorio avisa de que se han montado con ayuda de IA y pide contrastar las entradas con los avisos originales antes de darlas por buenas.</p>
        </Section>

        <Section id="g-cs-pasos" title="Cómo lo probé">
          <p>Usé la versión 0.2.0 en un Mac con procesador Apple. En Linux los pasos son los mismos cambiando el fichero que se descarga y, donde no exista <code>shasum</code>, usando <code>sha256sum -c</code>.</p>
          <h3>1. Descargar y comprobar la suma</h3>
          <p>La publicación incluye un fichero de sumas de comprobación. Verifícalo antes de ejecutar nada: sería irónico instalar a ciegas una herramienta contra ataques a la cadena de suministro.</p>
          <pre className={code}><code>{`B=https://github.com/perplexityai/bumblebee/releases/download/v0.2.0
curl -sLO $B/bumblebee_0.2.0_darwin_arm64.tar.gz -O $B/checksums.txt
grep darwin_arm64 checksums.txt | shasum -a 256 -c -
tar -xzf bumblebee_0.2.0_darwin_arm64.tar.gz`}</code></pre>
          <h3>2. Autocomprobación</h3>
          <p>El binario lleva dentro unos paquetes falsos de prueba. Si no los detecta, la instalación no es fiable.</p>
          <pre className={code}><code>{`./bumblebee selftest
# selftest OK (5 findings in 5ms)`}</code></pre>
          <h3>3. Escaneo contra los catálogos</h3>
          <p>El perfil <code>deep</code> recorre la carpeta que le indiques. Los catálogos vienen en la carpeta <code>threat_intel</code> de la descarga.</p>
          <pre className={code}><code>{`./bumblebee scan --profile deep --root "$HOME" \\
  --exposure-catalog ./threat_intel --max-duration 10m > resultado.ndjson`}</code></pre>
          <p>El resultado es un fichero con una línea por componente. La última línea es un resumen con el estado del escaneo y el número de coincidencias.</p>
        </Section>

        <Section id="g-cs-resultado" title="Qué salió en mi equipo">
          <p>Ejecución del 8 de diciembre de 2026 sobre mi carpeta personal, con años de proyectos acumulados:</p>
        </Section>
      </div>

      <div className="mt-6 max-w-[68rem] overflow-x-auto" role="region" aria-label="Resultado del escaneo" tabIndex={0}>
        <table className="w-full min-w-[32rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className={`text-[13px] ${muted}`}>
              <th scope="col" className="py-3 pr-6 font-normal">Dato</th>
              <th scope="col" className="py-3 font-normal">Valor</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.what} className="border-t border-(--h-line)">
                <th scope="row" className="py-4 pr-6 align-top font-normal text-(--h-ivory)/85">{r.what}</th>
                <td className="py-4 align-top font-medium tabular-nums">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`mt-4 ${prose}`}>
        <p>Dos cosas me llamaron la atención más que el cero final:</p>
        <ul>
          <li><strong>El volumen.</strong> Casi 19.000 paquetes distintos en un solo portátil. Nadie revisa eso a mano cuando sale un aviso.</li>
          <li><strong>Lo que no sabía que tenía.</strong> 78 referencias a servidores MCP repartidas en configuraciones, buena parte en plantillas que traen los plugins instalados. Es un inventario que no existía en ningún otro sitio.</li>
        </ul>

        <Section id="g-cs-leer" title="Cómo leer el resultado">
          <ul>
            <li><strong>Cero coincidencias no significa equipo limpio.</strong> Significa que ninguna de las versiones del catálogo está en el disco hoy. Si el paquete se instaló y se borró, o la campaña no está en el catálogo, no aparece.</li>
            <li><strong>Una coincidencia no significa equipo comprometido.</strong> Significa que esa versión está presente. Hay que comprobar si llegó a instalarse y ejecutarse, y actuar según lo que diga el aviso: normalmente, rotar credenciales.</li>
            <li><strong>Cada registro lleva un nivel de confianza.</strong> Alto si nombre y versión salen de un fichero de bloqueo o de metadatos de instalación; medio si la versión o el origen son parciales; bajo si solo hay una referencia en una configuración.</li>
          </ul>
        </Section>

        <Section id="g-cs-limites" title="Lo que no hace">
          <ul>
            <li><strong>No busca vulnerabilidades.</strong> No te dice que una versión tiene un fallo conocido. Para eso están <code>npm audit</code> y herramientas equivalentes.</li>
            <li><strong>Depende del catálogo.</strong> Sirve cuando ya sabes qué buscas. Ante una campaña nueva, alguien tiene que escribir la entrada.</li>
            <li><strong>No analiza comportamiento.</strong> No detecta un paquete malicioso que nadie ha reportado.</li>
            <li><strong>Es un proyecto joven.</strong> Va por la versión 0.2 y el formato del catálogo ya ha cambiado una vez.</li>
          </ul>
        </Section>

        <Section id="g-cs-equipo" title="Si llevas un equipo técnico">
          <ul>
            <li><strong>Decide quién lo ejecuta.</strong> Corre en la máquina de cada persona. En equipos pequeños basta con pedirlo; en equipos gestionados se despliega con la herramienta de administración de dispositivos.</li>
            <li><strong>Trata la salida como datos personales.</strong> Cada registro lleva el nombre del equipo, el usuario y las rutas de los proyectos. Acuerda antes qué se recoge, dónde se guarda y cuánto tiempo.</li>
            <li><strong>Úsalo en dos momentos:</strong> un inventario periódico ligero y un escaneo completo cuando sale un aviso que os puede afectar.</li>
            <li><strong>Ten preparado el paso siguiente.</strong> Saber que hay una coincidencia no sirve de nada si nadie sabe qué credenciales rotar ni en qué orden.</li>
          </ul>
          <p>La dependencia que te compromete rara vez es la que elegiste: suele ser una que llegó arrastrada por otra. Revisar cómo se eligen, fijan y actualizan las dependencias es parte de la <Link href="/servicios/ingenieria-software-segura" className={focus}>ingeniería de software segura</Link>.</p>
        </Section>
      </div>
    </>
  );
}
