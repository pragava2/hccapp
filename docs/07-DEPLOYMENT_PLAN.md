# HCC Temple Mobile App - Deployment Plan

**Project Name**: Hindu Cultural Center Temple Mobile Application  
**Version**: 1.0  
**Date**: 2026-06-10  
**Status**: DRAFT  

---

## 1. Deployment Overview

### 1.1 Deployment Strategy

- **Web**: Static file hosting + CDN
- **iOS**: Apple App Store distribution
- **Android**: Google Play Store distribution
- **Backend**: Cloud-based API server

### 1.2 Environments

```
Development → Staging → Production
   ↓            ↓           ↓
Local Dev    CI/CD Test   App Stores
```

---

## 2. Web Application Deployment

### 2.1 Web Hosting Options

**Option 1: Firebase Hosting** (Recommended)
```
Pros: Free tier, SSL included, CDN, fast
Cons: Locked to Firebase ecosystem

Cost: Free (with paid tier available)
Performance: Global CDN, 99.95% SLA
Setup: 5 minutes
```

**Option 2: AWS S3 + CloudFront**
```
Pros: Highly scalable, full control, cost-effective
Cons: More complex setup

Cost: ~$5-20/month
Performance: Global CDN, high availability
Setup: 30 minutes
```

**Option 3: Netlify**
```
Pros: Simple deployment, free SSL, rollbacks
Cons: Limited customization

Cost: Free (with paid tier)
Performance: Global CDN, auto-scaling
Setup: 10 minutes
```

### 2.2 Web Deployment Steps

#### Step 1: Build Production Bundle

```bash
# Navigate to project
cd /path/to/hcc-app

# Install dependencies
npm install

# Build for production
npm run build:prod

# Output: dist/ folder ready for deployment
```

#### Step 2: Deploy to Firebase (Recommended)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase project
firebase init hosting

# Deploy
firebase deploy

# Output: https://hcc-temple.web.app
```

#### Step 3: Verify Deployment

```bash
# Check deployment status
firebase deploy --debug

# View analytics
firebase open analytics
```

### 2.3 Web Server Configuration

**nginx.conf** (if self-hosting):
```nginx
server {
  listen 443 ssl http2;
  server_name app.hinduculturalcenter.org;
  
  ssl_certificate /etc/ssl/certs/app.crt;
  ssl_certificate_key /etc/ssl/private/app.key;
  
  root /var/www/hcc-app/www;
  index index.html;
  
  # Enable gzip compression
  gzip on;
  gzip_types text/plain application/json;
  
  # SPA routing
  location / {
    try_files $uri /index.html;
  }
  
  # Cache static assets
  location ~* \.(js|css|png|jpg|gif|ico)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
}
```

---

## 3. Android App Deployment

### 3.1 Pre-Deployment Checklist

- ✓ App version updated in `android/app/build.gradle`
- ✓ All tests passing
- ✓ No console errors or warnings
- ✓ APK tested on real devices
- ✓ Signing key created and backed up
- ✓ Privacy policy created
- ✓ Privacy policy URL added to manifest

### 3.2 Create Android Keystore

```bash
# Generate keystore (do once, backup securely)
keytool -genkey -v -keystore hcc-release-key.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias hcc-app \
  -storepass your_password \
  -keypass your_password

# Backup keystore
cp hcc-release-key.jks ~/.keystores/
chmod 600 ~/.keystores/hcc-release-key.jks
```

### 3.3 Build Release APK

```bash
# Build release APK
cd /path/to/hcc-app

npm run ionic:build

cd android

# Build signed APK (requires keystore)
./gradlew assembleRelease \
  -Pandroid.injected.signing.store.file=../hcc-release-key.jks \
  -Pandroid.injected.signing.store.password=your_password \
  -Pandroid.injected.signing.key.alias=hcc-app \
  -Pandroid.injected.signing.key.password=your_password

# Output: android/app/build/outputs/apk/release/app-release.apk
```

### 3.4 Google Play Store Submission

#### Step 1: Create Developer Account

```
Cost: $25 one-time
Time: 24-48 hours for approval
URL: https://play.google.com/console
```

#### Step 2: Create App on Play Store

- App name: HCC Temple
- Package name: org.hcc.templelct
- Category: Lifestyle
- Rating: Unrated (initially)

#### Step 3: Upload APK

1. Go to Play Store Console
2. Create new app (Android)
3. Fill app details:
   - Title: HCC Temple
   - Short description (80 chars)
   - Full description (4000 chars)
   - Screenshots (2-8 required)
   - Feature graphic
   - Icon

4. Upload APK to Production track
5. Fill version release notes
6. Save and submit

#### Step 4: Review & Publishing

- Google review: 3-24 hours
- Approval email when ready
- Auto-publish to Play Store

### 3.5 Post-Deployment Monitoring

```bash
# Monitor crash reports
# Dashboard: Play Store Console → Analytics → Crashes

