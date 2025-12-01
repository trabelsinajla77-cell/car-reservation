import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-blue-600">CarReservation</h1>
        <nav className="space-x-6">
          <Link href="/" className="hover:text-blue-500">Accueil</Link>
          <Link href="/about" className="hover:text-blue-500">À propos</Link>
          <Link href="/voitures" className="hover:text-blue-500">Voitures</Link>
          <Link href="/contact" className="hover:text-blue-500">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
