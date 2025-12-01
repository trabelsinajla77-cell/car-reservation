"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.6 }}
      className="container mx-auto px-4 py-10 text-center"
    >
      <h1 className="text-4xl font-bold mb-4">À propos de CarReservation</h1>
      <p className="text-gray-700">
        Notre objectif est de rendre la location de voitures simple et rapide grâce à une interface moderne et intuitive.
      </p>
    </motion.div>
  );
}
