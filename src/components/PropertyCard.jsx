import { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import PropertyModal from './PropertyModal';
import styles from '../styles/PropertyCard.module.css';

export default function PropertyCard({ property }) {
  const [modalOpen, setModalOpen] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  return (
    <>
      <div className={`${styles.card} ${darkMode ? styles.darkMode : ''}`}>
        <img src={property.image} alt={property.name} className={styles.propertyImage}/>
        <h3>{property.name}</h3>
        <p>Type: {property.type}</p>
        <p>Price: ${property.price.toLocaleString()}</p>
        <p>Location: {property.location}</p>
        <button onClick={() => setModalOpen(true)}>View Details</button>
      </div>
      
      <PropertyModal
        property={property}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}