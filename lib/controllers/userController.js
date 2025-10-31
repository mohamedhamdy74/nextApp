import connectMongoose from "../mongoose.js";
import User from "../../models/User.js";

function errorWithStatus(message, status = 500, fields) {
  const err = new Error(message);
  err.status = status;
  if (fields) err.fields = fields;
  throw err;
}

// Export internals so tests can replace them.
export const __internal = {
  connectMongoose,
  User,
};

export async function listUsers() {
  await __internal.connectMongoose();
  const users = await __internal.User.find().sort({ createdAt: -1 }).lean();
  return users;
}

export async function createUser(body) {
  await __internal.connectMongoose();
  const { name, email, role } = body || {};
  const fields = {};
  if (!name) fields.name = "الاسم مطلوب";
  if (!email) fields.email = "البريد الإلكتروني مطلوب";
  if (fields.name || fields.email) {
    return errorWithStatus("Name and email are required", 400, fields);
  }

  const exists = await __internal.User.findOne({ email });
  if (exists) {
    return errorWithStatus("User with this email already exists", 409, { email: "هذا البريد مستخدم بالفعل" });
  }
  const user = await __internal.User.create({ name, email, role });
  return user;
}

export async function getUser(id) {
  await __internal.connectMongoose();
  const user = await __internal.User.findById(id).lean();
  if (!user) return errorWithStatus("User not found", 404);
  return user;
}

export async function updateUser(id, body) {
  await __internal.connectMongoose();
  const { name, email, role } = body || {};
  const fields = {};
  if (!name) fields.name = "الاسم مطلوب";
  if (!email) fields.email = "البريد الإلكتروني مطلوب";
  if (fields.name || fields.email) {
    return errorWithStatus("Name and email are required", 400, fields);
  }

  const user = await __internal.User.findByIdAndUpdate(id, { name, email, role }, { new: true, runValidators: true }).lean();
  if (!user) return errorWithStatus("User not found", 404);
  return user;
}

export async function deleteUser(id) {
  await __internal.connectMongoose();
  const user = await __internal.User.findByIdAndDelete(id).lean();
  if (!user) return errorWithStatus("User not found", 404);
  return { success: true };
}
