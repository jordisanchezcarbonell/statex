import Link from "next/link";
import { focus, muted } from "../../_site/ui";
import { Section, prose } from "../../guias/_content/shared";

// Análisis de fuentes públicas (consultadas el 2026-12-30). No contiene datos propios ni nombra a organizaciones afectadas.
// AEPD: informe de noviembre de 2026. brechas.es: registro ciudadano de midudev. Lobera: "España expuesta".

const aepd = "https://www.aepd.es/documento/informe-brechas-noviembre-2026.pdf";
const lobera = "https://lobera.ai/espana-expuesta/";

// Notificaciones recibidas por la AEPD en 2026, por todos los canales (informe de noviembre, p. 3).
const months: [string, number][] = [
  ["Enero", 216], ["Febrero", 287], ["Marzo", 786], ["Abril", 527], ["Mayo", 696], ["Junio", 518],
  ["Julio", 919], ["Agosto", 626], ["Septiembre", 939], ["Octubre", 1576], ["Noviembre", 1771],
];
const max = Math.max(...months.map(([, n]) => n));
const nf = new Intl.NumberFormat("es-ES", { useGrouping: "always" });

const sources = [
  { name: "AEPD", href: aepd, counts: "Notificaciones que envían las propias organizaciones", figure: "8.861 de enero a noviembre", limit: "Incluye ampliaciones de avisos anteriores. Un incidente en un proveedor puede generar muchas." },
  { name: "brechas.es", href: "https://brechas.es/", counts: "Casos públicos que afectan a personas en España, con sus fuentes", figure: "309 avisos en 2026; 606 desde 2021", limit: "Registro parcial y manual. Más avisos en un mes no implican más ataques." },
  { name: "Lobera", href: lobera, counts: "Claves robadas en circulación de 45 grandes organizaciones", figure: "Unos 3,5 millones de registros", limit: "No es una muestra estadística. Hay repetidos y claves que quizá ya no sirven." },
];

