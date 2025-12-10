import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaCar, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-6 lg:py-5 mt-9">
      <div className="max-w-7x1 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <FaCar className="text-2xl mr-2 text-white" />
              <span className="text-xl font-bold">Premium Car Rentals</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your trusted partner for safe, affordable, and convenient car rentals across India.
            </p>
            <div className="flex space-x-4 text-white">
              <Link href="#" aria-label="Facebook" className="hover:text-blue-400 transition-colors duration-200">
                <FaFacebook size={20} />
              </Link>
              <Link href="#" aria-label="Twitter" className="hover:text-blue-400 transition-colors duration-200">
                <FaTwitter size={20} />
              </Link>
              <Link href="#" aria-label="Instagram" className="hover:text-pink-400 transition-colors duration-200">
                <FaInstagram size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-1 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors duration-200 flex items-center">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors duration-200 flex items-center">Services</Link></li>
              <li><Link href="/cars" className="hover:text-white transition-colors duration-200 flex items-center">Cars</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors duration-200 flex items-center">Terms&Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors duration-200 flex items-center">Privacy&Policy</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors duration-200 flex items-center">Contact</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors duration-200 flex items-center">About Us</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors duration-200 flex items-center">Gallery</Link></li>
              <li><Link href="/booking" className="hover:text-white transition-colors duration-200 flex items-center">Booking</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <FaPhone className="mr-3 text-blue-400" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3 text-blue-400" />
                <span>support@carrentals.com</span>
              </div>
              <div className="flex items-start">
                <FaMapMarkerAlt className="mr-3 mt-1 text-blue-400" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Stay Updated</h4>
            <p className="text-gray-300 mb-4">Subscribe to get special offers and updates</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-3 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Premium Car Rentals. All rights reserved.
            </p>
            <p className="text-sm text-gray-400">
              Developed by <Link href="https://www.linkedin.com/in/manoj-kumar-6305b250/" className="hover:text-blue-400 transition-colors duration-200">Gohel Pratik</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}