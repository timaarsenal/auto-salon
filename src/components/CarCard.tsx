import { formatPrice, type Car } from "../cars.ts";

type Props = { car: Car };

export default function CarCard({ car }: Props) {
  return (
    <article className="card">
      <div className="card__image" style={{ background: car.color }}>
        {car.brand}
      </div>
      <div className="card__body">
        <h2>
          {car.brand} {car.model}
        </h2>
        <p className="card__meta">
          {car.year} · {car.engine}
        </p>
        <p className="card__price">{formatPrice(car.price)}</p>
      </div>
    </article>
  );
}
