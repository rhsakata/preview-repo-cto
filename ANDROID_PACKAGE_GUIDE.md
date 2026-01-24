# Android Package Guide for AAC Communicator

## Overview
This guide explains how to package the AAC Communicator web app as an Android application.

---

## Android Deployment Options

### Option 1: PWA (Progressive Web App) - RECOMMENDED
**Best for**: Quick deployment, cross-platform, auto-updates

**Pros**:
- ✅ Works on all platforms (Android, iOS, Web)
- ✅ Auto-updates like web
- ✅ Can be installed from browser
- ✅ No Google Play fees
- ✅ Easy to maintain

**Cons**:
- ⚠️ Limited access to some native APIs
- ⚠️ Requires PWA support (Android 8+)

**Difficulty**: Easy
**Time**: 1-2 hours

---

### Option 2: Capacitor/Cordova
**Best for**: Native app feel, Google Play Store

**Pros**:
- ✅ Native app experience
- ✅ Full access to device features
- ✅ Can be published on Play Store
- ✅ Works offline well
- ✅ Push notifications

**Cons**:
- ⚠️ Requires more setup
- ⚠️ Google Play fees ($25 one-time)
- ⚠️ Manual updates required

**Difficulty**: Medium
**Time**: 4-6 hours

---

### Option 3: React Native
**Best for**: Full native experience, complex features

**Pros**:
- ✅ True native performance
- ✅ Full access to all device APIs
- ✅ Native UI components
- ✅ Can use native libraries

**Cons**:
- ⚠️ Requires rewriting parts of app
- ⚠️ Higher development cost
- ⚠️ Google Play fees ($25 one-time)

**Difficulty**: Hard
**Time**: 20-40 hours

---

## Recommendation: Use PWA

For AAC Communicator, **PWA is the best choice** because:
- The app is already web-based (Next.js)
- Quick implementation (1-2 hours)
- Works across all devices
- Auto-updates ensure users always have latest version
- No Google Play fees
- Can be "installed" from browser

---

## Option 1: PWA Implementation (RECOMMENDED)

### Step 1: Install Dependencies

```bash
npm install next-pwa @ducanh2912/next-pwa
```

### Step 2: Update next.config.ts

```typescript
// next.config.ts
import type { NextConfig } from "next";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
  },
};

export default withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  buildExcludes: ["middleware-manifest.json"],
})(nextConfig);
```

### Step 3: Create Manifest File

Create `public/manifest.json`:

```json
{
  "name": "AAC Communicator",
  "short_name": "AAC App",
  "description": "An accessible Augmentative and Alternative Communication (AAC) app for children with autism",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["education", "accessibility", "health"],
  "screenshots": []
}
```

### Step 4: Create App Icons

Create icons in `public/` directory:
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

**Use**: https://realfavicongenerator.net/ or https://www.favicon-generator.org/

### Step 5: Update Layout

Update `app/layout.tsx`:

```typescript
// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Manifest } from "@/components/Manifest";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AAC Communicator - Communication App for Autism",
  description: "An accessible AAC app for children with autism",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "AAC Communicator",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Manifest />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

### Step 6: Test PWA

```bash
npm run build
npm start
```

1. Open Chrome DevTools
2. Go to Application tab
3. Check "Manifest" and "Service Workers"
4. Test "Add to Home Screen" on mobile

### Step 7: Deploy

Deploy to Vercel, Netlify, or any hosting:
```bash
npm run build
vercel deploy
```

### Step 8: Install on Android

1. Open app in Chrome on Android
2. Tap menu (three dots)
3. Select "Add to Home Screen" or "Install App"
4. App will be installed with icon

---

## Option 2: Capacitor Implementation

### Step 1: Install Capacitor

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init
```

### Step 2: Configure Capacitor

Create `capacitor.config.ts`:

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aaccommunicator.app',
  appName: 'AAC Communicator',
  webDir: 'out',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: "#ffffff",
      androidSplashResourceName: "splash",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,
      androidSpinnerStyle: "large",
      spinnerColor: "#3b82f6"
    },
    StatusBar: {
      style: 'dark',
      backgroundColor: '#3b82f6'
    }
  }
};

export default config;
```

### Step 3: Add Android Platform

```bash
npx cap add android
```

### Step 4: Build Next.js for Static Export

Update `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

Build:
```bash
npm run build
npx cap sync android
```

### Step 5: Open in Android Studio

```bash
npx cap open android
```

### Step 6: Build APK

1. Open Android Studio
2. Select Build > Generate Signed Bundle/APK
3. Follow signing steps
4. Generate APK or AAB

### Step 7: Publish to Google Play Store

1. Create Google Play Developer account ($25 one-time)
2. Upload APK/AAB
3. Fill store listing
4. Submit for review

---

## Option 3: React Native Implementation

### Step 1: Initialize React Native Project

```bash
npx @react-native-community/cli init AACCommunicator
cd AACCommunicator
```

### Step 2: Install Dependencies

```bash
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install react-native-webview
```

### Step 3: Migrate Components

Convert Next.js components to React Native:
- Replace `<div>` with `<View>`
- Replace `<span>` with `<Text>`
- Replace `<img>` with `<Image>`
- Replace CSS with StyleSheet

### Step 4: Build APK

```bash
cd android
./gradlew assembleRelease
```

### Step 5: Publish to Google Play Store

Same as Option 2

---

## Comparison Summary

