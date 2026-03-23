import "CategoryFilter.css";
function CategoryFilter({ onFilter }) {
  return (
    <div className="filter-container">
      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Laptop">Laptop</option>
        <option value="Phone">Phone</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
