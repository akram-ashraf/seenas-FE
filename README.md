# Seena's Homely Pickles - E-commerce Frontend

A modern e-commerce frontend for Seena's Homely Pickles, built with Next.js 14 and integrated with Medusa backend.

## Features

- 🏠 Custom homepage with hero section, bestsellers, features, and story
- 🛍️ Product browsing and detailed product pages
- 🛒 Shopping cart functionality
- 💳 Multi-step checkout flow
- 📱 Fully responsive mobile-first design
- 🎨 Custom Kerala coastal aesthetic with traditional design
- ⚡ Built with Next.js 14 App Router for optimal performance

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Medusa (running on port 7000)
- **Icons**: Heroicons
- **Fonts**: Playfair Display (serif) + Inter (sans-serif)

## Color Palette

- Primary: `#2E4F2F` (Deep forest green)
- Secondary: `#F4F1EA` (Warm off-white / parchment)
- Accent: `#D4A373` (Muted gold / pickle oil tone)
- Text: `#333333` (Neutral dark)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Medusa backend running on port 7000

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

Create a `.env.local` file with:

```env
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:7000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
seenas-FE/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage
│   ├── products/          # Products pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Site header
│   ├── Footer.tsx         # Site footer
│   ├── Hero.tsx           # Hero section
│   ├── Bestsellers.tsx    # Product showcase
│   ├── WhyChoose.tsx      # Features section
│   ├── Story.tsx          # Story section
│   ├── ProductCard.tsx    # Product card component
│   └── LoadingSpinner.tsx # Loading animation
├── lib/                   # Utilities
│   ├── medusa.ts          # Medusa API integration
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## Pages

- **/** - Homepage with all custom sections
- **/products** - All products listing
- **/products/[id]** - Individual product details
- **/cart** - Shopping cart
- **/checkout** - Checkout flow

## Medusa Backend Integration

The frontend connects to the Medusa backend via REST API:

- Product listing: `GET /store/products`
- Product details: `GET /store/products/:id`
- Cart operations: `/store/carts`

API integration is handled in `lib/medusa.ts`.

## Customization

### Colors

Update colors in:
- `tailwind.config.ts` - Tailwind theme
- `app/globals.css` - CSS variables

### Fonts

Fonts are loaded from Google Fonts in `app/globals.css`:
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

## Build for Production

```bash
npm run build
npm start
```

## Development Notes

- Mobile-first responsive design
- Hero background image should be added to the public directory or use CDN
- Cart state management can be enhanced with React Context or state management library
- Payment integration requires Stripe or other payment provider setup

## Future Enhancements

- Cart persistence with local storage or cookies
- User authentication and account management
- Order history and tracking
- Product reviews and ratings
- Advanced filtering and search
- Wishlist functionality
- Newsletter subscription integration
- Social media integration
- Analytics tracking

## License

Private - All rights reserved by Seena's Homely Pickles

## Contact

For questions or support, contact:
- Email: hello@seenashomemily.com
- Phone: +91 97454 41887
