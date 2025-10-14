# Firefly Energy Bot System - Design Guidelines

## Design Approach: Utility-First B2B System

**Selected Framework:** Material Design 3 with custom enterprise adaptations
**Rationale:** Information-dense B2B application requiring clear data hierarchy, excellent readability, and professional credibility. Material Design provides robust patterns for dashboards, data display, and conversational interfaces.

**Core Principles:**
- Technical clarity over decorative elements
- Data accessibility and scannable layouts
- Professional trust through clean execution
- Efficient user workflows for distributors

---

## Color Palette

**Light Mode:**
- Primary: 210 100% 45% (Deep blue - trust, technology)
- Primary Variant: 210 95% 35% (Darker blue for depth)
- Secondary: 25 85% 55% (Warm orange accent - energy, innovation)
- Surface: 0 0% 98% (Off-white backgrounds)
- Surface Variant: 210 15% 95% (Subtle blue-tinted containers)
- Text Primary: 210 20% 15% (Near-black with blue undertone)
- Text Secondary: 210 15% 45%
- Border: 210 20% 88%
- Success: 145 65% 42% (Battery status indicators)
- Warning: 38 92% 50%

**Dark Mode:**
- Primary: 210 90% 65% (Lighter blue for contrast)
- Surface: 210 15% 10% (Deep blue-black)
- Surface Variant: 210 20% 15%
- Text Primary: 210 5% 95%
- Text Secondary: 210 8% 70%
- Border: 210 20% 25%

---

## Typography

**Font Stack:** 
- Primary: 'Inter' (via Google Fonts) - excellent readability for data
- Monospace: 'JetBrains Mono' (technical specs, pricing)

**Scale:**
- Headings: font-semibold
  - H1: text-4xl lg:text-5xl (Hero sections)
  - H2: text-3xl lg:text-4xl (Section headers)
  - H3: text-2xl (Card titles, subsections)
  - H4: text-xl (Component headers)
- Body: text-base leading-relaxed (16px, optimal for reading)
- Small: text-sm (Metadata, captions)
- Micro: text-xs (Labels, timestamps)

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: space-y-2, gap-2 (related items)
- Standard: space-y-4, gap-4 (component internal)
- Section: space-y-8, py-12 lg:py-16 (major sections)
- Page margins: px-4 md:px-6 lg:px-8

**Grid System:**
- Container: max-w-7xl mx-auto
- Dashboard: grid-cols-1 lg:grid-cols-4 gap-6 (sidebar + content)
- Chat interface: Fixed right sidebar 400px on desktop, full-width mobile

---

## Component Library

### Website Chat Interface

**Chat Widget:**
- Fixed bottom-right position (bottom-6 right-6)
- Trigger button: Rounded-full w-14 h-14, primary color with white icon
- Chat panel: w-96 max-w-full h-[600px], rounded-2xl shadow-2xl
- Message bubbles: User (primary bg, white text, rounded-2xl rounded-br-md), Bot (surface-variant bg, text-primary, rounded-2xl rounded-bl-md)
- Input area: Sticky bottom with border-t, flex gap-2

**Product Cards in Chat:**
- Compact horizontal layout: flex items-start gap-4
- Image: 80x80 rounded-lg
- Specs list: Grid 2 columns, text-sm with icons
- Quick actions: Outlined buttons for "View Details" / "Get Quote"

### Admin Dashboard

**Navigation:**
- Left sidebar: w-64, sticky top-0 h-screen
- Logo at top, navigation items with icons (Heroicons)
- Active state: primary bg with rounded-lg

**Dashboard Cards:**
- Surface bg, rounded-xl, p-6
- Header: flex justify-between items-center mb-4
- Metric display: text-3xl font-bold with trend indicator
- Charts: Integrate Chart.js with primary color scheme

**Data Tables:**
- Alternating row backgrounds (surface vs surface-variant)
- Sticky header with border-b-2
- Row hover: surface-variant bg
- Actions column: Right-aligned icon buttons

**Chat History View:**
- Timeline layout with vertical line connector
- Each conversation: Card with user info, timestamp, message preview
- Expandable accordion for full conversation

### Product Recommendation Engine

**Filter Panel:**
- Sticky left sidebar on desktop, collapsible on mobile
- Checkbox groups for: Application Type, Capacity Range, Temperature Range
- Slider inputs for quantity-based pricing

**Results Grid:**
- 2-3 columns responsive (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Product cards: Image top, specs below, CTA button at bottom
- Comparison mode: Side-by-side table view toggle

### Pricing Calculator

**Interactive Form:**
- Step-by-step wizard: Order Quantity → Application Type → Review
- Progress indicator at top
- Live calculation display in sticky right panel
- Breakdown table: Rows for MSRP, Discount, Distributor Margin, Retailer Margin
- Total emphasized with larger text and primary bg

---

## Images

**Hero Section Image:**
- Full-width hero (h-[500px] lg:h-[600px]) with gradient overlay (from-black/60 to-black/30)
- Image: Battery technology close-up showing carbon foam structure, high-tech industrial setting
- Position: Center content with backdrop-blur-sm on overlay for readability

**Product Images:**
- Clean product shots on white/light backgrounds
- Consistent aspect ratio: 4:3 for cards, 16:9 for details
- Technical diagrams for OASIS Microcell technology explanation

**Dashboard:**
- Icon-based visualizations, minimal photography
- Data visualization graphics for performance metrics

---

## Interactions & Animations

**Minimal, Purposeful Motion:**
- Chat messages: Slide-in from bottom (translate-y-4 to translate-y-0, 200ms)
- Dashboard cards: Stagger fade-in on load (100ms delay between items)
- Hover states: Scale-102 for cards, underline for links
- No decorative scroll animations

**Loading States:**
- Skeleton screens for chat history and product grids
- Spinner for real-time AI responses (primary color, size-6)

---

## Accessibility & Dark Mode

- All form inputs maintain dark mode styling with proper contrast
- Focus rings: ring-2 ring-primary ring-offset-2
- ARIA labels for all interactive elements
- Chat messages marked with role="log" for screen readers
- Keyboard navigation: Tab through all interactive elements, Enter to submit