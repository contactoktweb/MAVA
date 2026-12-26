import type { Metadata } from "next";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Política de privacidad y tratamiento de datos",
  description: "Política de tratamiento de datos personales de MAVA ODONTOLOGIA SAS conforme a la Ley 1581 de 2012.",
  alternates: { canonical: "/politica-de-privacidad-y-datos" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Política de privacidad y datos"
        crumbs={[{ name: "Inicio", path: "/" }, { name: "Política de privacidad", path: "/politica-de-privacidad-y-datos" }]}
      />
      <article className="container-x prose-mava max-w-3xl py-20">
        <h2>Identificación del responsable del tratamiento</h2>
        <p>Dando cumplimiento a lo dispuesto en la Ley Estatutaria 1581 de 2012 y sus decretos reglamentarios, se informa que el responsable del tratamiento de los datos personales es:</p>
        <ul>
          <li>Razón social: MAVA ODONTOLOGIA SAS</li>
          <li>NIT: 901686393-1</li>
          <li>Domicilio: Bogotá D.C.</li>
          <li>Dirección física: Av. 45 No. 114-44 P 3</li>
          <li>Teléfonos: 3107696636 / 3175051784</li>
          <li>Correo electrónico para protección de datos: mavaips116@gmail.com</li>
        </ul>
        <h2>Marco legal y objetivo</h2>
        <p>La presente política se elabora en cumplimiento de los artículos 15 y 20 de la Constitución Política de Colombia, la Ley 1581 de 2012, el Decreto 1377 de 2013 y la Circular Externa 002 de 2015 de la Superintendencia de Industria y Comercio.</p>
        <p>Su objetivo es garantizar el derecho constitucional que tienen todas las personas (pacientes, empleados, proveedores) a conocer, actualizar y rectificar la información que se haya recogido sobre ellas en las bases de datos o archivos de MAVA ODONTOLOGIA SAS.</p>
        <h2>Definiciones clave</h2>
        <ul>
          <li><strong>Dato sensible:</strong> aquel que afecta la intimidad del Titular o cuyo uso indebido puede generar discriminación. En el contexto de esta clínica, se consideran sensibles: datos sobre la salud oral y general, historia clínica, radiografías, fotografías intraorales y datos biométricos.</li>
          <li><strong>Titular:</strong> persona natural cuyos datos personales sean objeto de tratamiento.</li>
          <li><strong>Tratamiento:</strong> cualquier operación sobre datos personales, tales como la recolección, almacenamiento, uso, circulación o supresión.</li>
        </ul>
        <h2>Finalidad del tratamiento de datos</h2>
        <p>MAVA ODONTOLOGIA SAS, en desarrollo de su actividad económica principal (actividades de la práctica odontológica), recolectará, almacenará y usará los datos personales para:</p>
        <ul>
          <li><strong>Asistencial:</strong> apertura, gestión y custodia de la historia clínica odontológica, planes de tratamiento, evolución médica y remisión a especialistas.</li>
          <li><strong>Administrativa:</strong> agendamiento y confirmación de citas, contacto telefónico o vía WhatsApp, facturación electrónica y gestión de cartera.</li>
          <li><strong>Cumplimiento legal:</strong> reportes obligatorios a la Secretaría de Salud (RIPS), a la DIAN y entes de control.</li>
          <li><strong>Seguridad:</strong> control de acceso a las instalaciones y videovigilancia (si aplica).</li>
        </ul>
        <h2>Tratamiento de datos sensibles (salud)</h2>
        <p>Se informa al Titular que, dada la naturaleza de los servicios de salud oral, es necesario recolectar datos sensibles. MAVA ODONTOLOGIA SAS garantiza que:</p>
        <ul>
          <li>El tratamiento de datos de la historia clínica se sujetará a la reserva legal establecida en la Resolución 1995 de 1999.</li>
          <li>El suministro de datos sensibles es facultativo, salvo en los casos que por ley o para salvar la vida del paciente sean requeridos.</li>
          <li>Se implementarán medidas de seguridad reforzadas para proteger esta información.</li>
        </ul>
        <h2>Derechos de los titulares</h2>
        <ul>
          <li>Conocer, actualizar y rectificar sus datos personales.</li>
          <li>Solicitar prueba de la autorización otorgada.</li>
          <li>Ser informados sobre el uso que se le ha dado a sus datos.</li>
          <li>Revocar la autorización y/o solicitar la supresión del dato, siempre y cuando no exista un deber legal o contractual que impida su eliminación (como la obligación legal de conservar la historia clínica por los tiempos de ley).</li>
        </ul>
        <h2>Procedimiento de atención (peticiones, quejas y reclamos)</h2>
        <p>Para ejercer sus derechos, el Titular podrá enviar una solicitud al correo electrónico: luisca07@hotmail.com.</p>
        <ul>
          <li>Consultas: serán atendidas en un término máximo de diez (10) días hábiles.</li>
          <li>Reclamos y rectificaciones: deberán contener la identificación del titular y la descripción de los hechos. Se resolverán en un término máximo de quince (15) días hábiles.</li>
        </ul>
        <h2>Vigencia</h2>
        <p>Esta política entra en vigencia a partir de su publicación. Las bases de datos se mantendrán vigentes mientras subsista la finalidad para la cual fueron recolectados los datos y según los tiempos de retención documental exigidos por las normas de salud vigentes en Colombia.</p>
      </article>
    </>
  );
}
