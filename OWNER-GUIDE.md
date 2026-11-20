# Aap aur Papa website kaise use karenge

## Papa: daily update
1. Facebook/Instagram par public post karein.
2. **Share → Copy link**.
3. Phone home screen par **Kirti Post** kholein.
4. Pehli baar PIN daalein. Baad mein up to 90 days yaad rahega.
5. Link paste karein → chahein to caption likhein → **Post update**.
6. Success message aayega. Website refresh karein; content cache ko up to 60 seconds lag sakte hain.
Same link dobara bhejne par duplicate nahi banega. Private posts embeds mein nahi dikh sakte; original link available rahega.

## Aap: product add karein
1. Website ka **/studio** page kholein → Sanity login.
2. **Products → Create new**.
3. **Title**, **URL name → Generate**, **Category / sub-category**, **Description** bharein.
4. **Product photos → Add item → Upload**. Har image ka short description (alt text) zaroor likhein.
5. **Specifications → Add item**: Size/Grade/Finish aur unki values.
6. Optional YouTube/Facebook/Instagram video URL paste karein.
7. Home par dikhana hai to **Feature on Home** ON.
8. **Publish**. 60 seconds baad website refresh karein.
Koi price field nahi hai. Quote WhatsApp/form se hoga.

## Nayi category
**Categories → Create new → Title → Generate URL name → Parent category (ya main category ke liye blank) → unique introduction → optional photo → Publish**.
Menu aur pages automatically update honge. Kisi category ko usi ke child ke neeche mat move karein; validation cycle ko rokta hai.

## Shop details
**Shop Settings** mein phone, WhatsApp country code ke saath, email, socials aur Google links save karein. **Show shop address, map and hours** ON hone aur fields filled hone par hi details dikhenge. **Publish** zaroor dabayein.

## Gallery / FAQ / text update
- **Our Work / Gallery → Create new → real project photo + alt + title → Publish**.
- **FAQs → Create new → question + answer → Publish**.
- **Shop Updates → Create new** se text-only ya photo update bhi add kar sakte hain.
- Photo ko compress/crop karke upload karein. Large videos host na karein; social/YouTube link use karein.

## Kuch gadbad ho
Error ka text bata dein, secret/API token/PIN ka screenshot ya chat message mat bhejein. Password, OTP aur PIN private rakhein.

## Photos and Recent Updates (20 November 2026)
The supplied shop photos and reference designs are installed locally. Admin category photos take precedence over local examples. Product records still need publishing in Sanity; no fabricated products were seeded.

Home shows only the newest three available posts younger than 24 hours. Older Sanity posts remain in Updates. Quick Post records the website-sharing time; enter the original post date in Studio if needed. Caption text is shortened without hashtags for the heading; an empty caption uses a generic shop title.

Optional automatic Facebook reading is prepared but not connected. Use a Meta app and Page access token with pages_read_engagement for the business Page, following https://developers.facebook.com/documentation/pages-api/posts . Put FACEBOOK_PAGE_ID and FACEBOOK_PAGE_ACCESS_TOKEN only in .env.local / Netlify environment settings. Never share the token in chat. FACEBOOK_GRAPH_API_VERSION defaults to v27.0 and is configurable. Token expiry, Page permissions and API availability must be tested before launch. This read-only adapter displays the latest 100 available posts; use Sanity for permanent history. It does not post to Facebook.

Without email setup, the enquiry form prepares a WhatsApp message. The customer opens WhatsApp and presses Send. With Web3Forms configured, email is sent first and a separate WhatsApp link is offered; it cannot send a WhatsApp message silently.

The Gallery now includes small 15-second local previews because YouTube embedded playback was unavailable during testing. Tap Play preview, then use the speaker button for original sound. No clip downloads until tapped. The full YouTube link remains below each clip.
