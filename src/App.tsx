import CarCard from "./components/CarCard.tsx";
import { cars } from "./cars.ts";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Автосалон «Orda Motors»</h1>
        <p>{cars.length} автомобилей в наличии</p>
      </header>
      <main className="grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </main>
    </div>
  );
}
