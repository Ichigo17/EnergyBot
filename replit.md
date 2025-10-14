# Firefly Energy Bot System

## Project Overview
An AI-powered chatbot and automation platform for Firefly Energy's revolutionary OASIS Microcell Carbon Foam battery technology. The system provides intelligent product recommendations, pricing calculations, and technical support for distributors and customers across Marine, RV, Trucking, and Solar applications.

## Current State
**Status**: MVP Phase Complete - Design Prototype Ready  
**Version**: 1.0.0  
**Last Updated**: January 2025

### Completed Features
- ✅ AI-powered chat widget with simulated responses
- ✅ Interactive pricing calculator with discount tiers
- ✅ Product showcase for all four applications (Marine, RV, Trucking, Solar)
- ✅ Technology comparison table (Firefly MCF vs competitors)
- ✅ Application selector with filtering
- ✅ Dark/light theme toggle with persistence
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Professional design system based on Material Design 3

### Mock Data (To Remove)
Currently using mock/placeholder data in:
- `client/src/pages/Home.tsx` - Product array (lines marked with `//todo: remove mock functionality`)
- `client/src/components/ChatWidget.tsx` - Simulated AI responses
- All example components in `client/src/components/examples/` folder

## Recent Changes
- **2025-01**: Initial MVP development completed
  - Created comprehensive component library
  - Implemented chat widget with message handling
  - Built pricing calculator with real-time calculations
  - Added technology comparison and stats sections
  - Established design system with Firefly branding

## Technology Architecture

### Frontend Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Shadcn UI
- **Routing**: Wouter (lightweight)
- **State Management**: TanStack Query v5
- **Icons**: Lucide React

### Backend Stack
- **Server**: Express.js
- **Storage**: In-memory (MemStorage) - ready for PostgreSQL migration
- **API Integration**: OpenAI (configured, not yet integrated)
- **Session Management**: express-session with memory store

### Design System
- **Approach**: Material Design 3 for B2B applications
- **Primary Color**: Deep Blue (210 100% 45%) - trust & technology
- **Typography**: Inter (primary), JetBrains Mono (code/pricing)
- **Spacing**: 4px/8px/16px/24px grid system
- **Components**: Shadcn UI with custom enterprise styling

## Project Structure
```
├── client/                 # Frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page-level components
│   │   ├── lib/           # Utils and config
│   │   └── App.tsx        # Main app router
├── server/                 # Backend application
│   ├── routes.ts          # API endpoints (to be implemented)
│   ├── storage.ts         # Data storage interface
│   └── index.ts           # Server entry point
├── shared/                 # Shared types between FE/BE
│   └── schema.ts          # Zod schemas and types
└── design_guidelines.md   # Complete design specifications
```

## User Preferences & Workflow
- **Development Approach**: Design-first with functional prototypes
- **Code Style**: TypeScript strict mode, functional components with hooks
- **Testing Strategy**: E2E testing with Playwright (planned)
- **Deployment**: Replit-first, GitHub-ready

## Key Product Information

### Firefly Battery Applications
1. **Marine** (40% market) - Fishing vessels, yachts, navigation buoys
2. **RV** (25% market) - Class A/B RVs, silent off-grid living
3. **Energy Backup** (25% market) - Solar microgrids, remote installations
4. **Other** (10% market) - Trucking fleets, commercial applications

### Technical Specifications
- **Cycle Life**: 3,600+ cycles at 50% DOD
- **Efficiency**: 90-95% (vs 75-85% AGM, 92-98% Lithium)
- **Temperature**: -20°C to +60°C operating range
- **Safety**: Non-flammable, thermal runaway resistant

### Pricing Structure (MSRP: $450)
- **1-49 units**: 18% discount → $369/unit
- **50-99 units**: 22% discount → $351/unit
- **100+ units**: 25% discount → $337.50/unit
- **Margins**: Distributor $85, Retailer $85

### Business Goals
- Target: 500 batteries/month for solo distribution rights
- Markets: Florida, Texas, California (expanding to NE, Midwest, Pacific-NW)
- Channels: Marine dealers, RV dealerships, fleet managers, solar installers

## Next Phase: Full Implementation

### Backend Integration (Phase 2)
1. **OpenAI Chat Integration**
   - Implement streaming responses
   - Train on Firefly product documentation
   - Add conversation history storage
   - Create product knowledge base

2. **Data Persistence**
   - Migrate from MemStorage to PostgreSQL
   - Add conversation logging
   - Implement user/distributor accounts
   - Store pricing quotes and leads

3. **Email Automation**
   - Daily/weekly distributor reports
   - Automated follow-up sequences
   - Product update notifications
   - Integration with SendGrid/Resend

### Admin Dashboard (Phase 3)
- Chat history viewer
- Lead management
- Analytics dashboard
- Distributor performance tracking

## Environment Variables
```env
OPENAI_API_KEY=<set in Replit Secrets>
SESSION_SECRET=<set in Replit Secrets>
```

## Deployment Notes
- **Development**: `npm run dev` (port 5000)
- **Production Build**: `npm run build`
- **Server**: Vite serves both frontend and backend on same port
- **Auto-restart**: Workflow restarts on file changes

## Known Issues & TODOs
- [ ] Replace mock chat responses with OpenAI API
- [ ] Remove all mock product data
- [ ] Implement real pricing API endpoint
- [ ] Add admin authentication
- [ ] Set up email service integration
- [ ] Create database migrations
- [ ] Add comprehensive error handling
- [ ] Implement rate limiting for chat API

## Testing Strategy
- **Unit Tests**: Not yet implemented
- **E2E Tests**: Playwright tests planned for chat flow, pricing calculator
- **Manual Testing**: All UI components tested in isolation via examples/

## Performance Considerations
- Chat widget uses lazy loading
- Images optimized for web delivery
- Dark mode preference cached in localStorage
- Tailwind purges unused CSS in production

## Security Notes
- API keys stored in environment variables (never committed)
- Session secrets properly configured
- CORS configured for production domains
- Input validation using Zod schemas

---

*This document serves as the project's memory across sessions. Update it whenever significant changes are made to architecture, features, or user preferences.*
