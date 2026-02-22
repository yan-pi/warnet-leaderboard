import { NextResponse } from "next/server";

const UPSTREAM_URL = "http://146.190.187.242/leaderboard/api/node-data";

export async function GET() {
  const res = await fetch(UPSTREAM_URL, { cache: "no-store" });

  if (!res.ok) {
    return NextResponse.json(
      { error: `Upstream API error: ${res.status}` },
      { status: res.status },
    );
  }

  const data: unknown = await res.json();
  return NextResponse.json(data);
}
