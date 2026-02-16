# BUILD REQUEST: HomeWash - Professional Vehicle Washing Platform

## Project Type
Create a complete, production-ready React application using Vite and Tailwind CSS.

## Project Overview
HomeWash is a premium on-demand vehicle washing service platform that allows users to book car and bike washing services at their doorstep. The platform features vehicle selection by brand, service package options, e-commerce for washing products, and WhatsApp-based booking.

## Technical Requirements

### Core Stack
- **Framework:** React 18+ with Vite
- **Styling:** Tailwind CSS 3.x with custom configuration
- **Routing:** React Router v6
- **State Management:** Context API with useReducer
- **Form Handling:** React Hook Form (or controlled components with validation)
- **Icons:** Lucide React
- **Animations:** CSS transitions and/or Framer Motion for key interactions

### Project Setup
```bash
npm create vite@latest homewash -- --template react
cd homewash
npm install
npm install react-router-dom lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Application Structure

### Folder Organization
```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   └── Loader.jsx
│   ├── layout/           # Layout components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Sidebar.jsx
│   │   └── MobileMenu.jsx
│   ├── auth/             # Authentication components
│   │   ├── LoginForm.jsx
│   │   └── SignupForm.jsx
│   ├── vehicles/         # Vehicle-related components
│   │   ├── VehicleCard.jsx
│   │   ├── VehicleDetail.jsx
│   │   ├── BrandGrid.jsx
│   │   └── CategorySelector.jsx
│   ├── booking/          # Booking flow components
│   │   ├── ServicePackages.jsx
│   │   ├── TimeSlotPicker.jsx
│   │   └── BookingSummary.jsx
│   ├── shop/             # E-commerce components
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── CartItem.jsx
│   │   └── CartSummary.jsx
│   └── dashboard/        # Dashboard components
│       ├── WelcomeBanner.jsx
│       ├── BookingHistory.jsx
│       └── QuickActions.jsx
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   ├── VehicleCategories.jsx
│   ├── VehicleBrands.jsx
│   ├── VehicleModels.jsx
│   ├── VehicleDetail.jsx
│   ├── Shop.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   └── NotFound.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   ├── ThemeContext.jsx
│   └── VehicleContext.jsx
├── hooks/
│   ├── useAuth.js
│   ├── useLocalStorage.js
│   ├── useGeolocation.js
│   └── useWhatsApp.js
├── data/
│   ├── vehicles.js       # Mock vehicle data
│   ├── products.js       # Mock product data
│   ├── services.js       # Service packages data
│   └── mockUsers.js      # Demo user accounts
├── utils/
│   ├── validation.js     # Form validation functions
│   ├── formatters.js     # Data formatting utilities
│   └── constants.js      # App constants
├── router/
│   ├── AppRouter.jsx
│   └── ProtectedRoute.jsx
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

## Detailed Feature Implementation

### 1. AUTHENTICATION SYSTEM

Create a simulated authentication system with:

**Login Page (`pages/Login.jsx`):**
- Email and password fields with validation
- "Remember me" checkbox
- "Forgot password?" link (UI only)
- Password visibility toggle icon
- Error messages for invalid credentials
- Loading state during login
- Redirect to dashboard after successful login

**Signup Page (`pages/Signup.jsx`):**
- Multi-step form (Step 1: Credentials, Step 2: Profile)
- Fields: Name, Email, Phone, Password, Confirm Password
- Password strength indicator
- Terms & conditions checkbox
- Form validation with error messages
- Success animation and redirect

**AuthContext (`context/AuthContext.jsx`):**
```javascript
// Provide these functions:
- login(email, password)
- signup(userData)
- logout()
- updateProfile(data)
- isAuthenticated (boolean)
- currentUser (object)
- loading (boolean)

// Store user data in localStorage
// Demo accounts for testing:
{
  email: "demo@homewash.com",
  password: "demo123",
  name: "John Doe"
}
```

**ProtectedRoute Component:**
- Check authentication status
- Redirect to /login if not authenticated
- Store intended destination for post-login redirect

