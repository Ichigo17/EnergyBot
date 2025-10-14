# Firefly Energy Bot System

<div align="center">
  
  **AI-Powered Battery Technology Platform**
  
  Revolutionary chatbot and automation system for Firefly Energy's OASIS Microcell Carbon Foam battery technology.

  [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat&logo=openai&logoColor=white)](https://openai.com/)

</div>

---

## 🚀 Features

### Core Functionality
- **🤖 AI Chat Assistant** - OpenAI-powered chatbot answering product questions, specifications, and technical comparisons
- **💰 Interactive Pricing Calculator** - Real-time pricing calculations based on order quantity with automatic discount tiers
- **🔍 Product Recommendation Engine** - AI-driven battery recommendations for Marine, RV, Trucking, and Solar applications
- **📊 Technology Comparison** - Side-by-side performance metrics (Firefly MCF vs VRLA AGM vs Lithium)
- **🌓 Dark Mode Support** - Full theme toggle with system preference detection
- **📱 Responsive Design** - Optimized for mobile, tablet, and desktop

### Future Automation (Phase 2)
- ⏰ Daily/weekly distributor performance reports via email
- 📧 Automated follow-up sequences for potential distributors  
- 📰 Weekly product update notifications to distributor network

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for blazing-fast development
- **Tailwind CSS** for utility-first styling
- **Shadcn UI** component library
- **Wouter** for lightweight routing
- **TanStack Query** for server state management

### Backend
- **Express.js** server
- **OpenAI API** for AI chat capabilities
- **In-memory storage** (scalable to PostgreSQL)
- **WebSocket support** (via ws library)

### Design
- **Material Design 3** principles
- **Inter** font family for optimal readability
- **Professional blue color scheme** (trust & technology)
- **Accessible contrast ratios** (WCAG compliant)

---

## 📋 Prerequisites

- **Node.js** 20.x or higher
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

---

## 🔧 Installation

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

## 📁 Project Structure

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

## 🎨 Design System

The application follows a **Material Design 3** approach optimized for B2B applications:

- **Primary Color**: Deep Blue (#0066CC) - trust & technology
- **Secondary Color**: Warm Orange - energy & innovation  
- **Typography**: Inter font family for readability
- **Spacing**: Consistent 4px/8px/16px grid system
- **Components**: Shadcn UI with custom enterprise adaptations

See `design_guidelines.md` for complete design specifications.

---

## 🔌 API Integration

### Chat Endpoint (Coming Soon)
```typescript
POST /api/chat
Body: { message: string, context?: object }
Response: { reply: string, suggestions?: string[] }
```

### Pricing Calculator
```typescript
POST /api/pricing
Body: { quantity: number, application: string }
Response: { msrp, discount, finalPrice, margins }
```

---

## 🚢 Deployment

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

## 📊 Firefly Energy Data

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

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is proprietary software owned by Firefly Energy.

---

## 🆘 Support

For technical support or partnership inquiries:
- **Email**: support@fireflyenergy.com
- **Website**: https://fireflyenergy.com
- **Documentation**: See `/docs` folder

---

## 🗺️ Roadmap

### Phase 1: MVP (Current)
- ✅ AI chat interface
- ✅ Pricing calculator
- ✅ Product showcase
- ✅ Technology comparison

### Phase 2: Automation
- ⏳ Email reporting system
- ⏳ Automated distributor follow-ups
- ⏳ Weekly product updates
- ⏳ Lead capture & CRM integration

### Phase 3: Enterprise
- ⏳ Admin dashboard
- ⏳ Real-time inventory tracking
- ⏳ Multi-language support
- ⏳ Advanced analytics

---

<div align="center">
  
  **Built with ⚡ by Firefly Energy**
  
  Revolutionizing Battery Technology Since 2000s
  
</div>
