# HCC Temple App

A hybrid mobile application for Hindu Cultural Center of Connecticut built with Ionic and Capacitor, supporting both Android and iOS platforms.

## Features

- **Home Screen**: Temple hours, quick services, weekly events
- **Events & Calendar**: View upcoming temple events and activities
- **Services**: Browse temple services (Priest booking, Annadaan, Car Pooja, etc.)
- **Programs**: Explore yoga, classical arts, music, and spiritual programs
- **Donations**: Support the temple with secure donations
- **Book Priest**: Request priest services for rituals and ceremonies
- **Membership**: Subscribe to temple membership plans
- **Contact**: Get temple location, phone, and social media links
- **About Us**: Learn about HCC mission and values

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Ionic CLI: `npm install -g @ionic/cli`
- Capacitor CLI: `npm install -g @capacitor/cli`
- Android Studio (for Android development)
- Xcode (for iOS development)

## Installation

1. Navigate to the project directory:
   ```bash
   cd hcc-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Add platforms:
   ```bash
   npm run capacitor:android
   npm run capacitor:ios
   ```

## Development

### Web Development
```bash
npm run ionic:serve
```
Open browser at `http://localhost:4200`

### Android Development
```bash
npm run ionic:build
npm run capacitor:sync android
npm run capacitor:build android
```

### iOS Development
```bash
npm run ionic:build
npm run capacitor:sync ios
npm run capacitor:build ios
```

## Build for Production

```bash
npm run build:prod
npm run capacitor:sync
npm run capacitor:build
```

## Project Structure

```
hcc-app/
├── src/
│   ├── app/
│   │   ├── pages/              # Page components
│   │   │   ├── home/
│   │   │   ├── events/
│   │   │   ├── services/
│   │   │   ├── programs/
│   │   │   ├── donate/
│   │   │   ├── contact/
│   │   │   ├── about/
│   │   │   ├── book-priest/
│   │   │   └── membership/
│   │   ├── services/           # Services (API, data)
│   │   │   ├── event.service.ts
│   │   │   ├── program.service.ts
│   │   │   ├── temple.service.ts
│   │   │   └── template.service.ts
│   │   ├── app.module.ts
│   │   ├── app.component.ts
│   │   └── app-routing.module.ts
│   ├── assets/                 # Images, icons, etc.
│   ├── environments/           # Environment configs
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── android/                    # Android platform files
├── ios/                        # iOS platform files
├── capacitor.config.ts
├── ionic.config.json
├── package.json
└── README.md
```

## Key Pages

- **Home**: Main dashboard with temple hours, services, and events
- **Events**: Calendar and upcoming events
- **Services**: Temple services overview
- **Programs**: Educational and spiritual programs
- **Donate**: Support the temple
- **Contact**: Location and contact information
- **About**: Temple mission and values
- **Book Priest**: Request priest services
- **Membership**: Subscribe to member benefits

## Configuration

Edit `capacitor.config.ts` to customize:
- App ID and name
- Icon and splash screen
- Status bar and keyboard behavior
- Platform-specific settings

## API Integration

Services are located in `src/app/services/`. Currently using mock data. To integrate with a backend API:

1. Update services to call HTTP endpoints
2. Create HTTP interceptors for authentication
3. Add environment-specific API URLs in `src/environments/`

## Future Enhancements

- [ ] Real-time event notifications
- [ ] Online donation processing (Stripe/PayPal)
- [ ] Photo gallery
- [ ] Live streaming of events
- [ ] Member management portal
- [ ] Volunteer management system
- [ ] Push notifications
- [ ] Multi-language support

## Dependencies

- **Angular 17**: Frontend framework
- **Ionic 7**: UI framework
- **Capacitor 5**: Cross-platform runtime
- **TypeScript**: Programming language
- **RxJS**: Reactive programming

## Troubleshooting

### Android Build Issues
```bash
# Clear Gradle cache
rm -rf android/.gradle

# Rebuild
npm run capacitor:build android
```

### iOS Build Issues
```bash
# Clear pods
cd ios/App
rm -rf Pods
pod install
cd ../..

# Rebuild
npm run capacitor:build ios
```

## License

This project is proprietary software for Hindu Cultural Center of Connecticut.

## Support

For issues or questions, contact: contact@hinduculturalcenter.org
