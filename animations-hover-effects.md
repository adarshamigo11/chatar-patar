# Consistent Animations and Hover Effects System

## Design Concept
Creating a cohesive animation and hover effects system that enhances user experience while maintaining performance and accessibility standards, reflecting the vibrant energy of Indian street food culture.

## Animation Principles

### Core Principles
1. **Purposeful Animation**: Every animation serves a functional or emotional purpose
2. **Performance First**: All animations optimized for 60fps performance
3. **Accessibility**: Respect for reduced motion preferences and screen readers
4. **Consistency**: Unified timing, easing, and style across all components
5. **Progressive Enhancement**: Animations enhance but don't block core functionality

### Animation Types
1. **Entrance Animations**: Content appearing on screen
2. **Exit Animations**: Content disappearing from screen
3. **Transition Animations**: State changes within components
4. **Attention Animations**: Drawing focus to specific elements
5. **Loading Animations**: Indicating system activity
6. **Feedback Animations**: Confirming user actions

## Timing and Easing System

### Duration Scale
- **Micro (0.1s-0.2s)**: Immediate feedback (button clicks, toggles)
- **Small (0.2s-0.3s)**: Component state changes (hover effects)
- **Medium (0.3s-0.5s)**: Content transitions (modals, dropdowns)
- **Large (0.5s-0.7s)**: Page transitions, major content shifts
- **Extra Large (0.7s-1s)**: Complex sequences, loading states

### Easing Functions
- **Standard**: cubic-bezier(0.4, 0, 0.2, 1) - Default for most interactions
- **Accelerate**: cubic-bezier(0.4, 0, 1, 1) - Elements entering screen
- **Decelerate**: cubic-bezier(0, 0, 0.2, 1) - Elements exiting screen
- **Sharp**: cubic-bezier(0.3, 0, 0.6, 1) - Quick responses (buttons)
- **Bounce**: cubic-bezier(0.175, 0.885, 0.32, 1.275) - Playful elements

### Delay System
- **Staggered Items**: 0.05s increments for sequential animations
- **Attention Seekers**: 2s-5s intervals for repeating animations
- **Loading Sequences**: 0.1s-0.3s delays for coordinated loading

## Entrance Animations

### Content Entrance
- **Fade In**: Opacity 0 to 1 with slight upward movement (10px)
- **Scale In**: Scale 0.8 to 1 with fade
- **Slide In**: Translate from left/right with fade
- **Reveal**: Clip-path animation for unique reveals

