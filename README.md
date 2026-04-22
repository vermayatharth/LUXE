# LUXE - Premium Fashion E-Commerce Platform

A modern, minimalistic e-commerce website built with Next.js 14, React, and TypeScript. LUXE is a full-featured fashion store offering women's, men's, new arrivals, and sale sections with a complete checkout experience.

## 🌟 Features

### Shopping Experience
- **Product Catalog** - Browse 9+ premium fashion items with real images
- **Advanced Filtering** - Filter by category (Clothing, Accessories, Shoes) and price range
- **Search Functionality** - Real-time product search across all items
- **Shopping Cart** - Slide-out cart sidebar with quantity management
- **Quick View** - Hover over products to add to cart instantly

### Navigation Pages
- **Home Page** - Featured summer collection with hero section
- **Women's Collection** - Curated women's fashion items
- **Men's Collection** - Premium men's clothing and accessories
- **New Arrivals** - Latest products added to inventory
- **Sale Section** - Budget-friendly items with special pricing

### Checkout System
- **Billing Information** - First name, last name, email, phone
- **Shipping Address** - Complete address form with validation
- **Shipping Methods** - Three options:
  - Standard Shipping (5-7 days) - $5.99
  - Express Shipping (2-3 days) - $15.99
  - Overnight Shipping - $29.99
- **Payment Processing** - Card number, expiry, CVC validation
- **Order Summary** - Real-time calculation of subtotal, shipping, and tax (8%)
- **Order Confirmation** - Success page with order details

### Design
- **Minimalistic UI** - Clean, modern aesthetic with grayscale color scheme
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Smooth Animations** - Hover effects, transitions, and loading states
- **Accessible** - Proper semantic HTML and ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2.16
- **Language**: TypeScript
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Font**: Geist Variable Font

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup
```bash
# Clone or download the repository
cd vivid

# Install dependencies
npm install

# Run the development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 🚀 Running the App

### Development Mode
```bash
npm run dev
```
Start the development server with hot-reload enabled.

### Production Build
```bash
npm run build
npm start
```
Build the application for production and start the server.

### Linting
```bash
npm run lint
```
Run ESLint to check code quality.

## 📁 Project Structure

```
vivid/
├── app/
│   ├── page.tsx              # Home page
│   ├── women/page.tsx        # Women's collection
│   ├── men/page.tsx          # Men's collection
│   ├── new/page.tsx          # New arrivals
│   ├── sale/page.tsx         # Sale section
│   ├── checkout/page.tsx     # Checkout page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── product-grid.tsx      # Product display grid
│   ├── category-filter.tsx   # Filter sidebar
│   └── ui/                   # shadcn/ui components
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── checkbox.tsx
├── lib/
│   └── utils.ts              # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 Key Components

### ProductGrid
Displays products in a responsive grid with:
- Real product images from Unsplash
- Hover effects with "Add to Cart" button
- Product name, category, and price
- Filtering by search, category, and price

### CategoryFilter
Sidebar filter component with:
- Category checkboxes (Clothing, Accessories, Shoes)
- Price range options
- Reset filters button
- Real-time filter updates

### CheckoutPage
Complete checkout experience with:
- Form validation for all fields
- Shipping method selection
- Payment information input
- Order summary with dynamic calculations
- Success confirmation page

## 🛍️ Using the Store

### Browsing Products
1. Start at the home page or navigate to specific sections (Women/Men/New/Sale)
2. Use the search bar to find specific items
3. Apply filters by category or price range
4. Hover over products to preview the "Add to Cart" button

### Shopping
1. Click "Add to Cart" on any product
2. Open the cart by clicking the shopping bag icon
3. Adjust quantities or remove items as needed
4. Click "Checkout" to proceed to payment

### Checkout
1. Fill in your billing information
2. Enter your shipping address
3. Select your preferred shipping method
4. Enter your payment details (all fields are required)
5. Click "Place Order" to complete purchase
6. View your order confirmation

## 💳 Test Payment Details

For testing purposes, the checkout accepts any valid format:
- **Card Number**: 16 digits (e.g., 4111111111111111)
- **Expiry**: MM/YY format (e.g., 12/25)
- **CVC**: 3-4 digits (e.g., 123)

**Note**: This is a demo application. No actual payments are processed.

## 🎯 Features Highlight

### Real-time Filtering
Products are filtered instantly as you:
- Select/deselect categories
- Choose price ranges
- Search by product name

### Dynamic Pricing
- Subtotal calculation based on cart items
- Shipping cost calculation (varies by method)
- Automatic tax calculation (8%)
- Total price update in real-time

### Form Validation
The checkout form validates:
- Required fields (all must be filled)
- Email format
- Card number format (16 digits)
- Expiry date format (MM/YY)
- CVC format (3-4 digits)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Notes

- This is a demonstration application
- No sensitive data is actually transmitted
- Payment validation is client-side only
- Use proper backend integration for production

## 🚀 Future Enhancements

- Backend integration for order processing
- User authentication and accounts
- Product reviews and ratings
- Wishlist functionality
- Multiple payment methods (PayPal, Apple Pay, etc.)
- Order tracking system
- Admin dashboard

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Development

### Adding New Products
Edit `components/product-grid.tsx` to add new items to the `products` array.

### Modifying Colors
Update CSS variables in `app/globals.css` under the `:root` selector.

### Adding New Pages
Create new folders in `app/` with `page.tsx` files following the existing structure.

## 🤝 Support

For issues or questions, please check the code comments and component documentation.

---

**LUXE** - Premium Fashion Store | Built with Next.js & React
