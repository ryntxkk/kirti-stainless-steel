import type { Update } from "./types";

type Attachment = {
  media_type?: string;
  type?: string;
  media?: { image?: { src?: unknown } };
  subattachments?: { data?: unknown };
};

function rows(value: unknown): Attachment[] {
  return Array.isArray(value) ? value.filter(row => row && typeof row === "object") : [];
}

function photoUrl(value: unknown) {
  if (typeof value !== "string" || !URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol !== "https:" || !url.hostname.endsWith(".fbcdn.net") ||
    url.port || url.username || url.password || url.pathname === "/" ||
    [...url.searchParams.keys()].some(key => key.toLowerCase() === "access_token")) return;
  // Facebook can also serve unrelated link previews and avatars on this CDN.
  if (/^external[.-]/i.test(url.hostname) || /\/t\d+\.\d+-(?:1|19)\//.test(url.pathname)) return;
  return url;
}

function kind(item: Attachment) {
  const tags = [item.media_type, item.type].filter(v => typeof v === "string").join(" ");
  if (/profile|cover|avatar|external|share|link/i.test(tags)) return "preview";
  if (/video|reel/i.test(tags)) return "video";
  if (/album|added_photos/i.test(tags)) return "album";
  if (/photo|image/i.test(tags)) return "photo";
  return "other";
}

// A full_picture and one lower-resolution variant are still a single photo.
// Only actual photo attachments count towards the size of a gallery.
export function facebookPhotos(
  title: string, fullPicture: unknown, attachments: unknown, isVideo: boolean,
): Pick<Update, "image" | "album"> {
  const parents = rows(attachments);
  const cover = photoUrl(fullPicture);
  if (isVideo) {
    const poster = cover ?? photoUrl(parents.find(item => kind(item) === "video")?.media?.image?.src);
    return poster ? { image: { url: poster.href, alt: title } } : {};
  }

  const photos = new Map<string, URL>();
  let canUseCover = true;
  function collect(item: Attachment) {
    if (kind(item) !== "photo") {
      // In a mixed collection the cover might be a video thumbnail.
      canUseCover = false;
      return;
    }
    const url = photoUrl(item.media?.image?.src);
    if (url && !photos.has(url.pathname)) photos.set(url.pathname, url);
  }
  for (const parent of parents) {
    const type = kind(parent);
    if (type === "preview" || type === "video") {
      canUseCover = false;
      continue;
    }
    const children = rows(parent.subattachments?.data);
    if (children.length) children.forEach(collect);
    else if (type === "album") {
      const url = photoUrl(parent.media?.image?.src);
      if (url) photos.set(url.pathname, url);
    } else collect(parent);
  }
  // full_picture can be a collage or a different rendition of one member.
  // Never turn N real photos into N+1 slides by adding a synthetic cover.
  const first = canUseCover && cover && (!photos.size || photos.has(cover.pathname))
    ? cover : photos.values().next().value;
  if (!first) return {};
  const image = { url: first.href, alt: title };
  if (photos.size < 2) return { image };
  photos.delete(first.pathname);
  const album = [image, ...[...photos.values()].slice(0, 9).map((url, i) => ({
    url: url.href, alt: title + " — photo " + (i + 2),
  }))];
  return { image, album };
}
