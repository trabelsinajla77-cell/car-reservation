// app/voitures/[id]/page.jsx
"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import cars from "../../../lib/data";
import ReservationForm from "../../../components/ReservationForm";

export default function CarDetail() {
  const { id } = useParams();
  const car = cars.find(c => c.id === parseInt(id));

  if (!car) return <p>Voiture non trouvée</p>;

  return (
    <motion.div
      className="space-y-6 container mx-auto px-4 py-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-3xl font-bold">{car.name}</h1>
      <img src={car.image} alt={car.name} className="w-full max-h-80 object-cover rounded-lg"/>
      <p className="text-gray-700">{car.description}</p>
      <p className="font-bold">{car.price} €/jour</p>

      <h2 className="text-2xl font-semibold mt-6">Réservez cette voiture</h2>
      <ReservationForm carName={car.name} />
    </motion.div>
  );
}
