# 🌱 EcoFinds - Sustainable Second-Hand Marketplace

EcoFinds is a digital platform that promotes sustainability by enabling users to buy, sell, and donate second-hand items. Think of it as a mix between OLX and OLX Green Edition with a strong eco-focus.

## 🎯 Mission
- **Reduce waste** by giving items a second life
- **Save money** for both buyers and sellers
- **Encourage recycling** and sustainable consumption
- **Build community** around conscious consumption

## ✨ Key Features

### Core Marketplace Features
- **Buy & Sell**: List items for sale with detailed descriptions and photos
- **Donation System**: Donate items to charity or community members
- **Search & Filter**: Find items by category, location, price, condition
- **User Profiles**: Seller ratings, transaction history, wishlists
- **Messaging**: In-app communication between buyers and sellers

### Sustainability Features
- **Carbon Footprint Calculator**: Show environmental impact of reusing vs buying new
- **Eco-Score**: Rate items based on sustainability factors
- **Green Badges**: Recognize eco-conscious sellers and buyers
- **Impact Tracking**: Personal dashboard showing environmental contribution
- **Educational Content**: Tips and articles about sustainable living

### Advanced Features
- **AI-Powered Recommendations**: Suggest items based on user preferences
- **Price Suggestions**: AI-assisted pricing based on market data
- **Condition Assessment**: Standardized item condition ratings
- **Pickup/Delivery Options**: Flexible logistics including eco-friendly delivery
- **Community Features**: Forums, events, local meetups

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Next.js 14** for SSR and routing
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for state management
- **Zustand** for global state

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **PostgreSQL** with Prisma ORM
- **Redis** for caching and sessions
- **JWT** for authentication
- **Cloudinary** for image storage

### Additional Services
- **Stripe** for payments
- **SendGrid** for email notifications
- **Google Maps API** for location services
- **OpenAI API** for AI features

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecofinds
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to see the application.

## 📁 Project Structure

```
ecofinds/
├── frontend/                 # Next.js frontend application
│   ├── components/          # Reusable UI components
│   ├── pages/              # Next.js pages and API routes
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── styles/             # Global styles and Tailwind config
├── backend/                 # Express.js backend API
│   ├── controllers/        # Route controllers
│   ├── models/             # Database models
│   ├── middleware/         # Custom middleware
│   ├── routes/             # API routes
│   └── services/           # Business logic
├── shared/                  # Shared types and utilities
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Shared utility functions
├── docs/                   # Documentation
├── scripts/                # Build and deployment scripts
└── tests/                  # Test files
```

## 🌟 Key User Flows

### For Sellers
1. **Sign up/Login** → Verify account
2. **List Item** → Upload photos, add description, set price
3. **Manage Listings** → Edit, mark as sold, delete
4. **Handle Inquiries** → Respond to messages, negotiate
5. **Complete Sale** → Arrange pickup/delivery, receive payment

### For Buyers
1. **Browse/Search** → Find items by category or location
2. **View Details** → Check photos, description, seller info
3. **Contact Seller** → Send message, ask questions
4. **Make Purchase** → Negotiate price, arrange payment
5. **Leave Review** → Rate seller and item

### For Donors
1. **Select Donation** → Choose charity or community member
2. **Schedule Pickup** → Arrange collection time
3. **Track Impact** → See where your donation went

## 🎨 Design Principles

- **Clean & Intuitive**: Easy to navigate for all age groups
- **Mobile-First**: Responsive design for all devices
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Fast loading and smooth interactions
- **Sustainability**: Dark mode, efficient rendering

## 📊 Success Metrics

- **User Engagement**: Daily/monthly active users
- **Transaction Volume**: Items sold, money saved
- **Environmental Impact**: CO2 saved, waste diverted
- **Community Growth**: User retention, referral rates
- **Sustainability Score**: Average eco-score of transactions

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the circular economy movement
- Built with sustainability in mind
- Community-driven development approach

---

**Let's make the world more sustainable, one second-hand item at a time! 🌍♻️**
