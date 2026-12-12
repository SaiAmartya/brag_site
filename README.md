# Personal Portfolio

Sai Amartya’s site features a daylight cloudscape, interactive Three.js models and four stories about engineering at Aside, running Shopify stores, building student ventures and representing Canada at FBLA.

## 🚀 Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** CSS and Tailwind, with local fonts via Fontsource
- **Content** lives in the public components and `app/content/site.ts`
- **Database:** Supabase (PostgreSQL), used by the optional admin CMS only
- **Deployment:** Vercel

## 📂 Project Structure
- **/app**: Core Next.js routing, layouts, and server actions.
- **/app/content/site.ts**: Profile links, photographs and timeline entries.
- **/app/components**: Public sections. Edit the introduction in `Hero.tsx`, the main stories in `Stories.tsx` and `Ventures.tsx`, the codec comparison in `Benchmarks.tsx` and the biography in `About.tsx`.
- **/app/components/robot**: Three.js model, lighting, rendering and pointer/keyboard controls. The WebP poster in `public/robot.webp` covers initial load and devices without WebGL 2.
- **/app/admin**: Authenticated CMS over the legacy Supabase tables.
- **/supabase**: Supabase DB schemas, migrations, and local testing configurations.

## 🧱 Local Development

1. **Clone the repo:**
   ```bash
   git clone https://github.com/SaiAmartya/brag_site.git
   cd brag_site
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Optional: set up Supabase variables.**
   The public page needs none of these. They are only required for `/login` and
   `/admin`. Create a `.env.local` file with your keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your_supabase_publishable_key
   ```

4. **Run the local server:**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to interact with the frontend.

## Interaction and maintenance

- Click or drag the robot, or use Enter and the arrow keys. Its idle animation pauses offscreen. The sky and character respect reduced motion.
- Click the floating delivery to see the panda lamp, or use Enter or Space. The 3D models live under `app/components/parcel/`. The two WebP fallback renders in `public/` work without WebGL.
- The daylight parallax in `Atmosphere.tsx` adjusts layers around visible elements marked with `data-parallax`. Reduced motion disables automatic movement.
- [Aside](https://aside.com/) provided the public app icon and pointer artwork. The [Shopify brand page](https://www.shopify.com/brand-assets) provided its full-colour logo. The [TidalTasks homepage](https://tidaltasks.app/) is the source of Kai and the product screenshot. The High Agency image is the site's original launch screenshot.
- The timeline uses native details elements. The public site renders without Supabase. The legacy admin panel edits separate historical data.
- Run `npm run lint`, `./node_modules/.bin/tsc --noEmit` and `npm run build`. Check the story shortcuts, photo gallery, parcel reveal, focus handling and page width on desktop and mobile.
