import { NextResponse } from "next/server";
import { listUsers, createUser } from "@/lib/controllers/userController";

export async function GET() {
  try {
    const users = await listUsers();
    return NextResponse.json(users);
  } catch (err) {
    return NextResponse.json({ error: err.message, fields: err.fields }, { status: err.status || 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const user = await createUser(body);
    return NextResponse.json(user, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message, fields: err.fields }, { status: err.status || 500 });
  }
}