# View user reviews
# Dashboard: Play Store Console → User feedback

# Track installations
# Dashboard: Play Store Console → Installs overview
```

---

## 4. iOS App Deployment

### 4.1 Pre-Deployment Checklist

- ✓ App version updated in Xcode
- ✓ Build number incremented
- ✓ All tests passing
- ✓ Screenshots prepared (6-8 per language)
- ✓ Privacy policy URL added
- ✓ Signing certificate valid
- ✓ Provisioning profile valid

### 4.2 Apple Developer Setup

```
Cost: $99/year
Time: Immediate
Requirements: Apple ID, enrolled in Apple Developer Program
URL: https://developer.apple.com
```

### 4.3 Create Signing Certificate

1. Open Xcode
2. Preferences → Accounts
3. Select Apple ID
4. Click "Manage Certificates"
5. Click "+" to create new certificate
6. Select "iOS Distribution"
7. Wait for creation

### 4.4 Build for App Store

```bash
# In Xcode
# Select Product → Archive
# Select Generic iOS Device or Simulator
# Wait for archive completion

# Select Distribute App
# Select App Store Connect
# Select Automatic signing
# Select latest certificate
# Review signing and capabilities
# Upload

# Or via command line:
xcodebuild archive \
  -scheme HCCTemple \
  -configuration Release \
  -archivePath ./HCCTemple.xcarchive

xcodebuild -exportArchive \
  -archivePath ./HCCTemple.xcarchive \
  -exportOptionsPlist ExportOptions.plist \
  -exportPath ./export
```

### 4.5 App Store Connect Submission

#### Step 1: Create App Entry

- App name: HCC Temple
- Bundle ID: org.hcc.templelct
- SKU: hcc-temple-2026
- Category: Lifestyle
- User type: Unrated (initially)

#### Step 2: Fill App Information

1. **Description**
   - Name: HCC Temple
   - Subtitle: Temple Services & Events
   - Keywords: temple, hindu, spiritual, events, booking
   - Description: Full app description (max 4000 chars)
   - Privacy Policy: https://hinduculturalcenter.org/privacy
   - Support URL: https://hinduculturalcenter.org/support

2. **Screenshots**
   - 2-5 required per language
   - Sizes: 1242×2208, 1242×2688, 1170×2532
   - Shows key features

3. **Preview**
   - 15-30 second video preview
   - Shows app functionality

#### Step 3: Build & Version

1. Select build from TestFlight
2. Enter What's New (release notes)
3. Save

#### Step 4: Submit for Review

1. Review submission checklist:
   - ✓ Export compliance info
   - ✓ Content rights
   - ✓ Advertising info
   - ✓ Testing notes

2. Enter testing notes:
   ```
   Test Account: test@example.com
   Password: password123
   
   Features to test:
   - Browse events and programs
   - Book priest services
   - View donation options
   - Access contact information
   ```

3. Submit for Review

#### Step 5: Apple Review & Release

- Review time: 24-48 hours
- If rejected, fix and resubmit
- Once approved, select "Release on Approval"

### 4.6 TestFlight Beta Testing

Before production release:

```bash
# Upload build to TestFlight
# In App Store Connect:
# 1. Go to TestFlight → iOS Builds
# 2. Select build
# 3. Add testers (max 10 internal, unlimited external)
# 4. Send invitation emails
# 5. Testers download from TestFlight app
# 6. Monitor crash reports and feedback
```

---

## 5. Backend API Deployment

### 5.1 Backend Hosting Options

**Option 1: AWS** (Recommended for enterprise)
```
Cost: $50-200/month
Services: EC2, RDS, ElastiCache
Scalability: Auto-scaling groups
SLA: 99.99%
```

**Option 2: DigitalOcean**
```
Cost: $12-50/month
Services: Droplets, Managed Database
Scalability: Manual scaling
SLA: 99.99%
```

**Option 3: Heroku**
```
Cost: $50-100/month
Services: Managed platform
Scalability: Auto-scaling
SLA: 99.9%
```

### 5.2 API Server Deployment

```bash
# Clone repository
git clone https://github.com/hcc/api.git
cd api

# Install dependencies
npm install