### 2. USER PROFILE & SETTINGS

**Profile Page (`pages/Profile.jsx`):**
- Avatar upload with preview (FileReader API)
- Editable fields: Name, Phone, Email (read-only)
- Multiple saved addresses with "Add New Address" button
- Default address selection (radio buttons)
- "Use Current Location" button (browser geolocation)
- Address form with fields:
  - Address Line 1, Address Line 2
  - City, State, Pincode
  - Landmark (optional)
  - Label (Home/Office/Other)
- Save/Cancel buttons with confirmation

**Geolocation Hook (`hooks/useGeolocation.js`):**
```javascript
// Return:
{
  location: { lat, lng, address },
  loading: boolean,
  error: string,
  getCurrentLocation: function
}
```

### 3. VEHICLE SELECTION SYSTEM

**Mock Data Structure (`data/vehicles.js`):**
```javascript
const vehicles = [
  {
    id: 1,
    category: "car",
    brand: "BMW",
    model: "X5",
    type: "SUV",
    year: 2023,
    image: "/images/bmw-x5.jpg",
    basePrice: 599,
    packages: {
      basic: { price: 599, duration: "30 min" },
      standard: { price: 899, duration: "45 min" },
      premium: { price: 1299, duration: "60 min" },
      deepClean: { price: 2199, duration: "90 min" }
    },
    features: ["Exterior Wash", "Tire Clean", "Dashboard Wipe"]
  },
  // Add 50+ vehicles (mix of cars and bikes)
];

const brands = {
  cars: {
    luxury: ["BMW", "Mercedes-Benz", "Audi", "Jaguar"],
    premium: ["Honda", "Toyota", "Hyundai", "Volkswagen"],
    economy: ["Maruti Suzuki", "Tata", "Mahindra"]
  },
  bikes: {
    sports: ["Kawasaki", "Suzuki", "Yamaha"],
    cruiser: ["Royal Enfield", "Harley-Davidson"],
    commuter: ["Honda", "Hero", "Bajaj"],
    electric: ["Ather", "Ola Electric"]
  }
};
```

**Vehicle Flow:**

1. **Category Page (`pages/VehicleCategories.jsx`):**
   - Two large cards: "Cars" and "Bikes"
   - Hero images with overlay text
   - Click to navigate to brand selection

2. **Brand Page (`pages/VehicleBrands.jsx`):**
   - Display brands based on selected category
   - Grid of brand logos (use placeholder images)
   - Show vehicle count per brand
   - Filter by segment (luxury/premium/economy)

3. **Models Page (`pages/VehicleModels.jsx`):**
   - Grid of vehicle cards
   - Each card shows: Image, Model, Type, Starting Price
   - Filter options: Price range, Type, Year
   - Search bar for quick lookup
   - Sort: Price (Low/High), Popularity

4. **Vehicle Detail Page (`pages/VehicleDetail.jsx`):**
   - Large vehicle image gallery (3-5 images)
   - Vehicle specifications
   - Service package cards with:
     - Package name, price, duration
     - Included services (checkmarks)
     - "Select" button
   - Add-ons section (checkboxes):
     - Engine Bay Clean (+₹300)
     - Ceramic Coating (+₹500)
     - Odor Removal (+₹200)
   - "Book via WhatsApp" primary CTA
   - Reviews section (mock 4.5★ rating)

### 4. SERVICE PACKAGES & BOOKING

