import { MongoClient, type Db } from 'mongodb';

const DEFAULT_DB_NAME = 'aitemad_marriage';

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (globalThis._mongoClientPromise) {
    return globalThis._mongoClientPromise;
  }

  const client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
  });

  const promise = client.connect();
  globalThis._mongoClientPromise = promise;
  return promise;
}

export async function getMongoDb(): Promise<Db> {
  const client = await getClientPromise();
  const dbName = process.env.MONGODB_DB?.trim() || DEFAULT_DB_NAME;
  return client.db(dbName);
}
