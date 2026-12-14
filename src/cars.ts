export type Car = {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  engine: string;
  color: string;
};

export const cars: Car[] = [
  { id: 1, brand: "Toyota", model: "Camry", year: 2024, price: 17_500_000, engine: "2.5 л, бензин", color: "#1f2937" },
  { id: 2, brand: "Hyundai", model: "Tucson", year: 2024, price: 15_900_000, engine: "2.0 л, бензин", color: "#1d4ed8" },
  { id: 3, brand: "Kia", model: "K5", year: 2023, price: 13_200_000, engine: "2.0 л, бензин", color: "#b91c1c" },
  { id: 4, brand: "Chevrolet", model: "Tahoe", year: 2023, price: 42_000_000, engine: "5.3 л, бензин", color: "#111827" },
  { id: 5, brand: "Lexus", model: "RX 350", year: 2024, price: 39_500_000, engine: "2.4 л, турбо", color: "#6b7280" },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("ru-RU").format(value) + " ₸";
