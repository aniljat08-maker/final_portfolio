# Freelance Web Developer Portfolio

Indian small businesses ko website services bechne ke liye single-page portfolio.
React 18, Vite, TypeScript, Tailwind v3, Framer Motion, Lucide.

## Local run
Node.js 18 ya usse naya chahiye.

    npm install
    npm run dev

Browser mein http://localhost:5173 kholein. Production check: `npm run build`.

## Customize: `src/data/siteConfig.ts`
| Field | Kya hai |
|---|---|
| `name` | Naam (navbar, title, WhatsApp messages) |
| `role` | Designation |
| `tagline` | Hero ka subheadline |
| `city` | Shehar, state |
| `phone` | 10 digit number, +91 ke bina |
| `whatsapp` | 91 + number, + ke bina |
| `email` | Email |
| `stats[]` | `label`, `value` |
| `services[]` | `icon` (rocket/store/box), `title`, `desc`, `features[]` |
| `projects[]` | `title`, `subtitle`, `description`, `tags[]`, `demoUrl`, `emoji`, `gradient` (Tailwind classes) |
| `process[]` | `step`, `title`, `desc` |
| `pricing[]` | `name`, `price`, `desc`, `features[]`, `highlight` |
| `testimonials[]` | `name`, `business`, `text`, `rating` (1–5); `[]` se section chhupta hai |
| `faqs[]` | `q`, `a` |
| `waMessages` | `general`, `starter`, `business`, `premium` |

Price badalne par `services`, `pricing` aur `waMessages` teeno update karein.
Meta description `index.html` mein hai.

## Live karne se pehle
- Asli phone, WhatsApp, email daalein
- Stats aur testimonials sirf asli rakhein
- `demoUrl` mein apne demo links daalein
- FAQ ke payment terms apne hisaab se badlein

## Vercel deploy
1. GitHub par nayi repo banayein aur code push karein:

       git init
       git add .
       git commit -m "portfolio"
       git branch -M main
       git remote add origin <repo-url>
       git push -u origin main

2. vercel.com par GitHub se login karein.
3. **Add New → Project** mein repo import karein.
4. Framework **Vite**, build command `npm run build`, output `dist`.
5. **Deploy** dabayein.

## Client ke liye personalized demo
Yeh project aapka portfolio hai; client ki apni business site ke liye alag demo template use karein.
Client ke naam wala pitch version chahiye to:
1. Nayi branch banayein: `git checkout -b demo-clientname`
2. `siteConfig.ts` mein `tagline`, `projects` aur `waMessages` client ke business ke hisaab se badlein
3. Branch push karein. Vercel uska alag preview URL banata hai, woh client ko bhejein.
4. Bhejne se pehle check karein ki link bina login ke khulta hai.
