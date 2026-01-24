# Android APK Creation Guide

## Overview
This guide explains how to create an Android APK for the AAC Communicator app.

---

## Method 1: Using Capacitor (Recommended)

### Prerequisites
- Node.js installed
- Android Studio installed
- JDK 11+ installed
- Android SDK installed

### Step 1: Build Next.js App

```bash
# Export as static site (configured in next.config.ts)
npm run build
```

This will create an `out/` directory with all static files.

### Step 2: Set Up Android Project

```bash
# Add Android platform
npx @capacitor/cli add android
```

This will create an `android/` directory with Android project files.

### Step 3: Sync Files

```bash
# Copy built files to Android project
npx @capacitor/cli sync android
```

### Step 4: Build APK

#### Debug APK (for testing):
```bash
cd android
./gradlew assembleDebug
```

Debug APK will be in:
`android/app/build/outputs/apk/debug/`

#### Release APK (for distribution):
```bash
cd android
./gradlew assembleRelease
```

Release APK will be in:
`android/app/build/outputs/apk/release/`

### Step 5: Install APK on Device

1. Transfer APK to Android device (via USB, cloud storage, etc.)
2. Enable "Unknown sources" in Android Settings > Security
3. Tap the APK file
4. Follow installation prompts
5. App will be installed and can be launched

---

## Method 2: Using Online Build Services

### Option A: Capacitor Cloud Build

1. Visit: https://capacitorjs.com/docs/cloud
2. Connect your GitHub repository
3. Configure build settings:
   - Platform: Android
   - Build type: APK
   - Source: GitHub
4. Click "Build"
5. APK will be generated and available for download

### Option B: Ionic Appflow

1. Visit: https://ionicframework.com/appflow
2. Create free account
3. Import from GitHub
4. Select "Android Native"
5. Configure build settings
6. Build APK

### Option C: CodePush (Microsoft)

1. Visit: https://appcenter.ms
2. Create free account
3. Import from GitHub
4. Configure Android build
5. Build APK

---

## Manual APK Creation (Without Capacitor)

If you don't want to use Capacitor, you can create a simple Android WebView app manually.

### Prerequisites:
- Android Studio installed
- JDK 11+ installed
- Android SDK installed

### Steps:

1. **Open Android Studio**
2. **Create New Project**
   - Select "Empty Activity"
   - Name: AACCommunicator
   - Package name: com.aaccommunicator.app
   - Language: Java
   - Minimum SDK: API 21 (Android 5.0)

3. **Add WebView to Activity**

Update `app/src/main/java/com/aaccommunicator/app/MainActivity.java`:

```java
package com.aaccommunicator.app;

import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        webView = findViewById(R.id.webView);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.setWebViewClient(new WebViewClient());
        webView.loadUrl("file:///android_asset/index.html");
    }
}
```

4. **Update Layout**

Update `app/src/main/res/layout/activity_main.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical">

    <WebView
        android:id="@+id/webView"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />
</LinearLayout>
```

5. **Copy Built Files**

```bash
# Build Next.js app
npm run build

# Create assets directory
mkdir -p app/src/main/assets

# Copy files
cp -r out/* app/src/main/assets/
```

6. **Build APK**

```bash
# In Android Studio
Build > Build Bundle(s) / APK(s) > Build APK(s)
```

---

## Automated Build Script

Use the provided `build-android.sh` script:

```bash
./build-android.sh
```

This will:
1. Build the Next.js app
2. Copy files to Android project
3. Sync with Capacitor
4. Provide instructions to build APK

---

## Signing the APK

For distribution, the APK must be signed.

### Debug APK (Unsigned):
- Only for development
- Cannot be uploaded to Play Store
- Works on devices after enabling "Unknown sources"

### Release APK (Signed):

#### Option A: Using Android Studio

1. **Generate Keystore**
```bash
keytool -genkey -v -keystore aac-communicator.keystore \
  -alias aac-communicator-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -storepass your-store-password \
  -keypass your-key-password
```

2. **Configure Gradle to Sign**

Update `android/app/build.gradle`:

