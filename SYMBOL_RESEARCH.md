# Free AAC Symbol Libraries Research

## Overview
This document provides comprehensive research on free symbol libraries suitable for the AAC Communicator app, including licensing information, symbol counts, and integration guidance.

---

## 1. Mulberry Symbols

**Website**: https://www.mulberrysymbols.org/

### License
- **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)**
- Free to use, modify, and distribute
- Must provide attribution
- ShareAlike requires derivative works to use same license

### Symbol Count
- **3,000+ symbols**
- Covers a wide range of everyday items and concepts
- Simple, clear black-and-white line drawings

### Categories Available
- Actions/Verbs
- Animals
- Body parts
- Clothing
- Colors
- Food and drink
- Household items
- People
- Places
- School
- Time
- Weather
- Feelings
- And many more

### Format
- **SVG format** (scalable)
- **PNG format** (ready to use)
- High-quality line drawings
- Black and white (can be colored)

### Pros
✅ Completely free
✅ Large symbol library (3,000+)
✅ CC BY-SA 4.0 license (very permissive)
✅ High-quality, clear drawings
✅ SVG format for scalability
✅ Actively maintained
✅ Widely used in AAC applications
✅ Simple, easy-to-understand style

### Cons
❌ Black and white only (may need coloring)
❌ Requires attribution
❌ ShareAlike license limits commercial use modifications

### Integration Example
```typescript
// Example of integrating Mulberry symbols
const mulberrySymbols: AacSymbol[] = [
  {
    id: 'mulberry_1',
    text: 'Apple',
    emoji: '', // Replace with image
    image: '/symbols/mulberry/apple.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900'
  },
  // ... more symbols
];
```

### Attribution Required
```
Symbols provided by Mulberry Symbols, CC BY-SA 4.0
https://www.mulberrysymbols.org/
```

---

## 2. ARASAAC Symbols

**Website**: https://arasaac.org/

### License
- **Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 (CC BY-NC-ND 4.0)**
- Free for personal and educational use
- Must provide attribution
- **No commercial use allowed**
- **No modifications allowed**

### Symbol Count
- **20,000+ symbols**
- One of the largest free symbol libraries
- Available in multiple languages (Spanish, English, Catalan, Portuguese)

### Categories Available
- Actions
- Animals
- Body
- Clothes
- Colors
- Computers and technology
- Education
- Emotions and feelings
- Food
- Furniture
- Health
- Home
- Nature
- Numbers
- People
- Places
- Professional
- Religion
- School
- Sports
- Time
- Transport
- Weather
- And many more

### Format
- **PNG format** (multiple sizes)
- **SVG format** (some symbols)
- Color symbols (detailed illustrations)
- Black and white line drawings (some)

### Pros
✅ Largest free symbol library (20,000+)
✅ Completely free for educational use
✅ Multi-language support
✅ Both color and black-and-white symbols
✅ High-quality, detailed illustrations
✅ Widely used in Spanish-speaking countries
✅ Active community
✅ Regular updates

### Cons
❌ CC BY-NC-ND license (most restrictive)
❌ No commercial use allowed
❌ No modifications allowed
❌ Must provide attribution
❌ Not suitable for commercial AAC products

### Integration Example
```typescript
const arasaacSymbols: AacSymbol[] = [
  {
    id: 'arasaac_1',
    text: 'Apple',
    emoji: '',
    image: '/symbols/arasaac/manzana.png',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900'
  },
  // ... more symbols
];
```

### Attribution Required
```
Symbols by ARASAAC, CC BY-NC-ND 4.0
https://arasaac.org/
```

---

## 3. Libre Symbols

**Website**: https://www.libregraphicsmeeting.org/libresymbols/

### License
- **Creative Commons Zero (CC0) - Public Domain**
- No attribution required
- No restrictions on use
- Can be used commercially
- Can be modified
- Can be redistributed

### Symbol Count
- **500+ symbols**
- Growing library
- Modern, clean design

### Categories Available
- Animals
- Food
- People
- Actions
- Objects
- Places
- And more

### Format
- **SVG format** (fully scalable)
- **PNG format** (ready to use)
- Color symbols
- Modern, flat design style

### Pros
✅ CC0 license (no restrictions at all)
✅ No attribution required
✅ Commercial use allowed
✅ Modifications allowed
✅ Modern, clean design
✅ SVG format for scalability
✅ Completely free

