
## ✨ Animations and Professional Visual Effects

Web Academy uses modern CSS animations and interactive transitions to
create a smooth, attractive, and professional user experience.

### 🎨 Animation Features

- Smooth page scrolling.
- Fade-in and slide-up entrance animations.
- Professional navbar hover effects.
- Animated hero section.
- Modern course card hover animations.
- Image zoom and transition effects.
- Gradient animated buttons.
- Interactive feedback form effects.
- Scroll reveal animations.
- Smooth footer link transitions.
- Responsive animation support.
- Accessibility support with reduced motion.

### 1. Create Animation CSS File

Create a new file:

`src/animations.css`

Add the following code:

```css
/* =================================
   GLOBAL ANIMATIONS
================================= */

html {
  scroll-behavior: smooth;
}

body {
  overflow-x: hidden;
}

section {
  scroll-margin-top: 80px;
}

/* =================================
   PAGE FADE IN
================================= */

@keyframes pageFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

body {
  animation: pageFade 0.8s ease-in-out;
}

/* =================================
   NAVBAR ANIMATION
================================= */

.navbar {
  transition: all 0.35s ease;
}

.navbar .nav-link {
  position: relative;
  transition: color 0.3s ease;
}

.navbar .nav-link::after {
  content: "";
  position: absolute;
  width: 0;
  height: 2px;
  left: 50%;
  bottom: 3px;
  background: #0d6efd;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.navbar .nav-link:hover::after {
  width: 75%;
}

.navbar .nav-link:hover {
  color: #0d6efd;
}

/* =================================
   HERO SECTION
================================= */

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-content {
  animation: slideUp 1s ease both;
}

.hero-image {
  animation: floatImage 4s ease-in-out infinite;
}

@keyframes floatImage {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

/* =================================
   CAROUSEL EFFECT
================================= */

.carousel-item img {
  transition: transform 0.8s ease;
}

.carousel-item.active img {
  animation: carouselZoom 1.2s ease;
}

@keyframes carouselZoom {
  from {
    transform: scale(1.08);
  }
  to {
    transform: scale(1);
  }
}

/* =================================
   COURSE CARD ANIMATION
================================= */

.card {
  transition:
    transform 0.4s ease,
    box-shadow 0.4s ease;
  overflow: hidden;
  border-radius: 12px;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.card-img-top {
  transition: transform 0.6s ease;
}

.card:hover .card-img-top {
  transform: scale(1.08);
}

/* =================================
   ANIMATED BUTTONS
================================= */

.btn {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 18px rgba(13, 110, 253, 0.25);
}

.btn:active {
  transform: scale(0.96);
}

/* =================================
   FEEDBACK FORM EFFECT
================================= */

.form-control,
.form-select {
  transition: all 0.3s ease;
}

.form-control:focus,
.form-select:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.15);
  transform: translateY(-2px);
}

/* =================================
   SECTION REVEAL ANIMATION
================================= */

.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition:
    opacity 0.8s ease,
    transform 0.8s ease;
}

.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* =================================
   FOOTER ANIMATION
================================= */

footer a {
  display: inline-block;
  transition: all 0.3s ease;
}

footer a:hover {
  color: #0d6efd !important;
  transform: translateX(6px);
}

/* =================================
   RESPONSIVE ANIMATIONS
================================= */

@media (max-width: 768px) {
  .card:hover {
    transform: translateY(-4px);
  }

  .hero-image {
    animation: none;
  }
}

/* =================================
   ACCESSIBILITY
================================= */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}
```

### 2. Add Scroll Reveal JavaScript

Create a file:

`src/scrollAnimation.js`

```javascript
import { useEffect } from "react";

export default function ScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
```

### 3. Update App.jsx

Import the scroll animation component and add it inside your application.

```jsx
import Header from "./components/Header";
import Home from "./components/Home";
import Cards from "./components/Cards";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
import ScrollAnimation from "./scrollAnimation";

function App() {
  return (
    <>
      <ScrollAnimation />

      <Header />

      <main>
        <Home />
        <Cards />
        <Feedback />
      </main>

      <Footer />
    </>
  );
}

export default App;
```

### 4. Import CSS in main.jsx

```jsx
import React from "react";
import ReactDOM from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "./animations.css";

import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### 5. Apply Animation Classes to Components

Add the `reveal` class to the sections you want to animate when they enter the viewport.

**Home.jsx**

```jsx
<section className="hero-content reveal">
  {/* Home section content */}
</section>
```

**Cards.jsx**

```jsx
<div className="row row-cols-1 row-cols-md-3 g-4">
  <div className="col reveal">
    <div className="card h-100 shadow-sm">
      {/* Course card content */}
    </div>
  </div>
</div>
```

**Feedback.jsx**

```jsx
<section className="container my-5 reveal">
  {/* Feedback form */}
</section>
```

**Footer.jsx**

```jsx
<footer className="reveal">
  {/* Footer content */}
</footer>
```

### 6. Final Result

The animation system provides:

| Component | Animation |
|---|---|
| Navbar | Animated underline |
| Home | Fade-in and slide-up |
| Hero image | Floating effect |
| Carousel | Smooth zoom |
| Course cards | Lift and image zoom |
| Buttons | Hover and press effect |
| Feedback | Focus animation |
| Sections | Scroll reveal |
| Footer | Animated links |

### 🚀 Performance and Accessibility

- Uses lightweight CSS animations.
- Uses Intersection Observer for scroll reveals.
- Avoids unnecessary animation libraries.
- Supports mobile and desktop screens.
- Respects users' reduced-motion preferences.
- Uses smooth transitions for a professional interface.
```

## 2. Update your project structure

Add the two new files to your existing project structure:

```text
web-academy/
├── public/
│   └── my.png
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── Cards.jsx
│   │   ├── Feedback.jsx
│   │   └── Footer.jsx
│   ├── animations.css
│   ├── scrollAnimation.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

**Important:** The code above is intended for your React source files as well as your README documentation. The `reveal` class must be added to the actual components for scroll animations to work. The `hero-content` and `hero-image` classes should be applied to the corresponding elements in your Home component.

Your project will have a more polished, modern educational website appearance without needing an additional animation library.
