"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { voitures } from "../lib/data";

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const length = voitures.length;

  useEffect(() => {
    const interval = setInterval(() => setCurrent((prev) => (prev + 1) % length), 5000);
    return () => clearInterval(interval);
  }, [length]);

  return (
    <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-lg shadow-lg">
      <AnimatePresence>
        {voitures.map((car, index) =>
          index === current && (
            <motion.img
              key={car.id}
              src={car.image}
              alt={`${car.marque} ${car.modele}`}
              className="w-full h-64 sm:h-96 object-cover rounded-lg"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
            />
          )
        )}
      </AnimatePresence>
      <button onClick={() => setCurrent((prev) => (prev - 1 + length) % length)} className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/70 p-2 rounded-full shadow hover:bg-white">&#8592;</button>
      <button onClick={() => setCurrent((prev) => (prev + 1) % length)} className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/70 p-2 rounded-full shadow hover:bg-white">&#8594;</button>
    </div>
  );
}
