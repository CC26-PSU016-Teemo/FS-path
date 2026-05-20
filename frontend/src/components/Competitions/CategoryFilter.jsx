import FilterChip from "./FilterChip";

function CategoryFilter({
  categories,
  active,
  onSelect,
}) {

  return (

    <div className="flex gap-2 flex-wrap mb-8">

      {categories.map((category) => (

        <FilterChip
          key={category}
          label={category}
          active={active === category}
          onClick={() =>
            onSelect(category)
          }
        />

      ))}

    </div>
  );
}

export default CategoryFilter;