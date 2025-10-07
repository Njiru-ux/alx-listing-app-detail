# ALX Listing App - Property Detail Page

A responsive Property Detail Page built with Next.js, TypeScript, and Tailwind CSS as part of the ALX program requirements. This application showcases modern web development practices with a focus on component composition, responsive design, and dynamic routing.

## Project Overview

This project implements a comprehensive property listing application with dynamic detail pages. Users can browse property listings, view detailed property information, check amenities, read reviews, and interact with a booking interface.

## Features

- Dynamic property detail pages with Next.js routing
- Fully responsive design using Tailwind CSS
- Interactive booking section with date selection
- Review system with star ratings and user feedback
- Responsive image gallery grid
- Tabbed interface for property information
- TypeScript for type safety and better development experience
- Modern UI components with clean design

## Technology Stack

- **Framework**: Next.js 14 with Pages Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Build Tool**: Next.js built-in bundling

## Project Structure
alx-listing-app-detail/
├── public/ # Static assets
│ ├── images/ # Property images
│ │ ├── property1.jpg
│ │ ├── property1-2.jpg
│ │ ├── property1-3.jpg
│ │ ├── property1-4.jpg
│ │ ├── property1-5.jpg
│ │ ├── property2.jpg
│ │ ├── property2-2.jpg
│ │ ├── property2-3.jpg
│ │ └── property2-4.jpg
│ └── avatars/ # User profile pictures
│ ├── user1.jpg
│ ├── user2.jpg
│ ├── user3.jpg
│ └── user4.jpg
├── pages/ # Next.js Pages Router
│ ├── property/
│ │ └── [id].tsx # Dynamic property detail pages
│ ├── _app.tsx # App wrapper component
│ └── index.tsx # Home page with property listings
├── components/ # React components
│ └── property/ # Property-specific components
│ ├── PropertyDetail.tsx # Main property detail container
│ ├── BookingSection.tsx # Booking form and pricing
│ └── ReviewSection.tsx # Reviews display component
├── interfaces/ # TypeScript type definitions
│ └── index.ts
├── constants/ # Application constants and sample data
│ └── index.ts
├── utils/ # Utility functions
│ ├── dateUtils.ts # Date calculation utilities
│ └── priceCalculator.ts # Pricing calculation utilities
├── styles/ # Global styles
│ └── globals.css # Tailwind CSS imports
├── .gitignore # Git ignore rules
├── eslint.config.mjs # ESLint configuration
├── next.config.ts # Next.js configuration
├── next-env.d.ts # Next.js TypeScript declarations
├── package.json # Project dependencies and scripts
├── package-lock.json # Dependency lock file
├── postcss.config.mjs # PostCSS configuration
├── README.md # Project documentation
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json # TypeScript configuration

## File Structure Details

### Configuration Files
- `package.json` - Project dependencies, scripts, and metadata
- `tsconfig.json` - TypeScript configuration with path aliases
- `next.config.ts` - Next.js framework configuration
- `tailwind.config.js` - Tailwind CSS utility configuration
- `postcss.config.mjs` - PostCSS processing configuration
- `eslint.config.mjs` - Code linting rules and standards

### Core Application Files
- `pages/_app.tsx` - Root application wrapper component
- `pages/index.tsx` - Homepage displaying property listings
- `pages/property/[id].tsx` - Dynamic route for individual property pages

### Component Files
- `components/property/PropertyDetail.tsx` - Main container component orchestrating the property detail page
- `components/property/BookingSection.tsx` - Booking interface with date selection and pricing
- `components/property/ReviewSection.tsx` - Review display component with ratings

### Data and Type Definitions
- `interfaces/index.ts` - TypeScript interfaces for PropertyProps and ReviewProps
- `constants/index.ts` - Sample property data and application constants
- `utils/dateUtils.ts` - Date calculation and formatting utilities
- `utils/priceCalculator.ts` - Pricing calculation and breakdown utilities

### Styling and Assets
- `styles/globals.css` - Global CSS with Tailwind directives
- `public/images/` - Property image assets
- `public/avatars/` - User profile picture assets

## Component Architecture

### PropertyDetail Component
The main container component that orchestrates the property detail page. Features include:
- Property header with name, rating, and location
- Responsive image gallery grid
- Tabbed interface for Description, Amenities, and Reviews
- Integration of BookingSection and ReviewSection components

### BookingSection Component
A fixed-position booking widget that includes:
- Nightly price display
- Check-in and check-out date pickers
- Guest selection dropdown
- Dynamic price calculation based on selected dates
- Total cost breakdown with fees

### ReviewSection Component
Displays property reviews with:
- User avatars and names
- Star rating system
- Review comments and dates
- Empty state handling

## Key Implementation Details

### Dynamic Routing
The application uses Next.js dynamic routing with `pages/property/[id].tsx` to handle individual property pages. The route parameter `id` is used to fetch and display the corresponding property data.

### Responsive Design
- Mobile-first approach using Tailwind CSS
- Responsive image grid that adapts to different screen sizes
- Flexible layout that reorganizes on smaller screens
- Booking section becomes sticky on larger screens

### Type Safety
Comprehensive TypeScript interfaces ensure type safety throughout the application:
- PropertyProps for property data structure
- ReviewProps for review data structure
- Proper typing for component props and utility functions

### Data Management
- Sample data provided in constants/index.ts
- Utility functions for date calculations and price computations
- Mock data structure that mimics real-world property listing data

## Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Njiru-ux/alx-listing-app-detail.git
cd alx-listing-app-detail