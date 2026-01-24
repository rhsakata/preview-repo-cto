# Quick Start Guide: Adding Symbols to AAC Communicator

## 🚀 3-Step Quick Start

### Step 1: Download Symbols (5 minutes)
1. Go to: https://www.mulberrysymbols.org/
2. Download complete symbol set (3,000+ symbols)
3. Extract to: `public/symbols/mulberry/`

### Step 2: Update Code (10 minutes)
Copy and replace the following files:

**Create: `components/symbolDatabase.ts`**
- Copy from `INTEGRATION_GUIDE.md` (Step 3)
- This contains 84 symbol definitions with image paths

**Update: `components/SymbolGrid.tsx`**
- Copy from `INTEGRATION_GUIDE.md` (Step 4)
- This adds image support to symbol grid

**Create: `components/Footer.tsx`**
- Copy from `INTEGRATION_GUIDE.md` (Step 5)
- This adds attribution for symbol licenses

**Update: `app/aac/page.tsx`**
- Import Footer component
- Add `<Footer />` at the bottom

### Step 3: Test (5 minutes)
```bash
npm run dev
```
Navigate to `/aac` and verify symbols display with images instead of emojis.

---

## 📊 Symbol Library Comparison

| Library | Symbols | License | Commercial Use | Best For |
|---------|---------|----------|---------------|----------|
| **Mulberry** | 3,000+ | CC BY-SA 4.0 | ✅ Yes | **RECOMMENDED** |
| ARASAAC | 20,000+ | CC BY-NC-ND | ❌ No | Educational only |
| Libre | 500+ | CC0 | ✅ Yes | Commercial products |
| OpenSymbols | 50,000+ | Mixed | ⚠️ Varies | Maximum variety |

**Winner**: Mulberry Symbols (best balance of quality, size, and license)

---

## 🎯 Recommended Implementation

### Primary Library: Mulberry Symbols
- **Download**: https://www.mulberrysymbols.org/
- **Symbols**: 3,000+
- **License**: CC BY-SA 4.0 (free for commercial use)
- **Format**: PNG and SVG
- **Style**: Clear line drawings
- **Attribution**: Required

### Supplementary: OpenSymbols
- **Website**: https://www.opensymbols.org/
- **Symbols**: 50,000+
- **License**: Filter for CC BY or CC0
- **Use**: For symbols not in Mulberry

---

## 📁 File Structure

After integration, your structure should look like:

```
public/
└── symbols/
    └── mulberry/
        ├── want.png
        ├── need.png
        ├── apple.png
        ├── banana.png
        └── ... (84+ symbols)

components/
├── types.ts              ✅ (Updated with image support)
├── symbolDatabase.ts     ✅ (NEW - symbol definitions)
├── SymbolGrid.tsx        ✅ (Updated to render images)
├── MessageBuilder.tsx     ✅ (No changes needed)
├── Header.tsx            ✅ (No changes needed)
└── Footer.tsx            ✅ (NEW - attribution)

app/
├── aac/
│   └── page.tsx          ✅ (Updated to include Footer)
├── layout.tsx            ✅ (No changes needed)
└── page.tsx              ✅ (No changes needed)
```

---

## 🔧 Code Changes Summary

### Files to CREATE (2 files):
1. `components/symbolDatabase.ts` - 84+ symbol definitions
2. `components/Footer.tsx` - Attribution component

### Files to UPDATE (2 files):
1. `components/SymbolGrid.tsx` - Add image rendering support
2. `app/aac/page.tsx` - Import and add Footer

### Files to DOWNLOAD:
1. Mulberry Symbols package
2. Extract to `public/symbols/mulberry/`

---

## ⚖️ License Requirements

### Mulberry Symbols (CC BY-SA 4.0)
- ✅ **Commercial Use**: Allowed
- ✅ **Modifications**: Allowed
- ✅ **Redistribution**: Allowed
- ✅ **Attribution**: **REQUIRED**
- ⚠️ **ShareAlike**: Derivative works must use same license

### What You Must Do:
1. Display attribution in app (Footer component provided)
2. Link to https://www.mulberrysymbols.org/
3. Do not remove license information

---

## 📝 Complete File Listings

### 1. components/types.ts (Updated)

```typescript
export interface AacSymbol {
  id: string;
  text: string;
  emoji?: string; // Optional: fallback to emoji
  image?: string; // Path to symbol image
  category: string;
  color: string;
  license?: string; // Track license for compliance
  attribution?: string; // Track attribution requirements
  source?: 'mulberry' | 'opensymbols' | 'libre' | 'emoji';
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}
```

### 2. components/symbolDatabase.ts (NEW)

See `INTEGRATION_GUIDE.md` Step 3 for complete 84 symbol definitions.

### 3. components/SymbolGrid.tsx (Updated)

See `INTEGRATION_GUIDE.md` Step 4 for complete component code.

### 4. components/Footer.tsx (NEW)

```typescript
export default function Footer() {
  return (
    <footer className="mt-8 py-6 text-center">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Symbol Attribution
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
          Symbols provided by Mulberry Symbols under CC BY-SA 4.0 license
        </p>
        <div className="flex justify-center gap-4 text-xs">
          <a 
            href="https://www.mulberrysymbols.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Mulberry Symbols
          </a>
          <span className="text-gray-400">|</span>
          <a 
            href="https://creativecommons.org/licenses/by-sa/4.0/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            CC BY-SA 4.0 License
          </a>
        </div>
      </div>
    </footer>
  );
}
```

