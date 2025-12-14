# Logo Setup Instructions

## Adding Your Logo for Fire Burning Effect

To use your own logo with the fire burning animation:

1. **Prepare your logo**:
   - Use a **PNG** or **JPG** format
   - Recommended size: **1024x512** to **2048x1024** pixels
   - Logo should have good contrast (dark logo on light background works best)
   - For best results, use a white logo on transparent background

2. **Add logo to project**:
   - Place your logo file in the `images/` folder
   - Name it **`logo.png`** (or update the path in `js/fire-logo.js`)

3. **Alternative logo formats**:
   The script will try to load: `images/logo.png`
   
   You can also modify line 65 in `js/fire-logo.js`:
   ```javascript
   logoImg.src = "images/logo.png";  // Change this path
   ```

4. **Color Options**:
   - The script automatically converts your logo for the fire effect
   - Dark areas of your logo will burn
   - Light areas will remain as background
   - For a white logo on dark background, the script inverts it automatically

5. **Fallback**:
   - If no logo is found, it displays "AJ HUMAN AI" text
   - The text uses your website's color scheme (teal/white)

## Fire Animation Settings

You can customize the fire effect in `js/fire-logo.js`:

- **Burn Duration**: Line 204 - Change `8000` (8 seconds)
- **Starting Position**: Line 203 - Adjust `animationProgress = 0.3`
- **Logo Size**: Lines 48-51 - Modify scale factors (currently 0.8 = 80% of canvas)

## Testing

1. Open `index.html` in your browser
2. You should see your logo burning for 8 seconds
3. After burning completes, the main website appears

## Troubleshooting

- **Logo not showing**: Check the file path and name
- **Logo too small/large**: Adjust the scale factors in the code
- **Wrong colors**: Ensure your logo has good contrast
- **Animation too fast/slow**: Adjust the duration (8000 = 8 seconds)
