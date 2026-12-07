# NICHÈ Pen Co. — Personal E-Commerce Website

**Student:** Anna Nichole C. Amad  
**Course:** BSIT — Web Systems and Technologies  
**Project type:** Front-end personal e-commerce website

NICHÈ Pen Co. is a luxury-inspired online pen boutique. It uses a burgundy, warm cream, and champagne-gold visual identity with an editorial product presentation.

## Technology stack

- **HTML5** — semantic page structure, navigation, product catalog, dialogs, and forms.
- **CSS3** — custom styling, layout, transitions, and responsive breakpoints.
- **Vanilla JavaScript (ES6+)** — product rendering, search/filter/sort, wishlist, cart, checkout calculations, form validation, customer demo accounts, stock handling, and order workflow.
- **Visual Studio Code** — recommended code editor.
- **Git** — local version control; this submission includes a Git repository and an initial commit.
- **GitHub Pages** — deployment workflow is included in `.github/workflows/deploy-pages.yml`; publishing still requires the student to connect their own GitHub account and enable Pages. Follow `GITHUB_PAGES_SETUP.md`.

No React, Bootstrap, PHP, XAMPP, or MySQL is required or used in this Web Systems version.

## Run locally

1. Extract the ZIP file.
2. Open the extracted project folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension if installed.
4. Keep `index.html`, `style.css`, `script.js`, and the `images` folder together.

## Demo access

- **Admin demo password:** `nicheadmin`
- Customers can register and sign in using the account form.
- Guests can browse products and use the wishlist/cart, but must sign in or register before checkout.
- Payment methods are demonstration choices only. No real payment is processed.

## Main features

- 23-product catalog with product images, category filters, stock filters, search, and sorting.
- Product detail preview, wishlist, cart, quantity changes, and checkout total calculation.
- Demo coupons: `NICHOZE` (35% demo discount) and `WELCOME` (25% demo discount).
- Customer registration, sign-in, sign-out, and order history.
- Admin dashboard for overview, product stock/price management, and order management.
- Order workflow: Order placed → Processing → Packed → Shipped → Out for delivery → customer confirms receipt (Delivered).
- Customer cancellation is available before packing. Removing an unfulfilled order restores its reserved stock.
- Responsive layouts, semantic landmarks, form labels, dialog labels, focus styles, and reduced-motion support.

## Data, security, and limitations

This is a **front-end school-project demonstration**. It stores demo information in the browser's `localStorage`.

- Data belongs to the current browser profile/device and is not synchronized across devices or visitors.
- Clearing browser site data can erase demo accounts, carts, wishlist items, products, and orders.
- Demo passwords are stored in browser storage, and the admin demo password is present in client-side JavaScript. This is not secure authentication.
- GCash, Maya, cards, and cash-on-delivery are selectable demo payment methods only. No payment gateway or actual transaction exists.
- There is no server-side database, secure admin authorization, or real inventory synchronization.
- Public GitHub Pages hosting serves the static front end only; it does not add a back-end or make localStorage shared.

For a real public store, server-side authentication, a database, secure admin authorization, and a payment provider would be required. These are outside this HTML/CSS/JavaScript-only class project.

## Project files

- `index.html` — semantic page structure and forms.
- `style.css` — visual design, responsive breakpoints, and interaction states.
- `script.js` — catalog, search/filter/sort, cart, totals, validation, wishlist, accounts, stock, and order workflow.
- `images/` — product photos used by the catalog and order history.
- `.github/workflows/deploy-pages.yml` — GitHub Pages deployment workflow.
- `GITHUB_PAGES_SETUP.md` — step-by-step publishing instructions.
- `PRESENTATION_GUIDE.md` — timed presentation script, rubric checklist, and sample viva questions.