### 5. app/aac/page.tsx (Updated)

```typescript
'use client';

import { useState } from 'react';
import { AacSymbol } from '@/components/types';
import SymbolGrid from '@/components/SymbolGrid';
import MessageBuilder from '@/components/MessageBuilder';
import Header from '@/components/Header';
import Footer from '@/components/Footer'; // NEW

export default function AACPage() {
  const [selectedSymbols, setSelectedSymbols] = useState<AacSymbol[]>([]);
  const [currentCategory, setCurrentCategory] = useState('all');

  const handleSymbolSelect = (symbol: AacSymbol) => {
    setSelectedSymbols([...selectedSymbols, symbol]);
  };

  const handleSymbolRemove = (index: number) => {
    const newSelected = selectedSymbols.filter((_, i) => i !== index);
    setSelectedSymbols(newSelected);
  };

  const handleClearMessage = () => {
    setSelectedSymbols([]);
  };

  const handleSpeak = () => {
    if (selectedSymbols.length === 0) return;
    
    const message = selectedSymbols
      .map(s => s.text)
      .join(' ');
    
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1.0;
    utterance.volume = 1.0;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="space-y-6">
          <MessageBuilder
            selectedSymbols={selectedSymbols}
            onRemoveSymbol={handleSymbolRemove}
            onClear={handleClearMessage}
            onSpeak={handleSpeak}
          />

          <SymbolGrid
            currentCategory={currentCategory}
            onCategoryChange={setCurrentCategory}
            onSymbolSelect={handleSymbolSelect}
          />
        </div>
      </main>
      
      <Footer /> {/* NEW */}
    </div>
  );
}
```

---

## ✅ Implementation Checklist

### Download
- [ ] Visit https://www.mulberrysymbols.org/
- [ ] Download complete symbol set
- [ ] Extract to `public/symbols/mulberry/`
- [ ] Verify all 84 symbols are present

### Code Updates
- [ ] Update `components/types.ts` with new AacSymbol interface
- [ ] Create `components/symbolDatabase.ts` with 84 symbol definitions
- [ ] Update `components/SymbolGrid.tsx` to render images
- [ ] Create `components/Footer.tsx` with attribution
- [ ] Update `app/aac/page.tsx` to include Footer

### Testing
- [ ] Run `npm run dev`
- [ ] Navigate to `/aac`
- [ ] Verify symbols display with images
- [ ] Test symbol selection
- [ ] Test message building
- [ ] Verify footer displays correctly

### Deployment
- [ ] Test on different devices
- [ ] Optimize images (optional)
- [ ] Deploy to production
- [ ] Monitor for any issues

---

## 🎯 Success Criteria

Your implementation is successful when:

1. ✅ Symbols display as images instead of emojis
2. ✅ All 84 symbols load without errors
3. ✅ Category filtering works correctly
4. ✅ Symbol selection and message building works
5. ✅ Attribution footer displays properly
6. ✅ App passes TypeScript compilation
7. ✅ App passes ESLint checks
8. ✅ No console errors in browser

---

## 📚 Additional Resources

### Symbol Libraries
- **Mulberry Symbols**: https://www.mulberrysymbols.org/
- **OpenSymbols**: https://www.opensymbols.org/
- **ARASAAC**: https://arasaac.org/ (educational use only)
- **Libre Symbols**: https://www.libregraphicsmeeting.org/libresymbols/

### Documentation
- **Full Research**: `SYMBOL_RESEARCH.md`
- **Integration Guide**: `INTEGRATION_GUIDE.md`
- **PRD**: `PRD.md`
- **Implementation Summary**: `IMPLEMENTATION.md`

### Tools
- **Image Optimization**: https://squoosh.app/
- **TinyPNG**: https://tinypng.com/
- **CC License Info**: https://creativecommons.org/licenses/

---

## 🚀 Next Steps After Integration

1. **Phase 1**: Implement core 84 symbols
2. **Phase 2**: Add more symbols from Mulberry library
3. **Phase 3**: Add symbols from OpenSymbols for gaps
4. **Phase 4**: Create custom symbol upload feature
5. **Phase 5**: Build symbol search functionality

---

## ❓ FAQ

### Q: Do I have to download all 3,000 symbols?
A: No! Start with the 84 core symbols defined in the database. You can add more later.

### Q: Can I use ARASAAC symbols?
A: Only if your app is for educational/non-commercial use. CC BY-NC-ND prohibits commercial use and modifications.

### Q: What if a symbol image doesn't load?
A: The component has emoji fallback. It will show the emoji if the image fails to load.

### Q: Can I customize the symbols?
A: Yes! With Mulberry's CC BY-SA 4.0 license, you can modify symbols, but must keep the same license on modified versions.

### Q: Do I need to show attribution?
A: Yes, CC BY-SA 4.0 requires attribution. The Footer component provides this.

### Q: Can I sell this app?
A: Yes! With Mulberry Symbols (CC BY-SA 4.0), commercial use is allowed. Just provide attribution.

---

## 📞 Support

For questions about:
- **Mulberry Symbols**: Contact via their website
- **OpenSymbols**: Check their documentation
- **License questions**: Consult Creative Commons: https://creativecommons.org/
- **Implementation issues**: Check `INTEGRATION_GUIDE.md` for detailed steps

---

**Estimated Time to Complete**: 20-30 minutes
**Difficulty**: Easy (copy-paste implementation)
**License**: Free with attribution

**Good luck! 🎉**
