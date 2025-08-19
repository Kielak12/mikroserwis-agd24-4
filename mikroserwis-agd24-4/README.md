# Mikroserwis AGD24 – Strona statyczna

Prosty, szybki serwis statyczny zoptymalizowany pod SEO, gotowy do publikacji na Cloudflare Pages lub Netlify.

## Struktura
- `index.html` (home), `o-nas.html`, `oferta.html`, `cennik.html`, `opinie.html`, `blog.html`, `kontakt.html`, `admin.html`
- `css/main.css`, `js/main.js`
- `robots.txt`, `sitemap.xml`, `_headers`, `_redirects`, `favicon/*`, `img/og-image.png`

## Demo rezerwacji
Formularz w `kontakt.html` zapisuje dane do `localStorage`. Panel admina (`admin.html`) pokazuje zgłoszenia po zalogowaniu (login `123`, hasło `123`). Do produkcji podmień funkcję `saveBooking`/`getBookings` na API (np. Cloudflare Workers + D1 lub Supabase).

## Deploy – Cloudflare Pages
1. Zrób repo na GitHub z zawartością katalogu tego projektu.
2. W Cloudflare Pages: **Create a project → Connect to Git** → wybierz repo.
3. Build command: *(puste)*, Output directory: `/` (root).
4. Po deployu włącz **Custom domain**, ustaw rekord DNS i ciesz się stroną.

