type Props = {
  brands: string[];
  value: string;
  onChange: (brand: string) => void;
};

export default function BrandFilter({ brands, value, onChange }: Props) {
  const options = ["Все", ...brands];
  return (
    <div className="filter">
      {options.map((brand) => (
        <button
          key={brand}
          type="button"
          className={brand === value ? "filter__btn filter__btn--active" : "filter__btn"}
          onClick={() => onChange(brand)}
        >
          {brand}
        </button>
      ))}
    </div>
  );
}