```gradle
android {
    ...
    signingConfigs {
        release {
            storeFile file("../aac-communicator.keystore")
            storePassword "your-store-password"
            keyAlias "aac-communicator-key"
            keyPassword "your-key-password"
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

3. **Build Signed Release APK**
```bash
cd android
./gradlew assembleRelease
```

#### Option B: Using Android Studio UI

1. **Build > Generate Signed Bundle/APK**
2. Select "APK"
3. Choose "Create new..."
4. Enter keystore information
5. Build signed APK

---

## Publishing to Google Play Store

### Prerequisites:
1. **Google Play Developer Account** ($25 one-time fee)
   - Create at: https://play.google.com/console
   - Pay $25 registration fee
   - Complete account setup

2. **App Details**
   - App name: AAC Communicator
   - Short description: An accessible AAC app for children with autism
   - Full description: [from PRD]
   - Category: Education
   - Content rating: Everyone
   - Screenshots: (need to create)
   - Icon: (need to create)

3. **Privacy Policy URL**
   - Must provide a privacy policy
   - Can host on GitHub Pages or your website

4. **Permissions**
   - INTERNET (required for PWA to work)
   - RECORD_AUDIO (for text-to-speech)

### Upload Steps:

1. **Create New App** in Google Play Console
2. **Upload APK** or AAB
3. **Fill Store Listing**
4. **Upload Screenshots** (at least 2, up to 8)
5. **Set Pricing** (can be free)
6. **Submit for Review**

Review process typically takes 1-3 days.

---

## Troubleshooting

### Build Errors:

**Error: "Gradle sync failed"**
- Ensure JDK 11+ is installed
- Update Android SDK
- Clean and rebuild

**Error: "Manifest merge failed"**
- Check for conflicting permissions
- Review `AndroidManifest.xml`

**Error: "Symbol not found"**
- Ensure all dependencies are installed
- Clean and rebuild

### Installation Issues:

**"App not installed"**
- Enable "Unknown sources" in Security settings
- Check Android version compatibility (API 21+)
- Verify APK is not corrupted

**"App crashes on launch"**
- Check logs via: `adb logcat`
- Review WebView configuration
- Test on different Android versions

---

## Alternative: PWA Without APK

For immediate testing without building APK:

1. **Deploy to Vercel/Netlify**
2. **Open in Chrome on Android device**
3. **Tap Menu** (three dots)
4. **Select "Add to Home Screen"** or "Install App"**
5. **App will install** with icon and work like native app

This is the **recommended** approach for testing.

---

## Resources

### Capacitor Documentation:
- [Capacitor Docs](https://capacitorjs.com/docs/)
- [Android Guide](https://capacitorjs.com/docs/android/)
- [Building APK](https://capacitorjs.com/docs/android/building-app)

### Android Studio:
- [Download](https://developer.android.com/studio)
- [User Guide](https://developer.android.com/studio/intro)
- [Gradle Guide](https://docs.gradle.org/current/userguide/userguide.html)

### Google Play:
- [Developer Console](https://play.google.com/console)
- [Publishing Guide](https://developer.android.com/distribute)

---

## Quick Start Commands

### Build for testing:
```bash
# Build and sync
npm run build
npx @capacitor/cli sync android

# Build debug APK
cd android
./gradlew assembleDebug

# Build release APK
cd android
./gradlew assembleRelease
```

### Using automated script:
```bash
chmod +x build-android.sh
./build-android.sh
```

---

## Summary

### Recommended Approach:
1. **Use PWA** for testing (quickest)
2. **Use Capacitor** for Play Store (most features)
3. **Use Manual WebView** for complete control (most complex)

### Build Time Estimates:
- PWA: Already built ✅
- Capacitor APK: 30 minutes to 1 hour
- Manual APK: 2-4 hours
- Play Store setup: 1-2 hours

### Next Steps:
1. Choose your build method
2. Follow the steps above
3. Test on Android device
4. Gather feedback
5. Publish to Play Store (optional)

---

**Document Version**: 1.0
**Last Updated**: January 24, 2025
