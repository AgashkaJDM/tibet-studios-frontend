# Tibet Studios — frontend (Vue 3 + Tailwind)

```sh
npm install
cp .env.example .env     # optional
npm run dev              # http://localhost:5173  (proxies /api to Laravel on :8000)
npm run build            # production build in dist/
```

## Where to change things
* Name, logo, phone, email, social links: `src/config/site.js` (put your logo in `public/`, e.g. `public/logo.png`, and set `logo: '/logo.png'`).
* Texts in 3 languages: `src/i18n/tk.js`, `ru.js`, `en.js` (address and working hours are in `contacts.*`).
* Home page banner: managed in the admin panel (Banners). The placeholder picture is `public/images/banner.jpg` (1920x840): replace the file, or upload your photo in the admin panel.
* The three glass cards under the banner: texts in `src/i18n/*.js` -> `features`, icons in `src/components/home/GlassFeatures.vue`.
* Demo photos: `public/images/` (products, categories, banner.jpg). They are generated mockups — replace the files with the same names, or upload real photos in the admin panel.
* Colors/fonts: `src/style.css` (`@theme`).
* Production: if the API is on another domain set `VITE_API_URL`; otherwise serve `/api` from the same domain.

## About, statistics
* "About us" texts: `src/i18n/*.js` (`about`).
* Statistics: set `VITE_GA_ID` (Google Analytics) and/or `VITE_YM_ID` (Yandex Metrica) in `.env` before `npm run build`. If you use them in the EU, you may need a cookie notice.