| Feature | PWA | Capacitor | React Native |
|----------|------|------------|--------------|
| **Development Time** | 1-2 hours | 4-6 hours | 20-40 hours |
| **Cost** | Free | Free + $25 Google Play | Free + $25 Google Play |
| **Updates** | Automatic | Manual | Manual |
| **Native APIs** | Limited | Full access | Full access |
| **Performance** | Good | Good | Excellent |
| **App Size** | ~5 MB | ~15 MB | ~25 MB |
| **Play Store** | No | Yes | Yes |
| **Offline Support** | Good | Excellent | Excellent |
| **Push Notifications** | Limited | Yes | Yes |

---

## Recommended Approach

### Phase 1: PWA Launch (1-2 weeks)
- Implement PWA with service worker
- Deploy to web
- Test on multiple devices
- Gather user feedback

### Phase 2: Capacitor Wrapper (1 month)
- Wrap PWA with Capacitor
- Publish to Google Play Store
- Add native features as needed
- Handle updates properly

### Phase 3: Full Native (Future)
- Consider React Native if PWA limitations become problematic
- Only if specific native features are required

---

## Testing Checklist

### PWA Testing:
- [ ] Manifest loads correctly
- [ ] Icons display properly
- [ ] Service worker installs
- [ ] App works offline
- [ ] "Add to Home Screen" works
- [ ] Launches from home screen
- [ ] Works in landscape and portrait
- [ ] Back button works correctly

### Android Testing:
- [ ] APK installs successfully
- [ ] App launches correctly
- [ ] All features work
- [ ] Permissions are requested properly
- [ ] Text-to-speech works
- [ ] Keyboard navigation works
- [ ] App doesn't crash
- [ ] Performance is acceptable

---

## File Structure After PWA Setup

```
public/
├── manifest.json              # PWA manifest
├── icon-72x72.png           # App icons
├── icon-96x96.png
├── icon-128x128.png
├── icon-144x144.png
├── icon-152x152.png
├── icon-192x192.png
├── icon-384x384.png
├── icon-512x512.png
├── sw.js                     # Service worker (generated)
└── workbox-*.js             # Workbox files (generated)

app/
├── aac/
│   └── page.tsx
├── layout.tsx                # Updated with manifest link
└── page.tsx

components/
├── SymbolGrid.tsx
├── MessageBuilder.tsx
├── Header.tsx
├── Footer.tsx
└── types.ts
```

---

## Performance Optimization

### PWA Optimizations:
1. **Service Worker Caching**
   - Cache all static assets
   - Cache offline pages
   - Update strategy: Stale while revalidate

2. **Image Optimization**
   - Use WebP format
   - Lazy load images
   - Responsive images

3. **Code Splitting**
   - Automatic in Next.js
   - Lazy load components
   - Dynamic imports

4. **Bundle Size**
   - Keep under 500KB initially loaded
   - Lazy load symbol libraries
   - Code splitting by route

---

## Accessibility Considerations

### Android Accessibility:
1. **TalkBack Support**
   - Proper ARIA labels
   - Content descriptions
   - Focus management

2. **Font Scaling**
   - Respect system font size
   - Scalable layout
   - Large text mode

3. **High Contrast**
   - Respect system settings
   - Toggle high contrast mode
   - Color blind friendly

4. **Switch Access**
   - Keyboard navigation
   - Button focus management
   - Sequential navigation

---

## Updates and Maintenance

### PWA Updates:
- Automatic when deployed
- Service worker updates in background
- No user action required
- Can force updates if needed

### Capacitor/React Native Updates:
- Manual updates required
- User must download new version
- Can implement in-app updates
- Push notifications available

---

## Troubleshooting

### PWA Issues:

**Issue**: PWA doesn't install
**Solution**: Check manifest is valid, verify HTTPS, test in Chrome DevTools

**Issue**: Icons not showing
**Solution**: Verify icon sizes and paths, check MIME types

**Issue**: Service worker fails
**Solution**: Check network tab for errors, verify scope is correct

**Issue**: Offline not working
**Solution**: Check caching strategy, verify service worker is active

### Android Issues:

**Issue**: APK won't install
**Solution**: Check SDK version, verify signing, check permissions

**Issue**: App crashes on launch
**Solution**: Check logs, verify WebView version, check for memory issues

**Issue**: Features don't work
**Solution**: Verify permissions, check WebView compatibility, test web version

---

## Resources

### PWA:
- [PWA Builder](https://www.pwabuilder.com/)
- [Web.dev PWA](https://web.dev/progressive-web-apps/)
- [Next.js PWA](https://github.com/DuCanhGH/next-pwa)

### Capacitor:
- [Capacitor Docs](https://capacitorjs.com/docs/)
- [Capacitor Android](https://capacitorjs.com/docs/android)

### React Native:
- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)

### Google Play:
- [Google Play Console](https://play.google.com/console)
- [Play Store Listing](https://developer.android.com/distribute/console)

---

## Next Steps

1. **Implement PWA** (1-2 hours)
   - Install next-pwa
   - Create manifest
   - Generate icons
   - Test on device

2. **Deploy** (30 minutes)
   - Deploy to Vercel
   - Verify PWA installation
   - Test on multiple devices

3. **Capacitor Wrapper** (4-6 hours) - Optional
   - Add Capacitor
   - Build Android APK
   - Test on device
   - Publish to Play Store

4. **Launch** (1 day)
   - Prepare store listing
   - Submit for review
   - Await approval
   - Announce launch

---

**Document Version**: 1.0
**Last Updated**: January 24, 2025
**Recommended**: PWA (Option 1)
