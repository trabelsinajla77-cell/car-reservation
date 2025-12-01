"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { reservationSchema } from "../lib/validations";

export default function ReservationForm({ carName }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(reservationSchema)
  });

  const onSubmit = (data) => {
    alert(`Réservation pour ${carName} réussie !`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <input {...register("name")} placeholder="Nom" className="w-full p-3 border rounded" />
      {errors.name && <p className="text-red-500">{errors.name.message}</p>}

      <input {...register("email")} placeholder="Email" className="w-full p-3 border rounded" />
      {errors.email && <p className="text-red-500">{errors.email.message}</p>}

      <input type="date" {...register("date")} className="w-full p-3 border rounded" />
      {errors.date && <p className="text-red-500">{errors.date.message}</p>}

      <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
        Réserver
      </button>
    </form>
  );
}
