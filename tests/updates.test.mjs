import test from "node:test";
import assert from "node:assert/strict";
import {visibleShopUpdates, recentUpdates, sortedUpdates, shortUpdateTitle, relativeUpdateTime, mergeUpdates} from "../src/lib/update-utils.ts";
import {socialUrl} from "../src/lib/social.ts";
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
