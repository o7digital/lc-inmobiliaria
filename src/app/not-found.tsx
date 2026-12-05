import Link from "next/link";
export default function NotFound() {
  return <main className="container py-5"><h1>Página no encontrada</h1><p>Esta página o propiedad ya no está disponible.</p><Link href="/propiedades">Ver propiedades</Link></main>;
}
