# **App Name**: ClearMind Economics

## Core Features:

- User Authentication & Profile: Secure user signup and login with email, nickname, password, and Google Sign-in. Stores user credentials securely without collecting unnecessary PII.
- Interactive Lesson Player: Displays economic lessons via YouTube embed or text, with 10-second auto-save for user progress and a dismissible resume feature.
- Accessibility-First Quiz System: An OX quiz interface with server-side validated answers (never exposed client-side). Provides non-revealing feedback and smooth scrolls to relevant lesson sections for review.
- Dynamic Economic Explainer Tool: An AI tool that generates calm, concise, context-sensitive explanations for economic concepts found within lesson materials, without giving direct quiz answers, aligning with the app's 'textbook' tone.
- Visual Lesson Progress Map: A 'Stamp Map' UI representing lessons as clickable 'pearls' connected by Bezier curves. Visually distinguishes completed (emerald-cyan) from unstarted (sand-colored) lessons, allowing free exploration.
- Teacher Resources Management: Allows viewing of PDF lesson plans with preview (grayscale, QR, CC license) and download options. Displays sanitized plain text teacher comments with simple pagination.
- Comprehensive Accessibility Features: Global font-size control (14-28px), color mode toggle (Light/Dark/System), 100% keyboard navigability with visible focus rings, contrast ratio (≥4.5:1), text-labeled status colors, and captions defaulting to ON.

## Style Guidelines:

- Light Mode Background: Off-white (#FAFAFA) to represent generous whitespace and clean pages.
- Light Mode Primary Text/Main Elements: Dark Navy (#0F172A) for clear, readable content.
- Light Mode Accent/Interactive Elements: Emerald-Cyan (#06B6D4) symbolizing clear water and sky.
- Light Mode Card Surfaces: Soft Mint-Blue (#ECFEFF) for subtle, transparent UI elements.
- Dark Mode Background: Deep Navy (#082F49) evoking a calm, moonlit sea.
- Dark Mode Primary Text/Main Elements: Clean White (#F8FAFC) ensuring legibility on a dark backdrop.
- Dark Mode Accent/Interactive Elements: Moonlight Cyan (#22D3EE) for shimmering interactive points.
- Headline and UI elements will use 'Nanum Barun Gothic' (Korean sans-serif). Note: currently only Google Fonts are supported.
- Body text and long-form reading will use 'Nanum Myeongjo' (Korean serif). Note: currently only Google Fonts are supported.
- Minimalistic, accessible, and clean outline icons that complement the calm aesthetic.
- Generous use of whitespace, narrow column layouts for focus (e.g., Auth screens), and a strong visual hierarchy for readability, reflecting a well-organized library notebook.
- Only soft fade transitions with durations under 300ms, adhering strictly to 'prefers-reduced-motion' settings, avoiding all flashy or jarring effects.