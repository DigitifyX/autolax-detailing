# AutoLux Detailing - Quote & Booking System

A premium car detailing quote calculator and booking system built with React, TypeScript, Zustand, and Tailwind CSS.

## 🚀 Features

- **8-step interactive form flow** with smooth transitions and state management
- **Dynamic pricing engine** — vehicle type × package tier × condition multiplier × frequency discount
- **Vehicle condition assessment** — separate exterior/interior evaluation with visual feedback
- **Package comparison matrix** — feature-by-feature comparison across 4 tiers
- **Conditional add-ons** — smart visibility based on selected package (included items hidden)
- **Date & time picker** — weekly calendar grid with time slot selection
- **Postcode coverage validation** — checks service area before booking
- **Full review step** — complete booking summary with price breakdown before confirmation
- **Responsive design** — optimised for mobile and desktop
- **Zustand state management** — clean, scalable store pattern
- **Webhook-ready** — API layer configured for CRM integration

## 🛠 Tech Stack

- React 18 + TypeScript
- Zustand (state management)
- React Hook Form (form validation)
- Tailwind CSS v4
- Vite (build tool)
- Lucide React (icons)

## 📦 Getting Started

```bash
npm install
npm run dev
```

## 📐 Architecture

```
src/
├── components/         # Reusable UI components
│   ├── ui/            # Primitives (Button, Input, Label, etc.)
│   ├── steps/         # Step navigation & rendering
│   └── ...            # Layout components
├── steps/             # Each form step as a self-contained module
│   ├── step-0-contact/
│   ├── step-1-vehicle/
│   ├── step-2-condition/
│   ├── step-3-package/
│   ├── step-4-extras/
│   ├── step-5-schedule/
│   ├── step-6-review/
│   └── thank-you/
├── stores/            # Zustand store
├── lib/               # Pricing engine, API, utilities
└── types.ts           # Shared TypeScript types
```

## 💡 Portfolio Demo

This is a portfolio demonstration project showcasing a multi-step quote calculator system with dynamic pricing, interactive UI components, and production-ready architecture.
