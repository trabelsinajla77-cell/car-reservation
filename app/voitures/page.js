"use client";
import { useState } from "react";
import { voitures } from "../../lib/data";
import CarCard from "../../components/CarCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Voitures() {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("Tous");
  const [selectedType, setSelectedType] = useState("Tous");
  const [maxPrice, setMaxPrice] = useState(200);

  const brands = ["Tous", ...new Set(voitures.map(car => car.marque))];
  const types = ["Tous", ...new Set(voitures.map(car => car.type))];

  const filteredCars = voitures.filter(car => {
    const matchesSearch = `${car.marque} ${car.modele}`.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = selectedBrand === "Tous" || car.marque === selectedBrand;
    const matchesType = selectedType === "Tous" || car.type === selectedType;
    const matchesPrice = car.prixParJour <= maxPrice;
    return matchesSearch && matchesBrand && matchesType && matchesPrice;
  });

  return (
    <div className="container mx-auto px-4 py-10 grid md:grid-cols-4 gap-6">
      
      {/* ASIDE - FILTRES */}
      <aside className="md:col-span-1 bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Filtres</h2>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Recherche</label>
          <input 
            type="text" 
            placeholder="Nom ou modèle" 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Marque</label>
          <select 
            value={selectedBrand} 
            onChange={e => setSelectedBrand(e.target.value)}
            className="w-full p-2 border rounded"
          >
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Type</label>
          <select 
            value={selectedType} 
            onChange={e => setSelectedType(e.target.value)}
            className="w-full p-2 border rounded"
          >
            {types.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Prix max (€ / jour)</label>
          <input 
            type="range" 
            min="0" 
            max="200" 
            value={maxPrice} 
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-sm">{maxPrice} €</span>
        </div>
      </aside>

      {/* GRILLE DES VOITURES */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredCars.length > 0 ? (
            filteredCars.map(car => (
              <motion.div
                key={car.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))
          ) : (
            <motion.p
              className="text-center col-span-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              Aucune voiture trouvée avec ces filtres.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
