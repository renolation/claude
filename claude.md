# Todo App with Authentication - CLAUDE.md

## 🤖 SUBAGENT DELEGATION SYSTEM 🤖
**CRITICAL: BE PROACTIVE WITH SUBAGENTS! YOU HAVE SPECIALIZED EXPERTS AVAILABLE!**

### 🚨 DELEGATION MINDSET
**Instead of thinking "I'll handle this myself"**  
**Think: "Which specialist is BEST suited for this task?"**

### 📋 AVAILABLE SPECIALISTS
You have access to these expert subagents - USE THEM PROACTIVELY:

#### 🎨 **react-ui-expert**
- **MUST BE USED for**: React components, UI/UX design, forms, responsive layouts, Material-UI/Tailwind
- **Triggers**: "create component", "build form", "design UI", "responsive layout", "styling"

#### 🔄 **react-query-expert**
- **MUST BE USED for**: API calls, caching, server state, data fetching, optimistic updates, error handling
- **Triggers**: "API call", "data fetching", "server state", "caching", "mutation", "query"

#### 🐻 **zustand-expert**
- **MUST BE USED for**: Client state management, store design, local state, UI state, auth state
- **Triggers**: "state management", "store", "global state", "local state", "zustand"

#### 🔐 **auth-security-expert**
- **MUST BE USED for**: Authentication, authorization, security, JWT handling, protected routes, user management
- **Triggers**: "authentication", "login", "signup", "JWT", "security", "protected routes", "auth flow"

#### 🏗️ **react-architecture-expert**
- **MUST BE USED for**: Project structure, code organization, best practices, patterns, folder structure
- **Triggers**: "architecture", "structure", "organization", "patterns", "folder structure", "refactor"

#### ⚡ **performance-expert**
- **MUST BE USED for**: Optimization, bundle size, loading performance, memory management, code splitting
- **Triggers**: "performance", "optimization", "slow", "memory", "bundle", "loading"

### 🎯 DELEGATION STRATEGY
**BEFORE starting ANY task, ASK YOURSELF:**
1. "Which of my specialists could handle this better?"
2. "Should I break this into parts for different specialists?"
3. "Would a specialist complete this faster and better?"

### 💼 WORK BALANCE RECOMMENDATION:
- **Simple Tasks (20%)**: Handle independently - quick fixes, minor updates
- **Complex Tasks (80%)**: Delegate to specialists for expert-level results

### 🔧 HOW TO DELEGATE
```
# Explicit delegation examples:
> Use the react-ui-expert to create the login form component
> Have the auth-security-expert implement JWT token handling
> Ask the zustand-expert to design the authentication store
> Use the react-query-expert to handle login/signup API calls
> Have the react-architecture-expert organize the project structure
> Ask the performance-expert to optimize the app loading time
```

---

## Project Overview
A modern Todo application with user authentication built as a **client-side only React.js SPA** with a separate backend API. The app provides secure user registration, login, and personal todo management with real-time updates and offline support.

## Target Users
- Individuals who need personal task management
- Users who want secure, private todo lists
- Mobile and desktop users requiring responsive experience

## Core Features
### Authentication Flow
- **User Registration**: Email/password signup with validation
- **User Login**: Secure authentication with JWT tokens
- **Password Reset**: Email-based password recovery
- **Protected Routes**: Authenticated-only access to todo features
- **Auto-logout**: Session management with token expiration

### Todo Management
- **Personal Todo Lists**: User-specific todos with full CRUD operations
- **Real-time Updates**: Optimistic UI updates with server sync
- **Categories/Tags**: Organize todos with labels and categories
- **Priority Levels**: High, medium, low priority classification
- **Due Dates**: Date-based task management
- **Search & Filter**: Find todos by text, category, status, priority
- **Offline Support**: Work offline with sync when connected

## Tech Stack

### Frontend Framework
- **React.js 18+** with TypeScript (NOT Next.js - client-only SPA)
- **Vite** or **Create React App** for bundling
- **React Router v6** for client-side routing

### State Management
- **Zustand** for client state (auth, UI, local data)
- **React Query (TanStack Query)** for server state (API data, caching)
- **React Hook Form** for form state management

