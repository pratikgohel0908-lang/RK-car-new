import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';

export default async function handler(req, res) {
  const { id } = req.query;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid ID' });
  }

  const db = await getDb();
  const cars = db.collection('cars');

  switch (req.method) {
    case 'GET':
      const car = await cars.findOne({ _id: new ObjectId(id) });
      if (!car) return res.status(404).json({ message: 'Car not found' });
      res.status(200).json(car);
      break;

    case 'PUT':
      const updatedCar = req.body;
      await cars.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedCar }
      );
      res.status(200).json({ message: 'Car updated' });
      break;

    default:
      res.setHeader('Allow', ['GET', 'PUT']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
