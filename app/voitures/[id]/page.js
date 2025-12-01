"use client";
import { useParams } from "next/navigation";
import { voitures } from "../../../lib/data";
import ReservationForm from "../../../components/ReservationForm";
import { motion } from "framer-motion";

export default function VoitureDetail() {
  const { id } = useParams();
  const car = voitures.find(c => c.id === id);

  if (!car) return <p className="text-center mt-10">Voiture non trouvée</p>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 py-10 grid md:grid-cols-2 gap-10"
    >
      {/* Détails de la voiture */}
      <div>
        <img src={car.image} alt={`${car.marque} ${car.modele}`} className="w-full h-80 object-cover rounded"/>
        <h2 className="text-3xl font-bold mt-4">{car.marque} {car.modele}</h2>
        <p className="text-gray-700">{car.description}</p>
        <p className="mt-2 font-bold">{car.prixParJour} €/jour</p>
      </div>

      {/* Formulaire de réservation */}
      <div>
        <h3 className="text-2xl font-semibold mb-4">Réservez cette voiture</h3>
        <ReservationForm carName={`${car.marque} ${car.modele}`} />
      </div>
    </motion.div>
  );
}
