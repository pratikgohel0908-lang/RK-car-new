import Aos from 'aos';
import Head from 'next/head';
import { useEffect } from 'react';
import Footer from '../components/Footer';
import { FaUsers, FaCar, FaAward, FaHeart, FaShieldAlt, FaClock } from 'react-icons/fa';

export default function About() {
  useEffect(() => {
    Aos.refresh();
  }, []);

  const stats = [
    { icon: FaCar, number: '500+', label: 'Vehicles' },
    { icon: FaUsers, number: '10,000+', label: 'Happy Customers' },
    { icon: FaAward, number: '8+', label: 'Years Experience' },
    { icon: FaHeart, number: '99%', label: 'Satisfaction Rate' }
  ];

  const features = [
    {
      icon: FaShieldAlt,
      title: 'Safety First',
      description: 'All vehicles undergo rigorous safety checks and maintenance to ensure your safety.'
    },
    {
      icon: FaClock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you whenever you need help.'
    },
    {
      icon: FaAward,
      title: 'Premium Quality',
      description: 'Well-maintained, clean vehicles from top brands for your comfort and convenience.'
    }
  ];

  return (
    <>
      <Head>
        <title>About Us | Premium Car Rentals</title>
        <meta name="description" content="Learn about our car rental service, mission, and what makes us different" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16 sm:py-24 lg:py-32">
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center" data-aos="fade-down">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">Our Story</h1>
            <p className="text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto px-4">
              More than just car rentals - we're your mobility partners
            </p>
          </div>
        </section>

        {/* About Content */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:gap-12 grid-cols-1 lg:grid-cols-2 items-center">
              <div data-aos="fade-right">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
                <div className="space-y-4 text-gray-600">
                  <p className="text-base sm:text-lg leading-relaxed">
                    Welcome to <strong className="text-blue-600">Premium Car Rentals</strong>, where we've redefined car rental experiences since 2015. What began as a small fleet of 10 vehicles has grown into a trusted network serving thousands of satisfied customers nationwide.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed">
                    We believe car rental should be <strong className="text-blue-600">simple, transparent, and enjoyable</strong>. Whether you need a compact car for city driving or an SUV for family adventures, we've got you covered.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed">
                    Our commitment goes beyond just providing vehicles - we're dedicated to creating memorable experiences that exceed your expectations every time.
                  </p>
                </div>
              </div>
              <div data-aos="fade-left">
                <img 
                  src="/images/cars-.jpg" 
                  alt="Our showroom"
                  className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
                Our Achievements
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
                Numbers that reflect our commitment to excellence
              </p>
            </div>
            
            <div className="grid gap-6 sm:gap-8 grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="text-center p-6 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                    <stat.icon className="text-2xl text-blue-600" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:gap-12 grid-cols-1 lg:grid-cols-2">
              <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl" data-aos="fade-up">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FaHeart className="text-2xl text-blue-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide safe, reliable, and affordable car rental services that empower people to explore, 
                  connect, and create unforgettable memories. We strive to make every journey comfortable and worry-free.
                </p>
              </div>
              
              <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl" data-aos="fade-up" data-aos-delay="200">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FaAward className="text-2xl text-blue-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become India's most trusted car rental service, known for exceptional customer experience, 
                  innovative solutions, and contributing to sustainable transportation for future generations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
                What Sets Us Apart
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
                Discover the features that make us the preferred choice for car rentals
              </p>
            </div>
            
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-6 sm:p-8 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-all duration-300 hover:shadow-lg"
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                >
                  <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6">
                    <feature.icon className="text-2xl text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4" data-aos="fade-up">
                Meet Our Team
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
                The passionate people behind Premium Car Rentals
              </p>
            </div>
            
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: 'Pratik Gohel', role: 'Founder & CEO', image: '/images/team-1.jpg' },
                { name: 'Sarah Johnson', role: 'Operations Manager', image: '/images/team-2.jpg' },
                { name: 'Mike Chen', role: 'Customer Success Lead', image: '/images/team-3.jpg' }
              ].map((member, index) => (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                >
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 lg:py-15 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-aos="fade-up">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg sm:text-xl mb-8 opacity-90">
              Join thousands of satisfied customers who trust us for their transportation needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/booking" 
                className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Book Now
              </a>
              <a 
                href="/contact" 
                className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}