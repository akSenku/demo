# TRIO — Men's Fashion Website

A responsive, single-page fashion storefront with a real menswear photo hero with subtle float animation, product catalogue, local demo admin panel, cart and WhatsApp order handoff.

## Run locally
This uses ES modules, so do not open `index.html` directly as a file. Start a local server:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Before publishing
1. Open `app.js`.
2. Replace `91XXXXXXXXXX` in `WHATSAPP_NUMBER` with the business WhatsApp number, including country code and digits only.
3. Review the sample products, prices and product image URLs in `DEFAULT_PRODUCTS`.
4. Replace the demo product images with the client's own product photos before taking real orders.
5. Change the demo PIN (`1234`) only if you are keeping the local demo panel. This admin is **not secure** and changes are stored only in the current browser's localStorage.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `trio-fashion`.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md`, and the `assets` folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for the Pages URL shown in Settings → Pages.

## Important production notes
- The admin panel is a front-end demo only. It has no server, real authentication, shared database, inventory sync or secure order management. Anyone can inspect the client-side code and demo PIN. Do not use it for private customer data or sensitive operations.
- Product updates made in the admin panel are stored only in that browser/device; they do not update the GitHub website for other visitors.
- WhatsApp ordering opens a prefilled message. It does not process payments or confirm stock.
- Google indexing is not instant or guaranteed. Add the deployed URL to Google Search Console and submit the sitemap after publishing. A custom domain and verified business details help establish the brand.
- The hero shirt photograph and Google Fonts are loaded from external services, so they need an internet connection. The shirt image is a visual placeholder; replace it with the client’s own product photograph for the final store.
