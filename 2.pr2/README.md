
## ✨ Animations and Visual Effects

The Web Academy website includes smooth animations and interactive visual effects to improve the user experience.

### 🎨 Animation Features

- Smooth scrolling navigation.
- Hover animation on course cards.
- Image zoom effect on card hover.
- Smooth Bootstrap carousel transitions.
- Navbar dropdown and collapse animations.
- Button hover effects.
- Smooth shadow and transform transitions.
- Responsive animations for different screen sizes.
- Reduced-motion support for accessibility.

### 💻 Custom CSS Animations

Create a file named `src/animations.css` and add:

```css
/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Course card hover effect */
.card {
  transition: transform 0.3s ease,
              box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

/* Image zoom effect */
.card-img-top {
  transition: transform 0.4s ease;
}

.card:hover .card-img-top {
  transform: scale(1.05);
}

/* Button hover animation */
.btn {
  transition: all 0.3s ease;
}

.btn:hover {
  transform: scale(1.05);
}

/* Fade-in animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.8s ease-in-out;
}

/* Reduced motion accessibility */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 📦 Import Animation CSS

Import the animation file inside `src/main.jsx`:

```jsx
import "./animations.css";
```

### 🖼️ Apply Animation to Components

```jsx
<div className="card h-100 shadow-sm overflow-hidden fade-in">
  {/* Course card content */}
</div>
```

### 🚀 Animation Benefits

- Improves website appearance.
- Makes the website more interactive.
- Provides smooth user interactions.
- Creates a modern learning-platform experience.
- Improves visual engagement.
