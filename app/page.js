// app/page.jsx
"use client";

import Carousel from "../components/Carousel";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="space-y-10 container mx-auto px-4 py-10">
      {/* Titre animé */}
      <motion.h1
        className="text-5xl font-bold text-center text-blue-600"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Bienvenue chez CarReservation
      </motion.h1>

      {/* Carousel */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <Carousel />
      </motion.div>

      {/* Section présentation + CTA */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <h2 className="text-3xl font-semibold mb-4">Louez votre voiture facilement</h2>
        <p className="mb-6 text-gray-700">
          Parcourez notre sélection de voitures et réservez en quelques clics.
        </p>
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
    </div>
  );
}
