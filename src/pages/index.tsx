import Aos from 'aos';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Footer from '../components/Footer';
import type { GetServerSideProps } from 'next';
import Link from 'next/link';
import { getDb } from '../lib/mongodb';

type Car = {
  _id: string;
  make?: string;
  model?: string;
  imageUrl?: string;
  pricePerDay?: number;
  features?: string[];
  [key: string]: any;
};

type HomeProps = {
  cars: Car[];
};

export default function Home({ cars }: HomeProps) {
  const [pickupDate, setPickupDate] = useState<Date | null>(null);
  const [returnDate, setReturnDate] = useState<Date | null>(null);

  useEffect(() => {
    Aos.refresh();
  }, []);

  return (
    <>
      <Head>
        <title>Premium Car Rentals | Book Your Dream Car</title>
        <meta
          name="description"
          content="Book luxury and family cars at competitive prices. Flexible rental periods and excellent customer service."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen">
      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 sm:py-24 lg:py-32">
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
              data-aos="fade-down"
              data-aos-delay="100"
            >
              Find Your Perfect Ride
            </h1>
            <p
              className="text-lg sm:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl mx-auto px-4"
              data-aos="fade-down"
              data-aos-delay="200"
            >
              Discover the best car rental deals for your next adventure
            </p>

            {/* Responsive Search Form */}
            <div
              className="bg-white rounded-lg shadow-2xl p-4 sm:p-6 max-w-6xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Pickup Location */}
                <div className="w-full" data-aos="fade-up" data-aos-delay="400">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Pickup Location
                  </label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-black"
                    title="Pickup Location"
                  >
                    <option>Select City</option>
                    <option>Ahmedabad</option>
                    <option>Rajkot</option>
                    <option>Jamnagar</option>
                  </select>
                </div>

                {/* Pickup Date Calendar */}
                <div className="w-full" data-aos="fade-up" data-aos-delay="450">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Pickup Date
                  </label>
                  <DatePicker
                    selected={pickupDate}
                    onChange={(date) => setPickupDate(date)}
                    selectsStart
                    startDate={pickupDate}
                    endDate={returnDate}
                    placeholderText="Select pickup date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>

                {/* Return Date Calendar */}
                <div className="w-full" data-aos="fade-up" data-aos-delay="500">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Return Date
                  </label>
                  <DatePicker
                    selected={returnDate}
                    onChange={(date) => setReturnDate(date)}
                    selectsEnd
                    startDate={pickupDate}
                    endDate={returnDate}
                    minDate={pickupDate ?? undefined}
                    placeholderText="Select return date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
                  />
                </div>

                {/* Search Button */}
                <div
                  className="flex items-end w-full"
                  data-aos="fade-up"
                  data-aos-delay="550"
                >
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-bold transition-colors duration-200 transform hover:scale-105">
                    Search Cars
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Section */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Premium Car Rentals
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Experience luxury and performance with our curated fleet of vehicles
            </p>
          </div>
        </section>

        {/* Featured Cars Section */}
        <section className="py-12 sm:py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2"
                data-aos="fade-up"
              >
                Our Featured Vehicles
              </h2>
              <p 
                className="text-gray-600 max-w-2xl mx-auto px-4"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                Choose from our premium collection of vehicles for every need
              </p>
            </div>
            
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3" data-aos="fade-up"
                  data-aos-delay="600">
              {cars.map((car) => (
                <div key={car._id}>
                  <CarCard 
                    image={car.imageUrl || '/images/placeholder-car.jpg'}
                    model={`${car.make || ''} ${car.model || ''}`.trim()}
                    price={car.pricePerDay ?? 0}
                    features={Array.isArray(car.features) ? car.features : []}
                    carId={car._id}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8">
              <Link
                href="/cars"
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
              >
                View All Cars
              </Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-900"
              data-aos="fade-up"
            >
              Why Choose Our Service
            </h2>
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <div 
                className="text-center p-6 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
                <p className="text-gray-600">Simple online booking process with instant confirmation</p>
              </div>
              
              <div
                className="text-center p-6 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p className="text-gray-600">Our team is always available to assist you</p>
              </div>
              
              <div 
                className="text-center p-6 rounded-lg hover:bg-gray-50 transition-all duration-300 hover:shadow-lg md:col-span-2 lg:col-span-1"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Flexible Payments</h3>
                <p className="text-gray-600">Multiple payment options with no hidden charges</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

// Responsive Car Card Component
const CarCard = ({ image, model, price, features, carId }: { image: string; model: string; price: number; features: string[]; carId: string; }) => (
  <div 
    className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 transform"
    data-aos="zoom-in"
  >
    <Link href={`/booking?carId=${carId}`}>
      <div className="relative">
        <img 
          src={image} 
          alt={model} 
          className="w-full h-48 sm:h-56 object-cover"
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full">
          ${price}/day
        </div>
      </div>
      
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{model}</h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {features.slice(0, 3).map((feature, i) => (
            <span key={i} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">{feature}</span>
          ))}
          {features.length > 3 && <span className="text-xs text-gray-500">+{features.length - 3} more</span>}
        </div>
        
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 transform hover:scale-105">
          Book Now
        </button>
      </div>
    </Link>
  </div>
);

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  try {
    const db = await getDb(); // default DB = car_booking
    const allCars = await db.collection('cars').find({}).toArray();

    // shuffle + pick 6
    const shuffled = allCars.sort(() => 0.5 - Math.random());
    const cars = shuffled.slice(0, 6);

    return { props: { cars: JSON.parse(JSON.stringify(cars)) } };
  } catch (e) {
    console.error('Failed to fetch cars:', e);
    return { props: { cars: [] } };
  }
};
