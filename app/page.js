"use client";
import { motion } from "framer-motion";
import Carousel from "../components/Carousel";
import CarCard from "../components/CarCard";
import { voitures } from "../lib/data";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-16">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-center text-blue-600"
      >
        Bienvenue chez CarReservation
      </motion.h1>

      <Carousel />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-3xl font-semibold mb-4">Louez votre voiture facilement</h2>
        <p className="mb-6 text-gray-700">Parcourez notre sélection de voitures et réservez en quelques clics.</p>
        <Link href="/voitures">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium shadow-lg"
          >
            Voir les voitures
          </motion.button>
        </Link>
      </motion.div>

      <div>
        <h2 className="text-3xl font-bold mb-6 text-center">Nos voitures populaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {voitures.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
