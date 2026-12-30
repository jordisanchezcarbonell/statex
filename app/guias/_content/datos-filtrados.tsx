import Link from "next/link";
import { focus, muted } from "../../_site/ui";
import { Section, prose } from "./shared";

// Recursos comprobados el 2026-12-30. Solo servicios de consulta legítimos: nunca enlazar volcados ni foros de filtraciones.

const tools = [
  { name: "Búsqueda por dominio de Have I Been Pwned", href: "https://haveibeenpwned.com/DomainSearch", answers: "Qué correos de tu dominio aparecen en filtraciones conocidas", limit: "Tienes que demostrar que el dominio es tuyo. Los dominios grandes suelen necesitar un plan de pago." },
  { name: "Pwned Passwords", href: "https://haveibeenpwned.com/Passwords", answers: "Si una contraseña ya ha aparecido en una filtración", limit: "No dice de quién era. La contraseña no se envía: solo los cinco primeros caracteres de su huella SHA-1." },
  { name: "Herramientas gratuitas de Hudson Rock", href: "https://www.hudsonrock.com/threat-intelligence-cybercrime-tools", answers: "Si hay indicios de equipos infectados por programas que roban claves", limit: "Es una empresa que vende este tipo de vigilancia. Toma el resultado como un indicio que hay que comprobar." },
  { name: "brechas.es", href: "https://brechas.es/", answers: "Si un proveedor o cliente tuyo ha tenido una brecha pública en España", limit: "Registro ciudadano y parcial. Que una empresa no aparezca no significa que no haya tenido ninguna." },
];

const readings = [
  { found: "Un correo en una filtración antigua de otro servicio", means: "Esa cuenta externa se filtró. No significa que hayan entrado en tu empresa.", act: "Cambiar la contraseña allí y en cualquier sitio donde se repita." },
  { found: "Un correo en registros de un infostealer", means: "Es probable que un equipo donde se usó esa cuenta estuviera infectado.", act: "Tratarlo como incidente: aislar el equipo, cambiar las claves desde otro y cerrar sesiones." },
  { found: "Una contraseña en Pwned Passwords", means: "Está en las listas que se prueban de forma automática.", act: "Dejar de usarla en todas partes, aunque no sepas de dónde salió." },
  { found: "Datos de tus clientes a la venta o publicados", means: "Puede ser una brecha tuya, de un proveedor o un anuncio falso.", act: "Conservar las pruebas, comprobar si los datos son reales y poner en marcha el plan de brechas." },
];

const head = "py-3 pr-6 font-normal";
const cell = "py-4 pr-6 align-top leading-[1.5]";
const link = `underline underline-offset-4 ${focus}`;

