import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { menuItemSchema } from "@/lib/validations";

interface Context {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const json = await request.json();
    const parsed = menuItemSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payload", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const updated = await db.menuItem.update({
      where: { id },
      data: parsed.data
    });

    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update menu item" }, { status: 500 });
  }
}

export async function DELETE(_: Request, context: Context) {
  try {
    const { id } = await context.params;
    await db.menuItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete menu item" }, { status: 500 });
  }
}
