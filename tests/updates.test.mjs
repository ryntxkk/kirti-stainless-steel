import test from "node:test";
import assert from "node:assert/strict";
import {visibleShopUpdates, recentUpdates, sortedUpdates, shortUpdateTitle, relativeUpdateTime, mergeUpdates} from "../src/lib/update-utils.ts";
import {facebookMedia, socialUrl} from "../src/lib/social.ts";
import {facebookPhotos} from "../src/lib/facebook-photos.ts";
const now=Date.parse("2026-11-20T12:00:00Z");
const post=(id,age,extra={})=>({_id:id,slug:id,title:id,publishedAt:new Date(now-age).toISOString(),...extra});
test("recent feed keeps exactly the newest three photos/videos, independent of input order",()=>{
 const photo={image:{url:"/photo.webp",alt:"Photo"}};
 const rows=[
  post("old",8000,photo),post("photo",2000,photo),
  post("video",1000,{mediaType:"video",link:"https://www.facebook.com/reel/135/"}),
  post("middle",3000,{link:"https://www.instagram.com/p/abc/"}),
  post("editorial",500),post("facebook-auto",250,{...photo,title:"Welcome to our newest followers"}),
 ];
 assert.deepEqual(recentUpdates(rows,now).map(p=>p._id),["video","photo","middle"]);assert.equal(rows[0]._id,"old");
});
test("24-hour boundary expires without deleting history; invalid and future dates are excluded",()=>{
 const rows=[post("expires",86400000),post("still-visible",86399999),post("future",-1),{...post("invalid",0),publishedAt:"bad"}]
  .map(row=>({...row,image:{url:"/photo.webp",alt:"Photo"}}));
 assert.deepEqual(recentUpdates(rows,now).map(p=>p._id),["still-visible"]);
 assert.equal(recentUpdates(rows,now+1).some(p=>p._id==="still-visible"),false);
 assert.equal(sortedUpdates(rows,now).some(p=>p._id==="expires"),true);
});
test("relative times and concise titles are readable without promotional hashtags",()=>{
 assert.equal(relativeUpdateTime(post("x",59000).publishedAt,now),"Just now");
 assert.equal(relativeUpdateTime(post("x",60000).publishedAt,now),"1 min ago");
 assert.equal(relativeUpdateTime(post("x",3600000).publishedAt,now),"1 hour ago");
 assert.equal(shortUpdateTitle("Glass stair railing 304 #viral #स्टील https://example.com"),"Glass stair railing 304");
 assert.equal(shortUpdateTitle("#viral #facebook"),"Latest from our shop");
 assert.ok(shortUpdateTitle("Long railing design ".repeat(20)).length<=80);
});
test("duplicate link shares merge into a single update",()=>{
 const a=post("a",1000,{link:"https://www.facebook.com/shop/posts/123?tracking=1"});
 const b=post("b",2000,{link:"https://m.facebook.com/shop/posts/123/?mibextid=abc"});
 a.publishedAt=new Date(Date.now()-1000).toISOString(); b.publishedAt=new Date(Date.now()-2000).toISOString();
 assert.equal(mergeUpdates([a],[b]).length,1);
});
test("Facebook videos/reels use a video player and photos retain post embeds",()=>{
 for(const url of ["https://www.facebook.com/shop/videos/123/","https://www.facebook.com/reel/123/","https://www.facebook.com/watch?v=123","https://www.facebook.com/video.php?v=123"]) {
  const social = socialUrl(url);
  assert.equal(social.isVideo, true);
  const embed = new URL(social.embed);
  assert.equal(embed.pathname, "/plugins/video.php");
  assert.equal(embed.searchParams.get("href"), "https://www.facebook.com/video.php?v=123");
  assert.equal(social.url, url);
 }
 assert.ok(socialUrl("https://www.facebook.com/shop/posts/123").embed.includes("plugins/post.php"));
 assert.equal(socialUrl("https://fb.watch/abc").embed,null);
});
test("shared reels and video links display a player or a direct video fallback",()=>{
 for (const url of ["https://fb.watch/abc","https://www.facebook.com/share/r/abc/","https://www.facebook.com/share/v/abc/"]) {
  const result=socialUrl(url);
  assert.equal(result.isVideo,true);
  assert.equal(result.embed,null);
  assert.equal(result.url,url);
 }
 assert.equal(socialUrl("https://www.facebook.com/share/p/abc/").isVideo,false);
 assert.equal(socialUrl("https://www.instagram.com/reels/Abc_123/").embed,"https://www.instagram.com/reel/Abc_123/embed/");
 assert.equal(socialUrl("https://www.instagram.com/reel/Abc_123/").isVideo,true);
 assert.equal(socialUrl("https://www.instagram.com/p/abc/").isVideo,false);
});
test("home, sign-in and redirect URLs cannot be published as updates",()=>{
 for (const url of ["https://facebook.com/","https://www.facebook.com/login.php?next=/","https://m.facebook.com/l.php?u=https://example.org"]) {
  assert.equal(socialUrl(url),null);
 }
 assert.equal(socialUrl("https://www.facebook.com/watch?v=345&mibextid=abc&access_token=example").url,"https://www.facebook.com/watch?v=345");
});