**Service Packages (`data/services.js`):**
```javascript
const packages = [
  {
    id: "basic",
    name: "Basic Wash",
    price: 299,
    duration: "30 min",
    features: [
      "Exterior Wash",
      "Tire Cleaning",
      "Window Cleaning"
    ],
    badge: "Most Popular"
  },
  {
    id: "standard",
    name: "Standard Clean",
    price: 599,
    duration: "45 min",
    features: [
      "Everything in Basic",
      "Interior Vacuum",
      "Dashboard Polish",
      "Door Panel Clean"
    ]
  },
  {
    id: "premium",
    name: "Premium Detail",
    price: 999,
    duration: "60 min",
    features: [
      "Everything in Standard",
      "Wax & Polish",
      "Upholstery Shampoo",
      "Air Freshener"
    ],
    badge: "Best Value"
  },
  {
    id: "deep",
    name: "Deep Clean",
    price: 1999,
    duration: "90 min",
    features: [
      "Everything in Premium",
      "Engine Bay Wash",
      "Underbody Clean",
      "Headlight Restoration",
      "Leather Conditioning"
    ],
    badge: "Premium"
  }
];

const addons = [
  { id: "engine", name: "Engine Bay Cleaning", price: 300 },
  { id: "ceramic", name: "Ceramic Coating", price: 500 },
  { id: "odor", name: "Odor Removal", price: 200 },
  { id: "underbody", name: "Underbody Wash", price: 250 }
];
```

**Booking Summary Component:**
- Show selected vehicle details
- Selected package and add-ons
- Date and time picker (UI only - pass to WhatsApp)
- Total price calculation
- "Confirm & Book on WhatsApp" button

### 5. WHATSAPP INTEGRATION

**WhatsApp Hook (`hooks/useWhatsApp.js`):**
```javascript
const useWhatsApp = () => {
  const generateBookingMessage = (bookingData) => {
    const { user, vehicle, package, addons, date, time, notes } = bookingData;
    
    const message = `
🚗 *HomeWash Booking Request*

👤 *Customer Details:*
Name: ${user.name}
Phone: ${user.phone}
Location: ${user.address}

🚙 *Vehicle Information:*
Type: ${vehicle.category}
Brand: ${vehicle.brand}
Model: ${vehicle.model}

🧼 *Service Selected:*
Package: ${package.name}
Price: ₹${package.price}
Add-ons: ${addons.map(a => a.name).join(', ') || 'None'}

📅 *Preferred Timing:*
Date: ${date}
Time: ${time}

💬 *Additional Notes:*
${notes || 'None'}

Total Amount: ₹${calculateTotal(package, addons)}
    `.trim();
    
    return encodeURIComponent(message);
  };

  const sendBooking = (bookingData) => {
    const message = generateBookingMessage(bookingData);
    const phoneNumber = "919876543210"; // Business WhatsApp number
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
  };

  return { sendBooking, generateBookingMessage };
};
```

### 6. E-COMMERCE SHOP

**Product Data (`data/products.js`):**
```javascript
const products = [
  {
    id: 1,
    name: "Premium Car Shampoo",
    category: "cleaning",
    price: 299,
    originalPrice: 399,
    image: "/images/products/shampoo.jpg",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    description: "pH-balanced car shampoo with high foam formula",
    features: ["500ml", "Scratch-free", "Biodegradable"],
    badge: "Bestseller"
  },
  // Add 30+ products across categories:
  // - Cleaning Solutions
  // - Tools & Accessories
  // - Protection
  // - Bundles
];
```

**Shop Page (`pages/Shop.jsx`):**
- Category filter sidebar
- Product grid (4 columns on desktop, 2 on tablet, 1 on mobile)
- Search bar
- Sort options (Price, Rating, Popularity)
- Price range slider filter
- "In Stock" toggle

**Product Card Component:**
- Product image with hover zoom effect
- Badge (Bestseller, New, Sale)
- Product name and short description
- Star rating and review count
- Price (with strikethrough for original price if on sale)
- "Add to Cart" button (disabled if out of stock)
- Wishlist heart icon (toggle on click)

**Product Detail Page (`pages/ProductDetail.jsx`):**
- Image gallery with thumbnails
- Product details and specifications
- Quantity selector
- "Add to Cart" large button
- Reviews section with star distribution chart
- "Frequently Bought Together" section
- Related products carousel

**Cart Context (`context/CartContext.jsx`):**
```javascript
// State:
{
  items: [],
  totalItems: 0,
  totalPrice: 0
}

// Functions:
- addToCart(product)
- removeFromCart(productId)
- updateQuantity(productId, quantity)
- clearCart()
- getCartTotal()
```

