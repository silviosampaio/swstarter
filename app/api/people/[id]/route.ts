import { NextRequest, NextResponse } from "next/server";
import { getPersonById } from "@/lib/external/swapi";
import { IdParamSchema } from "@/lib/schemas/api";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Validate path parameters with Zod
  const validation = IdParamSchema.safeParse(params);

  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.issues[0].message },
      { status: 400 }
    );
  }

  const { id } = validation.data;

  try {
    const person = await getPersonById(id);
    return NextResponse.json({ person });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch person" },
      { status: 500 }
    );
  }
}
