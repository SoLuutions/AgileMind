# Overview

This is a Lean Agile Academy web application - a course management platform that showcases courses in lean methodology, agile practices, business strategy, and leadership development. The platform allows users to browse courses, view detailed course information, enroll in courses, and submit contact inquiries. It features a modern, responsive design with a focus on educational content delivery and user engagement.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling and development
- **Routing**: Wouter for lightweight client-side routing with support for parameterized routes
- **State Management**: TanStack React Query for server state management, caching, and API interactions
- **UI Components**: Shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **Styling**: Tailwind CSS with CSS variables for theming, supporting both light and dark modes
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Design System**: Consistent component architecture with variants using class-variance-authority

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful endpoints following conventional HTTP methods and status codes
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Logging**: Custom request/response logging with performance metrics for API calls
- **Development**: Hot module replacement and middleware integration with Vite in development mode

## Data Management
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: Structured tables for courses, categories, contact inquiries, and enrollments with proper foreign key relationships
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development and database implementation for production
- **Data Validation**: Zod schemas for runtime type checking and validation on both client and server
- **Migrations**: Drizzle Kit for database schema management and migrations

## Shared Architecture
- **Type Safety**: Shared TypeScript types and Zod schemas between frontend and backend in a shared directory
- **Code Reuse**: Common utilities and type definitions accessible to both client and server code
- **Build System**: Unified build process handling both frontend Vite build and backend esbuild compilation

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database using @neondatabase/serverless connector
- **Connection**: Environment-based DATABASE_URL configuration for database connectivity

## UI and Styling Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI components for complex interactions
- **Tailwind CSS**: Utility-first CSS framework for rapid styling and responsive design
- **Lucide React**: Consistent icon library for UI elements and visual indicators
- **Google Fonts**: Web fonts (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono) for typography

## Development Tools
- **Replit Integration**: Development environment integration with cartographer plugin and runtime error modal
- **TypeScript**: Static type checking and enhanced developer experience
- **ESLint**: Code linting and formatting standards enforcement

## Form and Data Handling
- **React Hook Form**: Performant form handling with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

## Build and Development
- **Vite**: Fast build tool and development server with HMR support
- **esbuild**: Fast JavaScript bundler for production server builds
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility