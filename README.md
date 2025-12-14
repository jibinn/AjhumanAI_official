# AJ Human AI - Professional Website

## 🎨 Design Elements Used

This website uses ONLY the design components you provided:

### 0. **Fire Burning Logo Intro**
- WebGL fire burning effect on page load
- Supports local logo image (place in images/logo.png)
- Automatic fallback to "AJ HUMAN AI" text
- 8-second burning animation
- Smooth fade-out transition

### 1. **Tubes Cursor Effect**
- Interactive 3D tubes that follow the mouse
- Smooth animations with multiple colored trails
- Creates an engaging background effect

### 2. **3D Interactive Keypad**
- Three interactive keys for products (NokuJob, MedSense, PulseTrack)
- 3D depth and press animations
- Keyboard shortcuts (n, m, p)
- Click sound effects

### 3. **Products Slider (Center Mode)**
- Expandable product cards
- Center-focused navigation
- Smooth transitions
- Keyboard and touch support
- 5 product showcases

### 4. **Creepy Button with Eye Tracking**
- Eyes follow your mouse cursor
- Blinking animation
- Hover rotation effect
- Interactive and engaging CTA

### 5. **Team Infinite Loop Carousel**
- Smooth infinite scrolling animation
- 3 team member cards with 3D rotation effect
- Hover to reveal team info
- Auto-scrolling with perspective transforms
- Responsive design

### 6. **3D Image Transform Section**
- GSAP scroll-triggered 3D rotation
- Smooth perspective animation
- Lenis smooth scroll integration

### 7. **Team Vision Section**
- Animated gradient titles
- GSAP text reveal animations
- Interactive feature cards
- Scroll-triggered content reveals

### 8. **Animated Wave Footer**
- 4 layers of animated waves
- Social media icons
- Navigation menu
- Smooth wave animations

### 9. **About Us - Investigator Glass Effect**
- Interactive mouse-tracking magnifying glass
- Hidden text reveals on hover
- Vintage newspaper design
- Company information and story
- Links to NokuJob platform
- Professional contact details

## 📁 File Structure

```
ajhumanai-final/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── fire-logo.js
│   ├── tubes-cursor.js
│   ├── keypad.js
│   ├── slider.js
│   ├── team-animations.js
│   ├── investigator.js
│   └── creepy-button.js
├── images/
│   ├── logo.png (for fire effect)
│   ├── jibin-john.jpg (Founder)
│   ├── bhagya-shaji.jpg (COO)
│   └── anandhu-s.jpg (Co-Founder)
├── README.md
├── LOGO_INSTRUCTIONS.md
└── TEAM_IMAGES_GUIDE.md
```

## 🚀 Installation

1. Extract the ZIP file
2. Open `index.html` in any modern browser
3. No server or dependencies required!

## 🎯 Features

- **Fire Burning Logo**: WebGL intro animation (8 seconds, supports local logo image)
- **Tubes Cursor**: Interactive background animation
- **3D Keypad**: Click or press N, M, P keys
- **Product Slider**: Navigate with arrows or click cards
- **Infinite Team Carousel**: Auto-scrolling 3D team showcase with hover effects
- **3D Transform Section**: GSAP scroll-triggered perspective animation
- **Vision Section**: Animated text reveals and gradient effects
- **About Us**: Interactive investigator glass effect with hidden messages
- **Eye-Tracking Button**: Move mouse over button
- **Wave Footer**: Teal gradient footer with company information

## 🎨 Customization

### Colors (in style.css):
- `--primary-teal: #0d4f54`
- `--light-teal: #16666d`
- `--accent-teal: #1a7d85`
- `--accent: #ff6b35`

### Products:
Edit the product cards in index.html to add your content

### Logo for Fire Effect:
1. Place your logo as `images/logo.png`
2. Recommended size: 1024x512 to 2048x1024 pixels
3. White logo on transparent background works best
4. See LOGO_INSTRUCTIONS.md for detailed setup

### Team Member Photos:
1. Add 3 images to the `images/` folder:
   - `jibin-john.jpg` (Founder)
   - `bhagya-shaji.jpg` (COO)
   - `anandhu-s.jpg` (Co-Founder)
2. Recommended: 600x800 pixels, portrait orientation (3:4 ratio)
3. Professional headshots with consistent style
4. See TEAM_IMAGES_GUIDE.md for detailed instructions

### Keypad Text:
Modify the `key__text` spans in the keypad section

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Design

- Fully responsive
- Mobile-optimized
- Touch-friendly interactions
- Adaptive layouts

## 🔧 Technical Details

- Pure HTML5/CSS3/JavaScript
- **WebGL for fire burning effect**
- **GSAP 3.12.5 for scroll animations**
- **Lenis smooth scroll library**
- ScrollTrigger for scroll-based animations
- SplitText for character animations
- Vanilla JavaScript for interactions
- CSS animations and transitions
- Canvas API for tubes effect
- CSS-only infinite carousel animation

## 📝 Logo Instructions

To add your logo for the fire burning intro:

1. **Save your logo** as `images/logo.png` 
2. **Recommended**: 1024x512 to 2048x1024 pixels, PNG format
3. **Best results**: White logo on transparent background
4. **Automatic fallback**: Displays "AJ HUMAN AI" text if no logo found

See `LOGO_INSTRUCTIONS.md` for detailed setup and customization options.

## © License

© 2025 AJ Human AI Private Limited  
All Rights Reserved

---

**Need help?** All interactive elements work out of the box!
- **Fire logo burns on page load** (8 seconds intro)
- Move mouse to see tubes cursor
- Click keypad buttons or press N, M, P
- Navigate product slider with arrow buttons
- **Team carousel**: Auto-scrolls infinitely with 3D effects
- **3D section**: Rotates as you scroll
- **Vision section**: Text and features animate on scroll
- Hover over creepy button to see eyes move
- Scroll to footer to see wave animations
- **Add your logo**: Place it as `images/logo.png`
- **Add team photos**: See TEAM_IMAGES_GUIDE.md for instructions
