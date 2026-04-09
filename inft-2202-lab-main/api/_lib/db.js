import mongoose from "mongoose";

const globalForMongoose = globalThis;

if (!globalForMongoose.__mongooseCache) {
  globalForMongoose.__mongooseCache = {
    connection: null,
    promise: null,
  };
}

const cache = globalForMongoose.__mongooseCache;

export async function connectToDatabase() {
  if (cache.connection) {
    return cache.connection;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(process.env.MONGODB_URI, {
      bufferCommands: false,
    });
  }

  cache.connection = await cache.promise;
  return cache.connection;
}
