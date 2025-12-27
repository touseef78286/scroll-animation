# Scroll Animation Project

This project uses Next.js with Framer Motion for smooth scroll animations.

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Project

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Component Usage

The `ContainerScroll` component is located at `components/aceternity/container-scroll-animation.tsx`.

Example usage:
```tsx
import { ContainerScroll } from "@/components/aceternity/container-scroll-animation";

<ContainerScroll
  titleComponent={<h1>Your Title</h1>}
>
  {/* Your content here */}
</ContainerScroll>
```

