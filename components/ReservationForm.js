"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { reservationSchema } from "../lib/validations";
import { motion } from "framer-motion";

export default function ReservationForm({ carName }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(reservationSchema)
  });

  const onSubmit = (data) => alert(`Réservation pour ${carName} réussie !`);

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-4 p-6 bg-white rounded-lg shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-4">Réserver {carName}</h2>

      <input {...register("name")} placeholder="Nom" className="input input-bordered w-full"/>
      {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

      <input {...register("email")} placeholder="Email" className="input input-bordered w-full"/>
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

      <input type="date" {...register("date")} className="input input-bordered w-full"/>
      {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}

      <button type="submit" className="btn btn-primary w-full mt-2">Réserver</button>
    </motion.form>
  );
}
