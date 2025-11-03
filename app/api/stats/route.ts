import { NextResponse } from "next/server";
import { getStats } from "@/lib/services/stats";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = await getStats();

    if (!stats) {
      return NextResponse.json(
        { error: "No statistics available yet" },
        { status: 404 }
      );
    }

    return NextResponse.json(stats);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch statistics" },
      { status: 500 }
    );
  }
}
