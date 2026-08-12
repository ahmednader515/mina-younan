import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ codeId: string }> }
) {
  try {
    const { userId, user } = await auth();
    const { codeId } = await params;

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    if (user?.role !== "TEACHER") {
      return new NextResponse("Forbidden", { status: 403 });
    }

    const existing = await db.purchaseCode.findFirst({
      where: {
        id: codeId,
        createdBy: userId,
      },
    });

    if (!existing) {
      return new NextResponse("Code not found", { status: 404 });
    }

    await db.purchaseCode.delete({
      where: { id: codeId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[TEACHER_CODES_DELETE]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