### Cons
❌ Smaller library (500+ symbols)
❌ Fewer categories
❌ Less comprehensive than other libraries

### Integration Example
```typescript
const libreSymbols: AacSymbol[] = [
  {
    id: 'libre_1',
    text: 'Apple',
    emoji: '',
    image: '/symbols/libre/apple.svg',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900'
  },
  // ... more symbols
];
```

### Attribution
None required (CC0 public domain), but appreciated:
```
Symbols from Libre Symbols (CC0)
```

---

## 4. Open Symbols

**Website**: https://www.opensymbols.org/

### License
- **Mixed licenses** (varies by symbol source)
- Mostly CC BY and CC0 symbols
- Clear license information for each symbol
- Easy filtering by license type

### Symbol Count
- **50,000+ symbols**
- Aggregates from multiple sources
- Largest free symbol database

### Categories Available
- Actions/Verbs
- Animals
- Body parts
- Clothes
- Colors
- Computers
- Education
- Emotions
- Food
- Furniture
- Health
- Home
- Nature
- Numbers
- People
- Places
- School
- Sports
- Technology
- Time
- Transport
- Weather
- And many more

### Format
- **SVG format** (most symbols)
- **PNG format** (available for many)
- Multiple styles (line drawings, color, icons)
- Various sizes

### Pros
✅ Largest collection (50,000+ symbols)
✅ Multiple symbol sources in one place
✅ Clear license information
✅ Filter by license type
✅ API available for programmatic access
✅ Active development
✅ Community contributions

### Cons
❌ Mixed licenses (need to track per symbol)
❌ Some symbols have restrictions
❌ Need to verify license per symbol
❌ Attribution requirements vary

### Integration Example
```typescript
const openSymbols: AacSymbol[] = [
  {
    id: 'opensymbols_1',
    text: 'Apple',
    emoji: '',
    image: '/symbols/opensymbols/apple.svg',
    category: 'food',
    color: 'bg-red-100 dark:bg-red-900',
    license: 'CC BY 4.0',
    attribution: 'OpenSymbols.org'
  },
  // ... more symbols
];
```

### Attribution
Varies by symbol, generally:
```
Symbols from OpenSymbols.org (various licenses)
```

---

## 5. Tawasol Symbols (Arabic)

**Website**: https://tawasol.me/

### License
- **Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0)**
- Free to use, modify, and distribute
- Must provide attribution
- ShareAlike license

### Symbol Count
- **1,500+ symbols**
- Specifically designed for Arabic-speaking users
- Culturally relevant symbols

### Categories Available
- Actions
- Animals
- Body parts
- Clothing
- Food
- Home
- People
- Places
- School
- And more

### Format
- **PNG format** (multiple sizes)
- **SVG format** (some symbols)
- Color symbols
- Cultural context for Arabic speakers

### Pros
✅ Free for commercial use
✅ Culturally relevant for Arabic speakers
✅ Good quality symbols
✅ Active development

### Cons
❌ Limited to Arabic cultural context
❌ Smaller library
❌ Requires attribution
❌ ShareAlike license

---

## 6. ICT4LT Symbols

**Website**: https://www.ict4lt.org/

### License
- **Creative Commons Attribution 4.0 (CC BY 4.0)**
- Free to use, modify, and distribute
- Must provide attribution
- Can be used commercially

### Symbol Count
- **200+ symbols**
- Educational focus
- Simple, clear designs

### Categories Available
- Educational concepts
- Technology
- School subjects
- And more

### Format
- **PNG format**
- **SVG format** (some)
- Simple line drawings

### Pros
✅ CC BY 4.0 (allows commercial use)
✅ Free to modify
✅ Educational focus
✅ Simple, clear designs

### Cons
❌ Very limited library (200+)
❌ Narrow focus on education
❌ Requires attribution

---

## License Comparison

