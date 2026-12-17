# FreshFruit

**Slogan:** Freshness Delivered to Your Door.

FreshFruit is a web-based fruit shopping website for Rwanda, designed to showcase fresh fruits and provide a convenient online shopping experience.

## Project Details

- **Project Name:** FreshFruit
- **Project Type:** Website (static HTML/CSS/JS)
- **Project Owner:** NTIHANABAYO Elissa
- **Business Category:** Online Fruit Retail and Delivery
- **Target Market:** Rwanda, with the ability to expand to other markets
- **Platform:** Responsive website accessible through desktop computers, tablets, and smartphones

## How to Run the Website

### Option 1 (Easiest)
1. Open the cloned repository folder.
2. Double-click `start-website.cmd` (or double-click `src\index.html` to open it directly in your browser).

### Option 2 (Local server - optional)
If you have Python installed, run this from the repository root:

```powershell
cd src
python -m http.server 8000
```

Then open: http://localhost:8000

## Deploy to GitHub Pages
- Push this repository to GitHub.
- Go to **Settings > Pages**.
- Choose **Deploy from a branch**, select `main` / `/src` as the root, and save.
- Your site will be available at `https://<username>.github.io/fruit-store/`.

## Folder Structure

- `start-website.cmd` - double-click to open the website
- `src/` - website source code
  - `index.html` - main website page
  - `css/styles.css` - website styles
  - `js/app.js` - website interactivity (cart, filters, demo checkout)
- `docs/PROJECT_SPEC.md` - full project specification
- `design/` - UI/UX designs and brand assets
- `assets/` - images, media, and static content
- `scripts/` - utility scripts

## Notes

- This is a **static website demo** (front-end only).
- Cart and checkout are demo features (no real payments or backend).
- For a full production system (real orders, payments, admin dashboard, database), a backend (e.g., Django as described in the spec) would be added next.
