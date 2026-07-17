# Product Manager Project — Stockroom

A simple, interactive single-page web app built to manage store inventory. The design is inspired by paper index-card ledgers and product price tags.

---

## Key Features

* **Add & Edit Products:** Log new products with their Title, Price (in Indian Rupees ₹), Category, and Image URL. You can edit any product directly.
* **Delete with Confirmation:** Easily remove items from the shelf with a confirmation check.
* **Search & Filter:** Search by product title, filter by categories, and sort by price (low to high or high to low).
* **Automatic Storage:** Saves your products inside the browser's `localStorage` so they persist when you refresh or close the tab.
* **Responsive Layout:** Automatically scales and fits mobile, tablet, and desktop screens.
* **Premium Micro-interactions:** Added smooth input focus rings, button active state animations, and hover zoom effects on images.

---

## Tech Stack

* **HTML5:** Semantic structure and layouts.
* **CSS3:** Flexbox, Grid system, dynamic variables, and custom hover/focus animations.
* **JavaScript (ES6):** Vanilla DOM manipulation, product CRUD logic, and Local Storage management.

---

## File Structure

* `index.html` — The main layout of the application containing the form and grid.
* `style.css` — Core styles, animations, variables, and premium interactions.
* `responsive.css` — Media queries for tablet and mobile devices.
* `script.js` — JavaScript controller handling CRUD operations, search filters, and storage.