**Cart Page (`pages/Cart.jsx`):**
- List of cart items with:
  - Product image, name, price
  - Quantity controls (+/-)
  - Remove button
  - Subtotal
- Cart summary sidebar:
  - Subtotal
  - Tax (18% GST)
  - Delivery charge (Free over ₹500)
  - Total
  - Coupon code field
  - "Proceed to Checkout" button (shows success message - no payment)

### 7. DASHBOARD

**Dashboard Page (`pages/Dashboard.jsx`):**

**Welcome Section:**
- Personalized greeting: "Welcome back, [Name]!"
- Current date and time
- Next service reminder (mock: "Your car is due for wash in 5 days")

**Quick Actions Grid:**
- "Book New Service" (redirects to vehicles)
- "Rebook Last Service" (opens WhatsApp with last booking details)
- "Emergency Wash" (same-day priority service)
- "Track Service" (UI only)

**Stats Cards:**
- Total Bookings: 12
- Money Saved: ₹4,500
- Water Saved: 840L
- Carbon Reduced: 15kg CO₂

**Booking History:**
- Timeline view with cards showing:
  - Date and time
  - Vehicle and service package
  - Status (Completed, Scheduled, Cancelled)
  - Before/after images (mock)
  - "Rebook" and "Rate Service" buttons

**Saved Vehicles (My Garage):**
- Horizontal scrollable cards
- Each shows: Vehicle image, brand, model
- "Quick Book" button
- "Edit" and "Remove" options

**Loyalty Program Section:**
- Points balance: 1,250 points
- Progress bar to next tier (Silver/Gold/Platinum)
- "Redeem Rewards" button

### 8. THEME SYSTEM

**Theme Context (`context/ThemeContext.jsx`):**
```javascript
// Provide:
- theme: "light" | "dark"
- toggleTheme()
- Persist preference in localStorage
```

**Tailwind Configuration (`tailwind.config.js`):**
```javascript
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af'
        },
        secondary: {
          500: '#0891b2',
          600: '#0e7490'
        }
      }
    }
  }
}
```

**Theme Toggle Button:**
- Sun/Moon icon (Lucide React)
- Smooth transition between themes
- Position in header

### 9. RESPONSIVE DESIGN

**Breakpoints:**
- Mobile: < 640px (single column, hamburger menu)
- Tablet: 640px - 1024px (2 columns, collapsible sidebar)
- Desktop: > 1024px (3-4 columns, full layout)

**Mobile Menu:**
- Hamburger icon in header
- Slide-in drawer from left
- Close button (X) in top right
- Navigation links
- User profile preview
- Theme toggle

**Touch Interactions:**
- Larger tap targets (min 44x44px)
- Swipeable image galleries
- Pull-to-refresh effect (visual only)

### 10. LANDING PAGE

**Landing Page Sections:**

1. **Hero Section:**
   - Full-height section with background image/video
   - Headline: "Professional Car & Bike Wash at Your Doorstep"
   - Subheading: "Eco-friendly • Affordable • On-Demand"
   - Two CTAs: "Book Now" (primary), "How It Works" (secondary)
   - Animated statistics: "10,000+ Happy Customers"

2. **How It Works:**
   - 3-step process with icons
   - Step 1: Choose Your Vehicle
   - Step 2: Select Service Package
   - Step 3: Book via WhatsApp
   - Visual flow with arrows

3. **Service Packages Preview:**
   - 4 package cards (Basic to Deep Clean)
   - "View All Services" link

4. **Why Choose HomeWash:**
   - 6 feature cards:
     - ⚡ Fast Service (30-min arrival)
     - 💧 Eco-Friendly (waterless options)
     - 🔒 Secure Payment
     - 👨‍🔧 Trained Professionals
     - 📱 Easy Booking
     - 💰 Best Prices

5. **Testimonials:**
   - 3 customer review cards with photos (mock)
   - Star ratings and quotes

6. **App Features Showcase:**
   - Screenshot mockups of mobile app (future)
   - "Coming Soon to iOS & Android"

