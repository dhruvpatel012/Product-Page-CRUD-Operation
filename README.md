# Product Manager Project - Stockroom

### What I Did
I created a single-page website called **Stockroom** that lets a shop owner keep track of products. The design is made to look like real-life paper index cards and product price tags.

### Key Features
1. **Add & Update Products:** You can add new products by entering their Title, Price (in Indian Rupees ₹), Category, and a URL for the image. If you click Edit, you can update the details.
2. **Delete Products:** There is a button to delete any product with a confirmation pop-up.
3. **Search & Filter:** You can search products by name, filter by their categories (like Kitchen, Electronics, Apparel, etc.), and sort the list from low-to-high or high-to-low price.
4. **Data Saves Automatically:** Everything you add or edit is stored in `localStorage` of the browser, so refresh does not clear the data.
5. **Mobile Friendly:** The site is responsive and rearranges its layout on mobile phones.
6. **Nice Design:** Added hover zooms on product images and focus rings on inputs so it feels very smooth to use.

### Tech Stack
- HTML5 (for page layout)
- CSS3 (for grid, mobile queries, and hover/click animations)
- JavaScript (for adding/editing/deleting products and localStorage)

### Files Explained
- `index.html` - The webpage layout and form.
- `style.css` - Styles for fonts, layouts, borders, and smooth animations.
- `responsive.css` - Makes the design look good on mobile screens.
- `script.js` - Javascript logic for handling the products array and saving to browser storage.
