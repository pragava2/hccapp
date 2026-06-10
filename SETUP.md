# Environment Setup Guide

## Prerequisites

- **Node.js**: v18+ LTS
- **npm**: v9+ (comes with Node.js)
- **Ionic CLI**: Latest version
- **Capacitor CLI**: v5+

## Step 1: Install Global Dependencies

```bash
npm install -g @ionic/cli @capacitor/cli
```

## Step 2: Install Project Dependencies

```bash
cd hcc-app
npm install
```

## Step 3: Add Platforms

### Add Android
```bash
npm run capacitor:android
```
This requires:
- Android Studio
- Android SDK 23+
- Java Development Kit (JDK) 11+

### Add iOS
```bash
npm run capacitor:ios
```
This requires:
- Xcode 14+
- macOS 12+
- CocoaPods

## Step 4: Development Setup

### For Web Development:
```bash
npm run ionic:serve
```

### For Android Development:
1. Open Android Studio
2. Open the `android` folder
3. Build and run on emulator or device

### For iOS Development:
1. Open `ios/App/App.xcworkspace` (NOT .xcodeproj)
2. Select simulator or device
3. Build and run

## Environment Variables

Create `.env` file in root directory:
```
API_URL=http://localhost:3000/api
APP_ENV=development
```

## Troubleshooting

### Node Modules Issues
```bash
rm -rf node_modules
npm install
```

### Capacitor Sync Issues
```bash
npm run capacitor:sync
```

### Port Already in Use (Web)
```bash
npm run ionic:serve -- --port 4300
```

### Android Emulator Issues
- Ensure Android emulator is running before building
- Check Android SDK path: `echo $ANDROID_HOME`

### iOS Build Issues
- Update CocoaPods: `pod repo update`
- Clear build cache: `cd ios/App && pod install && cd ../..`

## Next Steps

1. Update app icons and splash screen in `src/assets/`
2. Configure API endpoints in `src/environments/`
3. Add Firebase/Push notifications (optional)
4. Set up backend API
5. Customize theme colors
6. Add more services and features
