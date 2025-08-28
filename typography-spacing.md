# Typography and Spacing System for Better Visual Hierarchy

## Design Concept
Creating a distinctive typography and spacing system that enhances content readability while establishing clear visual hierarchy and reflecting the vibrant energy of Indian street food culture.

## Typography System

### Font Selection

#### Primary Font (Headings)
- **Font Family**: 'Poppins' - Modern geometric sans-serif
- **Characteristics**: Clean, friendly, and highly readable
- **Usage**: Headings, subheadings, and key messaging
- **Weights**: 
  - Thin (100) for decorative elements
  - Light (300) for subheadings
  - Regular (400) for body text
  - Medium (500) for navigation
  - Semi-bold (600) for section headings
  - Bold (700) for main headings
  - Extra-bold (800) for hero headings

#### Secondary Font (Body Text)
- **Font Family**: 'Open Sans' - Highly readable sans-serif
- **Characteristics**: Neutral, professional, and optimized for screen reading
- **Usage**: Body text, paragraphs, and detailed content
- **Weights**: 
  - Light (300) for captions
  - Regular (400) for body text
  - Semi-bold (600) for emphasis

#### Accent Font (Special Elements)
- **Font Family**: 'Pacifico' - Handwritten script font
- **Characteristics**: Playful, energetic, and distinctive
- **Usage**: Special headings, badges, and decorative text
- **Weights**: Regular (400) only

### Typography Scale

#### Desktop Scale
- **H1 (Hero Headings)**: 4rem (64px) - Extra-bold
- **H2 (Section Headings)**: 2.5rem (40px) - Bold
- **H3 (Subsection Headings)**: 1.75rem (28px) - Semi-bold
- **H4 (Card Headings)**: 1.375rem (22px) - Semi-bold
- **H5 (Minor Headings)**: 1.125rem (18px) - Medium
- **H6 (Labels)**: 1rem (16px) - Medium
- **Body Large**: 1.125rem (18px) - Regular
- **Body Standard**: 1rem (16px) - Regular
- **Body Small**: 0.875rem (14px) - Regular
- **Caption**: 0.75rem (12px) - Light

#### Mobile Scale
- **H1 (Hero Headings)**: 2.5rem (40px) - Extra-bold
- **H2 (Section Headings)**: 1.75rem (28px) - Bold
- **H3 (Subsection Headings)**: 1.375rem (22px) - Semi-bold
- **H4 (Card Headings)**: 1.125rem (18px) - Semi-bold
- **H5 (Minor Headings)**: 1rem (16px) - Medium
- **H6 (Labels)**: 0.875rem (14px) - Medium
- **Body Large**: 1rem (16px) - Regular
- **Body Standard**: 0.875rem (14px) - Regular
- **Body Small**: 0.75rem (12px) - Regular
- **Caption**: 0.625rem (10px) - Light

### Text Styles and Effects

#### Headings
- **Letter Spacing**: 
  - H1: -0.02em
  - H2: -0.01em
  - H3-H6: 0
- **Line Height**: 
  - H1: 1.1
  - H2: 1.2
  - H3-H6: 1.3
- **Color**: 
  - Light Mode: #2D232E
  - Dark Mode: #FFF9F0
- **Effects**: 
  - Gradient text for key headings
  - Text shadow in dark mode
  - Animated entrance for hero headings

#### Body Text
- **Letter Spacing**: 
  - Standard: 0.01em
  - Wide: 0.02em (for captions)
- **Line Height**: 
  - Large: 1.6
  - Standard: 1.5
  - Small: 1.4
- **Color**: 
  - Light Mode: #4A3A4B
  - Dark Mode: #D9C9DA
- **Effects**: 
  - Optimal readability spacing
  - Paragraph spacing with visual breathing room

#### Links
- **Style**: Underline with animated effect
- **Color**: 
  - Light Mode: #6A0572
  - Dark Mode: #9B5DE5
- **Hover Effect**: 
  - Underline animation from center
  - Color shift to #FF6B35
  - Text shadow appearance

#### Special Text
- **Badges**: 
  - Font: 'Pacifico'
  - Size: 0.875rem
  - Color: Gradient from #FF6B35 to #6A0572
- **Quotes**: 
  - Style: Italic with quotation marks
  - Size: 1.125rem
  - Color: #6A0572 (light) / #9B5DE5 (dark)
- **Code**: 
  - Font: Monospace
  - Background: rgba(232, 217, 233, 0.3)
  - Padding: 0.2em 0.4em
  - Radius: 4px

## Spacing System

### Spacing Scale
Based on an 8px grid system with logical increments:

- **XXS**: 4px
- **XS**: 8px
- **S**: 16px
- **M**: 24px
- **L**: 32px
- **XL**: 48px
- **XXL**: 64px
- **3XL**: 96px
- **4XL**: 128px

### Layout Spacing

#### Global Spacing
- **Page Padding**: 
  - Desktop: 64px (XL)
  - Tablet: 32px (L)
  - Mobile: 16px (S)
