export default function CarCard({ car }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={car.image} alt={car.name} className="w-full h-40 object-cover rounded-md mb-2"/>
      <h2 className="text-xl font-semibold">{car.name}</h2>
      <p className="text-gray-600">{car.brand}</p>
      <p className="font-bold">{car.price} €/jour</p>
    </div>
  );
}
