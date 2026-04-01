# Currency Converter

A React application that converts currencies using real-time exchange rates.

## Features

- Convert between 100+ world currencies
- Real-time exchange rates from API
- Swap functionality to quickly reverse conversion
- Clean glassmorphism UI design
- Responsive layout

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Custom hooks for API data fetching

## Project Structure

```
src/
├── components/
│   └── InputBox.tsx    # Reusable input component with currency selector
├── hooks/
│   └── useCurrencyInfo.ts  # Custom hook for fetching exchange rates
└── App.tsx             # Main application component
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Learning Concepts

- Custom React hooks for data fetching
- Component composition and reusability
- Controlled form components
- State management with `useState`
