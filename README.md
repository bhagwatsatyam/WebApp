# Course Platform Frontend

React frontend for the AI-Enhanced E-Commerce Platform for Online Courses.

## 🚀 Quick Start

### Prerequisites
- Node.js 16 or higher
- npm or yarn

### Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Create `.env.local` file:
   ```env
   REACT_APP_API_URL=http://localhost:8080
   ```

3. **Start Development Server:**
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # React context providers
├── pages/          # Page components
├── services/       # API service layer
└── App.tsx         # Main application component
```

## 🎨 UI Components

### Main Components
- **Navbar**: Navigation with authentication state
- **ChatWidget**: Floating AI chatbot interface
- **HomePage**: Course browsing and search
- **CourseDetailsPage**: Individual course information
- **DashboardPage**: User's enrolled courses
- **LoginPage/SignupPage**: Authentication forms

### Styling
- **Tailwind CSS** for utility-first styling
- **Custom components** with consistent design system
- **Responsive design** for mobile and desktop
- **Lucide React** for icons

## 🔧 Configuration

### Environment Variables
Create `.env.local` in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:8080
```

### API Integration
The frontend communicates with the backend through:
- **Axios** for HTTP requests
- **JWT tokens** for authentication
- **Interceptors** for automatic token handling

## 🎯 Features

### Course Management
- Browse and search courses
- Filter by category and level
- Course details with enrollment
- Responsive course cards

### User Authentication
- Login and signup forms
- JWT token management
- Protected routes
- Automatic token refresh

### AI Chatbot
- Floating chat widget
- Real-time AI responses
- Course recommendations
- Context-aware assistance

### User Dashboard
- Enrolled courses overview
- Learning progress tracking
- Course management

## 🚀 Build and Deploy

### Development
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Testing
```bash
npm test
```

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Adaptive layouts

## 🎨 Design System

### Colors
- Primary: Blue (#3b82f6)
- Secondary: Gray (#6b7280)
- Success: Green (#10b981)
- Error: Red (#ef4444)

### Typography
- Font: Inter
- Headings: Bold weights
- Body: Regular weight

### Components
- Consistent button styles
- Form input styling
- Card layouts
- Modal and overlay components

## 🔒 Security

- JWT token storage in localStorage
- Automatic token refresh
- Protected route handling
- Secure API communication

## 🚀 Deployment

1. **Build for Production:**
   ```bash
   npm run build
   ```

2. **Deploy the `build` folder** to your hosting service:
   - Netlify
   - Vercel
   - AWS S3
   - Any static hosting service

3. **Configure Environment Variables** in your deployment platform.

## 🛠️ Development

### Available Scripts
- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Code Structure
- **Functional components** with hooks
- **TypeScript** for type safety
- **Context API** for state management
- **Custom hooks** for reusable logic
