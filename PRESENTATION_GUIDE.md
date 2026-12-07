# NICHÈ Pen Co. — Final Presentation Guide

**Student:** Anna Nichole C. Amad  
**Course:** BSIT — Web Systems and Technologies  
**Target duration:** 4 minutes (rubric requirement: 3:00–5:00)

## 4-minute presentation script

### 0:00–0:35 — Introduction (10 points)

“Good day. My website is **NICHÈ Pen Co.**, a personal e-commerce website for pens and writing essentials. Its purpose is to let customers browse a curated pen collection, compare products, save favorites, and place a demonstration order. The target customers are students, stationery lovers, and people who enjoy writing. What makes NICHÈ unique is its editorial luxury presentation combined with practical shopping features such as stock availability, wishlist, and order tracking.”

### 0:35–1:00 — Scope and limitations (10 points)

“The website includes a home page, product catalog, Our Story section, customer account interface, wishlist, cart, checkout, order history, and admin dashboard. Customers can browse, search, filter, sort, save products, and place demo orders after signing in. The admin can manage products, stock, and order status. The main limitation is that this is a front-end demonstration using browser localStorage. Data is stored only in the current browser and is not shared across devices. Payments are simulated; no real money is collected.”

### 1:00–1:45 — Functionalities (20 points)

**Show these live:**
1. Search for a product by name.
2. Filter by category and availability.
3. Change sorting by price or stock.
4. Open a product preview and add it to the wishlist; show the heart changing state.
5. Add a product to the cart and adjust its quantity.

Say: “The wishlist and order tracking are additional features beyond the basic shopping flow.”

### 1:45–2:35 — JavaScript and checkout (20 points)

**Show these live:**
1. Try checkout as a guest to show the sign-in requirement.
2. Register a demo customer account or sign in.
3. Proceed to checkout and show required customer fields and payment selection.
4. Apply a demo coupon and explain the total calculation.
5. Place a demo order and show the confirmation.

Explain: “JavaScript listens for user events, updates the cart and product display, calculates subtotal, shipping and discount, validates the form, checks stock, and saves the demo order in localStorage.”

### 2:35–3:25 — Admin and order tracking

**Show these live:**
1. Open Admin and enter the demo password `nicheadmin`.
2. Open Products to show price and stock editing.
3. Open Orders and move a demo order from Order placed to Processing, then Packed.
4. Explain that customer cancellation is available only before packing.
5. Move the order through Shipped and Out for delivery. Sign in as the matching customer and confirm receipt.

Say: “The order status is controlled by JavaScript. It only allows the next valid stage. When an order is cancelled before packing, the reserved stock is returned. The customer confirms receipt; the system does not mark an order delivered automatically.”

### 3:25–4:00 — Technical quality and closing (10 points)

“The website uses semantic HTML5 for structure, CSS3 for the luxury visual design and responsive layouts, and Vanilla JavaScript for interactive features. I developed it using Visual Studio Code and tested it in a web browser. I used Git for version control. I chose not to use a JavaScript framework because the project is implemented with native JavaScript and custom CSS. The project includes a GitHub Pages deployment workflow. Once deployment is enabled in my GitHub repository, the site can be accessed through its public Pages link. This is a front-end demonstration, so it does not provide secure production authentication, multi-device data synchronization, or real payment processing. Thank you.”

**Important:** Only say the website is publicly hosted after following `GITHUB_PAGES_SETUP.md`, seeing a successful GitHub Actions deployment, and opening the live URL yourself. If you have not completed deployment yet, say: “The project is prepared for GitHub Pages deployment, but it is currently demonstrated locally.”

---

## Rubric coverage checklist

| Rubric area | What to show or explain |
|---|---|
| Introduction (10) | Website name, purpose, target customers, and unique luxury-boutique identity. |
| Scope and limitations (10) | Customer/admin features; localStorage and simulated-payment limitations. |
| Functionalities (20) | Catalog, search/filter/sort, wishlist, cart, checkout, account access, order history, and admin workflow. |
| JavaScript (20) | Events, dynamic rendering, totals, coupon, validation, stock checks, and order-status rules. |
| Design/UI/responsiveness (15) | Consistent burgundy/cream/gold styling; show desktop and mobile layouts. |
| Technical quality (10) | Semantic HTML, organized separate CSS/JS, browser checks, Visual Studio Code, Git, framework choice, and hosting status. |
| Delivery (10) | Speak clearly, use technical terms, and answer questions accurately. |
| Time management (5) | Rehearse to finish between 3:00 and 5:00. |

## Questions you should be ready to answer

**What is semantic HTML?**  
It means using elements according to their meaning and purpose, such as `header`, `nav`, `main`, `section`, `form`, and `footer`, rather than using generic containers for everything.

**Why did you use Vanilla JavaScript instead of a framework?**  
The project requirements can be implemented with native JavaScript. This keeps the website lightweight and lets me directly demonstrate DOM manipulation, events, validation, calculations, and browser storage without adding an external framework.

**What is localStorage?**  
A browser feature that stores key-value data locally so demo information remains after refreshing the page in the same browser profile.

**Why use Git?**  
Git tracks code changes over time. It lets a developer review previous versions and maintain a history of project updates.

**What is GitHub Pages?**  
A static website hosting service that can publish the HTML, CSS, JavaScript, and image files in a GitHub repository. It does not provide a database or server-side application by itself.

**What is the difference between front-end and back-end?**  
The front-end is what the customer sees and interacts with. A back-end handles server-side logic, secure authentication, shared data, and database operations. This project demonstrates the front-end only.

**Are the payments real?**  
No. Payment methods are selectable for demonstration only. The website does not collect card numbers, PINs, or process payments.

**What tools did you use?**  
Visual Studio Code, HTML5, CSS3, Vanilla JavaScript, Git, and a web browser. GitHub Pages is the prepared hosting option; state that it is live only after deployment succeeds. No external JavaScript framework, PHP, XAMPP, or MySQL database is used.

## Final rehearsal checklist

- [ ] Open the website in the browser before presenting.
- [ ] Test registration and sign-in using a demo email.
- [ ] Test guest checkout restriction.
- [ ] Search, filter, and sort products.
- [ ] Add a product to the wishlist and cart; change its quantity.
- [ ] Test checkout validation and coupon calculations.
- [ ] Place a demo order.
- [ ] Test admin product management and order-status stages.
- [ ] Test customer cancellation before packing and confirm receipt after delivery status.
- [ ] Test the site at desktop and mobile widths.
- [ ] If claiming GitHub Pages hosting, open the published URL before the presentation.
- [ ] Keep the presentation between 3:00 and 5:00 minutes.

## Demo safety

Use fictional customer details and a demo-only password. Do not enter real payment details, GCash/Maya PINs, or a password used on another website. The admin password `nicheadmin` is intentionally a demonstration password and is not secure for a real store.
