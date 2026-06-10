# HCC Temple Mobile App - Technical Design Specification (TDS)

**Project Name**: Hindu Cultural Center Temple Mobile Application  
**Version**: 1.0  
**Date**: 2026-06-10  
**Status**: DRAFT  

---

## 1. Architecture Overview

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────┐
│           Mobile Application (UI Layer)              │
│    (Ionic Framework + Angular Components)            │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────┐
│         Capacitor Bridge (Platform Layer)            │
│    (Native API Access - Camera, Location, etc.)      │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────┐
│      Backend API Services (REST/GraphQL)             │
│   (Express.js/Node.js or PHP/Laravel)                │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────┐
│         Database Layer (PostgreSQL/MySQL)            │
│    (User Data, Bookings, Donations, Events)          │
└─────────────────────────────────────────────────────┘
```

### 1.2 Technology Stack

#### Frontend (Mobile & Web)
- **Framework**: Ionic 7
- **Core Library**: Angular 17
- **Language**: TypeScript
- **Styling**: CSS3 + Ionic Components
- **State Management**: RxJS Observables
- **HTTP Client**: Angular HttpClientModule

#### Cross-Platform Runtime
- **Capacitor 5**: Native plugin access
- **iOS Runtime**: UIKit (auto-handled)
- **Android Runtime**: Android SDK (auto-handled)

#### Build Tools
- **Build System**: Angular CLI + Webpack
- **Package Manager**: NPM
- **Transpiler**: TypeScript Compiler

#### Testing
- **Unit Testing**: Jasmine
- **E2E Testing**: Protractor
- **Test Runner**: Karma

---

## 2. Application Architecture

### 2.1 Layered Architecture

```
┌─────────────────────────────────────────┐
│     Presentation Layer (Pages)          │
│  - Home, Events, Services, Programs     │
│  - Donate, Contact, About, Book Priest  │
│  - Membership, etc.                     │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│     Business Logic Layer (Services)     │
│  - TempleService                        │
│  - EventService                         │
│  - ProgramService                       │
│  - BookingService (API Integration)     │
│  - DonationService (API Integration)    │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│     Data Access Layer                   │
│  - HTTP Client                          │
│  - Local Storage                        │
│  - Cache Service                        │
└──────────────┬──────────────────────────┘
               │
┌──────────────┴──────────────────────────┐
│     External Services                   │
│  - REST APIs                            │
│  - Third-party APIs (Maps, Payments)    │
└─────────────────────────────────────────┘
```

### 2.2 Component Hierarchy

```
AppComponent (Root)
├── Home Page
│   ├── Temple Info Card
│   ├── Quick Services Grid
│   ├── Weekly Events List
│   └── Navigation Menu
├── Events Page
│   ├── Event List
│   └── Calendar Link
├── Services Page
│   ├── Service Grid
│   └── Service Cards
├── Programs Page
│   ├── Program Filter
│   └── Program List
├── Donate Page
│   ├── Donation Amount Selector
│   ├── Custom Amount Input
│   └── Payment Options
├── Contact Page
│   ├── Contact Info Card
│   ├── Quick Actions
│   └── Social Media Links
├── About Page
│   ├── Mission Statement
│   ├── Services List
│   └── Benefits List
├── Book Priest Page
│   ├── Booking Form
│   └── Contact Section
└── Membership Page
    ├── Plan Cards
    └── Benefits List
```

---

## 3. Module Structure

### 3.1 Core Modules

```
src/app/
├── app.module.ts                 # Root module
├── app-routing.module.ts         # Root routing
└── pages/
    ├── home/
    │   ├── home.module.ts
    │   ├── home-routing.module.ts
    │   ├── home.page.ts
    │   ├── home.page.html
    │   └── home.page.css
    ├── events/
    │   ├── events.module.ts
    │   ├── events-routing.module.ts
    │   ├── events.page.ts
    │   ├── events.page.html
    │   └── events.page.css
    ├── [other pages...]
    └── [lazy-loaded per page]
