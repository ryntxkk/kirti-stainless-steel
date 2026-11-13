// No caching of login sessions, forms, API responses or private content.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
  if(event.request.mode==="navigate"&&new URL(event.request.url).pathname.startsWith("/quick-post")){
    event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You are offline</title><body style="font:20px Arial;padding:30px;background:#e9ede5;color:#20312c"><h1>No connection.</h1><p>Please reconnect to the internet, then reopen Quick Post. Posts are never sent automatically.</p><a href="/quick-post">Try again</a></body></html>',{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})));
  }
});
