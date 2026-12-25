# TRIO — Men's Fashion Website

A responsive, single-page fashion storefront with a real GLB T-shirt hero with automatic 360-degree rotation and drag interaction, cinematic landing page, local demo admin panel and WhatsApp contact handoff. The scrolling ticker and collection section have been removed.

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
- The public collection section has been removed as requested. The demo cart/admin code remains in the project but is not connected to a public product catalogue.
- WhatsApp contact opens a prefilled message. It does not process payments or confirm orders.
- Google indexing is not instant or guaranteed. Add the deployed URL to Google Search Console and submit the sitemap after publishing. A custom domain and verified business details help establish the brand.
- The 3D shirt model is stored locally at `assets/trio-shirt.glb`. Three.js and Google Fonts load from external services, so the 3D viewer and fonts require an internet connection. The supplied model is integrated as provided; confirm its licence permits the intended public/commercial use before publishing.
