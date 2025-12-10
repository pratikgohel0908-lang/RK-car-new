import type { NextApiRequest, NextApiResponse } from "next";
import { getDb } from "@/lib/mongodb";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const email = req.query.email as string;
  if (!email) return res.status(400).json({ message: "Email is required" });

  try {
    const db = await getDb();
    const usersCollection = db.collection("users");
    const bookingsCollection = db.collection("bookings");

    const user = await usersCollection.findOne({ email }, { projection: { password: 0 } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const bookings = await bookingsCollection.find({ userEmail: email }).toArray();

    res.status(200).json({ user, bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}
