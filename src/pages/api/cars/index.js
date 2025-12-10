// /src/pages/api/cars/index.ts  (or index.js)

// DB & Auth imports
import { getDb } from "../../../lib/mongodb";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(req, res) {
  try {
    const db = await getDb(); // default 'car_booking' DB

    // 1) GET → PUBLIC (no login needed)
    if (req.method === "GET") {
      const cars = await db.collection("cars").find({}).toArray();
      return res.status(200).json({ data: cars });
    }

    // 2) POST (and other methods) → REQUIRE LOGIN
    const session = await getServerSession(req, res, authOptions);

    if (!session) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // OPTIONAL: future ma admin role use karvo hoy to
    // if (!session.user?.isAdmin) {
    //   return res.status(403).json({ message: "Forbidden" });
    // }

    if (req.method === "POST") {
      const { name, brand, pricePerDay, imageUrl, ...rest } = req.body || {};

      // 🛡️ Basic validation
      if (!name || !brand || typeof pricePerDay !== "number") {
        return res.status(400).json({ message: "Invalid car data" });
      }

      const carData = {
        name: String(name).slice(0, 100),
        brand: String(brand).slice(0, 50),
        pricePerDay,
        imageUrl: imageUrl ? String(imageUrl).slice(0, 300) : null,
        ...rest,
        createdAt: new Date(),
      };

      const result = await db.collection("cars").insertOne(carData);
      return res
        .status(201)
        .json({ message: "Car added", id: result.insertedId });
    }

    res.setHeader("Allow", ["GET", "POST"]);
    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("API Error (cars):", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

