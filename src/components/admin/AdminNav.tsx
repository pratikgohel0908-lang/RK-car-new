import Link from 'next/link';
import { useRouter } from 'next/router';

export default function AdminNav() {
  const router = useRouter();

  const isActive = (pathname: string) => {
    return router.pathname === pathname ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50';
  };

  return (
    <nav className="w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-800">Premium Rentals</h1>
        <p className="text-sm text-gray-500">Admin Panel</p>
      </div>
      
      <ul className="space-y-2">
        <li>
          <Link 
            href="/admin/dashboard" 
            className={`block px-4 py-2 rounded-md ${isActive('/admin/dashboard')}`}
          >
            Dashboard
          </Link>
        </li>
        <li>
          <Link 
            href="/admin/cars" 
            className={`block px-4 py-2 rounded-md ${isActive('/admin/cars')} ${isActive('/admin/cars/add')}`}
          >
            Car Management
          </Link>
        </li>
        <li>
          <Link 
            href="/admin/bookings" 
            className={`block px-4 py-2 rounded-md ${isActive('/admin/bookings')}`}
          >
            Bookings
          </Link>
        </li>
        <li>
          <Link 
            href="/admin/users" 
            className={`block px-4 py-2 rounded-md ${isActive('/admin/users')}`}
          >
            Users
          </Link>
        </li>
        <li className="border-t border-gray-200 pt-2 mt-4">
          <Link 
            href="/" 
            className="block px-4 py-2 rounded-md text-gray-600 hover:bg-gray-50"
          >
            Back to Website
          </Link>
        </li>
      </ul>
    </nav>
  );
}