```

### 3.2 Service Architecture

```
src/app/services/
├── temple.service.ts             # Temple info, hours, contact
├── event.service.ts              # Events and calendar data
├── program.service.ts            # Programs and courses
├── template.service.ts           # Services (priest, pooja, etc.)
├── booking.service.ts            # API integration for bookings
├── donation.service.ts           # Donations & payments
├── auth.service.ts               # Authentication (future)
└── cache.service.ts              # Local caching
```

---

## 4. Data Models

### 4.1 Core Data Structures

```typescript
// Temple Information
interface TempleInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  hours: {
    weekday: { open: string; close: string };
    weekend: { open: string; close: string };
  };
  taxId: string;
  socialMedia: {
    facebook: string;
    youtube: string;
  };
}

// Event
interface Event {
  id: string;
  title: string;
  date: Date;
  time: string;
  description: string;
  category?: string;
  location?: string;
}

// Program
interface Program {
  id: string;
  name: string;
  category: string;
  description: string;
  schedule: string;
  instructor?: string;
  fee?: string;
}

// Service (Temple Service)
interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
}

// Booking Request
interface BookingRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  date: Date;
  time: string;
  details?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: Date;
}

// Donation
interface Donation {
  id?: string;
  amount: number;
  donorName: string;
  donorEmail: string;
  transactionId?: string;
  date?: Date;
  status?: 'pending' | 'completed' | 'failed';
}

// Membership
interface Membership {
  id: string;
  name: string;
  price: number;
  period: string;
  benefits: string[];
  description?: string;
}
```

---

## 5. API Specifications

### 5.1 RESTful Endpoints (Backend to be created)

#### Temple Information
```
GET  /api/temple/info           # Get temple info
GET  /api/temple/hours          # Get operating hours
GET  /api/temple/contact        # Get contact info
```

#### Events
```
GET  /api/events                # Get all events
GET  /api/events/:id            # Get event details
GET  /api/events/category/:cat  # Get events by category
POST /api/events/subscribe      # Subscribe to event
```

#### Programs
```
GET  /api/programs              # Get all programs
GET  /api/programs/:id          # Get program details
GET  /api/programs/category/:cat # Get programs by category
```

#### Bookings
```
POST /api/bookings              # Create booking request
GET  /api/bookings/:id          # Get booking status
PUT  /api/bookings/:id          # Update booking
DELETE /api/bookings/:id        # Cancel booking
```

#### Donations
```
POST /api/donations             # Create donation record
GET  /api/donations/:id         # Get donation details
POST /api/donations/verify      # Verify payment
```

#### Memberships
```
GET  /api/memberships           # Get membership plans
POST /api/memberships/subscribe # Subscribe to plan
GET  /api/memberships/:id/status # Get membership status
```

### 5.2 Response Format

```json
{
  "status": "success|error",
  "code": 200,
  "message": "Descriptive message",
  "data": {},
  "timestamp": "2026-06-10T10:30:00Z"
}
```

---

## 6. State Management

### 6.1 Service-Based State

Using RxJS Observables for reactive state management:

```typescript
// Example: Event Service
@Injectable({ providedIn: 'root' })
export class EventService {
  private eventsSubject = new BehaviorSubject<Event[]>([]);
  public events$ = this.eventsSubject.asObservable();

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>('/api/events');
  }

  loadEvents(): void {
    this.http.get<Event[]>('/api/events')
      .subscribe(events => this.eventsSubject.next(events));
  }
}

// Component Usage
export class EventsPage {
  events$: Observable<Event[]>;

  constructor(private eventService: EventService) {
    this.events$ = this.eventService.events$;
  }
}
```

### 6.2 Caching Strategy

- In-memory cache with 5-minute TTL
- Local Storage for persistent data
- Service Worker for offline support (future)

---

## 7. Security Architecture

### 7.1 Data Security

- **HTTPS Only**: All API communications encrypted
- **API Keys**: Stored in secure backend, not in app
- **No Sensitive Data**: Payment details not stored locally
- **Input Validation**: All form inputs validated

### 7.2 Authentication (Phase 2)

```typescript
interface AuthToken {
  token: string;
  expiresIn: number;
  type: 'Bearer';
}

