# Heart Disease Prediction System

## Overview

This is an AI-powered heart disease prediction web application that provides cardiovascular risk assessment based on clinical parameters. The system uses a rule-based prediction model to evaluate patient data and generate risk assessments with confidence scores. The application is designed as a single-page medical dashboard with a focus on clarity, trust, and clinical precision.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool. The application follows a single-page application (SPA) pattern with client-side routing via Wouter.

**UI Component System**: Implements shadcn/ui components (New York variant) built on Radix UI primitives. The design system follows Material Design principles with medical dashboard aesthetics, emphasizing professional healthcare interface standards.

**Styling**: Tailwind CSS with custom design tokens for healthcare-specific theming. Typography uses Inter/Roboto fonts with a carefully structured hierarchy for headings, body text, labels, and helper text.

**Form Management**: React Hook Form with Zod schema validation for type-safe form handling and input validation.

**State Management**: TanStack Query (React Query) for server state management, API calls, and caching.

**Layout Pattern**: Two-column desktop layout (single column on mobile) with a 60/40 split between the input form (left) and results display (right). The form is organized into multi-step visual groupings for patient demographics, cardiovascular measurements, and clinical test results.

### Backend Architecture

**Runtime**: Node.js with Express.js server framework using TypeScript and ES modules.

**API Design**: RESTful API with a single prediction endpoint (`POST /api/predict`) that accepts clinical parameters and returns risk assessment results.

**Validation Layer**: Zod schemas shared between frontend and backend (in `/shared` directory) for consistent validation across the stack. Input validation occurs at the API boundary with detailed error messages.

**Prediction Model**: Currently implements a rule-based scoring system in `server/ml-model.ts` that evaluates clinical risk factors (age, sex, chest pain type, blood pressure, cholesterol, etc.) to generate predictions. The architecture is designed to be replaced with a trained machine learning model (e.g., scikit-learn via Python bridge or TensorFlow.js) in production.

**Error Handling**: Comprehensive error handling with structured error responses including validation errors, prediction errors, and internal server errors.

**Development Tools**: Vite for HMR in development with Replit-specific plugins for runtime error overlays and development banners.

### Data Storage Solutions

**Current Implementation**: In-memory storage using a Map-based storage class (`MemStorage`) for user data. This is a development/prototype solution.

**Database Configuration**: Drizzle ORM configured for PostgreSQL with migration support. Database connection uses `@neondatabase/serverless` driver, indicating preparation for Neon/serverless PostgreSQL deployment.

**Schema Location**: Database schemas defined in `shared/schema.ts` with Drizzle configuration pointing to this shared schema for migrations.

**Session Management**: Infrastructure includes connect-pg-simple for PostgreSQL-backed session storage, though user authentication is not currently implemented in the core prediction flow.

### Authentication and Authorization

Currently not implemented for the core prediction functionality. The storage layer includes user management interfaces (`getUser`, `getUserByUsername`, `createUser`) suggesting planned authentication features, but the prediction endpoint operates without authentication requirements.

## External Dependencies

### Core Framework Dependencies
- **React 18+**: UI framework
- **Express.js**: Backend server framework
- **TypeScript**: Type safety across the stack
- **Vite**: Build tool and development server

### UI Component Libraries
- **Radix UI**: Headless UI primitives for all interactive components (dialogs, dropdowns, forms, tooltips, etc.)
- **shadcn/ui**: Pre-built component patterns built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

### Form and Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation library
- **@hookform/resolvers**: Zod resolver for React Hook Form
- **zod-validation-error**: Human-readable Zod error messages

### Data Fetching and State
- **TanStack Query (React Query)**: Server state management
- **Wouter**: Lightweight client-side routing

### Database and ORM
- **Drizzle ORM**: TypeScript ORM for SQL databases
- **@neondatabase/serverless**: Neon PostgreSQL serverless driver
- **drizzle-zod**: Zod schema generation from Drizzle schemas
- **connect-pg-simple**: PostgreSQL session store for Express

### Development Tools
- **tsx**: TypeScript execution for Node.js
- **esbuild**: JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Replit-specific error overlay
- **@replit/vite-plugin-cartographer**: Replit code navigation
- **@replit/vite-plugin-dev-banner**: Replit development banner

### Additional Libraries
- **date-fns**: Date manipulation and formatting
- **embla-carousel-react**: Carousel component
- **class-variance-authority**: Type-safe variant styling
- **clsx** and **tailwind-merge**: Utility for merging Tailwind classes
- **cmdk**: Command menu component

### Fonts
- **Google Fonts CDN**: Inter and Roboto font families loaded via CDN