// src/pages/gallery.tsx
import Head from 'next/head';
import Footer from '../components/Footer'; // make sure this path is correct

export default function Gallery() {
  return (
    <>
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Our Gallery</h1>
        <p className="mb-6">Here are some photos of our work and events.</p>

        {/* Example images */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <img src="/images/car1.jpg" alt="Sample 1" className="rounded shadow" />
          <img src="/images/car2.jpg" alt="Sample 2" className="rounded shadow" />
          <img src="/images/car3.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car4.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car5.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car6.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car7.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car8.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car9.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car10.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car11.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car12.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car13.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car14.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car15.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car16.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car17.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car18.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car19.jpg" alt="Sample 3" className="rounded shadow" />
          <img src="/images/car20.jpg" alt="Sample 3" className="rounded shadow" />
        </div>
      </div>

      <Footer />
      </>
  );
}