test("different query-based Facebook posts are retained while tracking duplicates merge",()=>{
 const links = [
  "https://www.facebook.com/watch/?v=123",
  "https://www.facebook.com/watch/?v=456",
  "https://www.facebook.com/permalink.php?story_fbid=111&id=99",
  "https://www.facebook.com/permalink.php?id=99&story_fbid=222",
  "https://www.facebook.com/photo?fbid=333",
  "https://www.facebook.com/photo?fbid=444",
 ];
 const rows=links.map((link,i)=>({...post(String(i),1000,{link}),publishedAt:new Date(Date.now()-1000-i).toISOString()}));
 const duplicate={...rows[2],_id:"duplicate",link:"https://www.facebook.com/permalink.php?id=99&story_fbid=111&utm_source=share#fragment"};
 assert.equal(mergeUpdates(rows,[duplicate]).length,6);
});

test("showcase excludes automated and untitled Facebook imports while keeping editorial posts",()=>{
 const media={image:{url:"/photo.webp",alt:"Railing"}};
 const rows=[post("facebook-a",1,{...media,title:"Latest from our shop"}),post("facebook-b",2,{...media,title:"Welcome newest followers"}),post("facebook-c",3,{...media,title:"Glass railing"}),post("editorial",4,{title:"Opening hours"})];
 assert.deepEqual(visibleShopUpdates(rows).map(u=>u._id),["facebook-c","editorial"]);
 assert.equal(rows.length,4);
});

test("Facebook media targets must be video permalinks, never guessed attachment IDs", () => {
  const original = "https://www.facebook.com/shop/posts/10";
  const video = "https://www.facebook.com/shop/videos/123/";
  const reel = "https://www.facebook.com/reel/456/";
  const targets = [
    null,
    { media_type: "photo", target: { id: "1", url: video } },
    { media_type: "video", target: { id: "2", url: "https://example.org/videos/2" } },
    { media_type: "video", target: { id: "3", url: "https://www.facebook.com/shop/posts/3" } },
    { media_type: "VIDEO", target: { id: "123", url: video + "?fbclid=share" } },
  ];
  assert.deepEqual(facebookMedia(original, targets), { url: video, isVideo: true });
  assert.deepEqual(facebookMedia(reel, targets), { url: reel, isVideo: true });
  assert.deepEqual(facebookMedia(original, targets.slice(0, 2)), { url: original, isVideo: false });
  assert.deepEqual(facebookMedia(original, targets.slice(0, 4)), { url: original, isVideo: true });
  assert.equal(new URL(socialUrl(original, true, true).embed).pathname, "/plugins/video.php");
  assert.equal(socialUrl("https://facebook.com/share/v/abc/", true, true).embed, null);
});

test("a recent manual share retains the original video preview without duplicate cards", () => {
  const livePost = (id, age, fields) => ({ ...post(id, age, fields), publishedAt: new Date(Date.now() - age).toISOString() });
  const manual = livePost("quick-share", 100, {
    title: "Latest from our shop", link: "https://m.facebook.com/watch/?v=123&t=45",
  });
  const video = livePost("facebook-reel", 200, {
    title: "Glass railing", link: "https://www.facebook.com/reel/123/",
    image: { url: "/photo.webp", alt: "Railing" }, mediaType: "video",
  });
  const older = livePost("duplicate", 300, { link: "https://facebook.com/shop/videos/123/" });
  const photo = livePost("photo", 400, { link: "https://facebook.com/photo.php?fbid=123" });
  const photoShare = livePost("photo-copy", 500, { link: "https://facebook.com/photo/?fbid=123&set=abc" });
  const result = mergeUpdates([video], [manual, older, photo, photoShare]);
  assert.deepEqual(result.map(item => item.slug), ["quick-share", "photo"]);
  assert.equal(result[0].title, video.title);
  assert.equal(result[0].mediaType, "video");
  assert.deepEqual(result[0].image, video.image);
  assert.equal(manual.image, undefined);
});

