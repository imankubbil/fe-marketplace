# Marketplace Frontend

Modern e-commerce frontend built with Next.js 13, React 18, and Tailwind CSS.

## Features

- User authentication (Login/Register)
- Product browsing with advanced filters
  - Category filter
  - Price range filter
  - Sorting (newest, oldest, price)
- Real-time product search
- Shopping cart management
- Partial checkout (select specific items)
- Order history
- Responsive design
- Dark mode support
- Modern, premium UI design

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State Management**: React Context API

## Design Inspiration

The UI design is inspired by modern marketplace aesthetics with:
- Clean, minimalist layout
- Smooth animations and transitions
- Card-based product displays
- Glassmorphism effects
- Premium color palette
- Responsive grid layouts

## Prerequisites

- Node.js >= 14.x
- npm or yarn

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Running the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

The application will run at `http://localhost:3000`

## Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home/Products page
│   ├── login/              # Login page
│   ├── register/           # Register page
│   ├── cart/               # Shopping cart
│   └── orders/             # Order history
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   └── ProductCard.tsx     # Product card component
├── contexts/
│   └── AuthContext.tsx     # Auth state management
├── lib/
│   └── api.ts              # API client functions
├── types/
│   └── index.ts            # TypeScript types
└── public/                 # Static assets
```

## Features Details

### Authentication
- Secure JWT-based authentication
- Persistent login sessions
- Protected routes

### Product Browsing
- Grid layout with responsive design
- Real-time search
- Multi-filter support
- Four sorting options

### Shopping Cart
- Add/remove items
- Update quantities
- Select specific items for checkout (bonus feature)
- Real-time total calculation

### Checkout
- Full cart checkout
- Partial checkout with item selection
- Stock validation

### Order History
- View all past orders
- Order details with items
- Status tracking

## Design System

### Colors
- Primary: Blue gradient (#0ea5e9 - #0369a1)
- Background: White/Dark slate
- Text: Gray scale with dark mode support

### Typography
- Font: Inter (Google Fonts)
- Weights: 300-800

### Components
- Buttons: `btn-primary`, `btn-secondary`
- Inputs: `input-field`
- Cards: `card`

## API Integration

The frontend communicates with the backend API at `http://localhost:3001/api`:

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /products` - Get products with filters
- `GET /products/search` - Search products
- `GET /cart` - Get cart items
- `POST /cart` - Add to cart
- `PUT /cart/:id` - Update cart item
- `DELETE /cart/:id` - Remove from cart
- `POST /orders/checkout` - Checkout
- `GET /orders` - Order history

## License

MIT