// Add Authorization header to all requests
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = localStorage.getItem('auth_token');
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }
    return next.handle(req);
  }
}
```

### 7.3 Payment Security (Phase 2)

- Use Stripe Elements or PayPal SDK
- Tokenization of payment data
- PCI DSS compliance
- Secure backend processing

---

## 8. Performance Optimization

### 8.1 Code Optimization

- Lazy loading for all routes
- OnPush change detection strategy
- TrackBy functions for *ngFor
- Tree-shaking for unused code

### 8.2 Bundle Optimization

```typescript
// Lazy Loading Example
const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module')
      .then(m => m.HomePageModule)
  },
  // ... other routes lazy loaded
];
```

### 8.3 Network Optimization

- HTTP compression
- Image optimization
- Minified CSS/JS
- Service Worker caching (future)

---

## 9. Testing Strategy

### 9.1 Unit Testing

```typescript
// Example: Service Test
describe('EventService', () => {
  let service: EventService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventService);
    http = TestBed.inject(HttpTestingController);
  });

  it('should fetch events', () => {
    const mockEvents: Event[] = [...];
    
    service.getEvents().subscribe(events => {
      expect(events.length).toBe(2);
    });

    const req = http.expectOne('/api/events');
    expect(req.request.method).toBe('GET');
    req.flush(mockEvents);
  });
});
```

### 9.2 Component Testing

```typescript
// Example: Component Test
describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [IonicModule]
    }).compileComponents();
  });

  it('should create', () => {
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
```

### 9.3 E2E Testing

```typescript
// Example: E2E Test
describe('Book Priest Flow', () => {
  beforeEach(() => {
    browser.get('/book-priest');
  });

  it('should submit booking form', () => {
    element(by.id('name')).sendKeys('John Doe');
    element(by.id('email')).sendKeys('john@example.com');
    element(by.id('submit')).click();
    
    expect(element(by.css('.success-message')).isPresent())
      .toBe(true);
  });
});
```

---

## 10. Deployment Architecture

### 10.1 Build Pipeline

```
Source Code → Lint → Build → Test → Package → Deploy
    ↓          ↓       ↓       ↓       ↓        ↓
GitHub    ESLint  Angular  Karma   APK/IPA  App Store
                   Build    Tests           Play Store
```

### 10.2 Deployment Targets

**Web**:
- Static hosting (Firebase, Netlify, AWS S3)
- CDN for fast delivery

**Android**:
- Google Play Store
- Internal builds for testing

**iOS**:
- Apple App Store
- TestFlight for beta testing

---

## 11. Monitoring & Analytics

### 11.1 Analytics Tracking

```typescript
// Firebase Analytics Example
import { Analytics } from '@angular/fire/analytics';

constructor(private analytics: Analytics) {}

trackEvent(eventName: string, eventParams?: any) {
  this.analytics.logEvent(eventName, eventParams);
}

// Track page views
this.analytics.logEvent('page_view', {
  page_path: '/home',
  page_title: 'Home'
});
```

### 11.2 Error Tracking

- Sentry integration for error monitoring
- Crashlytics for crash reporting
- Custom logging for debugging

---

## 12. Development Environment

### 12.1 Local Development

```
Node.js v18+
npm v9+
Angular CLI 17
Ionic CLI 7
Android Studio (for Android)
Xcode (for iOS)
VS Code + Extensions
```

### 12.2 Development Server

```bash
npm run ionic:serve
# Runs at http://localhost:4200
# Live reload enabled
```

### 12.3 Build Commands

```bash
# Development build
npm run build

# Production build
npm run build:prod

# Android build
npm run capacitor:android

# iOS build
npm run capacitor:ios
```

---

**Document Status**: For Review

**Next Review Date**: _______________

---

*End of Technical Design Specification*
