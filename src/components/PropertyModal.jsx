import { Dialog, DialogTitle, DialogContent } from '@mui/material';
import styles from '../styles/PropertyModal.module.css';

export default function PropertyModal({ property, open, onClose }) {
  if (!property) return null;

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{property.name}</DialogTitle>
      <DialogContent className={styles.modalContent}>
        <img  src={property.image}  alt={property.name} className={styles.modalImage}/>
        <div className={styles.details}>
          <p><strong>Type:</strong> {property.type}</p>
          <p><strong>Price:</strong> ${property.price.toLocaleString()}</p>
          <p><strong>Location:</strong> {property.location}</p>
          <p><strong>Description:</strong> {property.description}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}