# Set environment variables
echo "
DATABASE_URL=postgresql://user:pass@localhost/hcc_temple_db
API_PORT=3000
NODE_ENV=production
JWT_SECRET=your_secret_key
STRIPE_KEY=sk_live_...
SENDGRID_KEY=SG.xxx...
" > .env.production

# Build
npm run build

# Run with PM2
npm install -g pm2
pm2 start dist/server.js --name hcc-api
pm2 save

# View logs
pm2 logs hcc-api
```

### 5.3 Database Setup

```bash
# Create database
createdb hcc_temple_db

# Run migrations
npm run migrate:prod

# Seed data
npm run seed:prod

# Verify
psql hcc_temple_db -c "SELECT count(*) FROM users;"
```

---

## 6. CI/CD Pipeline

### 6.1 GitHub Actions Workflow

**`.github/workflows/deploy.yml`**:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build:prod
      
      - name: Deploy to Firebase
        run: npm run deploy:web
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}

  deploy-android:
    needs: build-test
    runs-on: ubuntu-latest
    steps:
      - name: Build Android
        run: npm run build:android
      
      - name: Upload to Play Store
        run: npm run deploy:android
        env:
          GOOGLE_PLAY_KEY: ${{ secrets.GOOGLE_PLAY_KEY }}

  deploy-ios:
    needs: build-test
    runs-on: macos-latest
    steps:
      - name: Build iOS
        run: npm run build:ios
      
      - name: Upload to App Store
        run: npm run deploy:ios
        env:
          APPLE_ID: ${{ secrets.APPLE_ID }}
          APPLE_PASSWORD: ${{ secrets.APPLE_PASSWORD }}
```

---

## 7. Monitoring & Maintenance

### 7.1 Application Monitoring

```bash
# Install monitoring tools
npm install -g pm2
npm install pm2-auto-pull

# Monitor app performance
pm2 monit

# View logs
tail -f /var/log/hcc-api.log

# Set up alerts
# Use: DataDog, New Relic, or Sentry
```

### 7.2 Database Monitoring

```sql
-- Monitor connections
SELECT count(*) FROM pg_stat_activity;

-- Monitor slow queries
SELECT * FROM pg_stat_statements 
WHERE total_time > 1000 
ORDER BY total_time DESC LIMIT 10;

-- Monitor disk usage
SELECT tablename, pg_size_pretty(pg_total_relation_size(tablename))
FROM pg_tables WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(tablename) DESC;
```

### 7.3 Health Checks

```bash
# API health check
curl https://api.hinduculturalcenter.org/api/health

# Expected response:
{
  "status": "healthy",
  "timestamp": "2026-06-10T10:30:00Z",
  "uptime": 3600,
  "database": "connected"
}
```

---

## 8. Rollback Plan

### 8.1 Web Rollback

```bash
# Firebase
firebase deploy --only hosting:previous-version

# Or restore from backup
gsutil -m cp -r gs://hcc-backup/www/* gs://hcc-app/
```

### 8.2 App Store Rollback

**Google Play**:
1. Go to Release management → Releases
2. Select version to rollback to
3. Click "Rollout to Production"

**Apple App Store**:
1. Go to App Store Connect
2. Version release history
3. Select previous version
4. Re-submit (not typical for mobile)

### 8.3 API Rollback

```bash
# Stop current version
pm2 stop hcc-api

# Restore previous version
git checkout previous-tag
npm install
npm run build
npm start

# Or use PM2 versioning
pm2 save
pm2 resurrect
```

---

## 9. Post-Deployment Checklist

- ✓ App accessible on all platforms
- ✓ Health checks passing
- ✓ Monitoring alerts configured
- ✓ Backup strategy verified
- ✓ Logging working
- ✓ Error tracking enabled
- ✓ Analytics collecting data
- ✓ Support team notified
- ✓ Documentation updated
- ✓ User communication sent

---

## 10. Deployment Timeline (Week 13-16)

**Week 13**:
- Monday-Wednesday: Final testing and bug fixes
- Thursday: Build production APK/IPA
- Friday: Submit to Play Store and TestFlight

**Week 14**:
- Monitor app store reviews
- Begin external beta testing
- Deploy web version

**Week 15**:
- App Store review completion
- Final preparations
- Marketing launch

**Week 16**:
- Go-live day
- Monitor metrics
- Support issues
- Post-launch follow-up

---

**Document Status**: Draft - Ready for DevOps Review

**Approval**: DevOps Lead ☐ Date: _____

---

*End of Deployment Plan Document*
