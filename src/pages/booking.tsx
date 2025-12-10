'use client';
import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

type Car = {
  _id: string;
  make: string;
  model: string;
  type: string; // 👈 must be in your DB
  pricePerDay: number;
  imageUrl?: string;
};

export default function Booking() {
  
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedType, setSelectedType] = useState<string>('');
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);

  useEffect(() => {
    AOS.init({ duration: 800 });

    // fetch all cars from API
    fetch('/api/cars')
      .then((res) => res.json())
      .then((data) => {
        setCars(data.data || []);
      })
      .catch((err) => console.error('Error fetching cars:', err));
  }, []);

  const handleCarTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const type = e.target.value;
    setSelectedType(type);

    if (type) {
      setFilteredCars(cars.filter((car) => car.type === type));
    } else {
      setFilteredCars([]);
    }
  };

  const generateInvoicePDF = (form: any) => {
    const doc = new jsPDF();
    doc.setFont('times', 'bold');
    doc.setFontSize(20);
    doc.text('Premium Car Rentals', 69, 20);
    doc.setFontSize(12);
    doc.text('Car Booking Invoice', 14, 35);

    autoTable(doc, {
      startY: 40,
      head: [['Field', 'Value']],
      body: [
        ['Name', form.name],
        ['Email', form.email],
        ['Phone', form.phone],
        ['Car Type', form.carType],
        ['Pickup Date', form.pickupDate],
        ['Return Date', form.returnDate],
        ['Invoice Date', new Date().toLocaleDateString()],
        ['Booking ID', Math.floor(Math.random() * 1000000)],
      ],
    });

    doc.save('booking-invoice.pdf');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const form = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/cars/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          createdAt: new Date().toISOString(),
          status: 'pending'
        })
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        throw new Error(json?.error || 'Failed to save booking');
      }

      alert('Booking successful! Invoice will download.');
      generateInvoicePDF(form);
      location.reload();
    } catch (error) {
      console.error('Booking failed:', error);
      alert((error as Error).message || 'Booking failed!');
    }
  };

  return (
    <div
      className="max-w-xl mx-auto mt-10 p-8 shadow-2xl rounded-2xl bg-gradient-to-br from-white to-gray-100"
      data-aos="fade-up"
    >
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-900">Car Booking Form</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input type="text" name="name" placeholder="Full Name" required className="w-full border px-4 py-3 rounded-lg" />
        <input type="email" name="email" placeholder="Email" required className="w-full border px-4 py-3 rounded-lg" />
        <input type="tel" name="phone" placeholder="Phone Number" required className="w-full border px-4 py-3 rounded-lg" />
        <select name="carType" required className="w-full border px-4 py-3 rounded-lg" title="Select car type" onChange={handleCarTypeChange}>
          <option value="">Select Car Type</option>
          <option value="sedan">Sedan</option>
          <option value="suv">SUV</option>
          <option value="hatchback">Hatchback</option>
          <option value="luxury">Luxury</option>
        </select>
             {/* Car cards dropdown menu */}
             {selectedType && (
          <div className="mt-4 border rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold text-gray-700 mb-3">Available {selectedType}s</h3>
            <div className="grid gap-4">
              {filteredCars.length > 0 ? (
                filteredCars.map((car) => (
                  <div key={car._id} className="flex items-center border p-3 rounded-lg bg-white shadow-sm hover:shadow-md cursor-pointer">
                    <img 
                      src={car.imageUrl || '/images/placeholder-car.jpg'} 
                      alt={car.model} 
                      className="w-20 h-14 object-cover rounded-md mr-3"
                    />
                    <div>
                      <p className="font-bold">{car.make} {car.model}</p>
                      <p className="text-sm text-gray-600">₹{car.pricePerDay}/day</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No cars available in this category.</p>
              )}
            </div>
          </div>
        )}

        <input type="date" name="pickupDate" required className="w-full border px-4 py-3 rounded-lg" title="Pickup date" />
        <input type="date" name="returnDate" required className="w-full border px-4 py-3 rounded-lg" title="Return date" />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg">Book Now</button>
      </form>
    </div>
  );
}