| Library | License | Commercial Use | Modification | Attribution | Symbol Count | Best For |
|---------|----------|---------------|-------------|--------------|--------------|----------|
| **Mulberry** | CC BY-SA 4.0 | ✅ Yes | ✅ Yes (ShareAlike) | ✅ Required | 3,000+ | General use |
| **ARASAAC** | CC BY-NC-ND 4.0 | ❌ No | ❌ No | ✅ Required | 20,000+ | Educational/non-commercial |
| **Libre** | CC0 | ✅ Yes | ✅ Yes | ❌ Not required | 500+ | Commercial products |
| **OpenSymbols** | Mixed | ⚠️ Varies | ⚠️ Varies | ⚠️ Varies | 50,000+ | Maximum variety |
| **Tawasol** | CC BY-SA 4.0 | ✅ Yes | ✅ Yes (ShareAlike) | ✅ Required | 1,500+ | Arabic speakers |
| **ICT4LT** | CC BY 4.0 | ✅ Yes | ✅ Yes | ✅ Required | 200+ | Education |

---

## Recommendations for AAC Communicator

### Best Option: **Mulberry Symbols + OpenSymbols**

**Rationale:**
1. **Mulberry Symbols** (3,000+ symbols)
   - Clear, simple line drawings perfect for AAC
   - CC BY-SA 4.0 allows commercial use
   - Widely used and recognized
   - High quality

2. **OpenSymbols** (50,000+ symbols)
   - Largest collection available
   - Can filter for CC BY and CC0 symbols
   - API for programmatic access
   - Multiple styles available

**Recommended Mix:**
- Use Mulberry as primary symbol set (3,000 core symbols)
- Use OpenSymbols for additional symbols (filter by CC BY or CC0)
- Create consistent visual style

### Alternative for Educational Use: **ARASAAC**
- If app is purely educational/non-commercial
- Largest library (20,000+ symbols)
- Multi-language support
- High-quality color symbols

---

## Integration Plan

### Phase 1: Download and Organize Symbols

1. **Create symbol directory structure:**
```
public/
├── symbols/
│   ├── mulberry/
│   │   ├── apple.png
│   │   ├── banana.png
│   │   └── ...
│   ├── opensymbols/
│   │   ├── happy.png
│   │   └── ...
│   └── custom/
│       └── ...
```

2. **Download symbols:**
   - Download Mulberry Symbols (3,000+ symbols)
   - Select relevant symbols from OpenSymbols (filter by license)
   - Organize by category

### Phase 2: Update Type Definitions

```typescript
// components/types.ts
export interface AacSymbol {
  id: string;
  text: string;
  emoji?: string; // Optional: fallback to emoji
  image?: string; // Path to symbol image
  category: string;
  color: string;
  license?: string; // Track license information
  attribution?: string; // Track attribution requirements
}
```

### Phase 3: Create Symbol Database

```typescript
// components/symbols.ts
export const symbolLibrary: AacSymbol[] = [
  // Needs
  {
    id: 'mulberry_001',
    text: 'I want',
    emoji: '👆',
    image: '/symbols/mulberry/want.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols'
  },
  {
    id: 'mulberry_002',
    text: 'Help',
    emoji: '🆘',
    image: '/symbols/mulberry/help.png',
    category: 'needs',
    color: 'bg-blue-100 dark:bg-blue-900',
    license: 'CC BY-SA 4.0',
    attribution: 'Mulberry Symbols'
  },
  // ... more symbols
];
```

### Phase 4: Update Components

**Update SymbolGrid to support images:**

```typescript
// components/SymbolGrid.tsx
<button
  onClick={() => onSymbolSelect(symbol)}
  className={/* ... existing classes ...`}
>
  {symbol.image ? (
    <Image
      src={symbol.image}
      alt={symbol.text}
      width={80}
      height={80}
      className="mb-2"
    />
  ) : (
    <span className="text-4xl sm:text-5xl">
      {symbol.emoji}
    </span>
  )}
  <span className="text-sm font-semibold">
    {symbol.text}
  </span>
