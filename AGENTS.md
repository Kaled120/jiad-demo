# Architecture & Conventions

This project is a single-page Next.js App Router application built for displaying cybersecurity attack demonstrations.

## Key Directories

- **`src/app/`**: Contains the core application logic. The entire application is housed within `page.tsx` as a single-page view. Global styles and fonts are defined in `globals.css` and `layout.tsx`.
- **`src/components/ui/`**: Contains primitive UI components (`card.tsx`, `dialog.tsx`) built using Radix UI and standard Tailwind utility classes. They are structured similarly to shadcn/ui components but tailored slightly to minimize external dependencies.
- **`src/lib/`**: Utility functions, notably `utils.ts` for managing class merging via `clsx` and `tailwind-merge`.
- **`public/`**: Static assets, including `jiad-logo.png`.

## Coding Conventions

- **Styling**: Tailwind CSS v4 is used extensively. Avoid creating custom CSS classes unless absolutely necessary; utilize `@theme inline` in `globals.css` to define global variables and rely on arbitrary values/variants directly in the markup.
- **Animations**: Framer Motion (`<motion.div>`) is preferred for structural mount animations (like stagger effects). Standard CSS transitions (via Tailwind's `transition-*` classes) are preferred for simple hover states to maintain high performance.
- **Component Architecture**: Keep UI primitives isolated in `src/components/ui/`. Page-specific logic can remain inside `page.tsx` for simplicity unless the component grows too large.
- **Interactivity**: The application uses the `'use client'` directive at the top of interactive boundaries to enable React state and Framer Motion. 

## Non-obvious Decisions
- **Typography**: The "Outfit" font is used via `next/font/google` instead of a system font to give the application a distinct, technical-yet-readable aesthetic that aligns with cybersecurity themes.
- **Hover Effects**: The glow effects on hover are achieved through radial gradients defined via inline styles, coupled with Tailwind opacity utilities, as radial gradients can be complex to express purely through utility classes.