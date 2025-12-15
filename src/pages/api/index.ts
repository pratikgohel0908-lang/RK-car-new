import { clientPromise } from '@/lib/mongodb';

import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const client = await clientPromise;
    const db = client.db('car_booking');

    if (req.method === 'GET') {
      const cars = await db.collection('cars').find({}).toArray();
      return res.status(200).json({ success: true, data: cars });
    }

    if (req.method === 'POST') {
      const newCar = req.body;
      const result = await db.collection('cars').insertOne(newCar);
      return res.status(201).json({ success: true, data: { _id: result.insertedId, ...newCar } });
    }

    return res.status(405).json({ success: false, error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: (err as Error).message });
  }
}
