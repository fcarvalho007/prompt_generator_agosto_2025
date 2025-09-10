# AI Rules for Prompt Optimizer App

## Tech Stack Overview

- **Framework**: React 18+ with TypeScript for type safety and modern React patterns
- **Styling**: Tailwind CSS for utility-first styling with responsive design patterns
- **Icons**: Lucide React for consistent, lightweight SVG icons throughout the app
- **Build Tool**: Vite for fast development and optimized production builds
- **State Management**: React hooks (useState, useEffect) - no external state management needed
- **Routing**: Single-page application with step-based navigation (no React Router needed)
- **Animation**: CSS transitions and Tailwind animations - no external animation libraries
- **Code Quality**: ESLint + TypeScript for code quality and type checking

## Library Usage Rules

### ✅ ALLOWED Libraries

- **Lucide React**: Use for ALL icons - never use emoji or other icon libraries
- **React**: Core React hooks and patterns only (useState, useEffect, useCallback, useMemo)
- **TypeScript**: Mandatory for all new files - use proper typing
- **Tailwind CSS**: Use exclusively for styling - no custom CSS files except index.css

### ❌ FORBIDDEN Libraries

- **NO React Router**: App uses step-based navigation, not URL routing
- **NO External State Management**: No Redux, Zustand, Context API for global state
- **NO Animation Libraries**: No Framer Motion, React Spring - use CSS transitions only
- **NO UI Component Libraries**: No Material-UI, Ant Design, Chakra - build custom components
- **NO CSS-in-JS**: No styled-components, emotion - Tailwind only
- **NO External HTTP Libraries**: No axios, fetch wrappers - use native fetch if needed

## Component Architecture Rules

### File Structure
```
src/
├── components/          # Reusable UI components
├── utils/              # Pure utility functions
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Tailwind imports only
```

### Component Guidelines

1. **Single Responsibility**: Each component should have one clear purpose
2. **Props Interface**: Always define TypeScript interfaces for props
3. **File Naming**: Use PascalCase for components (e.g., `PromptRefiner.tsx`)
4. **Export Pattern**: Use default exports for components
5. **Size Limit**: Keep components under 300 lines - split if larger

### State Management Rules

1. **Local State First**: Use `useState` for component-specific state
2. **Prop Drilling**: Pass props down - no global state needed for this app
3. **State Lifting**: Lift state to common parent when shared between siblings
4. **No Persistent State**: App resets on refresh - no localStorage/sessionStorage

## Styling Rules

### Tailwind Usage
- **Responsive Design**: Always use `sm:`, `md:`, `lg:` breakpoints
- **Color Palette**: Stick to Tailwind's default colors (gray, blue, purple, emerald, etc.)
- **Spacing**: Use Tailwind spacing scale (p-4, m-6, space-y-4, etc.)
- **Typography**: Use Tailwind text utilities (text-lg, font-bold, leading-relaxed)

### Component Styling Patterns
```tsx
// ✅ Good - Responsive, semantic classes
<div className="bg-white border-2 border-gray-200 rounded-xl p-4 sm:p-6 md:p-8 hover:shadow-xl transition-all duration-300">

// ❌ Bad - Non-responsive, arbitrary values
<div className="bg-white border-2 border-gray-200 rounded-xl p-[18px] hover:shadow-xl">
```

## Code Quality Rules

### TypeScript Requirements
- **Strict Mode**: All TypeScript strict checks enabled
- **No `any`**: Use proper types or `unknown` if necessary
- **Interface Definitions**: Define interfaces for all props and complex objects
- **Type Exports**: Export types when used across multiple files

### React Patterns
```tsx
// ✅ Good - Proper TypeScript interface
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', disabled = false }) => {
  // Component implementation
};

// ❌ Bad - No types, inline styles
const Button = ({ children, onClick, style }) => {
  return <button style={style} onClick={onClick}>{children}</button>;
};
```

## Performance Rules

1. **Avoid Unnecessary Re-renders**: Use `useCallback` and `useMemo` for expensive operations
2. **Component Splitting**: Split large components into smaller, focused ones
3. **Conditional Rendering**: Use proper conditional rendering patterns
4. **Event Handlers**: Define event handlers outside render when possible

## Accessibility Rules

1. **Semantic HTML**: Use proper HTML elements (button, input, textarea, etc.)
2. **ARIA Labels**: Add aria-label for icon-only buttons
3. **Keyboard Navigation**: Ensure all interactive elements are keyboard accessible
4. **Focus Management**: Proper focus states with Tailwind focus: utilities
5. **Color Contrast**: Use Tailwind colors that meet WCAG contrast requirements

## Error Handling Rules

1. **No Try-Catch**: Don't catch errors unless specifically needed - let them bubble up
2. **Input Validation**: Validate user inputs at component level
3. **Graceful Degradation**: Handle missing data gracefully
4. **User Feedback**: Show loading states and error messages to users

## Development Workflow

1. **Component First**: Build components in isolation before integrating
2. **Mobile First**: Design for mobile, then enhance for desktop
3. **Incremental Development**: Build features step by step
4. **Type Safety**: Fix all TypeScript errors before committing
5. **Responsive Testing**: Test on multiple screen sizes

## Specific App Rules

### Prompt Transformation
- Keep all prompt transformation logic in `utils/promptTransformer.ts`
- Each model should have a specific transformation function
- Use proper TypeScript types for ModelType

### Step Navigation
- Use numeric step state (1, 2, 3, 4, 5) for navigation
- Each step should be a separate section in the main component
- Use conditional rendering based on currentStep

### Model Selection
- Store selected model in component state
- Use proper TypeScript union types for model names
- Icons should come from Lucide React only

### Responsive Design
- Always test on mobile first
- Use Tailwind responsive prefixes consistently
- Ensure touch targets are at least 44px on mobile

## Code Examples

### ✅ Good Component Structure
```tsx
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ 
  title, 
  children, 
  defaultOpen = false 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex items-center justify-between"
      >
        <span className="font-medium text-gray-900">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-4 py-3 bg-white">
          {children}
        </div>
      )}
    </div>
  );
};

export default Accordion;
```

### ❌ Bad Component Structure
```tsx
// Missing types, poor styling, no accessibility
const Accordion = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div style={{ border: '1px solid #ccc' }}>
      <div onClick={() => setOpen(!open)} style={{ padding: '10px', background: '#f5f5f5' }}>
        {title}
      </div>
      {open && <div style={{ padding: '10px' }}>{children}</div>}
    </div>
  );
};
```

Remember: This app is about simplicity, performance, and user experience. Every decision should prioritize these three principles.