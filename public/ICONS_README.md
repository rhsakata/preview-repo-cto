# App Icons for PWA

## Overview
This directory contains app icons for the Progressive Web App (PWA) and Android installation.

## Required Icons

The following icon sizes are required for full PWA support:

- icon-72x72.png (72x72 pixels)
- icon-96x96.png (96x96 pixels)
- icon-128x128.png (128x128 pixels)
- icon-144x144.png (144x144 pixels)
- icon-152x152.png (152x152 pixels)
- icon-192x192.png (192x192 pixels)
- icon-384x384.png (384x384 pixels)
- icon-512x512.png (512x512 pixels)

## How to Create Icons

### Option 1: Use Online Tools (Recommended)

**Favicon.io**: https://realfavicongenerator.net/
1. Upload your logo (PNG, JPG, SVG)
2. Select all sizes
3. Download package
4. Extract icons to this directory

**Favicon Generator**: https://www.favicon-generator.org/
1. Upload your image
2. Select "Android" tab
3. Choose all sizes
4. Download and extract

### Option 2: Create Simple Icons Programmatically

If you don't have a logo yet, create a simple icon using the AAC emoji (💬):

Use the following command (requires ImageMagick):
```bash
# Create simple icon with emoji
convert -size 512x512 xc:white \
  -font Arial-Bold -pointsize 256 -fill "#3b82f6" \
  -gravity center -annotate +0+0 '💬' \
  icon-512x512.png

# Resize to other sizes
convert icon-512x512.png -resize 72x72 icon-72x72.png
convert icon-512x512.png -resize 96x96 icon-96x96.png
convert icon-512x512.png -resize 128x128 icon-128x128.png
convert icon-512x512.png -resize 144x144 icon-144x144.png
convert icon-512x512.png -resize 152x152 icon-152x152.png
convert icon-512x512.png -resize 192x192 icon-192x192.png
convert icon-512x512.png -resize 384x384 icon-384x384.png
```

### Option 3: Use Image Editor

**Recommended Tools:**
- Figma (https://www.figma.com/)
- Canva (https://www.canva.com/)
- GIMP (https://www.gimp.org/)
- Photoshop

**Design Tips:**
1. Start with 512x512 canvas
2. Use the AAC Communicator logo (💬 emoji)
3. Add gradient background (blue to purple)
4. Save as PNG
5. Resize to all required sizes
6. Test on different backgrounds

## Icon Design Guidelines

### Visual Requirements:
- Simple, recognizable design
- High contrast for visibility
- Works on both light and dark backgrounds
- Clear at small sizes
- No text (use emoji instead)

### Color Palette:
- Primary: #3b82f6 (blue)
- Secondary: #8b5cf6 (purple)
- Background: White or transparent
- Accent: #ec4899 (pink)

### Recommended Design:
1. Center the 💬 emoji
2. Add subtle gradient background
3. Ensure emoji is clearly visible
4. Test at smallest size (72x72)

## Testing Icons

1. Open app in Chrome DevTools
2. Go to Application tab
3. Check "Manifest" section
4. Verify all icons load correctly
5. Test on actual Android device
6. Verify icon appears on home screen

## Troubleshooting

### Icons Not Showing:
- Verify file names match exactly
- Check file paths are correct
- Ensure files are in `public/` directory
- Clear browser cache
- Test with new Incognito window

### Icon Looks Blurry:
- Ensure you have correct sizes
- Use vector format if possible (SVG)
- Test on multiple devices
- Consider adding higher resolution icons

## Temporary Placeholder

Until you create proper icons, the app will use the default browser icon. This works but doesn't provide the best user experience.

**Priority**: High - Create proper icons for professional appearance

## Additional Resources

- [Favicon.io](https://realfavicongenerator.net/) - Generate icons from image
- [PWA Icon Generator](https://www.pwabuilder.com/) - PWA-specific icons
- [Google Material Icons](https://design.google.com/icons/) - Icon design inspiration
- [EmojiOne](https://www.joypixels.com/) - Emoji resources

## Status

- [ ] Create/design app logo
- [ ] Generate all icon sizes
- [ ] Test on Android devices
- [ ] Verify PWA installation works
- [ ] Document icon variations (if needed)

---

**Note**: This README is a placeholder. Create proper icons as soon as possible for better user experience.
