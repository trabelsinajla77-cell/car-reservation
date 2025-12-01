"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
      className="max-w-lg mx-auto space-y-6"
    >
      <h1 className="text-3xl font-bold text-center">Contactez-nous</h1>
      <form className="space-y-4">
        <input type="text" placeholder="Nom" className="w-full p-3 border rounded-lg"/>
        <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg"/>
        <textarea placeholder="Message" className="w-full p-3 border rounded-lg"/>
        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">
          Envoyer
        </button>
      </form>
    </motion.div>
  );
}