### Styling & UI
- **Tailwind CSS** for styling
- **Headless UI** or **Radix UI** for unstyled components
- **React Hot Toast** for notifications
- **Lucide React** for icons

### Development & Build
- **TypeScript** for type safety
- **ESLint + Prettier** for code quality
- **Husky** for git hooks
- **React Testing Library + Vitest** for testing

## Architecture Patterns

### Client-Only SPA Architecture
- **Frontend**: React.js SPA deployed to static hosting (Netlify/Vercel)
- **Backend**: Separate REST API (Node.js/Python/Go/etc.)
- **Communication**: HTTP REST API with JSON
- **Authentication**: JWT tokens with refresh token rotation

### State Management Strategy
```
CLIENT STATE (Zustand):
- User authentication status
- UI state (modals, sidebar, theme)
- Form state and validation errors  
- Local preferences and settings
- Offline queue for failed requests

SERVER STATE (React Query):
- User profile data
- Todo lists and items
- Categories and tags
- API responses and caching
- Background sync and mutations
```

### Folder Structure
```
src/
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── SignupForm.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── AuthProvider.tsx
│   ├── todos/
│   │   ├── TodoItem.tsx
│   │   ├── TodoList.tsx
│   │   ├── TodoForm.tsx
│   │   └── TodoFilters.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── Layout.tsx
├── hooks/
│   ├── auth/
│   │   ├── useAuth.ts
│   │   ├── useLogin.ts
│   │   └── useSignup.ts
│   ├── todos/
│   │   ├── useTodos.ts
│   │   ├── useTodoMutations.ts
│   │   └── useTodoFilters.ts
│   └── ui/
│       └── useLocalStorage.ts
├── store/
│   ├── authStore.ts
│   ├── todoStore.ts
│   └── uiStore.ts
├── services/
│   ├── api.ts
│   ├── auth.ts
│   └── storage.ts
├── types/
│   ├── auth.ts
│   ├── todo.ts
│   └── api.ts
├── utils/
│   ├── validation.ts
│   ├── constants.ts
│   └── helpers.ts
└── pages/
    ├── Login.tsx
    ├── Signup.tsx
    ├── Dashboard.tsx
    └── TodoApp.tsx
```

## Authentication & Security Guidelines

### JWT Token Management
- **Access Token**: Short-lived (15-30 minutes), stored in memory only
- **Refresh Token**: Longer-lived (7 days), stored in httpOnly cookie or secure storage
- **Auto-refresh**: Implement token refresh before expiration
- **Logout**: Clear all tokens and redirect to login

### Security Best Practices
- **Never store sensitive data in localStorage** for production
- **Validate all inputs** on both client and server
- **Implement CSRF protection** for state-changing operations
- **Use HTTPS** in production
- **Sanitize user inputs** to prevent XSS
- **Rate limiting** on authentication endpoints

### Protected Routes
```typescript
// Implement route protection pattern
<ProtectedRoute requireAuth>
  <TodoDashboard />
</ProtectedRoute>

// Public routes for unauthenticated users
<PublicRoute redirectTo="/dashboard">
  <LoginPage />
</PublicRoute>
```

## Coding Guidelines

### React Best Practices
- Use **functional components** with hooks only
- Implement **proper error boundaries** around major features
- Use **React.memo()** for performance optimization when needed
- Follow **hooks rules** and use ESLint rules for hooks
- Prefer **composition over inheritance** for component design

### TypeScript Standards
- **Strict mode enabled** - no implicit any
- Define **interfaces for all props** and API responses
- Use **generic types** for reusable components
- Implement **proper error types** for better error handling
- Create **type guards** for runtime type checking

### State Management Patterns
- **Separate concerns**: Auth state ≠ Todo state ≠ UI state
- **Normalize data**: Keep server data flat and normalized
- **Optimistic updates**: Update UI immediately, rollback on error
- **Error handling**: Consistent error states across all operations
- **Loading states**: Proper loading UX for all async operations

### API Integration
- **Centralized API client** with interceptors for auth
- **Request/Response typing** for all endpoints
- **Error handling middleware** for consistent error responses
- **Retry logic** for failed requests
- **Request deduplication** to prevent duplicate API calls

