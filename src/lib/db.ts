// @ts-ignore - allow runtime import of mongodb in environments without bundled types
import { MongoClient } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error("MONGO_URI environment variable is not set");
}

const client = new MongoClient(uri);

if (!global._mongoClientPromise) {
  global._mongoClientPromise = client.connect();
}

export async function connectDB() {
  const client = await global._mongoClientPromise;
  const dbName = process.env.MONGO_DB_NAME || "webmistri";
  const db = client.db(dbName);
  return { client, db };
}
