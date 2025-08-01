import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import PropertyCard from './PropertyCard';
import SearchBar from './SearchBar';
import AddPropertyForm from './AddPropertyForm';
import styles from '../styles/PropertyList.module.css';

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const { darkMode } = useContext(ThemeContext);

  useEffect(() => {
    fetch('/api/properties.json')
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setFilteredProperties(data);
      });
  }, []);

  const handleAddProperty = (newProperty) => {
    const propertyWithId = { ...newProperty, id: properties.length + 1 };
    setProperties([...properties, propertyWithId]);
    setFilteredProperties([...properties, propertyWithId]);
  };

  return (
    <div className={`${styles.container} ${darkMode ? styles.darkMode : ''}`}>
      <SearchBar
        properties={properties}
        setFiltered={setFilteredProperties}
      />
      <AddPropertyForm onAddProperty={handleAddProperty} />
      <div className={styles.propertyGrid}>
        {filteredProperties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}