7. **CTA Section:**
   - "Ready to get your vehicle sparkling clean?"
   - Large "Get Started" button

8. **Footer:**
   - Quick links (About, Services, Contact, FAQ)
   - Social media icons
   - Newsletter signup
   - Copyright notice

### 11. ADDITIONAL FEATURES

**Search Functionality:**
- Global search in header
- Search vehicles by brand, model, type
- Search products by name, category
- Display results in dropdown or dedicated page

**Notifications (UI Only):**
- Toast notifications for:
  - Login success
  - Item added to cart
  - Profile updated
  - Booking confirmed
- Position: Top-right corner
- Auto-dismiss after 3 seconds

**Loading States:**
- Skeleton loaders for:
  - Vehicle cards
  - Product grids
  - Dashboard widgets
- Spinner for form submissions
- Progress bar for multi-step forms

**Error Handling:**
- 404 Page with "Back to Home" button
- Error boundaries for React errors
- Form validation errors (inline)
- Network error messages

**Accessibility:**
- Semantic HTML (nav, main, section, article)
- Alt text for all images
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Sufficient color contrast

### 12. MOCK DATA & DEMO ACCOUNTS

**Demo Users (`data/mockUsers.js`):**
```javascript
[
  {
    email: "demo@homewash.com",
    password: "demo123",
    name: "John Doe",
    phone: "+91 98765 43210",
    avatar: "/images/avatars/user1.jpg",
    addresses: [
      {
        id: 1,
        label: "Home",
        line1: "123 Marine Drive",
        line2: "Kochi",
        city: "Kochi",
        state: "Kerala",
        pincode: "682001",
        isDefault: true
      }
    ],
    savedVehicles: [1, 5, 12] // Vehicle IDs
  }
]
```

**Generate:**
- 30+ car entries (BMW, Audi, Mercedes, Honda, Toyota, Maruti, etc.)
- 20+ bike entries (Royal Enfield, Yamaha, Honda, Bajaj, etc.)
- 30+ product entries across 4 categories
- 10+ mock bookings for history

## UI/UX Requirements

### Design Specifications:

**Colors:**
```css
/* Light Mode */
--primary: #2563eb
--secondary: #0891b2
--accent: #f59e0b
--success: #10b981
--error: #ef4444
--text: #0f172a
--background: #ffffff

/* Dark Mode */
--primary: #3b82f6
--secondary: #06b6d4
--accent: #fbbf24
--success: #34d399
--error: #f87171
--text: #f1f5f9
--background: #0f172a
```

**Typography:**
- Font Family: Inter or System UI
- Headings: 700 weight
- Body: 400 weight
- Buttons: 500 weight

**Spacing:**
- Use Tailwind's spacing scale consistently
- Section padding: py-12 md:py-16 lg:py-20
- Card padding: p-6
- Button padding: px-6 py-3

**Shadows:**
- Cards: shadow-md hover:shadow-lg
- Modals: shadow-2xl
- Buttons: shadow-sm

**Animations:**
- Page transitions: 200ms ease
- Hover effects: 150ms ease
- Modal open: 300ms ease-out
- Toast slide-in: 250ms ease

### Component Styling:

**Button Variants:**
```jsx
// Primary
className="bg-primary-600 text-white hover:bg-primary-700 px-6 py-3 rounded-lg font-medium transition-colors"

// Secondary
className="bg-gray-100 text-gray-900 hover:bg-gray-200 px-6 py-3 rounded-lg font-medium transition-colors"

// Outline
className="border-2 border-primary-600 text-primary-600 hover:bg-primary-50 px-6 py-3 rounded-lg font-medium transition-colors"

// Ghost
className="text-primary-600 hover:bg-primary-50 px-6 py-3 rounded-lg font-medium transition-colors"
```

**Card Styling:**
```jsx
className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow p-6"
```

**Input Styling:**
```jsx
className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
```

