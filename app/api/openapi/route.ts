import { NextResponse } from "next/server";
import { openApiDocument } from "@/lib/swagger/registry";

export async function GET() {
  return NextResponse.json(openApiDocument);
}
