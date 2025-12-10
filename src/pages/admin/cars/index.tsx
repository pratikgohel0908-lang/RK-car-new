'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AdminLayout from '../../../components/admin/AdminLayout';

type Car = {
  _id: string;
  make: string;
  model: string;
  year?: number;
  pricePerDay?: number;
  available?: boolean;
  imageUrl?: string;
};

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/cars', { 
        cache: 'no-store',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to fetch cars: ${res.status} ${res.statusText}`);
      }
      
      const data = await res.json();
      setCars(data.data || []);
    } catch (err) {
      console.error('Fetch cars error:', err);
      setError(err instanceof Error ? err.message : 'Failed to load cars');
      setCars([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const toggleCarStatus = async (carId: string, currentStatus: boolean) => {
    try {
      setUpdatingId(carId);
      setError(null);
      
      console.log('Updating car:', carId, 'to status:', !currentStatus);
      
      const res = await fetch(`/api/cars/${carId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          available: !currentStatus,
          // Include other required fields if your API expects a full update
        }),
      });
      
      const responseData = await res.json();
      
      if (!res.ok) {
        throw new Error(responseData.message || `Failed to update car: ${res.status}`);
      }
      
      console.log('Update successful:', responseData);
      await fetchCars(); // Refresh the list
      
    } catch (err) {
      console.error('Update error:', err);
      setError(err instanceof Error ? err.message : 'Error updating car status');
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteCar = async (carId: string) => {
    if (!confirm('Are you sure you want to delete this car?')) return;
    
    try {
      setDeletingId(carId);
      setError(null);
      
      const res = await fetch(`/api/cars/${carId}`, { 
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      const responseData = await res.json();
      
      if (!res.ok) {
        throw new Error(responseData.message || `Failed to delete car: ${res.status}`);
      }
      
      await fetchCars();
      
    } catch (err) {
      console.error('Delete error:', err);
      setError(err instanceof Error ? err.message : 'Error deleting car');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Car Management</h1>
        <div className="flex gap-2">
          <Link
            href="/admin/cars/add"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add New Car
          </Link>
          <button
            onClick={fetchCars}
            className="bg-gray-100 px-3 py-2 rounded hover:bg-gray-200 text-sm"
          >
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-lg">Loading cars...</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 bg-white shadow rounded-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Make & Model</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price/Day</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cars.length ? (
                cars.map(car => (
                  <tr key={car._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img
                        src={car.imageUrl || '/images/default-car.png'}
                        alt={`${car.make} ${car.model}`}
                        className="h-12 w-18 object-cover rounded"
                        onError={(e) => {
                          e.currentTarget.src = '/images/default-car.png';
                        }}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{car.make} {car.model}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{car.year || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">${car.pricePerDay?.toLocaleString() || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleCarStatus(car._id, !!car.available)}
                        disabled={updatingId === car._id || deletingId === car._id}
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          car.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        } ${updatingId === car._id || deletingId === car._id ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-80'}`}
                      >
                        {updatingId === car._id ? 'Updating...' : car.available ? 'Available' : 'Rented'}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link 
                        href={`/admin/cars/edit/${car._id}`} 
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteCar(car._id)}
                        disabled={deletingId === car._id || updatingId === car._id}
                        className={`text-red-600 hover:text-red-900 ${deletingId === car._id ? 'opacity-60 cursor-not-allowed' : ''}`}
                      >
                        {deletingId === car._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    No cars found. <Link href="/admin/cars/add" className="text-blue-600 hover:underline">Add a car</Link> to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}