import { getDb } from '../../../lib/mongodb';
import type { NextApiRequest, NextApiResponse } from 'next';
import { ObjectId } from 'mongodb';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
      console.log('Incoming body:', req.body); // 👈 ADD THIS
  
      try {
        const db = await getDb();
        const collection = db.collection('bookings');
  
        const result = await collection.insertOne(req.body);
        res.status(201).json({ success: true, data: result });
      } catch (error) {
        console.error('Error inserting booking:', error);
        res.status(500).json({ success: false, error: 'Database error' });
      }
    } else if (req.method === 'GET') {
      try {
        const db = await getDb();
        const collection = db.collection('bookings');
        const bookingsRaw = await collection.find({}).sort({ _id: -1 }).toArray();
        const bookings = bookingsRaw.map((b: any) => ({ ...b, _id: b._id?.toString?.() || String(b._id) }));
        res.status(200).json({ success: true, data: bookings });
      } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ success: false, error: 'Database error' });
      }
    } else if (req.method === 'PATCH') {
      try {
        const { id, status } = req.body as { id?: string; status?: string };
        if (!id || !status) {
          return res.status(400).json({ success: false, error: 'id and status are required' });
        }
        const db = await getDb();
        const collection = db.collection('bookings');
        const result = await collection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { status, updatedAt: new Date().toISOString() } }
        );
        if (result.matchedCount === 0) {
          return res.status(404).json({ success: false, error: 'Booking not found' });
        }
        res.status(200).json({ success: true });
      } catch (error) {
        console.error('Error updating booking:', error);
        res.status(500).json({ success: false, error: 'Database error' });
      }
    } else {
      res.status(405).json({ message: 'Method not allowed' });
    }
  }
  
