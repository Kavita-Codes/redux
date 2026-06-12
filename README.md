# Redux Shopping Cart

A modern e-commerce shopping cart application built with React, Redux, and Tailwind CSS.

## Features

- 🛒 Add items to cart
- ❌ Remove individual items from cart
- 🗑️ Clear entire cart
- 🎨 Clean and responsive UI
- 📦 State management with Redux Toolkit
- ⚡ Built with Vite for fast development

## Technologies Used

- **React** - UI library
- **Redux Toolkit** - State management
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
src/
├── components/
│   ├── AddToCart.jsx      # Shopping cart icon with item count
│   ├── Header.jsx         # Navigation header
│   └── Product.jsx        # Product display and cart actions
├── redux/
│   ├── slice.js           # Redux slice with cart reducers
│   └── store.js           # Redux store configuration
├── App.jsx                # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Redux Store Structure

### Cart State
```javascript
{
  cart: {
    value: 0  // Number of items in cart
  }
}
```

### Actions
- `addItems()` - Increment cart count
- `removeItems()` - Decrement cart count (if greater than 0)
- `removeAllItems()` - Reset cart count to 0

## How to Use

1. **Add to Cart**: Click the "Add to Cart" button to add items
2. **Remove from Cart**: Click "Remove from cart" to decrease quantity
3. **Clear Cart**: Click "clear Cart" to remove all items

The cart count is displayed in the shopping cart icon in the header.

## License

MIT
