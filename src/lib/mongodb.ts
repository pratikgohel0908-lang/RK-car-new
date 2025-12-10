import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

if (!uri) throw new Error("Missing MONGODB_URI in .env.local");

declare global {
  var _mongoClient: MongoClient | undefined;
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!globalThis._mongoClient) {
  client = new MongoClient(uri, options);
  globalThis._mongoClient = client;
  globalThis._mongoClientPromise = client.connect();
}

client = globalThis._mongoClient;
clientPromise = globalThis._mongoClientPromise!;

export async function getDb(dbName: string = "car_booking"): Promise<Db> {
  const client = await clientPromise;
  return client.db(dbName);
}

export { clientPromise };
