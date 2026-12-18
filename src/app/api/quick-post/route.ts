import { shortUpdateTitle } from "@/lib/update-utils";
import { createHash } from "node:crypto";
import {
  isAuthenticated,
  rateLimit,
  readBody,
  reply,
  sameOrigin,
} from "@/lib/quick-post";
import { socialUrl } from "@/lib/social";
import { revalidatePath } from "next/cache";
export const runtime = "nodejs";
export async function POST(req: Request) {
  if (!sameOrigin(req))
    return reply("Please reopen Quick Post and try again.", 403);
  if (!(await isAuthenticated())) return reply("Please sign in again.", 401);
  let body: Record<string, unknown>;
  try {
    body = await readBody(req);
  } catch {
    return reply("Please paste a valid post link.", 400);
  }
  if (
    typeof body.link !== "string" ||
    body.link.length > 2048 ||
    (body.caption !== undefined &&
      (typeof body.caption !== "string" || body.caption.length > 1000))
  )
    return reply(
      "Please use a valid link and a caption under 1,000 characters.",
      400,
    );
  const social = socialUrl(body.link.trim());
  if (!social)
    return reply(
      "Use a Facebook or Instagram link starting with https://.",
      400,
    );
  try {
    if (!(await rateLimit(req, "post")))
      return reply(
        "You have shared many updates. Please try again in an hour.",
        429,
      );
    const project = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      token = process.env.SANITY_WRITE_TOKEN;
    if (!project || !token)
      return reply(
        "Posting is not connected yet. Please ask the site owner to finish setup.",
        503,
      );
    const id =
      "quick-" +
      createHash("sha256").update(social.url).digest("hex").slice(0, 32);
    const caption = body.caption?.trim() ?? "";
    const document = {
      _id: id,
      _type: "update",
      title: shortUpdateTitle(caption),
      slug: { _type: "slug", current: id },
      caption,
      link: social.url,
      publishedAt: new Date().toISOString(),
    };
    const res = await fetch(
      `https://${project}.api.sanity.io/v2026-01-01/data/mutate/${dataset}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ mutations: [{ createIfNotExists: document }] }),
        cache: "no-store",
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!res.ok) throw Error();
    revalidatePath("/");
    revalidatePath("/updates");
    revalidatePath("/api/updates");
    revalidatePath("/sitemap.xml");
    revalidatePath("/updates/" + id);
    return reply(
      "Posted! Your update is on its way to the website. An already-shared link is kept only once.",
      200,
      { url: "/updates/" + id },
    );
  } catch {
    return reply(
      "We could not post right now. Your link is still here — please try again.",
      503,
    );
  }
}
