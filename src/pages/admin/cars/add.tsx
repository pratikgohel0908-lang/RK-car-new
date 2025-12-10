import { useState } from 'react';
import { useRouter } from 'next/router';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import React from 'react';

export default function AddCarPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    type: '',
    pricePerDay: '',
    seats: '',
    transmission: '',
    fuelType: '',
  });

  const [image, setImage] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Handle text/select inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle image file input
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!image) {
      alert('Please select an image.');
      return;
    }

    try {
      setUploading(true);

      // Upload image to local API
      const imgFormData = new FormData();
      imgFormData.append('file', image);

      const uploadRes = await axios.post('/api/upload', imgFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const imageUrl = uploadRes.data.fileUrl;

      // Save car data with imageUrl
      const carData = { ...formData, imageUrl: imageUrl };
      await axios.post('/api/cars', carData);

      alert('Car added successfully!');
      router.push('/admin/cars');
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to add car');
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Add a New Car</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="make" placeholder="Make" className="input" required onChange={handleChange} />
          <input name="model" placeholder="Model" className="input" required onChange={handleChange} />
          <input name="year" type="number" placeholder="Year" className="input" required onChange={handleChange} />
          <input name="type" placeholder="Type (e.g., SUV)" className="input" required onChange={handleChange} />
          <input name="pricePerDay" type="number" placeholder="Price Per Day" className="input" required onChange={handleChange} />
          <input name="seats" type="number" placeholder="Seats" className="input" required onChange={handleChange} />

          <select name="transmission" className="input" required onChange={handleChange} title="Select transmission type">
            <option value="">Transmission</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>

           <select name="fuelType" className="input" required onChange={handleChange} title="Select fuel type">
            <option value="">Fuel Type</option>
            <option value="Gasoline">Gasoline</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <input name="image" type="file" accept="image/*" className="input" required onChange={handleImageChange} title="Select car image" />

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={uploading}>
            {uploading ? 'Uploading...' : 'Add Car'}
          </button>
        </form>

        <style jsx>{`
          .input {
            width: 100%;
            padding: 0.5rem;
            border: 1px solid #ccc;
            border-radius: 0.375rem;
          }
        `}</style>
      </div>
    </AdminLayout>
  );
}