- **Section Spacing**: 
  - Between sections: 96px (3XL)
  - Within sections: 64px (XXL)
- **Component Spacing**: 
  - Between components: 32px (L)
  - Within components: 16px (S)

#### Grid System
- **Container Width**: 
  - Max width: 1200px
  - Padding: 32px (L) on desktop, 16px (S) on mobile
- **Columns**: 
  - Desktop: 12 columns with 24px (M) gutters
  - Tablet: 8 columns with 16px (S) gutters
  - Mobile: 4 columns with 16px (S) gutters
- **Gutters**: 
  - Column gutters: 24px (M) desktop, 16px (S) tablet/mobile
  - Row gutters: 32px (L) between rows

#### Component Spacing
- **Cards**: 
  - Padding: 24px (M)
  - Margin: 16px (S)
- **Buttons**: 
  - Padding: 16px (S) horizontal, 12px vertical
  - Margin: 8px (XS)
- **Form Elements**: 
  - Padding: 16px (S)
  - Margin: 24px (M) between fields
- **Text Elements**: 
  - Paragraph spacing: 16px (S)
  - Heading spacing: 24px (M) above, 16px (S) below

### Responsive Spacing

#### Breakpoints
- **Small (Mobile)**: 0px - 767px
- **Medium (Tablet)**: 768px - 1023px
- **Large (Desktop)**: 1024px - 1279px
- **Extra Large (Wide)**: 1280px+

#### Adaptive Spacing
- **Mobile First**: Base spacing optimized for small screens
- **Progressive Enhancement**: Increased spacing on larger screens
- **Fluid Scaling**: Some elements use clamp() for smooth transitions
- **Contextual Adjustments**: Spacing changes based on content type

## Visual Hierarchy System

### Content Hierarchy
1. **Primary Content**: Hero headings, main CTAs, key information
2. **Secondary Content**: Section headings, supporting text, features
3. **Tertiary Content**: Minor headings, captions, supplementary info
4. **Quaternary Content**: Labels, meta information, fine print

### Visual Weight Distribution
- **Size**: Largest to smallest for hierarchy
- **Color**: Highest contrast to lowest contrast
- **Weight**: Boldest to lightest
- **Spacing**: Most space to least space

### Attention Guidance
- **Focal Points**: High contrast elements with generous spacing
- **Flow**: Logical reading order with visual cues
- **Grouping**: Related elements grouped with proximity
- **Separation**: Distinct sections separated with whitespace

## Implementation Guidelines

### CSS Custom Properties
```css
/* Typography */
--font-primary: 'Poppins', sans-serif;
--font-secondary: 'Open Sans', sans-serif;
--font-accent: 'Pacifico', cursive;

/* Font Sizes */
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
--text-4xl: 2.25rem;
--text-5xl: 3rem;
--text-6xl: 4rem;

/* Line Heights */
--leading-tight: 1.25;
--leading-snug: 1.375;
--leading-normal: 1.5;
--leading-relaxed: 1.625;

/* Letter Spacing */
--tracking-tight: -0.025em;
--tracking-normal: 0;
--tracking-wide: 0.025em;

/* Spacing Scale */
--spacing-xxs: 0.25rem;
--spacing-xs: 0.5rem;
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
--spacing-2xl: 4rem;
--spacing-3xl: 6rem;
--spacing-4xl: 8rem;
```

### Fluid Typography
```css
/* Fluid heading sizes */
.hero-heading {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.1;
}

.section-heading {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  line-height: 1.2;
}
```

### Responsive Spacing
```css
/* Responsive padding */
.section-padding {
  padding: var(--spacing-lg) var(--spacing-sm);
}

@media (min-width: 768px) {
  .section-padding {
    padding: var(--spacing-2xl) var(--spacing-lg);
  }
}

@media (min-width: 1024px) {
  .section-padding {
    padding: var(--spacing-3xl) var(--spacing-xl);
  }
}
```

## Accessibility Considerations

### Typography Accessibility
- **Contrast Ratios**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Font Sizing**: Relative units (rem) for scalability
- **Line Length**: Optimal 45-75 characters per line
- **Text Spacing**: Adequate spacing for readability

### Spacing Accessibility
- **Touch Targets**: Minimum 44px for interactive elements
- **Focus Indicators**: Clear spacing around focus rings
- **Content Spacing**: Sufficient spacing for screen readers
- **Visual Grouping**: Clear separation of related content

## Performance Considerations

### Font Loading
- **Font Display**: swap for immediate text rendering
- **Preloading**: Critical fonts preloaded for faster display
- **Fallback Fonts**: System fonts for immediate rendering
- **Font Subsetting**: Only necessary character sets loaded

### Spacing Optimization
- **CSS Variables**: Centralized spacing values for easy updates
- **Utility Classes**: Predefined classes for common spacing patterns
- **Component-Based**: Spacing defined within component context
- **Responsive Helpers**: Media query-based spacing adjustments

This typography and spacing system creates a clear visual hierarchy that enhances content readability while maintaining a distinctive, modern look that reflects the brand's street food culture.