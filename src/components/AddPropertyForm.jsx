import { useState } from 'react';
import styles from '../styles/AddPropertyForm.module.css';


export default function AddPropertyForm({ onAddProperty }) {
  const [image, setImage] = useState('');
  const [formData, setFormData] = useState({
    image: '',
    name: '',
    type: 'House',
    price: '',
    location: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddProperty({
      ...formData,
      price: Number(formData.price),
      image: image || '/images/default-property.jpg'
    });
    setFormData({
      name: '', type: 'House', price: '', location: '', description: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
      type="file"
      onChange={(e) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);}}/>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <select
        value={formData.type}
        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
      >
        <option value="House">House</option>
        <option value="Apartment">Apartment</option>
        <option value="Condo">Condo</option>
      </select>
      <input
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        required
      />
      <input
        type="text"
        placeholder="Location"
        value={formData.location}
        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        required
      />
      <textarea
        placeholder="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />
      <button type="submit">Add Property</button>
    </form>
  );
}