# Team Images Setup Guide

## Adding Your Team Member Photos

### Required Images:

Place these 3 images in the `images/` folder:

1. **jibin-john.jpg** - Founder
2. **bhagya-shaji.jpg** - Chief Operating Officer (COO)
3. **anandhu-s.jpg** - Co-Founder

### Image Specifications:

**Format**: JPG, PNG, or WebP
**Recommended Size**: 600x800 pixels (3:4 aspect ratio)
**Aspect Ratio**: Portrait orientation (3:4)
**File Size**: Under 500KB each (compressed for web)
**Quality**: High resolution, professional headshots

### Best Practices:

1. **Professional Photos**:
   - Clear, well-lit headshots
   - Clean background (solid color or blurred)
   - Professional attire
   - Friendly, approachable expression

2. **Consistent Style**:
   - Similar lighting across all photos
   - Same background style or color scheme
   - Matching photography style
   - Similar framing/composition

3. **Optimal Dimensions**:
   - Minimum: 400x533 pixels
   - Recommended: 600x800 pixels
   - Maximum: 1200x1600 pixels

4. **File Naming**:
   - Use lowercase
   - Use hyphens (not underscores or spaces)
   - Match the exact names listed above

### Quick Setup:

```bash
# Place your images in the images folder:
images/
├── jibin-john.jpg       (Founder)
├── bhagya-shaji.jpg     (COO)
└── anandhu-s.jpg        (Co-Founder)
```

### If You Don't Have Professional Photos Yet:

The carousel will still work with any images. You can:

1. Use temporary placeholder images
2. Take professional photos later and replace them
3. Use high-quality smartphone photos with good lighting

### Image Optimization Tips:

- Compress images using tools like TinyPNG or ImageOptim
- Use JPG for photos (better compression)
- Ensure images are sharp and not pixelated
- Test on mobile and desktop to ensure they look good

### Testing:

After adding images:

1. Open `index.html` in your browser
2. Scroll to the "Meet Our Leadership" section
3. Click or swipe through team members
4. Check that:
   - All images load properly
   - Center card is focused (COO - Bhagya Shaji)
   - Smooth transitions when clicking/swiping
   - Images look professional on all screen sizes

### Troubleshooting:

**Images not showing?**
- Check file names match exactly (case-sensitive)
- Verify files are in the `images/` folder
- Check file extensions (.jpg, .jpeg, .png)
- Clear browser cache and refresh

**Images look stretched or distorted?**
- Ensure images are in 3:4 aspect ratio (portrait)
- Re-crop images to proper dimensions
- Use image editing software to adjust

**Images load slowly?**
- Compress/optimize image files
- Reduce file size to under 500KB each
- Use JPG format instead of PNG for photos

---

## Carousel Features:

✅ **Center Focus**: COO (Bhagya Shaji) is centered on page load
✅ **Click to Navigate**: Click any team member to center them
✅ **Keyboard Navigation**: Use arrow keys to navigate
✅ **Touch Swipe**: Swipe left/right on mobile devices
✅ **Smooth Animations**: Beautiful transitions between cards
✅ **Active State**: Centered card is highlighted, others are dimmed
✅ **Hover Effects**: Cards lift slightly on hover

Enjoy your professional team showcase! 🎉
