import { useState } from "react";
import BrandFilter from "./components/BrandFilter.tsx";
import CarCard from "./components/CarCard.tsx";
import { cars } from "./cars.ts";

const brands = [...new Set(cars.map((car) => car.brand))];

export default function App() {
  const [brand, setBrand] = useState("Все");
  const visible = brand === "Все" ? cars : cars.filter((car) => car.brand === brand);

  return (
    <div className="page">
      <header className="header">
        <h1>Автосалон «Orda Motors»</h1>
        <p>{visible.length} из {cars.length} автомобилей в наличии</p>
      </header>
      <BrandFilter brands={brands} value={brand} onChange={setBrand} />
      <main className="grid">
        {visible.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </main>
    </div>
  );
}
