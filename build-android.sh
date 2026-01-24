#!/bin/bash

# Script to create Android APK from AAC Communicator PWA

echo "🚀 Creating Android APK for AAC Communicator..."
echo ""

# Check if required dependencies are installed
if ! command -v npx &> /dev/null; then
  echo "❌ npx is not installed. Please install Node.js first."
  exit 1
fi

# Check if @capacitor/cli is installed
if ! npm list @capacitor/cli &> /dev/null; then
  echo "📦 Installing Capacitor CLI..."
  npm install @capacitor/cli @capacitor/android --save
fi

# Build the Next.js app for static export
echo "🔨 Building Next.js app..."
npm run build

# Copy built files to Capacitor webDir
echo "📁 Copying build files..."
mkdir -p android/app/src/main/assets/public
cp -r out/* android/app/src/main/assets/public/

# Sync with Capacitor
echo "🔄 Syncing with Capacitor..."
npx cap sync android

echo ""
echo "✅ Build complete!"
echo ""
echo "📱 To create APK, run:"
echo "   cd android"
echo "   ./gradlew assembleDebug"
echo ""
echo "📦 Debug APK will be in:"
echo "   android/app/build/outputs/apk/debug/"
echo ""
echo "🚀 To create release APK, run:"
echo "   cd android"
echo "   ./gradlew assembleRelease"
echo ""
echo "📦 Release APK will be in:"
echo "   android/app/build/outputs/apk/release/"
echo ""
