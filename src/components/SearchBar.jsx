import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

function SearchBar() {
  const [filters, setFilters] = useState({ location: '', price: '', type: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching with filters:', filters);
  };

  return (
    <form onSubmit={handleSearch} className="search-form">
      <input
        type="text"
        placeholder="Location (e.g., Lagos)"
        value={filters.location}
        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
      />
      <input
        type="text"
        placeholder="Price Range (e.g., ₦50M-₦100M)"
        value={filters.price}
        onChange={(e) => setFilters({ ...filters, price: e.target.value })}
      />
      <select
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
      >
        <option value="">Property Type</option>
        <option value="apartment">Apartment</option>
        <option value="house">House</option>
        <option value="land">Land</option>
      </select>
      <button type="submit">
        <FaSearch /> Search
      </button>
    </form>
  );
}

export default SearchBar;