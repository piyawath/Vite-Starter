# Smart Pay Design Guidelines

## Design Approach
**Selected System**: Material Design 3 (Mobile-First)
**Rationale**: Utility-focused payment management app requiring clear information hierarchy, touch-optimized interactions, and mobile-native patterns. Material Design's elevation system and component library align perfectly with financial application needs.

**Key Principles**:
- Trust through clarity: Every interaction must feel secure and predictable
- Mobile-native first: Touch targets, gestures, and safe areas are paramount
- Information hierarchy: Payment status and critical data always immediately scannable

## Typography System

**Font Family**: Inter (Google Fonts)
```
Primary: Inter (weights 400, 500, 600, 700)
```

**Type Scale**:
- Hero/Display: 2xl (24px), font-bold
- Page Titles: xl (20px), font-bold  
- Section Headers: base (16px), font-semibold
- Body Text: sm (14px), font-normal
- Labels/Captions: xs (12px), font-medium
- Micro/Meta: [10px], font-normal

**Line Heights**: Tight (1.2) for headers, relaxed (1.5) for body text

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4, p-6, p-8
- Section spacing: space-y-4, space-y-6
- Card gaps: gap-4
- Tight spacing: space-y-2

**Container Strategy**:
- Mobile screens: Full width with px-6 padding
- Max width for content cards: max-w-sm (384px) for focused mobile views
- Lists/dashboards: Full width with internal padding

**Grid System**:
- Single column default (mobile-first)
- Payment cards: Full width stacked
- Admin dashboard stats: grid-cols-2 gap-4 for key metrics
- Settings forms: Single column with grouped sections

## Component Library

### Navigation
**Top App Bar**:
- Fixed header with backdrop blur
- Title centered, back button left, action buttons right
- Height: h-16 with pt-safe for notch support
- Shadow: subtle bottom border or shadow-sm

**Bottom Navigation** (if needed):
- Sticky bottom with pb-safe
- Icon + label format
- Active state with emphasized icon and label

### Cards & Containers
**Payment Cards**:
- Full-width with rounded-2xl corners
- Shadow-md for elevation
- Internal padding: p-4
- Header with status badge, timestamp
- Body with payment details
- Footer with action buttons

**Modal/Dialog Pattern**:
- Backdrop blur overlay (bg-black/50 backdrop-blur-sm)
- Card centered with max-w-sm
- Rounded-3xl for premium feel
- Slide-up animation on mobile

### Forms
**Input Fields**:
- Full width with rounded-xl borders
- Height: h-12 for touch optimization
- Border on all states
- Label above input (text-xs font-medium)
- Focus ring with offset

**Buttons**:
- Primary: Full width, h-12, rounded-xl, font-semibold
- Secondary: Outlined variant with same dimensions
- Icon buttons: w-12 h-12 rounded-full for circular touch targets
- Button groups: flex gap-4 for spacing

**Dropdowns/Selects**:
- Native select styled with custom arrow
- Full width, h-12, rounded-xl
- Matches input field aesthetics

### Data Display
**Payment Status Badge**:
- Inline-flex with rounded-full
- px-3 py-1 for compact size
- Pending/Approved/Rejected states with distinct treatments
- Icon + text combination

**List Items**:
- Full-width touchable areas (min-h-16)
- Dividers between items (border-b)
- Chevron right for navigable items
- Two-line layout: title + subtitle

**Empty States**:
- Centered icon (size 48-64px)
- Title + description stacked
- Optional CTA button below

### Admin-Specific Components
**Dashboard Stats Cards**:
- Grid of 2 columns (grid-cols-2 gap-4)
- Each card: rounded-2xl, p-6
- Large number display, small label below
- Icon top-right corner

**Payment Review Interface**:
- Full-screen slip image viewer
- Approve/Reject buttons as prominent bottom sheet
- Fixed bottom with pb-safe
- Backdrop blur behind buttons

**Settings Sections**:
- Grouped by category with section headers
- Toggle switches for binary options
- Input fields for editable values
- Save button sticky at bottom

### Overlays & Feedback
**Toast Notifications**:
- Top-positioned with safe area offset
- Rounded-xl, shadow-lg
- Auto-dismiss after 3s
- Icon + message layout

**Loading States**:
- Inline spinners for button actions
- Full-screen overlay for major operations
- Skeleton screens for list loading

**Authentication Screens**:
- Centered card on gradient background
- PIN input with large touch targets
- House number dropdown with search

## Images

**Home Screen Icon**:
- Wallet icon in rounded square container (64px)
- Placed center top of home card
- Decorative, establishes app identity

**QR Code Display**:
- User flow: Prominent QR code image centered (280x280px minimum)
- Display within rounded card container
- Bank details and reference number below
- Description: Standard PromptPay QR code with sharp edges, clearly scannable

**Payment Slip Uploads**:
- Thumbnail preview (120x160px) in submission review
- Full-screen viewer in admin review with pinch-to-zoom
- Description: Bank transfer slip screenshots, typically portrait orientation receipts

**No-Image Scenarios**:
- Empty states use illustrative icons instead of images
- Admin dashboard is data-focused, no imagery needed
- Settings screens are form-based, text-only

## Interaction Patterns

**Touch Optimization**:
- Minimum touch target: 44x44px (h-12 w-12)
- Spacing between tappable elements: minimum 8px (gap-2)
- Active states: scale-95 for tactile feedback
- Swipe gestures: Horizontal swipe for payment card actions (optional)

**Animations**:
- Micro-interactions only: Button press (scale), modal entry (slide-up)
- Page transitions: Simple fade or slide
- No decorative animations - maintain performance
- Loading spinners: Simple circular progress

**Navigation Flow**:
- Linear user flow: Home → Login → QR Display → Upload → Success
- Admin: Home → Login → Dashboard (Tabs: Pending/Approved/All/Settings)
- Back button always available, returns to previous screen
- Modal dismissal via backdrop tap or explicit close button

## Mobile-Specific Considerations

**Safe Areas**: 
- All fixed headers: pt-safe class
- All fixed footers/bottom sheets: pb-safe class
- Horizontal padding: px-6 standard

**Viewport Heights**:
- Use min-h-dvh for dynamic viewport (accounts for address bar)
- Scrollable content areas handle overflow naturally
- Bottom sheets respect keyboard appearance

**Offline States**:
- Clear messaging when network unavailable
- Cached data indication in UI
- Retry mechanisms for failed uploads

**Camera Integration**:
- Native camera trigger for payment slip capture
- Immediate preview before submission
- Re-capture option clearly available

This guideline set creates a professional, trustworthy mobile payment application with excellent usability and native-feeling interactions optimized for touch-based workflows.