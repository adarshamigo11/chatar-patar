# Chatar Patar Design System Architecture

## Overview
This diagram illustrates the architecture of the new UI design system for the Chatar Patar website, showing the relationships between different components and design elements.

```mermaid
graph TD
    A[Design System] --> B[Foundations]
    A --> C[Components]
    A --> D[Patterns]
    A --> E[Utilities]
    
    B --> B1[Color Palette]
    B --> B2[Typography]
    B --> B3[Spacing]
    B --> B4[Animation Principles]
    
    B1 --> B1a[Primary Colors]
    B1 --> B1b[Secondary Colors]
    B1 --> B1c[Accent Colors]
    B1 --> B1d[Neutral Colors]
    B1 --> B1e[Dark Mode Variants]
    
    B2 --> B2a[Font Families]
    B2 --> B2b[Typography Scale]
    B2 --> B2c[Text Styles]
    
    B3 --> B3a[Spacing Scale]
    B3 --> B3b[Layout Spacing]
    B3 --> B3c[Component Spacing]
    
    B4 --> B4a[Timing System]
    B4 --> B4b[Easing Functions]
    B4 --> B4c[Animation Types]
    
    C --> C1[UI Components]
    C --> C2[Layout Components]
    C --> C3[Interactive Components]
    
    C1 --> C1a[Buttons]
    C1 --> C1b[Cards]
    C1 --> C1c[Navigation]
    C1 --> C1d[Forms]
    C1 --> C1e[Badges & Labels]
    
    C2 --> C2a[Header]
    C2 --> C2b[Hero Section]
    C2 --> C2c[Footer]
    C2 --> C2d[Grid System]
    
    C3 --> C3a[Hover Effects]
    C3 --> C3b[Transitions]
    C3 --> C3c[Micro-interactions]
    
    D --> D1[Page Templates]
    D --> D2[Content Patterns]
    D --> D3[Layout Patterns]
    
    D1 --> D1a[Home Page]
    D1 --> D1b[About Page]
    D1 --> D1c[Franchising Page]
    D1 --> D1d[Menu Page]
    D1 --> D1e[Contact Page]
    
    E --> E1[CSS Custom Properties]
    E --> E2[Utility Classes]
    E --> E3[Mixin Libraries]
    
    style A fill:#f97316,stroke:#ea580c,color:white
    style B fill:#ffedd5,stroke:#fdba74
    style C fill:#ffedd5,stroke:#fdba74
    style D fill:#ffedd5,stroke:#fdba74
    style E fill:#ffedd5,stroke:#fdba74
    style B1 fill:#fef3c7,stroke:#fcd34d
    style B2 fill:#fef3c7,stroke:#fcd34d
    style B3 fill:#fef3c7,stroke:#fcd34d
    style B4 fill:#fef3c7,stroke:#fcd34d
    style C1 fill:#dbeafe,stroke:#93c5fd
    style C2 fill:#dbeafe,stroke:#93c5fd
    style C3 fill:#dbeafe,stroke:#93c5fd
    style D fill:#dcfce7,stroke:#86efac
    style E fill:#fbcfe8,stroke:#f9a8d4
```

## Design System Layers

### 1. Foundations (Base Layer)
The foundational elements that all other design elements are built upon:
- **Color Palette**: Defines the visual identity with primary, secondary, and accent colors
- **Typography**: Establishes the hierarchy and readability of text content
- **Spacing**: Creates consistent rhythm and layout structure
- **Animation Principles**: Provides guidelines for motion and interaction

### 2. Components (Core Layer)
Reusable UI elements that can be combined to create interfaces:
- **UI Components**: Basic building blocks like buttons, cards, and form elements
- **Layout Components**: Structural elements like headers, footers, and hero sections
- **Interactive Components**: Elements with dynamic behavior like hover effects and transitions

### 3. Patterns (Application Layer)
Combinations of components used to solve common design problems:
- **Page Templates**: Complete page layouts for different content types
- **Content Patterns**: Reusable content arrangements
- **Layout Patterns**: Common layout solutions for different screen sizes