#### Implementation
```css
.fade-in {
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Staggered Entrance
- **Grid Items**: 0.05s delay between items
- **List Items**: 0.03s delay between items
- **Card Decks**: 0.07s delay between cards

#### Implementation
```css
.staggered-item:nth-child(1) { animation-delay: 0s; }
.staggered-item:nth-child(2) { animation-delay: 0.05s; }
.staggered-item:nth-child(3) { animation-delay: 0.1s; }
/* ... and so on */
```

## Hover Effects System

### Universal Hover States
- **Lift Effect**: TranslateY(-5px) with shadow enhancement
- **Scale Effect**: Scale(1.03) for cards and images
- **Color Shift**: Background or text color transition
- **Border Animation**: Gradient border or underline effects

#### Implementation
```css
.hover-lift {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
```

### Component-Specific Hovers

#### Buttons
- **Primary**: Scale(1.05) with background gradient shift
- **Secondary**: Background opacity increase with border glow
- **Outline**: Background fill with text color change

#### Cards
- **Food Cards**: Gentle lift with image zoom (1.05x)
- **Feature Cards**: Skew transformation with color shift
- **Testimonial Cards**: Rotation with shadow enhancement

#### Navigation Items
- **Menu Items**: Underline animation from center
- **Dropdown Items**: Background color shift with icon bounce
- **Social Icons**: Rotation with color transition

## Interactive Feedback Animations

### Button Feedback
- **Click Effect**: Scale(0.95) with shadow compression
- **Loading State**: Continuous pulse animation
- **Success State**: Checkmark animation with color change
- **Error State**: Shake animation with red glow

#### Implementation
```css
.button-click {
  transition: all 0.1s cubic-bezier(0.4, 0, 1, 1);
}

.button-click:active {
  transform: scale(0.95);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.1), 0 4px 4px -1px rgba(0, 0, 0, 0.06);
}
```

### Form Feedback
- **Focus State**: Animated border fill with label movement
- **Error State**: Shake with red border and icon
- **Success State**: Green border with checkmark
- **Validation**: Real-time feedback with color transitions

## Attention Seeker Animations

### Continuous Animations
- **Pulse Effect**: Gentle scale oscillation (0.95 to 1.05)
- **Float Effect**: Vertical movement (10px) with rotation
- **Glow Effect**: Box-shadow pulsing
- **Gradient Shift**: Background gradient position animation

#### Implementation
```css
.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
```

### Triggered Animations
- **Bounce Effect**: On user interaction or success
- **Wiggle Effect**: For errors or warnings
- **Celebrate Effect**: Confetti or particle effects for achievements
- **Notification Pulse**: For important updates

## Loading and Progress Animations

### Skeleton Screens
- **Gradient Animation**: Moving gradient overlay
- **Pulse Effect**: Opacity oscillation
- **Wave Effect**: Sequential element highlighting

#### Implementation
```css
.skeleton-loader {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

### Progress Indicators
- **Linear Progress**: Animated width with particle effects
- **Circular Progress**: Animated stroke with counter
- **Step Progress**: Sequential step highlighting
- **Indeterminate**: Continuous animation for unknown duration

## Page Transition Animations

### Route Transitions
- **Fade Transition**: Simple opacity change
- **Slide Transition**: Horizontal slide between pages
- **Scale Transition**: Zoom effect for depth
- **Flip Transition**: 3D flip for dramatic effect

#### Implementation
```css
.page-transition {
  animation: fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) both;
}

.page-transition-exit {
  animation: fadeOut 0.3s cubic-bezier(0.4, 0, 1, 1) both;
}
```

## Scroll-Based Animations

### Parallax Effects
- **Background Parallax**: Different scroll speeds for layers
- **Sticky Elements**: Elements that stick during scroll
- **Reveal Animations**: Content revealed as user scrolls
- **Progress Indicators**: Scroll progress visualization

#### Implementation
```css
.parallax-element {
  transform: translateZ(0);
  will-change: transform;
}

.parallax-slow {
  transform: translate3d(0, calc(var(--scroll) * 0.5), 0);
}

.parallax-fast {
  transform: translate3d(0, calc(var(--scroll) * 1.5), 0);
}
```

## Micro-interactions

### Icon Animations
- **Menu Icons**: Hamburger to X transformation
- **Social Icons**: Rotation with color change
- **Action Icons**: Bounce on click
- **Status Icons**: Pulse for active states

### Form Interactions
- **Input Focus**: Animated border with label movement
- **Checkbox/Radio**: Scale and color transition
- **Select Dropdown**: Smooth opening with item stagger
- **File Upload**: Visual feedback during process

## Performance Optimization

### CSS Animation Best Practices
- **Transform and Opacity**: Use for smooth 60fps animations
- **Will-Change Property**: For complex animations
- **Containment**: Isolate expensive animations
- **Debouncing**: Limit scroll and resize handlers

### JavaScript Animation Optimization
- **RequestAnimationFrame**: For smooth JS animations
- **IntersectionObserver**: For scroll-based animations
- **Passive Event Listeners**: For better scroll performance
- **Throttling**: Limit expensive calculations

## Accessibility Considerations

### Reduced Motion
- **Media Query**: Respect user preference for reduced motion
- **Alternative Feedback**: Non-animated feedback for interactions
- **Skip Animations**: Option to disable all non-essential animations
- **Focus Indicators**: Clear focus states without animation

#### Implementation
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Screen Reader Compatibility
- **ARIA Labels**: Proper labeling for animated content
- **Focus Management**: Clear focus order during animations
- **Content Visibility**: Ensure content remains accessible during animations
- **Time Extensions**: Allow extra time for users who need it

## Implementation Guidelines

### CSS Custom Properties
```css
/* Animation durations */
--duration-fast: 0.1s;
--duration-medium: 0.3s;
--duration-slow: 0.5s;

/* Easing functions */
--easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
--easing-accelerate: cubic-bezier(0.4, 0, 1, 1);
--easing-decelerate: cubic-bezier(0, 0, 0.2, 1);

/* Animation delays */
--delay-small: 0.05s;
--delay-medium: 0.1s;
--delay-large: 0.2s;
```

### Animation Classes
```css
/* Reusable animation classes */
.animate-fade-in {
  animation: fadeIn var(--duration-medium) var(--easing-standard) both;
}

.animate-slide-up {
  animation: slideUp var(--duration-medium) var(--easing-standard) both;
}

.animate-pulse {
  animation: pulse 2s var(--easing-standard) infinite;
}
```

### JavaScript Integration
```javascript
// Example of adding animation classes dynamically
const element = document.querySelector('.my-element');
element.classList.add('animate-fade-in');

// Remove class after animation completes
element.addEventListener('animationend', () => {
  element.classList.remove('animate-fade-in');
});
```

## Testing and Quality Assurance

### Cross-Browser Testing
- **Modern Browsers**: Full feature support
- **Older Browsers**: Graceful degradation
- **Mobile Browsers**: Touch-optimized interactions
- **Performance Testing**: Animation smoothness across devices

### User Experience Testing
- **Animation Speed**: Test with different user groups
- **Cognitive Load**: Ensure animations don't overwhelm
- **Task Completion**: Verify animations enhance rather than hinder
- **Accessibility Testing**: Screen reader and keyboard navigation

This animation and hover effects system creates a distinctive, modern experience that enhances user interaction while maintaining excellent performance and accessibility standards.