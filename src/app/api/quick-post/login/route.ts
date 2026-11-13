import { NextResponse } from "next/server";
import {
  authConfig,
  cookieName,
  rateLimit,
  readBody,
  reply,
  sameOrigin,
} from "@/lib/quick-post";
import { secureEqual, signSession, SESSION_SECONDS } from "@/lib/security";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return reply("Please reopen Quick Post and try again.", 403);
  const config = authConfig();
  if (!config)
    return reply(
      "Quick Post is not connected yet. Please ask the site owner to finish setup.",
      503,
    );
  try {
    if (!(await rateLimit(req, "login")))
      return reply("Too many attempts. Please wait 15 minutes.", 429);
    const body = await readBody(req);
    if (
      typeof body.pin !== "string" ||
      !/^\d{8,20}$/.test(body.pin) ||
      !secureEqual(body.pin, config.pin)
    )
      return reply("That PIN is not correct. Please try again.", 401);
    const response = NextResponse.json(
      { message: "You are signed in." },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.cookies.set(cookieName, signSession(config.secret, config.pin), {
      httpOnly: true,
      secure: process.env.NODE_ENV !== "development",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_SECONDS,
    });
    return response;
  } catch {
    return reply("Could not sign in right now. Please try again later.", 503);
  }
}
