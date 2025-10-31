import { NextResponse } from "next/server";
import { getUser, updateUser, deleteUser } from "@/lib/controllers/userController";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const user = await getUser(id);
    return NextResponse.json(user);
  } catch (err) {
    return NextResponse.json({ error: err.message, fields: err.fields }, { status: err.status || 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const user = await updateUser(id, body);
    return NextResponse.json(user);
  } catch (err) {
    return NextResponse.json({ error: err.message, fields: err.fields }, { status: err.status || 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const res = await deleteUser(id);
    return NextResponse.json(res);
  } catch (err) {
    return NextResponse.json({ error: err.message, fields: err.fields }, { status: err.status || 500 });
  }
}