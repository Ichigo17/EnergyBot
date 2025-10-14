# Firefly Energy Bot System

**AI-Powered Battery Technology Platform - Design Prototype**

Revolutionary chatbot and automation system for Firefly Energy's OASIS Microcell Carbon Foam battery technology.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)

---

## Project Status

**Current Phase: MVP Design Prototype**

This is a fully functional frontend prototype with simulated backend interactions. The UI/UX is production-ready and demonstrates all planned features. Backend integration with OpenAI and database is planned for Phase 2.

**What's Implemented:**
- Complete responsive UI with dark mode
- Interactive chat widget (simulated responses)
- Pricing calculator with real-time calculations
- Product showcase and comparison tables
- Application filtering and selection

**What's Next (Backend Integration):**
- OpenAI API integration for real chat responses
- Database persistence for conversations and leads
- Email automation for reports and follow-ups
- Admin dashboard for analytics

---

## Features

### Implemented Features (Frontend)
- AI Chat Interface - Interactive widget with message handling (backend integration pending)
- Interactive Pricing Calculator - Real-time calculations with discount tiers (1-49: 18%, 50-99: 22%, 100+: 25%)
- Product Showcase - Cards for Marine, RV, Trucking, and Solar batteries with specs
- Technology Comparison - Performance table comparing Firefly MCF vs VRLA AGM vs Lithium
- Dark Mode Support - Theme toggle with localStorage persistence
- Responsive Design - Mobile-first layout optimized for all screen sizes
- Application Selector - Filter products by use case

### Planned Features (Backend Integration)
- OpenAI Chat Integration - Real AI responses trained on Firefly documentation
- Database Persistence - PostgreSQL for conversations, leads, and analytics
- Email Automation - Daily/weekly reports and distributor follow-ups
- Admin Dashboard - Chat history viewer and performance tracking
- WebSocket Support - Real-time updates and notifications

---

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **Tailwind CSS** for utility-first styling
- **Shadcn UI** component library
- **Wouter** for lightweight routing
- **TanStack Query** for server state management

### Backend (Ready for Integration)
- **Express.js** server
- **OpenAI API** (configured, integration pending)
- **In-memory storage** (ready for PostgreSQL migration)
- **Session management** with express-session

### Design
- **Material Design 3** principles
- **Inter** font family for optimal readability
- **Professional blue color scheme** (trust & technology)
- **Accessible contrast ratios** (WCAG compliant)

---

## Prerequisites

- **Node.js** 20.x or higher
- **OpenAI API Key** (required for backend integration - [Get one here](https://platform.openai.com/api-keys))

---

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/firefly-energy-bot.git
cd firefly-energy-bot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
SESSION_SECRET=your_session_secret_here
```

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

---

## Project Structure

```
firefly-energy-bot/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── lib/             # Utilities and config
│   │   └── App.tsx          # Main app component
│   └── index.html
├── server/                   # Backend Express server
│   ├── routes.ts            # API routes
│   ├── storage.ts           # Data storage interface
│   └── index.ts             # Server entry point
├── shared/                   # Shared types and schemas
│   └── schema.ts
└── design_guidelines.md     # Design system documentation
```

---

## Design System

The application follows a **Material Design 3** approach optimized for B2B applications:

- **Primary Color**: Deep Blue (#0066CC) - trust & technology
- **Secondary Color**: Warm Orange - energy & innovation  
- **Typography**: Inter font family for readability
- **Spacing**: Consistent 4px/8px/16px grid system
- **Components**: Shadcn UI with custom enterprise adaptations

See `design_guidelines.md` for complete design specifications.

---

## API Integration (Planned)

The following endpoints are planned for backend implementation:

### Chat Endpoint
```typescript
POST /api/chat
Body: { message: string, context?: object }
Response: { reply: string, suggestions?: string[] }
```

### Pricing Endpoint
```typescript
POST /api/pricing
Body: { quantity: number, application: string }
Response: { msrp, discount, finalPrice, margins }
```

Currently, the frontend uses simulated data for demonstration purposes.

---

## Deployment

### Deploy to Replit
1. Fork this repository
2. Import to Replit
3. Add environment variables in Secrets
4. Click "Run" button

### Deploy to Vercel/Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Deploy to Production Server
```bash
npm run build
npm start
```

---

## Firefly Energy Data

### Product Portfolio
- **Marine Batteries** - Superior vibration resistance for boats & yachts
- **RV Batteries** - Compact, maintenance-free off-grid power
- **Trucking Solutions** - Fast-charging for commercial fleets
- **Solar Storage** - Scalable renewable energy storage

### Key Metrics
- **15,000+** batteries deployed in North America
- **3,600+** cycle life at 50% DOD
- **90-95%** efficiency rating
- **-20°C to +60°C** operating temperature range

### Pricing Structure
- 1-49 units: 18% discount + drop shipping
- 50-99 units: 22% discount + loyalty rebates
- 100+ units: 25% discount + extended demo

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is proprietary software owned by Firefly Energy.

---

## Support

For technical support or partnership inquiries:
- **Email**: support@fireflyenergy.com
- **Website**: https://fireflyenergy.com
- **Documentation**: See `/docs` folder

---

## Development Roadmap

### Phase 1: Design Prototype (COMPLETED)
- Complete responsive UI/UX
- Interactive components with simulated data
- Dark mode and theme system
- Product showcase and comparison tools

### Phase 2: Backend Integration (IN PROGRESS)
- OpenAI API integration for real chat
- PostgreSQL database setup
- Email automation system
- Lead capture and storage

### Phase 3: Production Features (PLANNED)
- Admin dashboard with analytics
- Real-time inventory tracking
- Distributor portal
- Advanced reporting

---

**Built by Firefly Energy - Revolutionizing Battery Technology**
