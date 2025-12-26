# 🚀 Quick Start Guide

## Installation & Setup

### 1. Navigate to Project
```bash
cd pos-retail-store
```

### 2. Dependencies Already Installed
Dependencies have been installed. If you need to reinstall:
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

Application will be available at: **http://localhost:5173**

## 🔐 Demo Credentials

Use any of these to login:

**Admin Account:**
- Email: `admin@pos.com`
- Password: `admin123`

**Cashier Account:**
- Email: `cashier@pos.com`
- Password: `cashier123`

**Manager Account:**
- Email: `manager@pos.com`
- Password: `manager123`

## 🎯 Application Tour

### 1️⃣ Login
- Open http://localhost:5173
- Enter credentials above
- Click "Sign In"

### 2️⃣ Dashboard
- View service cards
- See quick stats
- Select a service to begin

### 3️⃣ Mail & Ship
**Create Shipment:**
1. Click "Mail/Ship" → "Create Shipment"
2. Enter package weight and dimensions
3. Add destination address
4. Select carrier (UPS, FedEx, USPS, DHL)
5. Review and create
6. Get tracking number!

**Drop-Off Package:**
1. Click "Mail/Ship" → "Drop-Off Package"
2. Enter tracking number (starts with "TRK")
3. Add contact info
4. Get receipt!

### 4️⃣ Print & Scan
1. Click "Print/Scan"
2. Configure job:
   - Pages, copies
   - Paper size
   - Color mode
   - Resolution
   - Double-sided option
3. See real-time price
4. Create job
5. Get Job ID!

### 5️⃣ Support Tickets
1. Click "Support" in header
2. View existing tickets
3. Create new ticket:
   - Title & description
   - Priority level
   - Category
4. Track status!

## 📁 Project Structure Highlights

```
src/
├── app/              # Main app & routes
├── features/         # All features (auth, dashboard, mail-ship, etc.)
├── components/       # Shared UI components
├── stores/           # Zustand state management
├── services/         # API services
└── utils/            # Helper functions
```

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🎨 Customization

### Add New Feature
1. Create folder in `src/features/your-feature/`
2. Add:
   - `pages/` - Your pages
   - `your-feature.types.ts` - TypeScript types
   - `your-feature.service.ts` - Business logic
   - `your-feature.mock.ts` - Mock data
   - `your-feature.store.ts` - State (if needed)

3. Add route in `src/app/routes.tsx`
4. Done!

### Styling
- All styling uses **Tailwind CSS**
- Components use **shadcn/ui**
- Customize in `tailwind.config.js`
- CSS variables in `src/styles/index.css`

### Mock Data → Real API
Replace mock service methods:

**Before (Mock):**
```typescript
static async getUsers() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockUsers;
}
```

**After (Real API):**
```typescript
static async getUsers() {
  const response = await axiosInstance.get('/users');
  return response.data;
}
```

## 🚨 Troubleshooting

### Port Already in Use
If port 5173 is busy:
1. Stop other Vite processes
2. Or change port in `vite.config.ts`:
```typescript
export default defineConfig({
  server: { port: 3000 }
})
```

### Build Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

### Type Errors
Check `tsconfig.json` is properly configured with path aliases.

## 📖 Learn More

- **README.md** - Full documentation
- **PROJECT_OVERVIEW.md** - Detailed architecture
- **Tailwind CSS** - https://tailwindcss.com
- **shadcn/ui** - https://ui.shadcn.com
- **Zustand** - https://github.com/pmndrs/zustand

## 💡 Tips

1. **State Management**: Use Zustand only for global state
2. **Components**: Always use shadcn/ui components
3. **Types**: Define types in `*.types.ts` files
4. **Services**: Keep API logic in `*.service.ts` files
5. **Mock Data**: Easy to swap for real API calls

## 🎉 You're Ready!

Start building amazing POS features! 🚀

Questions? Check PROJECT_OVERVIEW.md for detailed information.

