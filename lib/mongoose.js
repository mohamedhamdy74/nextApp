import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI ;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

/**
 * Global is used here to maintain a cached connection across hot reloads in development.
 * This prevents connections growing exponentially during API route re-execution.
 */
let cached = (global)._mongoose || {
  conn: null,
  promise: null,
};

if (!cached.promise) {
  const opts = {
    // useNewUrlParser and useUnifiedTopology are defaults in mongoose v6+
  };

  cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => mongoose);
  (global)._mongoose = cached;
}

export default async function connectMongoose() {
  if (cached.conn) {
    return cached.conn;
  }
  cached.conn = await cached.promise;
  return cached.conn;
}