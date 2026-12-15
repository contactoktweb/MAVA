import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-[72px] text-paper">
      <div className="container-x">
        <p className="eyebrow text-paper/50">Error 404</p>
        <h1 className="mt-6 text-5xl sm:text-7xl">Esta página no existe.</h1>
        <p className="mt-6 max-w-lg text-paper/70">Puede que el enlace haya cambiado. Te ayudamos a encontrar lo que buscas.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-light">Ir al inicio</Link>
          <Link href="/servicios" className="btn-ghost-light">Ver servicios</Link>
        </div>
      </div>
    </section>
  );
}
