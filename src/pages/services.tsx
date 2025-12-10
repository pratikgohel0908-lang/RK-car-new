    // pages/services.js
import Head from 'next/head';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaCar, FaClock, FaDollarSign, FaShieldAlt } from 'react-icons/fa';
import Footer from '../components/Footer';

export default function Services() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <Head>
        <title>Our Services | Premium Car Rentals</title>
        <meta
          name="description"
          content="Explore our range of car rental services designed for your convenience and comfort."
        />
      </Head>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-blue-900 text-white py-32">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div
            className="max-w-7xl mx-auto px-4 relative z-10 text-center"
            data-aos="fade-up"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Reliable, flexible, and affordable car rental solutions for everyone
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12" data-aos="fade-up">
              What We Offer
            </h2>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: <FaCar className="text-blue-600 text-4xl mb-4" />,
                  title: 'Wide Range of Vehicles',
                  desc:
                    'From economy to luxury, choose from a large fleet of well-maintained cars.',
                },
                {
                  icon: <FaClock className="text-blue-600 text-4xl mb-4" />,
                  title: '24/7 Pickup & Support',
                  desc:
                    'Round-the-clock pickup options and customer support whenever you need it.',
                },
                {
                  icon: <FaDollarSign className="text-blue-600 text-4xl mb-4" />,
                  title: 'Transparent Pricing',
                  desc:
                    'No hidden fees. Know exactly what you’re paying for with every booking.',
                },
                {
                  icon: <FaShieldAlt className="text-blue-600 text-4xl mb-4" />,
                  title: 'Fully Insured Rentals',
                  desc:
                    'All our rentals are insured for your peace of mind and safety on the road.',
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl shadow-md"
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                >
                  <div className="flex flex-col items-center">
                    {service.icon}
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-blue-900 text-white py-16 text-center">
          <div className="max-w-4xl mx-auto px-4" data-aos="zoom-in">
            <h2 className="text-3xl font-bold mb-4">Ready to Ride with Us?</h2>
            <p className="text-lg mb-6">
              Book your next trip with Premium Car Rentals and experience quality, comfort,
              and affordability.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
