import dbConnect from '@/lib/dbConnect';
import Car from '@/models/Car';

export default async function handler(req, res) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const car = await Car.findById(id);
      if (!car) return res.status(404).json({ success: false });
      res.status(200).json({ success: true, data: car });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  if (req.method === 'PUT') {
    try {
      const car = await Car.findByIdAndUpdate(id, req.body, { new: true });
      if (!car) return res.status(404).json({ success: false });
      res.status(200).json({ success: true, data: car });
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
  }

  if (req.method === 'DELETE') {
    try {
      await Car.findByIdAndDelete(id);
      res.status(204).end();
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
  }
}