test("unusable or automated imports cannot suppress a usable share or reorder the feed", () => {
  const link = "https://www.facebook.com/shop/posts/15";
  const hidden = post("facebook-untitled", 100, { title: "🔥 #viral", link, image: { url: "/photo.webp" } });
  const other = post("separate", 200, { title: "Other post" });
  const share = post("quick-public", 300, { link, title: "Custom gate" });
  for (const [i, row] of [hidden, other, share].entries()) row.publishedAt = new Date(Date.now() - 1000 * (i + 1)).toISOString();
  assert.deepEqual(visibleShopUpdates(mergeUpdates([hidden], [share, other])).map(u => u.slug),
    ["separate", "quick-public"]);
  assert.equal(visibleShopUpdates([hidden]).length, 0);
  assert.equal(recentUpdates([post("unplayable", 0, { mediaType: "video" })], now).length, 0);
});

const photoSrc = n => "https://scontent.fbcdn.net/" + n + ".jpg";
const attachment = (src, type = "photo") => ({ type, media_type: "photo", media: { image: { src } } });
const collection = data => [{ media_type: "album", type: "added_photos", subattachments: { data } }];

test("Facebook album keeps one real cover, distinct photos in order and at most ten slides", () => {
  const photos = [1, 2, 3].map(i => attachment(photoSrc(i)));
  const match = photoSrc(2) + "?size=large";
  const grouped = facebookPhotos("Glass railing", match, collection([...photos, attachment(photoSrc(1) + "?t=1")]), false);
  assert.deepEqual(grouped.album.map(p => p.url), [match, photoSrc(1), photoSrc(3)]);
  assert.deepEqual(grouped.image, grouped.album[0]);
  const collage = facebookPhotos("Glass railing", photoSrc(90), collection(photos), false);
  assert.deepEqual(collage.album.map(p => p.url), [1, 2, 3].map(photoSrc));
  const large = facebookPhotos("Glass railing", null, collection(Array.from({ length: 15 }, (_, i) => attachment(photoSrc(i)))), false);
  assert.equal(large.album.length, 10);
  assert.ok(large.album.every(p => p.alt));
});

test("Facebook photo fallback uses real media and rejects profile images, link previews and video posters", () => {
  const single = { image: { url: photoSrc(1), alt: "Gate" } };
  assert.deepEqual(facebookPhotos("Gate", null, [attachment(photoSrc(1))], false), single);
  assert.deepEqual(facebookPhotos("Gate", photoSrc(1), [], false), single);
  const video = { ...attachment(photoSrc(2)), media_type: "video", type: "video_inline" };
  const mixed = [null, video, attachment(photoSrc(3), "profile_media"), attachment(photoSrc(4), "share"),
    ...["https://external-x.fbcdn.net/ad.jpg", "https://scontent.fbcdn.net/v/t51.2885-19/avatar.jpg",
      "https://scontent.fbcdn.net.example.org/ad.jpg", "http://scontent.fbcdn.net/a.jpg",
      "https://scontent.fbcdn.net:9000/a.jpg", photoSrc(7) + "?access_token=example"].map(url => attachment(url))];
  assert.deepEqual(facebookPhotos("Gate", photoSrc(2), collection([...mixed, attachment(photoSrc(1))]), false), single);
  assert.deepEqual(facebookPhotos("Gate", photoSrc(2), collection(mixed), false), {});
  assert.deepEqual(facebookPhotos("Gate", null, [video, ...collection([attachment(photoSrc(1)), attachment(photoSrc(3))])], true),
    { image: { url: photoSrc(2), alt: "Gate" } });
});

test("one manual share and its imported album produce one card with the original slides", () => {
  const link = "https://www.facebook.com/shop/posts/17";
  const album = facebookPhotos("Gate", null, collection([1, 2].map(i => attachment(photoSrc(i)))), false);
  const publishedAt = new Date(Date.now() - 3000).toISOString();
  const auto = { ...post("facebook-17", 0, { link, ...album }), publishedAt };
  const manual = { ...post("manual", 0, { link }), publishedAt: new Date(Date.now() - 1000).toISOString() };
  const merged = mergeUpdates([manual], [auto]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].slug, "manual");
  assert.deepEqual(merged[0].album, album.album);
  assert.deepEqual(merged[0].image, album.album[0]);
});
