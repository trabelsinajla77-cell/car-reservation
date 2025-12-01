import { motion } from "framer-motion";
import Link from "next/link";

export default function CarCard({ car }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="card card-compact bg-white shadow hover:shadow-lg cursor-pointer"
    >
      <Link href={`/voitures/${car.id}`}>
        <figure>
          <img src={car.image} alt={car.modele} className="h-48 w-full object-cover rounded-t-lg"/>
        </figure>
        <div className="card-body">
          <h2 className="card-title">{car.marque} {car.modele}</h2>
          <p>{car.type}</p>
          <p className="font-bold">{car.prixParJour} €/jour</p>
        </div>
      </Link>
    </motion.div>
  );
}
