import { cookieName, reply, sameOrigin } from "@/lib/quick-post";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply("Please reopen Quick Post.", 403);
  const response = reply("Signed out.");
  response.cookies.set(cookieName, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV !== "development",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
