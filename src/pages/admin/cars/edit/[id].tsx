import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import AdminLayout from '@/components/admin/AdminLayout';
import axios from 'axios';
import React from 'react';

export default function EditCarPage() {
  const router = useRouter();
  const { id } = router.query; // car id from URL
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
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  // Load car data on mount
  useEffect(() => {
    if (!id) return;

    const fetchCar = async () => {
      try {
        const res = await axios.get(`/api/cars/${id}`);
        const car = res.data;
        setFormData({
          make: car.make || '',
          model: car.model || '',
          year: car.year || '',
          type: car.type || '',
          pricePerDay: car.pricePerDay || '',
          seats: car.seats || '',
          transmission: car.transmission || '',
          fuelType: car.fuelType || '',
        });
        setExistingImageUrl(car.imageUrl || '');
      } catch (err) {
        console.error('Failed to fetch car:', err);
        alert('Failed to load car data');
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);

    try {
      let imageUrl = existingImageUrl;

      // If new image selected, upload it
      if (image) {
        const imgFormData = new FormData();
        imgFormData.append('file', image);
        const uploadRes = await axios.post('/api/upload', imgFormData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        imageUrl = uploadRes.data.fileUrl;
      }

      // Update car
      const updatedCar = { ...formData, imageUrl };
      await axios.put(`/api/cars/${id}`, updatedCar);

      alert('Car updated successfully!');
      router.push('/admin/cars');
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update car');
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <p>Loading car data...</p>;

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Edit Car</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="make" placeholder="Make" className="input" required value={formData.make} onChange={handleChange} />
          <input name="model" placeholder="Model" className="input" required value={formData.model} onChange={handleChange} />
          <input name="year" type="number" placeholder="Year" className="input" required value={formData.year} onChange={handleChange} />
          <input name="type" placeholder="Type (e.g., SUV)" className="input" required value={formData.type} onChange={handleChange} />
          <input name="pricePerDay" type="number" placeholder="Price Per Day" className="input" required value={formData.pricePerDay} onChange={handleChange} />
          <input name="seats" type="number" placeholder="Seats" className="input" required value={formData.seats} onChange={handleChange} />

          <select name="transmission" className="input" required value={formData.transmission} onChange={handleChange}>
            <option value="">Transmission</option>
            <option value="Automatic">Automatic</option>
            <option value="Manual">Manual</option>
          </select>

          <select name="fuelType" className="input" required value={formData.fuelType} onChange={handleChange}>
            <option value="">Fuel Type</option>
            <option value="Gasoline">Gasoline</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <p>Existing Image:</p>
          {existingImageUrl && <img src={existingImageUrl} alt="Car" className="w-32 mb-2" />}

          <input name="image" type="file" accept="image/*" className="input" onChange={handleImageChange} />

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={uploading}>
            {uploading ? 'Updating...' : 'Update Car'}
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