## Routing Configuration
```javascript
// router/AppRouter.jsx
const routes = [
  // Public Routes
  { path: "/", element:  },
  { path: "/login", element:  },
  { path: "/signup", element:  },
  
  // Protected Routes
  { path: "/dashboard", element:  },
  { path: "/profile", element:  },
  
  // Vehicles
  { path: "/vehicles", element:  },
  { path: "/vehicles/:category", element:  },
  { path: "/vehicles/:category/:brand", element:  },
  { path: "/vehicles/:category/:brand/:id", element:  },
  
  // Shop
  { path: "/shop", element:  },
  { path: "/shop/product/:id", element:  },
  { path: "/cart", element:  },
  
  // 404
  { path: "*", element:  }
];
```

## Development Priorities

### PHASE 1 - Core Foundation (Build First):
1. ✅ Project setup with Vite + Tailwind
2. ✅ Folder structure and routing
3. ✅ Common components (Button, Input, Card, Modal)
4. ✅ Layout (Header, Footer)
5. ✅ AuthContext and protected routes
6. ✅ Mock data files

### PHASE 2 - Authentication & Profile:
7. ✅ Login/Signup pages with validation
8. ✅ Profile page with address management
9. ✅ Geolocation integration

### PHASE 3 - Vehicle System:
10. ✅ Vehicle data structure
11. ✅ Category → Brand → Models → Detail flow
12. ✅ Service package selection
13. ✅ WhatsApp booking integration

### PHASE 4 - E-Commerce:
14. ✅ Product data and CartContext
15. ✅ Shop page with filters
16. ✅ Product detail page
17. ✅ Cart page

### PHASE 5 - Dashboard & Polish:
18. ✅ Dashboard with widgets
19. ✅ Landing page
20. ✅ Dark mode
21. ✅ Mobile responsiveness
22. ✅ Animations and loading states

## Testing Checklist

Before considering the project complete, verify:

- [ ] All pages render without errors
- [ ] Navigation works between all routes
- [ ] Login/Signup with demo account works
- [ ] Protected routes redirect correctly
- [ ] Vehicle selection flow is complete
- [ ] WhatsApp opens with correct message format
- [ ] Cart add/remove/update works
- [ ] Profile updates persist (localStorage)
- [ ] Theme toggle works and persists
- [ ] Mobile menu opens and closes
- [ ] All forms validate properly
- [ ] Images have alt text
- [ ] No console errors in browser
- [ ] Responsive on 375px, 768px, 1440px screens
- [ ] Build command runs successfully (npm run build)

## Code Quality Standards

**MUST FOLLOW:**

1. **Component Structure:**
```jsx
// Always follow this pattern:
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';

const ComponentName = ({ prop1, prop2 }) => {
  // State
  const [state, setState] = useState(initial);
  
  // Handlers
  const handleAction = () => {
    // logic
  };
  
  // Render
  return (
    
      {/* JSX */}
    
  );
};

export default ComponentName;
```

2. **Naming Conventions:**
   - Components: PascalCase (VehicleCard.jsx)
   - Functions: camelCase (handleSubmit)
   - Constants: UPPER_SNAKE_CASE (MAX_PRICE)
   - CSS Classes: kebab-case or Tailwind utilities

3. **Comments:**
   - Add comments for complex logic
   - Document API-like functions with JSDoc
   - Explain non-obvious code decisions

4. **Error Handling:**
```javascript
try {
  // risky operation
} catch (error) {
  console.error('Operation failed:', error);
  // Show user-friendly error message
}
```

5. **Props Validation:**
   - Use PropTypes or TypeScript
   - Provide default props where appropriate

## Final Deliverables

Generate the following files and structure:
homewash/
├── public/
│   ├── images/          # Placeholder images or Unsplash URLs
│   └── vite.svg
├── src/
│   ├── [Full structure as specified above]
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── package.json
├── README.md            # Setup and run instructions
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── index.html

**README.md should include:**
- Project description
- Features list
- Tech stack
- Installation steps
- How to run locally
- Demo credentials
- Folder structure explanation
- Screenshots section (placeholder text)
- Future roadmap

## Special Instructions

