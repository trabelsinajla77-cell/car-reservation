import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-blue-600">CarReservation</h1>
        <nav className="space-x-6 font-semibold">
          <Link href="/">Accueil</Link>
          <Link href="/about">À propos</Link>
          <Link href="/voitures">Voitures</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
