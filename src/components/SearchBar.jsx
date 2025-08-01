import { useState, useEffect } from 'react';
import styles from '../styles/SearchBar.module.css';

export default function SearchBar({ properties, setFiltered }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    const handleSearch = () => {
      const filtered = properties.filter(property => {
        const matchesSearch = property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          property.location.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter === 'all' || property.type === typeFilter;
        return matchesSearch && matchesType;
      });
      setFiltered(filtered);
    };
    handleSearch();
  }, [searchTerm, typeFilter, properties, setFiltered]);

  return (
    <div className={styles.searchBar}>
      <input
        type="text"
        placeholder="Search by name or location..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="House">House</option>
        <option value="Apartment">Apartment</option>
        <option value="Condo">Condo</option>
      </select>
    </div>
  );
}