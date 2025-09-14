# AI Rules & Tech Stack Guidelines

## Tech Stack Overview

- **Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS v4.1.3 with custom CSS properties and dark mode support
- **Animation**: Motion (Framer Motion) for smooth animations and transitions
- **UI Components**: shadcn/ui library with Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **State Management**: React hooks (useState, useEffect) for local state
- **Notifications**: Sonner for toast notifications
- **Routing**: React Router (routes defined in App.tsx)
- **Build Tool**: Vite with SWC compiler for fast development
- **Package Management**: npm with specific version locking

## Library Usage Rules

### ✅ DO Use These Libraries For:

**UI Components & Styling:**
- Use shadcn/ui components for all standard UI elements (Button, Card, Input, etc.)
- Use Tailwind CSS for all styling - no inline styles or CSS modules
- Use Lucide React for all icons
- Use Motion (Framer Motion) for all animations and transitions

**State Management:**
- Use React hooks (useState, useEffect) for local component state
- Use context API for theme management (already implemented in theme-provider)

**Notifications:**
- Use Sonner for toast notifications throughout the app

**Images:**
- Use the custom ImageWithFallback component for all images with error handling

### ❌ DO NOT Use These Libraries For:

**State Management:**
- No Redux, Zustand, or other state management libraries - keep it simple with React hooks
- No React Query or SWR - this is a static portfolio site

**UI Libraries:**
- No Material-UI, Ant Design, or other UI libraries - stick to shadcn/ui
- No custom CSS frameworks - only Tailwind CSS

**Animation:**
- No CSS animations or other animation libraries - only use Motion

**Forms:**
- No Formik or React Hook Form - use native form handling for this simple contact form

**Routing:**
- No additional routing libraries beyond React Router

## Component Structure Rules

**File Organization:**
- Put pages in `src/pages/`
- Put components in `src/components/`
- Put UI components in `src/components/ui/`
- Put assets in `src/assets/`

**Component Creation:**
- Always create new components in their own files
- Keep components under 100 lines of code
- Use TypeScript for all components
- Follow the existing naming conventions (PascalCase for components)

**Styling Guidelines:**
- Use Tailwind classes exclusively - no custom CSS unless absolutely necessary
- Make all designs responsive by default
- Use the existing color system (--background, --foreground, etc.)
- Follow the dark/light theme system

## Performance Rules

**Optimizations:**
- Use React.memo() for expensive components if needed
- Use useCallback/useMemo for expensive computations
- Lazy load components if the bundle grows too large
- Optimize images before adding them to the project

**Bundle Size:**
- Keep bundle size minimal - avoid adding large dependencies
- Tree shaking is enabled - import only what you need

## Development Rules

**Code Quality:**
- Follow TypeScript best practices
- Use ESLint (if configured) for code quality
- Write clean, maintainable code with proper comments
- Keep functions small and focused

**Testing:**
- Write tests for complex logic (if testing is set up)
- Test responsive design across breakpoints

## Deployment Rules

**Build Process:**
- The app uses Vite for building
- Ensure all assets are properly referenced
- Test the build locally before deployment

**Environment:**
- No environment variables needed for this static site
- All configuration is in the code

## Exception Handling

If you need to break these rules for a specific feature:
1. Document why the exception is necessary
2. Get approval from the project maintainer
3. Update this document with the exception

---

*Last Updated: ${new Date().toLocaleDateString()}*