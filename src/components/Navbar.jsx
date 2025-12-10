import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { FaCar, FaBars, FaTimes, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  const router = useRouter();
  const pathname = router.pathname;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Cars", href: "/cars" },
    { name: "Booking", href: "/booking" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
    { name: "Terms", href: "/terms" },
    { name: "Privacy", href: "/privacy" },
    { name: "About", href: "/about" },
  ];

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="bg-white border-gray-200 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <FaCar className="w-6 h-6 text-blue-600" />
            <span className="text-lg sm:text-xl font-bold text-gray-800">
              Premium Cars
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-2 lg:px-3 py-2 text-sm font-medium border-b-2 transition-colors duration-200 ${
                  isActive(item.href)
                    ? "text-blue-600 border-blue-600"
                    : "text-gray-700 border-transparent hover:text-blue-600 hover:border-blue-300"
                }`}
              >
                {item.name}
              </Link>
            ))}

            {/* Profile icon */}
            <Link href="/profile" className="ml-2">
              <FaUserCircle className="w-7 h-7 text-gray-700 hover:text-blue-600 transition-colors duration-200" />
            </Link>
          </div>

          {/* Mobile button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-blue-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile nav */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen
              ? "max-h-[75vh] opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-2 pt-2 pb-4 space-y-1 bg-white border-t border-gray-200 overflow-y-auto">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  onClick={closeMenu}
                  className={`block px-3 py-3 text-base rounded-md transition-colors duration-200 ${
                    isActive(item.href)
                      ? "text-blue-600 bg-blue-50 border-l-4 border-blue-600"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            ))}

            <Link href="/profile">
              <div
                onClick={closeMenu}
                className="flex items-center px-3 py-3 text-base rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                <FaUserCircle className="w-6 h-6 mr-2" />
                My Profile
              </div>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