export function LeakedDataGuide() {
  return (
    <>
      <div className={prose}>
        <p className="text-[clamp(1.1rem,1.5vw,1.25rem)] leading-[1.6] text-(--h-ivory)">
          Puedes hacer una primera comprobación con herramientas públicas, sin buscar en foros ni descargar datos robados. Esta guía explica dónde mirar, cómo leer lo que salga y qué hacer después.
        </p>

        <Section id="g-df-resumen" title="En 30 segundos">
          <ol>
            <li>Busca tu dominio en Have I Been Pwned.</li>
            <li>Comprueba si hay indicios de equipos infectados.</li>
            <li>Mira si algún proveedor tuyo ha tenido una brecha pública.</li>
            <li>Revisa si hay claves guardadas en tus repositorios de código.</li>
            <li>Si aparece una cuenta tuya, aísla el equipo sospechoso, cambia las claves desde otro y cierra las sesiones.</li>
          </ol>
        </Section>

        <Section id="g-df-donde" title="Dónde mirar">
          <p>Cada herramienta responde a una pregunta distinta. Úsalas con tu dominio y tus cuentas, no con los de otras personas.</p>
        </Section>
      </div>

      <div className="mt-6 max-w-[68rem] overflow-x-auto" role="region" aria-label="Herramientas para comprobar filtraciones" tabIndex={0}>
        <table className="w-full min-w-[42rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className={`text-[13px] ${muted}`}>
              <th scope="col" className={head}>Herramienta</th>
              <th scope="col" className={head}>Qué responde</th>
              <th scope="col" className="py-3 font-normal">Qué hay que tener en cuenta</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.name} className="border-t border-(--h-line)">
                <th scope="row" className={`${cell} font-semibold`}><a href={t.href} className={link}>{t.name}</a></th>
                <td className={cell}>{t.answers}</td>
                <td className={`py-4 align-top leading-[1.5] ${muted}`}>{t.limit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`mt-6 ${prose}`}>
        <p>Falta un sitio que ninguna de ellas mira: <strong>tu propio código</strong>. <a href="https://github.com/gitleaks/gitleaks" className={focus}>gitleaks</a> es una herramienta abierta que busca contraseñas y claves de API en un repositorio, también en su historial. Si encuentra una, no basta con borrarla del código: hay que anularla y crear otra.</p>

        <Section id="g-df-leer" title="Cómo leer el resultado">
          <p>Encontrar un correo no significa que hayan entrado en tu empresa. Lo importante es de dónde sale el dato.</p>
        </Section>
      </div>

      <div className="mt-6 max-w-[68rem] overflow-x-auto" role="region" aria-label="Cómo interpretar cada resultado" tabIndex={0}>
        <table className="w-full min-w-[42rem] border-collapse text-left text-[15px]">
          <thead>
            <tr className={`text-[13px] ${muted}`}>
              <th scope="col" className={head}>Qué encuentras</th>
              <th scope="col" className={head}>Qué significa</th>
              <th scope="col" className="py-3 font-normal">Qué hacer</th>
            </tr>
          </thead>
          <tbody>
            {readings.map((r) => (
              <tr key={r.found} className="border-t border-(--h-line)">
                <th scope="row" className={`${cell} font-semibold`}>{r.found}</th>
                <td className={cell}>{r.means}</td>
                <td className="py-4 align-top leading-[1.5]">{r.act}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={`mt-6 ${prose}`}>
        <p><strong>Que no salga nada tampoco es una garantía.</strong> Estas herramientas solo conocen las filtraciones que les han llegado. Las recientes, o las que se venden en privado, pueden tardar en aparecer.</p>

        <Section id="g-df-hacer" title="Si aparece una cuenta de tu empresa">
          <p>El orden importa. Si cambias la contraseña desde un equipo infectado, el atacante también tendrá la nueva.</p>
          <ol>
            <li><strong>Aísla el equipo sospechoso</strong> y no lo borres todavía: puede hacer falta para saber qué pasó.</li>
            <li><strong>Desde otro equipo, cambia las claves.</strong> Empieza por el correo y el acceso único, porque permiten recuperar las demás.</li>
            <li><strong>Cierra todas las sesiones abiertas</strong> y anula los tokens. Una sesión robada puede seguir funcionando aunque cambies la contraseña.</li>
            <li><strong>Revisa qué ha hecho la cuenta:</strong> accesos desde sitios raros, reglas de reenvío de correo, usuarios nuevos y permisos que nadie recuerda haber dado.</li>
            <li><strong>Activa un segundo factor resistente al phishing</strong> (passkeys o llaves de seguridad).</li>
            <li><strong>Reinstala el equipo</strong> antes de devolverlo a su uso normal.</li>
          </ol>
        </Section>

        <Section id="g-df-personales" title="Si hay datos personales afectados">
          <p>Si decides para qué se usan esos datos, tienes 72 horas desde que conoces la brecha para notificarla a la autoridad de protección de datos, salvo que sea improbable que suponga un riesgo para las personas. Si los tratas por cuenta de un cliente, debes avisarle sin dilación indebida.</p>
          <p>La AEPD ofrece dos herramientas gratuitas que ayudan a decidir:</p>
          <ul>
            <li><a href="https://www.aepd.es/guias-y-herramientas/herramientas/asesora-brecha" className={focus}>Asesora Brecha</a>, para valorar si tienes que notificar a la Agencia.</li>
            <li><a href="https://www.aepd.es/guias-y-herramientas/herramientas/comunica-brecha-rgpd" className={focus}>Comunica-Brecha RGPD</a>, para valorar si tienes que informar a las personas afectadas.</li>
          </ul>
          <p>Son una ayuda y no sustituyen a tu asesoría legal. Para la parte técnica, el <a href="https://www.incibe.es/linea-de-ayuda-en-ciberseguridad" className={focus}>017 de INCIBE</a> es gratuito y atiende a empresas.</p>
        </Section>

        <Section id="g-df-no" title="Lo que no deberías hacer">
          <ul>
            <li><strong>Descargar la base de datos filtrada «para comprobarlo».</strong> Contiene datos de otras personas, puede traerte problemas legales y a menudo viene con programas maliciosos.</li>
            <li><strong>Escribir una contraseña que usas en cualquier web que prometa comprobarla.</strong> Utiliza un servicio que explique cómo la protege, o la comprobación de tu gestor de contraseñas.</li>
            <li><strong>Probar si una clave filtrada todavía funciona</strong> en una cuenta que no es tuya.</li>
            <li><strong>Negociar o pagar por tu cuenta</strong> a quien dice tener los datos. Conserva los mensajes y pide ayuda.</li>
          </ul>
          <p>Por eso esta guía no enlaza a foros ni a copias de datos robados.</p>
        </Section>

        <Section id="g-df-rutina" title="Que no dependa de acordarse">
          <ul>
            <li><strong>Activa los avisos</strong> de Have I Been Pwned para tu dominio.</li>
            <li><strong>Bloquea las contraseñas ya filtradas</strong> en el registro de tu aplicación. Pwned Passwords tiene una API gratuita para hacerlo.</li>
            <li><strong>Revisa cada trimestre</strong> las cuentas de antiguos empleados, los accesos de proveedores y las claves que no caducan.</li>
          </ul>
          <p>Las credenciales son una parte de lo que se ve de tu empresa desde fuera. La otra son los servicios, subdominios y entornos de prueba que siguen publicados. De eso se ocupa la <Link href="/servicios/evaluacion-exposicion-externa" className={focus}>evaluación de exposición externa</Link>. Para ver el contexto, puedes leer el análisis de las <Link href="/investigacion/brechas-de-datos-espana-2026" className={focus}>brechas de datos en España en 2026</Link>.</p>
        </Section>
      </div>
    </>
  );
}