### 4. Utilities (Support Layer)
Helper tools that support the implementation of the design system:
- **CSS Custom Properties**: Variables for consistent values across the system
- **Utility Classes**: Predefined classes for common styling needs
- **Mixin Libraries**: Reusable code snippets for complex effects

## Implementation Flow

```mermaid
graph LR
    A[Design Tokens] --> B[CSS Custom Properties]
    B --> C[Component Styles]
    C --> D[Layout Patterns]
    D --> E[Page Templates]
    E --> F[User Interface]
    
    style A fill:#f97316,stroke:#ea580c,color:white
    style B fill:#fdba74,stroke:#ea580c
    style C fill:#fde68a,stroke:#f59e0b
    style D fill:#bfdbfe,stroke:#3b82f6
    style E fill:#a7f3d0,stroke:#10b981
    style F fill:#c7d2fe,stroke:#6366f1
```

## Component Relationship Diagram

```mermaid
graph TD
    A[Header] --> B[Navigation Menu]
    A --> C[Logo]
    A --> D[Contact Info]
    
    E[Hero Section] --> F[Headline]
    E --> G[Subheading]
    E --> H[CTA Buttons]
    E --> I[Statistics]
    
    J[Content Sections] --> K[Feature Cards]
    J --> L[Food Cards]
    J --> M[Testimonial Cards]
    
    K --> N[Icons]
    K --> O[Headings]
    K --> P[Descriptions]
    
    L --> Q[Images]
    L --> R[Badges]
    L --> S[Pricing]
    L --> T[Ratings]
    
    M --> U[Quotes]
    M --> V[Avatars]
    M --> W[Names]
    M --> X[Locations]
    
    Y[Footer] --> Z[Quick Links]
    Y --> AA[Social Media]
    Y --> AB[Contact Info]
    Y --> AC[Legal Links]
    
    style A fill:#f97316,stroke:#ea580c,color:white
    style E fill:#f97316,stroke:#ea580c,color:white
    style J fill:#f97316,stroke:#ea580c,color:white
    style Y fill:#f97316,stroke:#ea580c,color:white
```

## Color Palette Structure

```mermaid
graph TD
    A[Color Palette] --> B[Light Mode]
    A --> C[Dark Mode]
    
    B --> B1[Primary: #FF6B35]
    B --> B2[Secondary: #FFD93D]
    B --> B3[Accent: #6A0572]
    B --> B4[Background: #FFF9F0]
    B --> B5[Text: #2D232E]
    
    C --> C1[Primary: #FF8C5A]
    C --> C2[Secondary: #FFE169]
    C --> C3[Accent: #9B5DE5]
    C --> C4[Background: #1A121B]
    C --> C5[Text: #FFF9F0]
    
    style A fill:#f97316,stroke:#ea580c,color:white
    style B fill:#ffedd5,stroke:#fdba74
    style C fill:#4b5563,stroke:#1f2937,color:white
```

## Typography Hierarchy

```mermaid
graph TD
    A[Typography System] --> B[Headings]
    A --> C[Body Text]
    A --> D[Special Elements]
    
    B --> B1[H1: 4rem]
    B --> B2[H2: 2.5rem]
    B --> B3[H3: 1.75rem]
    B --> B4[H4: 1.375rem]
    B --> B5[H5: 1.125rem]
    B --> B6[H6: 1rem]
    
    C --> C1[Body Large: 1.125rem]
    C --> C2[Body Standard: 1rem]
    C --> C3[Body Small: 0.875rem]
    C --> C4[Caption: 0.75rem]
    
    D --> D1[Badges: Pacifico]
    D --> D2[Quotes: Italic]
    D --> D3[Code: Monospace]
    
    style A fill:#f97316,stroke:#ea580c,color:white
    style B fill:#dbeafe,stroke:#93c5fd
    style C fill:#dbeafe,stroke:#93c5fd
    style D fill:#dbeafe,stroke:#93c5fd
```

This architecture provides a clear structure for implementing the new UI design system while maintaining consistency and scalability across all components and pages.