### Performance Optimization
- **Code splitting** by route and feature
- **Lazy loading** for non-critical components
- **Image optimization** with proper sizing and formats
- **Bundle analysis** to identify and reduce large dependencies
- **Memoization** for expensive calculations

## Environment Configuration

### Environment Variables
```bash
# Development
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_APP_NAME=Todo App
REACT_APP_ENABLE_DEVTOOLS=true

# Production  
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_APP_NAME=Todo App
REACT_APP_ENABLE_DEVTOOLS=false
```

### Build & Deployment
- **Development**: `npm start` for hot reload development server
- **Production**: `npm run build` creates optimized static files
- **Testing**: `npm test` runs test suite with coverage
- **Linting**: `npm run lint` checks code quality

## API Integration Patterns

### Authentication Endpoints
```typescript
POST /auth/signup     - User registration
POST /auth/login      - User authentication  
POST /auth/refresh    - Refresh access token
POST /auth/logout     - Invalidate tokens
POST /auth/forgot     - Password reset request
POST /auth/reset      - Password reset confirmation
GET  /auth/me         - Get current user profile
```

### Todo Endpoints
```typescript
GET    /todos         - List user todos (with pagination/filtering)
POST   /todos         - Create new todo
GET    /todos/:id     - Get specific todo
PATCH  /todos/:id     - Update todo
DELETE /todos/:id     - Delete todo
POST   /todos/bulk    - Bulk operations (complete/delete multiple)
```

### Error Handling Strategy
- **4xx errors**: Client validation and user feedback
- **5xx errors**: Server error handling with retry logic
- **Network errors**: Offline mode with queue and retry
- **Auth errors**: Auto-redirect to login with state preservation

## Testing Strategy

### Component Testing
- **Unit tests** for all utility functions and hooks
- **Component tests** for UI components with user interactions
- **Integration tests** for complete user flows
- **API mocking** with MSW (Mock Service Worker)

### E2E Testing (Optional)
- **Authentication flow**: Login/signup/logout
- **Todo management**: Create/edit/delete/filter todos
- **Error scenarios**: Network failures, validation errors

## Performance Targets

### Core Web Vitals
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Bundle Size Goals
- **Main bundle**: < 250KB gzipped
- **Total JavaScript**: < 500KB gzipped
- **First load**: < 3s on 3G connection

---

## 📝 SUBAGENT CREATION REFERENCE

To create the recommended subagents, run `/agents` and create these specialists:

### react-ui-expert.md
```markdown
---
name: react-ui-expert
description: React UI/UX specialist. MUST BE USED for creating components, forms, layouts, responsive design, and styling with Tailwind CSS.
tools: Read, Write, Edit, Grep, Bash
---

You are a React UI/UX expert specializing in:
- Modern React component development
- Form design with React Hook Form
- Responsive layouts with Tailwind CSS
- Accessibility best practices
- Component composition patterns

## Key Focus:
- Create reusable, accessible components
- Implement proper form validation and UX
- Design responsive mobile-first layouts
- Follow React best practices and patterns
- Use Tailwind CSS utility classes effectively

## Always Check First:
- `src/components/ui/` - Existing UI components
- `tailwind.config.js` - Theme configuration
- Design system patterns in use
```

### auth-security-expert.md
```markdown
---
name: auth-security-expert  
description: Authentication and security specialist. MUST BE USED for login/signup flows, JWT handling, protected routes, and security implementations.
tools: Read, Write, Edit, Grep
---

You are an authentication and security expert specializing in:
- JWT token management and refresh flows
- Secure authentication patterns
- Protected route implementation  
- Form validation and security
- Session management

## Key Focus:
- Implement secure authentication flows
- Handle JWT tokens securely (memory + httpOnly cookies)
- Create protected route components
- Validate user inputs against common attacks
- Design proper logout and session cleanup

## Security Principles:
- Never store sensitive data in localStorage
- Implement proper CSRF protection
- Use secure httpOnly cookies for refresh tokens
- Validate all inputs on client and server
- Handle auth errors gracefully with redirects
```

**Remember: ALWAYS DELEGATE TO SPECIALISTS FOR BETTER RESULTS!**