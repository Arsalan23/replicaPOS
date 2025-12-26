# POS Retail Store

A modern Point of Sale (POS) system built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 18** + **Vite** - Fast development and build tooling
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality UI components
- **Zustand** - Lightweight state management
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons

## Architecture

This project follows a **feature-based architecture** for scalability and maintainability:

```
src/
├── app/                    # Application core
│   ├── App.tsx
│   ├── main.tsx
│   └── routes.tsx
├── assets/                 # Static assets
│   ├── images/
│   └── icons/
├── components/             # Shared components
│   ├── ui/                # shadcn/ui components
│   ├── common/            # Common reusable components
│   └── layout/            # Layout components
├── features/              # Feature modules
│   ├── auth/              # Authentication
│   ├── dashboard/         # Main dashboard
│   ├── mail-ship/         # Shipping services
│   ├── print-scan/        # Print/scan services
│   ├── remote-services/   # Remote support services
│   └── support-tickets/   # Support ticket system
├── services/              # API services
├── stores/                # Zustand stores
├── hooks/                 # Custom React hooks
├── utils/                 # Utility functions
├── mocks/                 # Mock data
├── types/                 # TypeScript types
└── styles/                # Global styles
```

Each feature module contains:
- `pages/` - Page components
- `components/` - Feature-specific components
- `*.types.ts` - TypeScript type definitions
- `*.service.ts` - API service functions
- `*.store.ts` - Zustand state management (if needed)
- `*.mock.ts` - Mock data for development

## Features

### ✅ Authentication
- Login with email/password
- Account verification (OTP)
- Password reset

### ✅ Dashboard
- Service selection interface
- Quick stats and metrics
- Role-based access

### ✅ Mail & Ship
- Create shipments with tracking
- Package drop-off processing
- Multiple carrier support (UPS, FedEx, USPS, DHL)
- Label printing

### ✅ Print & Scan
- Print job configuration
- Scan document services
- Custom settings (paper size, resolution, color mode)
- Pricing calculator

### ✅ Remote Services
- Transcription services
- Translation services
- Typing/Data entry
- Support packages

### ✅ Support Tickets
- Create and manage tickets
- Priority and status tracking
- Category management
- Assignment workflow

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pos-retail-store
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser at `http://localhost:5173`

## Demo Credentials

```
Email: admin@pos.com
Password: admin123

Email: cashier@pos.com
Password: cashier123

Email: manager@pos.com
Password: manager123
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Guidelines

### Code Style
- Use TypeScript for type safety
- Follow feature-based architecture
- Keep components small and focused
- Use Tailwind CSS for styling (no custom CSS)
- Prefer composition over inheritance

### State Management
- Use Zustand only for global/shared state
- Keep local state in components when possible
- Persist auth state using Zustand middleware

### API Integration
- Services use mock data currently
- Easy to replace with real API calls
- Axios interceptors configured for auth
- Ready for backend integration

### Component Structure
- Use shadcn/ui components for UI
- Keep business logic in services
- Maintain clear separation of concerns

## Future Enhancements

- [ ] Checkout & Payment processing
- [ ] Inventory management
- [ ] Customer management
- [ ] Reports and analytics
- [ ] Multi-location support
- [ ] Real-time notifications
- [ ] Receipt printing
- [ ] Barcode scanning

## Contributing

1. Follow the existing code style
2. Write clean, maintainable code
3. Test your changes thoroughly
4. Update documentation as needed

## License

MIT

## Support

For issues and questions, please use the support ticket system in the application or contact the development team.
