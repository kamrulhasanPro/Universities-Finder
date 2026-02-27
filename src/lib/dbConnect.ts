import dns from "node:dns/promises";

  dns.setServers(["8.8.8.8", "1.1.1.1"]);


import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MongoDB URI environment variable (MONGODB_URI) is not set.");
}

// create client once and reuse across calls
let client: MongoClient | null = null;

export const dbConnect = async (collectionName: string) => {
  try {
    if (!client) {
      client = new MongoClient(uri);
      await client.connect();
    }
    return client.db("universitiesFinderDB").collection(collectionName);
  } catch (err) {
    // rethrow with additional context to simplify debugging
    console.error("Failed to connect to MongoDB", err);
    throw err;
  }
};
