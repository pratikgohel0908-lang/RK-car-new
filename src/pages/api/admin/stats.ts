import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '../../../lib/mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const db = await getDb();

    const carsCollection = db.collection('cars');
    const bookingsCollection = db.collection('bookings');

    const [totalCars, availableCars, totalBookings, recentRaw] = await Promise.all([
      carsCollection.countDocuments({}),
      carsCollection.countDocuments({ available: true }),
      bookingsCollection.countDocuments({}),
      bookingsCollection.find({}).sort({ _id: -1 }).limit(5).toArray()
    ]);

    const recentBookings = recentRaw.map((b: any) => ({
      _id: b._id?.toString?.() || String(b._id),
      car: {
        make: b.carType || b.car?.make || '',
        model: b.car?.model || ''
      },
      user: {
        name: b.name || b.user?.name || '',
        email: b.email || b.user?.email || ''
      },
      startDate: b.pickupDate || b.startDate || null,
      endDate: b.returnDate || b.endDate || null,
      totalPrice: b.totalPrice ?? 0,
      status: b.status || 'pending',
      createdAt: b.createdAt || null
    }));

    return res.status(200).json({
      totalCars,
      availableCars,
      totalBookings,
      recentBookings
    });
  } catch (error) {
    console.error('Error building admin stats:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