export function BreachesAnalysis() {
  return (
    <>
      <div className={prose}>
        <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] leading-[1.6] text-(--h-ivory)">
          De enero a noviembre de 2026, la Agencia Española de Protección de Datos (AEPD) recibió 8.861 notificaciones de brechas. En todo 2025 fueron 2.765. He cruzado sus datos con los de <a href="https://brechas.es/" className={focus}>brechas.es</a> y con el informe <a href={lobera} className={focus}>España expuesta</a>, de Lobera, para separar lo que sabemos de lo que parece.
        </p>

        <Section id="g-bre-resumen" title="En 30 segundos">
          <ul>
            <li><strong>Las notificaciones se han triplicado</strong>, y noviembre fue el mes con más: 1.771.</li>
            <li><strong>El 76 % de las de noviembre señala un acceso no autorizado</strong> a un sistema. El ransomware aparece en el 9 %.</li>
            <li><strong>El 63 % afecta a menos de mil personas.</strong> Los casos masivos que salen en la prensa son minoría.</li>
            <li>Lobera buscó claves robadas de 45 grandes organizaciones y <strong>las encontró de todas</strong>.</li>
            <li>Por dónde empezar: un segundo factor resistente al phishing, menos accesos de terceros y menos datos guardados.</li>
          </ul>
        </Section>

        <Section id="g-bre-fuentes" title="Tres fuentes que no cuentan lo mismo">
          <p>Estas cifras se citan juntas a menudo, pero miden cosas distintas y no se pueden sumar.</p>
        </Section>
      </div>

      <div className="mt-6 max-w-[68rem] overflow-x-auto" role="region" aria-label="Comparación de las tres fuentes" tabIndex={0}>
        <table className="w-full min-w-[44rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className={`text-[13px] ${muted}`}>
              <th scope="col" className="py-3 pr-6 font-normal">Fuente</th>
              <th scope="col" className="py-3 pr-6 font-normal">Qué cuenta</th>
              <th scope="col" className="py-3 pr-6 font-normal">Cifra</th>
              <th scope="col" className="py-3 font-normal">Qué hay que tener en cuenta</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((s) => (
              <tr key={s.name} className="border-t border-(--h-line)">
                <th scope="row" className="py-4 pr-6 align-top font-semibold"><a href={s.href} className={`underline underline-offset-4 ${focus}`}>{s.name}</a></th>
                <td className="py-4 pr-6 align-top leading-[1.5]">{s.counts}</td>
                <td className="py-4 pr-6 align-top font-medium leading-[1.5] tabular-nums">{s.figure}</td>
                <td className={`py-4 align-top leading-[1.5] ${muted}`}>{s.limit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`mt-6 ${prose}`}>
        <p>brechas.es merece una mención aparte. Lo ha creado Miguel Ángel Durán (midudev), se mantiene sin patrocinadores y su código es abierto. Cada ficha cita sus fuentes y explica qué se sabe y qué no. Si quieres comprobar si una empresa de la que eres cliente ha tenido una brecha pública, empieza por ahí.</p>

        <Section id="g-bre-ritmo" title="El ritmo de 2026">
          <p>Notificaciones de brechas recibidas por la AEPD cada mes.</p>
        </Section>
      </div>

      <table className="mt-4 w-full max-w-[44rem] border-collapse text-left text-[15px]">
        <caption className="sr-only">Notificaciones de brechas recibidas por la AEPD de enero a noviembre de 2026</caption>
        <thead className="sr-only"><tr><th scope="col">Mes</th><th scope="col">Notificaciones</th></tr></thead>
        <tbody>
          {months.map(([month, n]) => (
            <tr key={month}>
              <th scope="row" className={`w-28 py-1.5 pr-4 font-normal ${muted}`}>{month}</th>
              <td className="py-1.5">
                <span className="flex items-center gap-3">
                  <span className="block flex-1"><span aria-hidden="true" className="block h-3 bg-(--h-titanium)" style={{ width: `${(100 * n) / max}%` }} /></span>
                  <span className="w-14 text-right font-medium tabular-nums">{nf.format(n)}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`mt-4 text-[14px] ${muted}`}>Fuente: <a href={aepd} className={`underline underline-offset-4 ${focus}`}>AEPD, informe de noviembre de 2026</a>.</p>

      <div className={`mt-10 ${prose}`}>
        <p>La subida es real, pero la cifra necesita dos matices.</p>
        <ul>
          <li><strong>No son 8.861 ataques.</strong> De las 1.692 notificaciones que llegaron por el formulario en noviembre, 265 ampliaban un aviso anterior. Y cuando cae un proveedor, puede notificar cada uno de sus clientes.</li>
          <li><strong>Hay más avisos, pero no más personas avisadas.</strong> En 2025 las organizaciones comunicaron brechas a unos 209 millones de destinatarios; de enero a noviembre de 2026, a unos 147 millones. Supera la población de España porque una misma persona cuenta en cada aviso que recibe y porque hay afectados en otros países.</li>
        </ul>
        <p>La AEPD cree que el aumento podría estar relacionado con una ola mundial de ciberataques, quizá facilitada por herramientas de inteligencia artificial. Lo plantea como posibilidad, no como hecho probado.</p>

        <Section id="g-bre-entrada" title="Las claves robadas ya están en circulación">
          <p>El 76 % de las notificaciones de noviembre indica un acceso no autorizado a un sistema y el 31 %, phishing. Una misma notificación puede marcar varias vías. El dato no dice cómo se consiguió cada acceso, pero el informe de Lobera ayuda a entender una de las formas.</p>
          <p>Lobera consultó una plataforma que reúne credenciales robadas y preguntó por 45 grandes organizaciones españolas. En 38 habían aparecido claves nuevas de empleados en los últimos 90 días, y en 26, en los últimos 30. Muchas las copia un <em>infostealer</em>: un programa malicioso que se lleva las contraseñas guardadas en el navegador.</p>
          <p>De ahí salen dos conclusiones prácticas:</p>
          <ul>
            <li><strong>Una contraseña larga no basta.</strong> El programa la copia ya escrita. En la organización típica del informe, el 60 % de las claves de empleados robadas eran fuertes.</li>
            <li><strong>Cambiar la contraseña tampoco basta.</strong> Estos programas también copian sesiones abiertas. Hay que aislar el equipo, cambiar la clave desde otro que esté limpio y cerrar todas las sesiones.</li>
          </ul>
          <p>Que circulen claves de una organización no demuestra que la hayan atacado ni que se proteja mal. El propio informe lo advierte. También conviene saber que Lobera vende un servicio de vigilancia de credenciales.</p>
        </Section>

        <Section id="g-bre-proveedores" title="Tu proveedor también cuenta">
          <p>brechas.es agrupa los casos que empezaron en un proveedor. En diciembre, el ataque a una sola plataforma de reseñas y fidelización acabó en avisos de ocho marcas. En otros 72 casos del registro, la entidad dijo que el origen era un proveedor, pero no cuál.</p>
          <p>Si tienes una agencia o un SaaS, míralo desde el otro lado: <strong>el proveedor eres tú</strong>. Un acceso de administración compartido entre las webs de varios clientes convierte un fallo en muchos avisos.</p>
        </Section>

        <Section id="g-bre-hacer" title="Qué haría esta semana">
          <ol>
            <li><strong>Activar un segundo factor resistente al phishing</strong> (passkeys o llaves de seguridad) en el correo, el acceso único, el repositorio de código, la nube y los paneles de administración. Empieza por las cuentas con más permisos.</li>
            <li><strong>Buscar tu dominio en filtraciones conocidas.</strong> <a href="https://haveibeenpwned.com/DomainSearch" className={focus}>Have I Been Pwned</a> permite hacerlo si demuestras que el dominio es tuyo. En esta guía explico <Link href="/guias/como-saber-si-los-datos-de-tu-empresa-se-han-filtrado" className={focus}>cómo saber si los datos de tu empresa se han filtrado</Link> y qué hacer si aparecen.</li>
            <li><strong>Revisar quién puede entrar.</strong> Elimina las cuentas de antiguos empleados y proveedores, y sustituye las compartidas por cuentas individuales.</li>
            <li><strong>Cambiar los secretos que no caducan:</strong> claves de API, tokens de despliegue y credenciales de integraciones. Limita los permisos de cada uno.</li>
            <li><strong>Borrar los datos que ya no necesitas.</strong> Copias antiguas, exportaciones y clientes de hace años. Lo que no guardas no se puede filtrar.</li>
            <li><strong>Comprobar los permisos de tu API.</strong> Una sesión robada no debería servir para leer los datos de otros clientes. Lo explico en la <Link href="/guias/que-incluye-una-auditoria-de-seguridad-de-apis" className={focus}>guía de auditoría de APIs</Link>.</li>
          </ol>
        </Section>

        <Section id="g-bre-72h" title="Si te pasa: el reloj de 72 horas">
          <p>El <a href="https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807" className={focus}>RGPD</a> fija los plazos en sus artículos 33 y 34:</p>
          <ul>
            <li><strong>Si decides para qué se usan los datos</strong> (responsable), tienes 72 horas desde que conoces la brecha para notificarla a la autoridad, salvo que sea improbable que suponga un riesgo para las personas. Puedes completar la información después.</li>
            <li><strong>Si tratas datos por cuenta de un cliente</strong> (encargado), como suele ocurrir en una agencia o un SaaS, debes avisar a ese cliente sin dilación indebida.</li>
            <li><strong>Si el riesgo para las personas es alto</strong>, también hay que avisarlas a ellas sin dilación indebida.</li>
          </ul>
          <p>En los 128 casos de brechas.es en los que se conocen ambas fechas, la mediana entre la detección y el aviso público o a los afectados es de cinco días. Deja escrito hoy quién decide, quién avisa y con qué texto. Si necesitas ayuda, el <a href="https://www.incibe.es/linea-de-ayuda-en-ciberseguridad" className={focus}>017 de INCIBE</a> es gratuito y atiende a empresas.</p>
        </Section>

        <Section id="g-bre-metodo" title="Fuentes y limitaciones">
          <ul>
            <li><strong>Qué es este artículo:</strong> una lectura de fuentes públicas consultadas el 30 de diciembre de 2026. No he buscado credenciales, no he analizado sistemas de terceros y no nombro a organizaciones afectadas.</li>
            <li><strong>AEPD:</strong> <a href={aepd} className={focus}>informe de noviembre de 2026</a>. Los totales mensuales incluyen todos los canales. Los porcentajes se calculan sobre las 1.692 notificaciones enviadas por el formulario de la sede electrónica. Los datos de diciembre aún no se han publicado.</li>
            <li><strong>brechas.es:</strong> <a href="https://brechas.es/2026/" className={focus}>informe de 2026</a>, <a href="https://brechas.es/proveedores/" className={focus}>proveedores</a> y <a href="https://brechas.es/plazos/" className={focus}>plazos</a>. El registro sigue creciendo y sus cifras pueden haber cambiado cuando leas esto.</li>
            <li><strong>Lobera:</strong> <a href={lobera} className={focus}>España expuesta</a>, con datos del 27 de diciembre. No he podido verificar sus recuentos de forma independiente.</li>
          </ul>
          <p className="text-[14px]">StateX no tiene relación con la AEPD, brechas.es ni Lobera.</p>
        </Section>
      </div>
    </>
  );
}
