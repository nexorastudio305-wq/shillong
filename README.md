# Shillong Gift Centre Website

A responsive, premium-style starter website for Shillong Gift Centre.

## Files
- `index.html` — page structure and content
- `style.css` — layout, colors, responsive styling
- `script.js` — WhatsApp links and shop contact details

## Before publishing
Open `script.js` and replace the values in `SHOP_CONFIG`:
- `whatsappNumber`: include country code, digits only (for India, start with `91`)
- `address`: your actual shop address
- `mapUrl`: paste your Google Maps share link
- `phoneDisplay`: phone number customers should see
- `openingHours`: your actual store timings

Also edit the shop categories, text and product images in `index.html` to match the products you actually sell. The current product sections are starter examples.

## Preview locally
Open `index.html` in a browser. For best results, use the VS Code Live Server extension.

## Publish using GitHub Pages
1. Sign in at https://github.com and create a new **public** repository, for example `shillong-gift-centre`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root (not inside another folder).
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait a few minutes. GitHub will show your published website URL in the Pages section, usually:
   `https://YOUR-USERNAME.github.io/shillong-gift-centre/`
7. Open that URL on your phone and test all links and images.

Every time you edit and commit the files to the `main` branch, GitHub Pages republishes the site. The same QR code keeps working as long as the website URL stays the same.

## Important
- Replace the example WhatsApp number before launch. WhatsApp ordering will not work correctly until you do.
- Check that all product photos are suitable and that you have permission to use them. The sample photos are loaded from Unsplash and need an internet connection.
- This starter site does not include a shopping cart or online payment.
