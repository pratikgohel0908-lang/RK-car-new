import { useEffect, useState } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import axios from 'axios';
import { BarChart3, Car, CalendarCheck } from 'lucide-react'; // Example icons

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    availableCars: 0,
    totalBookings: 10,
    recentBookings: []
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <DashboardCard title="Total Cars" value={stats.totalCars} icon={<Car className="h-6 w-6 text-blue-500" />} />
          <DashboardCard title="Available Cars" value={stats.availableCars} icon={<BarChart3 className="h-6 w-6 text-green-500" />} />
          <DashboardCard title="Total Bookings" value={stats.totalBookings} icon={<CalendarCheck className="h-6 w-6 text-purple-500" />} />
        </div>

        <RecentBookings bookings={stats.recentBookings} />
      </div>
    </AdminLayout>
  );
}

function DashboardCard({ title, value, icon }: { title: string, value: number, icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-all duration-200 flex items-center gap-4">
      <div className="p-3 bg-gray-100 rounded-full">
        {icon}
      </div>
      <div>
        <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

function RecentBookings({ bookings }: { bookings: any[] }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-gray-500 text-sm">No recent bookings.</p>
      ) : (
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left font-medium text-gray-600 uppercase tracking-wider">Car</th>
              <th className="px-6 py-3 text-left font-medium text-gray-600 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left font-medium text-gray-600 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-3 text-left font-medium text-gray-600 uppercase tracking-wider">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.map((booking) => (
              <tr key={booking._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  {booking.car.make} {booking.car.model}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {booking.user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-semibold">
                  ${booking.totalPrice}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
