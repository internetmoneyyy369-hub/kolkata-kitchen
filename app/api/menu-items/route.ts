import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { menuItemSchema } from "@/lib/validations";

export async function GET() {
  const menuItems = await db.menuItem.findMany({
    orderBy: { createdAt: "desc" }
  });

  return NextResponse.json({ data: menuItems });
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = menuItemSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const created = await db.menuItem.create({ data: parsed.data });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
