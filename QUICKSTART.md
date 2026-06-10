# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
cd hcc-app
npm install
```

### 2. Run Web Version (for quick preview)
```bash
npm run ionic:serve
```
- Opens at `http://localhost:4200`
- Perfect for testing UI and navigation

### 3. Build for Mobile

**Android:**
```bash
npm run ionic:build
npm run capacitor:android
# Open Android Studio and build
```

**iOS:**
```bash
npm run ionic:build
npm run capacitor:ios
# Open ios/App/App.xcworkspace in Xcode and build
```

## 📱 App Features

✅ **Home Screen** - Temple hours, quick actions, weekly events
✅ **Events** - Calendar and upcoming activities
✅ **Services** - Priest booking, Annadaan, Car Pooja
✅ **Programs** - Yoga, Classical arts, Music classes
✅ **Donate** - Support the temple securely
✅ **Contact** - Location, phone, social media
✅ **About Us** - Temple mission and history
✅ **Membership** - Subscribe to member benefits

## 🔧 Customization

### 1. Update App Colors
Edit `src/styles.css`:
```css
--ion-color-primary: #B8860B;  /* Change to your color */
```

### 2. Update App Name & Icon
Edit `capacitor.config.ts`:
```typescript
appName: 'HCC Temple',
appId: 'org.hcc.templelct',
```

### 3. Add Your Content
- Update temple info in `src/app/services/temple.service.ts`
- Add events in `src/app/services/event.service.ts`
- Add programs in `src/app/services/program.service.ts`

### 4. Connect API
Replace mock data with real API calls:
```typescript
// In services, replace hardcoded data with HTTP calls
constructor(private http: HttpClient) { }

getEvents() {
  return this.http.get('/api/events');
}
```

## 📦 What's Included

```
hcc-app/
├── src/
│   ├── app/
│   │   ├── pages/        # 8 fully-built pages
│   │   ├── services/     # 4 reusable services
│   │   └── modules
│   ├── environments/     # Dev & prod configs
│   ├── assets/          # Images, icons
│   └── main.ts
├── android/             # Android platform
├── ios/                 # iOS platform
├── package.json         # All dependencies
├── README.md            # Full documentation
└── SETUP.md             # Detailed setup guide
```

## 🎯 Next Steps

1. **Install dependencies**: `npm install`
2. **Run web preview**: `npm run ionic:serve`
3. **Customize content**: Update services with your data
4. **Build for Android**: Add Firebase, set signing keys
5. **Build for iOS**: Set provisioning profiles in Xcode
6. **Deploy**: Submit to App Store & Google Play

## 📚 Additional Resources

- [Ionic Documentation](https://ionicframework.com/docs)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Angular Documentation](https://angular.io/docs)
- [HCC Website](https://hinduculturalcenter.org)

## 💡 Tips

- Always test on actual devices before release
- Use Capacitor camera plugin for photo uploads
- Implement push notifications for events
- Add offline support with SQLite
- Use analytics to track user engagement

## ❓ Common Issues

**Port 4200 already in use?**
```bash
npm run ionic:serve -- --port 4300
```

**Need to reset everything?**
```bash
rm -rf node_modules android ios
npm install
npm run capacitor:android
npm run capacitor:ios
```

**iOS build errors?**
```bash
cd ios/App
rm -rf Pods
pod install
```

## 📞 Support

For issues or questions:
- Check README.md and SETUP.md
- Visit HCC website: https://hinduculturalcenter.org
- Contact: contact@hinduculturalcenter.org

---
**Happy coding! 🎉**
