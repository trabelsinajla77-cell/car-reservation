// app/voitures/page.jsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CarCard from "../../components/CarCard";
import cars from "../../lib/data";

export default function Cars() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");

  const filteredCars = cars.filter(car =>
    car.name.toLowerCase().includes(search.toLowerCase()) &&
    (brand ? car.brand === brand : true)
  );

  return (
    <motion.div
      className="space-y-6 container mx-auto px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold text-center">Nos voitures</h1>

      {/* Filtres */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <input
          type="text"
          placeholder="Rechercher..."
          className="p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="p-2 border rounded" onChange={(e) => setBrand(e.target.value)}>
          <option value="">Toutes les marques</option>
          {[...new Set(cars.map(c => c.brand))].map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      {/* Grille voitures */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredCars.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </motion.div>
  );
}