1. **Use placeholder images from Unsplash:**
   - Cars: `https://source.unsplash.com/800x600/?luxury-car,bmw`
   - Bikes: `https://source.unsplash.com/800x600/?motorcycle,bike`
   - Products: `https://source.unsplash.com/400x400/?car-products`
   - Avatars: `https://ui-avatars.com/api/?name=John+Doe&size=200`

2. **Mock data should be realistic:**
   - Real brand names
   - Realistic pricing (₹299 to ₹2999)
   - Believable addresses in Indian cities
   - Proper date/time formats

3. **Code should be production-quality:**
   - No hardcoded values (use constants)
   - DRY principle (reusable components)
   - Proper file organization
   - Clean, readable code
   - Meaningful variable names

4. **Make it demo-ready:**
   - No broken images
   - No empty states without messaging
   - Loading indicators where appropriate
   - Smooth transitions
   - Professional copy/text

## Success Criteria

The project is complete when:
✅ I can run `npm install && npm run dev` and see the landing page  
✅ I can signup, login, and access protected pages  
✅ I can select a vehicle and see the "Book via WhatsApp" flow  
✅ I can add products to cart and view cart summary  
✅ The dashboard shows personalized information  
✅ Dark mode works throughout the app  
✅ It looks professional on mobile, tablet, and desktop  
✅ There are no console errors  
✅ Code is clean, commented, and well-organized  

---

## BEGIN IMPLEMENTATION

Now, generate the complete HomeWash application following all specifications above. Start with:

1. **Project initialization files** (package.json, vite.config.js, tailwind.config.js)
2. **Core structure** (folder setup, App.jsx, main.jsx)
3. **Layout components** (Header, Footer)
4. **Routing setup** (AppRouter, ProtectedRoute)
5. **Context providers** (AuthContext, CartContext, ThemeContext)
6. **Mock data files** (vehicles, products, users)
7. **Page components** (start with Landing, Login, Dashboard)
8. **Feature components** (vehicle cards, product cards, etc.)
9. **Common components** (Button, Input, Card, Modal)
10. **Styling** (globals.css with Tailwind imports and custom styles)Continue11:16 PMPrioritize functionality over perfection. Build a working prototype that demonstrates all core features.
IMPORTANT: Generate complete, functional code - not pseudocode or partial implementations. Every component should be fully working with proper imports, exports, and integration with the rest of the system.
Let me know if you need any clarification before starting!

---

## 🎯 Alternative: Simplified Single-Prompt Version

If the above is too detailed, use this condensed version:
```markdown
Build a complete React app called "HomeWash" - a vehicle washing service booking platform.

**Stack:** React + Vite + Tailwind CSS + React Router

**Core Features:**
1. Auth system (login/signup with demo account)
2. Vehicle selection: Categories (Car/Bike) → Brands → Models → Service packages
3. WhatsApp booking integration (generate pre-filled message with booking details)
4. E-commerce shop for washing products with cart functionality
5. User dashboard with booking history and quick actions
6. Profile management with address and geolocation
7. Dark/light theme toggle
8. Fully responsive mobile-first design

**Pages Needed:**
- Landing page (hero, features, how it works)
- Login/Signup
- Dashboard (bookings, stats, quick actions)
- Profile (edit info, manage addresses)
- Vehicle categories → brands → models → detail
- Shop → product detail → cart
- 404 page

**Key Requirements:**
- Use Context API for state (Auth, Cart, Theme)
- Mock data for 30+ vehicles and 30+ products
- All forms should validate
- WhatsApp redirect with booking details
- LocalStorage for persistence
- Professional UI with smooth animations
- Include loading states and error handling
- Must be demo-ready with no broken features

**Mock Data:**
- Demo user: demo@homewash.com / demo123
- Vehicles: Mix of cars (BMW, Audi, Maruti) and bikes (Royal Enfield, Yamaha)
- Products: Shampoos, polishes, tools, bundles
- Service packages: Basic (₹299), Standard (₹599), Premium (₹999), Deep Clean (₹1999)

Generate the complete project structure with all components, pages, contexts, mock data, and styling. Make it production-quality and portfolio-worthy.
```