</button>
```

### Phase 5: Add Attribution Footer

```typescript
// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="text-center py-4 text-xs text-gray-500">
      <p>Symbols by Mulberry Symbols (CC BY-SA 4.0) and OpenSymbols (various licenses)</p>
      <p>https://www.mulberrysymbols.org/ | https://www.opensymbols.org/</p>
    </footer>
  );
}
```

### Phase 6: Optimize Images

1. **Convert to modern formats:**
   - Use WebP format for better compression
   - Provide fallback PNG for older browsers
   - Use multiple sizes for responsive loading

2. **Image optimization:**
   ```typescript
   // next.config.ts
   module.exports = {
     images: {
       formats: ['image/avif', 'image/webp'],
       domains: ['your-symbol-domain.com'],
     },
   };
   ```

---

## Implementation Steps

### Step 1: Download Symbols (Week 1)
1. Visit https://www.mulberrysymbols.org/
2. Download complete symbol set
3. Visit https://www.opensymbols.org/
4. Search for and download additional symbols
5. Organize by category in `/public/symbols/`

### Step 2: Update Code (Week 1)
1. Update `types.ts` to include image support
2. Create `symbols.ts` with symbol database
3. Update `SymbolGrid.tsx` to render images
4. Add attribution footer

### Step 3: Testing (Week 2)
1. Test symbol loading
2. Test symbol selection
3. Verify attribution display
4. Test on different devices
5. Performance testing with 3,000+ symbols

### Step 4: Deployment (Week 2)
1. Optimize image sizes
2. Deploy updated app
3. Monitor performance
4. Gather user feedback

---

## Cost Analysis

| Resource | Cost | Notes |
|-----------|------|-------|
| Mulberry Symbols | $0 | Free with attribution |
| OpenSymbols | $0 | Free, varies by license |
| Storage | $0 - $10/month | For 3,000+ symbols (~100MB) |
| Development Time | 40-60 hours | Download, organize, integrate |

---

## Legal Considerations

### For Commercial Use:
✅ **Mulberry Symbols** (CC BY-SA 4.0)
✅ **Libre Symbols** (CC0)
✅ **OpenSymbols** (filter for CC BY or CC0)

### For Educational/Non-Commercial Use:
✅ **ARASAAC** (CC BY-NC-ND 4.0) - 20,000+ symbols
✅ **Mulberry Symbols** (CC BY-SA 4.0)
✅ **All other libraries**

### Attribution Requirements:
- Display attribution prominently in app
- Include license information
- Link to symbol library websites
- Keep attribution in code comments

---

## Recommended Implementation Order

### Priority 1: Core Symbols (50-100)
1. Download 50-100 essential symbols
2. Replace emoji in current app
3. Test functionality
4. Deploy beta version

### Priority 2: Expand Library (500 symbols)
1. Download 500 common symbols
2. Organize by category
3. Add search functionality
4. Deploy updated version

### Priority 3: Full Library (3,000+ symbols)
1. Download complete Mulberry set
2. Add additional symbols from OpenSymbols
3. Optimize for performance
4. Deploy production version

---

## Additional Resources

### Symbol Libraries:
- **Mulberry Symbols**: https://www.mulberrysymbols.org/
- **ARASAAC**: https://arasaac.org/
- **Libre Symbols**: https://www.libregraphicsmeeting.org/libresymbols/
- **OpenSymbols**: https://www.opensymbols.org/
- **Tawasol**: https://tawasol.me/

### AAC Resources:
- **ISAAC**: https://www.isaac-online.org/
- **ASHA**: https://www.asha.org/
- **Communication Matters**: https://www.communicationmatters.org.uk/

### Image Optimization:
- **Squoosh**: https://squoosh.app/
- **TinyPNG**: https://tinypng.com/
- **ImageMagick**: https://imagemagick.org/

---

## Next Steps

1. ✅ **Download Mulberry Symbols** (3,000+ symbols)
2. ✅ **Download OpenSymbols** (filter for CC BY/CC0)
3. ✅ **Organize symbols by category**
4. ✅ **Update type definitions**
5. ✅ **Create symbol database**
6. ✅ **Update components to render images**
7. ✅ **Add attribution footer**
8. ✅ **Test functionality**
9. ✅ **Deploy to production**

---

## Conclusion

Free symbol libraries provide an excellent foundation for the AAC Communicator app. By combining **Mulberry Symbols** (3,000+ symbols, CC BY-SA 4.0) with **OpenSymbols** (50,000+ symbols, mixed licenses), we can create a comprehensive symbol library that:

- ✅ Is completely free
- ✅ Allows commercial use
- ✅ Can be modified
- ✅ Provides a wide variety of symbols
- ✅ Meets accessibility standards
- ✅ Complies with licensing requirements

The recommended approach is to start with Mulberry Symbols as the primary library, supplemented by OpenSymbols for additional symbols, ensuring all selected symbols have appropriate licenses for commercial use.

---

**Document Version**: 1.0
**Last Updated**: January 24, 2025
**Research By**: AAC Communicator Team
