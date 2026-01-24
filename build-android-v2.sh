#!/bin/bash

# Simplified Android APK build script for AAC Communicator

set -e  # Exit on any error

echo "🚀 AAC Communicator - Android APK Builder"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
  echo "❌ Error: Node.js is not installed"
  echo "Please install Node.js from https://nodejs.org/"
  exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
  echo "❌ Error: npm is not installed"
  exit 1
fi

# Build Next.js app
echo "📦 Building Next.js app..."
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Error: Next.js build failed"
  exit 1
fi

echo "✅ Next.js build complete"
echo ""

# Install Capacitor dependencies if not present
if [ ! -d "node_modules/@capacitor/core" ]; then
  echo "📦 Installing Capacitor dependencies..."
  npm install @capacitor/core @capacitor/cli @capacitor/android
fi

# Create android directory structure if it doesn't exist
if [ ! -d "android" ]; then
  echo "📁 Creating Android project structure..."
  mkdir -p android/app/src/main/assets/public
  
  # Copy build output to Android assets
  echo "📋 Copying build files to Android..."
  if [ -d "out" ]; then
    cp -r out/* android/app/src/main/assets/public/ 2>/dev/null || echo "Note: No out directory found"
  else
    echo "⚠️  Warning: out directory not found"
  fi
  
  # Create a simple Capacitor configuration
  echo "⚙️  Creating Capacitor configuration..."
  cat > android/app/src/main/assets/public/capacitor.config.json << EOF
{
  "appId": "com.aaccommunicator.app",
  "appName": "AAC Communicator",
  "webDir": "public",
  "bundledWebRuntime": false,
  "server": {
    "androidScheme": "https"
  },
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 3000,
      "launchAutoHide": true,
      "backgroundColor": "#ffffff",
      "androidSplashResourceName": "splash",
      "androidScaleType": "CENTER_CROP",
      "showSpinner": true,
      "androidSpinnerStyle": "large",
      "spinnerColor": "#3b82f6"
    },
    "StatusBar": {
      "style": "dark",
      "backgroundColor": "#3b82f6"
    }
  }
}
EOF
fi

echo "✅ Android project structure created"
echo ""

echo "📱 To build APK, you have two options:"
echo ""
echo "Option 1: Use Android Studio (Recommended)"
echo "  1. Open Android Studio"
echo "  2. File > Open"
echo "  3. Select 'android' folder"
echo "  4. Build > Build Bundle(s) / APK(s) > Build APK(s)"
echo "  5. Select 'debug' or 'release'"
echo ""
echo "Option 2: Use command line (Gradle)"
echo "  cd android"
echo "  ./gradlew assembleDebug    (for testing)"
echo "  ./gradlew assembleRelease  (for production)"
echo ""
echo "📦 APK Location:"
echo "  Debug APK: android/app/build/outputs/apk/debug/app-debug.apk"
echo "  Release APK: android/app/build/outputs/apk/release/app-release.apk"
echo ""
echo "🎉 Setup complete!"
echo ""
echo "📖 For detailed instructions, see CREATE_APK_GUIDE.md"
