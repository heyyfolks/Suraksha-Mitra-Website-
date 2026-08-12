# Suraksha Mitra Insurance Services — Website

Yeh aapki poori website hai — **free hosting**, aur owner (Manoj Kumar Srivastav) khud bina coding kiye sab text, phone number, services, testimonials, FAQ, offers waghera edit kar sakte hain, ek simple Editor Dashboard se.

---

## 📁 Files kya kya hain

```
index.html        → Homepage
privacy.html       → Privacy Policy
terms.html          → Terms & Conditions
disclaimer.html     → Disclaimer
content.json        → SAARA TEXT/CONTENT yahin store hota hai (Editor isi ko update karta hai)
css/style.css        → Design (isse touch mat karo)
js/main.js, js/legal.js → Website logic (isse touch mat karo)
admin/               → EDITOR DASHBOARD (yahan se sab kuch edit hoga)
robots.txt, sitemap.xml → SEO files
```

**Aapko sirf `content.json` ke andar ka text edit karna hai — aur woh bhi Editor Dashboard se, seedha JSON kholne ki zaroorat nahi.**

---

## 🚀 PART 1 — Website ko FREE mein Live karna (GitHub Pages)

### Step 1: GitHub account banao
1. https://github.com/signup par jao
2. Email, password, username daalo (username yaad rakhna — isse "GitHub Username" bolte hain)
3. Free account ban jayega

### Step 2: Naya Repository (folder) banao
1. Login karke top-right "+" → **New repository**
2. Repository name: `suraksha-mitra-website` (ya jo naam pasand ho, no spaces)
3. **Public** select karo
4. "Create repository" dabao

### Step 3: Website files upload karo
1. Naye repository page par "**uploading an existing file**" link dabao
2. Is poore folder (jo aapko diya gaya hai) ke SAARE files aur folders (index.html, css, js, admin, content.json, sab kuch) drag-drop karke upload karo
3. Neeche "Commit changes" hara button dabao

### Step 4: GitHub Pages ON karo
1. Repository ke andar **Settings** tab kholo
2. Left side mein **Pages** click karo
3. "Branch" mein **main** select karo, folder `/ (root)` rakho, **Save** dabao
4. 1-2 minute wait karo, phir upar ek link milegi jaisे:
   `https://yourusername.github.io/suraksha-mitra-website/`
5. **Yahi aapki live website link hai** — yeh kisi ko bhi bhejo, laptop ya phone dono mein sahi dikhegi.

> 💡 Free custom-looking domain chahiye? Aap free mein `.is-a.dev` jaise domain le sakte ho, ya ₹500-800/year mein `.in`/`.com` domain kharid kar GitHub Pages se jod sakte ho (Settings → Pages → Custom domain). GitHub Pages ka link khud bhi professional dikhta hai aur poori tarah free hai.

---

## 🔑 PART 2 — Editor Dashboard Connect Karna (sirf ek baar)

Editor Dashboard (`/admin`) seedha aapke GitHub repository mein content.json update karta hai — isliye ek "Personal Access Token" (jaise ek password) banana hoga, sirf ek baar.

### Step 1: Token banao
1. GitHub par login karke, top-right profile photo → **Settings**
2. Sab se neeche left mein **Developer settings**
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token (classic)**
4. Note: "Suraksha Mitra Editor" likho
5. Expiration: "No expiration" select karo (asaan rahega)
6. Scopes mein sirf **repo** checkbox tick karo (poora repo access)
7. Neeche **Generate token** dabao
8. Jo code dikhega (`ghp_xxxxxxxxxxxx`) — usse COPY karke kahin safe jagah (Notes app) save karo. Yeh dobara nahi dikhega.

### Step 2: Editor Dashboard kholo
1. Apni website link ke aage `/admin/` lagao, jaise:
   `https://yourusername.github.io/suraksha-mitra-website/admin/`
2. Pehli baar yeh "One-Time Setup" screen dikhayega
3. Fill karo:
   - **GitHub Username**: aapka username
   - **Repository Name**: `suraksha-mitra-website`
   - **Branch Name**: `main`
   - **Personal Access Token**: jo copy kiya tha
4. "Connect & Continue" dabao

Ab Editor Dashboard hamesha khulega us device par (phone/laptop) bina dobara setup kiye.

---

## ✏️ PART 3 — Website Edit Kaise Karein (Har Roz)

1. `/admin/` link kholo (isse bookmark/homescreen par save kar lo)
2. Jo bhi change karna hai — phone number, address, services, testimonials, FAQ, offers, banner text — seedha textbox mein type karo
3. Neeche **"💾 Save & Publish to Website"** button dabao
4. 20-30 second mein aapki live website automatically update ho jayegi — kisi ko dobara kuch upload nahi karna!

Naya service/testimonial/FAQ add karna ho → us section mein **"+ Add..."** button dabao.
Kisi cheez ko hatana ho → us card ke upar **"✕ Remove"** button dabao.

> ⚠️ Editor sirf text/content change karta hai. Design (colors, layout) change karne ke liye developer se hi baat karni hogi.

---

## 📱 WhatsApp aur Call Buttons

Yeh website automatically:
- **Floating WhatsApp button** — har page ke right-bottom corner mein
- **Sticky Call/WhatsApp bar** — mobile par neeche fixed
- **Callback Form** — jab koi apna number bhare, click karne par WhatsApp khulta hai aapke number par, unki details ke saath

Yeh sab number automatically Editor Dashboard mein diye gaye Phone/WhatsApp number se aata hai — sirf ek jagah se update karo, sab jagah change ho jayega.

---

## 🗺️ Google Maps Update Karna

1. Google Maps par apni shop/office location search karo
2. **Share** → **Embed a map** tab → "COPY HTML" button
3. Us HTML code ke andar se `src="..."` wala link nikaalo (bas link, poora HTML nahi)
4. Editor Dashboard → Business Information → "Google Maps Embed Link" mein paste karo → Save

---

## 🔒 Security Note

- Personal Access Token sirf aapke browser mein (us device par) save hota hai — kisi server par nahi jaata
- Naye device par editor khologe to setup dobara karna hoga
- Agar token kabhi leak ho jaye, GitHub Settings → Developer Settings → Tokens mein jaakar usse **Delete** kar sakte ho aur naya bana sakte ho

---

## ❓ Common Issues

| Problem | Solution |
|---|---|
| Website link "404" dikhata hai | Settings → Pages check karo, "main" branch selected hai aur 2 min wait karo |
| Editor "Could not load content.json" | Username/Repo name/Token dobara check karo Setup screen mein |
| Save karne par error | Token expire ho gaya ho sakta hai — naya token banao, Disconnect karke Setup dobara karo |
| Photo change karni hai | Editor mein Banner Photo URL field mein koi bhi image ka direct link (jo .jpg/.png se khatam ho) daal do |

---

Made with a premium, mobile-friendly, SEO-optimized structure — ready to generate leads from day one. All the best, Manoj ji! 🛡️
