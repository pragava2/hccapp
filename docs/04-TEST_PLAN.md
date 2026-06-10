# HCC Temple Mobile App - Test Plan

**Project Name**: Hindu Cultural Center Temple Mobile Application  
**Version**: 1.0  
**Date**: 2026-06-10  
**Status**: DRAFT  

---

## 1. Test Objectives

- Ensure all functional requirements are met
- Verify app works on iOS and Android
- Validate performance and security standards
- Identify and document defects
- Ensure positive user experience

---

## 2. Scope of Testing

### 2.1 In Scope
- All 9 pages and their features
- Form validation and submission
- Navigation and routing
- API integration
- Performance optimization
- Security vulnerabilities
- Accessibility compliance

### 2.2 Out of Scope
- Backend API development
- Third-party service functionality (payment processors)
- Device hardware testing

---

## 3. Testing Strategy

### 3.1 Test Levels

#### Unit Testing
**Objective**: Test individual components and services
**Tools**: Jasmine, Karma
**Coverage**: 70% minimum
**Frequency**: Continuous (every commit)

```typescript
// Example Unit Test
describe('EventService', () => {
  it('should return events', () => {
    // Test service methods
  });
});
```

#### Integration Testing
**Objective**: Test component interaction and API calls
**Tools**: Jasmine, Angular TestBed
**Focus**: Service calls, component communication
**Frequency**: After each feature completion

```typescript
// Example Integration Test
describe('HomePage with EventService', () => {
  it('should display events from service', () => {
    // Test component + service interaction
  });
});
```

#### E2E Testing
**Objective**: Test complete user workflows
**Tools**: Protractor, Cypress (future)
**Focus**: Navigation, form submission, page flows
**Frequency**: Weekly

```typescript
// Example E2E Test
describe('Book Priest Flow', () => {
  it('should complete booking', () => {
    browser.get('/book-priest');
    // Fill form, submit, verify
  });
});
```

#### Performance Testing
**Objective**: Ensure app meets performance targets
**Tools**: Lighthouse, Chrome DevTools
**Targets**: 
  - App load < 3 seconds
  - API response < 500ms
  - Lighthouse score > 90
**Frequency**: Monthly

#### Security Testing
**Objective**: Identify security vulnerabilities
**Tools**: OWASP Top 10, Burp Suite
**Frequency**: Pre-launch

---

## 4. Test Phases

### 4.1 Phase 1: Component Testing
**Timeline**: Weeks 3-5
**Deliverable**: Component test suite

**Test Cases**:
```
HOME PAGE
├── TC-HP-01: Verify temple hours display
├── TC-HP-02: Verify quick action buttons
├── TC-HP-03: Verify weekly events show
├── TC-HP-04: Verify call button functionality
└── [More test cases...]

EVENTS PAGE
├── TC-EP-01: Verify events list display
├── TC-EP-02: Verify event filtering
├── TC-EP-03: Verify calendar link
└── [More test cases...]

[Similar for all pages...]
```

### 4.2 Phase 2: Integration Testing
**Timeline**: Weeks 6-7
**Deliverable**: Integration test report

**Test Scenarios**:
- Navigation flow between pages
- Data persistence
- Service communication
- Form submission and validation

### 4.3 Phase 3: System Testing
**Timeline**: Weeks 8-9
**Deliverable**: System test report

**Test Scenarios**:
- End-to-end user workflows
- All features working together
- Cross-page navigation
- Data consistency

### 4.4 Phase 4: User Acceptance Testing (UAT)
**Timeline**: Weeks 10-11
**Deliverable**: UAT approval

**UAT Scenarios**:
- Book a priest successfully
- Complete donation flow
- Subscribe to membership
- View events and programs

### 4.5 Phase 5: Platform Testing
**Timeline**: Weeks 11-12
**Deliverable**: Platform compatibility report

**iOS Testing**:
- iPhone 12 and later
- iPad support
- iOS 13+
- Portrait and landscape modes

**Android Testing**:
- Android 8+
- Various device sizes
- Orientation changes
- System permissions

---

## 5. Test Cases by Feature

### 5.1 Home Page Test Cases

| TC ID | Test Case | Steps | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| TC-HP-01 | Verify temple hours | Load home page | Hours display correctly | High |
| TC-HP-02 | Verify call button | Click call icon | Phone dialer opens | High |
| TC-HP-03 | Test Book Priest link | Click book priest | Navigate to booking page | High |
| TC-HP-04 | Test Donate link | Click donate | Navigate to donate page | High |
| TC-HP-05 | Verify events display | Load home | Weekly events shown | Medium |
| TC-HP-06 | Test responsive design | Resize window | Layout adjusts properly | Medium |

### 5.2 Book Priest Test Cases

| TC ID | Test Case | Steps | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| TC-BP-01 | Fill form with valid data | Complete all fields | Form submits successfully | High |
| TC-BP-02 | Submit with missing name | Leave name blank, submit | Error message shown | High |
| TC-BP-03 | Invalid email format | Enter invalid email | Error message shown | High |
| TC-BP-04 | Valid phone format | Enter phone number | Phone validated correctly | High |
| TC-BP-05 | Date selection | Choose date | Date picker works | Medium |
| TC-BP-06 | Service type selection | Select service | Dropdown works | Medium |

### 5.3 Donation Test Cases

| TC ID | Test Case | Steps | Expected Result | Priority |
|-------|-----------|-------|-----------------|----------|
| TC-DN-01 | Select preset amount | Click $50 | Amount selected | High |
| TC-DN-02 | Enter custom amount | Type amount | Custom value accepted | High |
| TC-DN-03 | Display tax info | View form | Tax ID shown | Medium |
| TC-DN-04 | Payment methods listed | Load page | All methods shown | Low |

### 5.4 [Additional Test Cases for other pages...]

---

## 6. Test Data Requirements

### 6.1 Mock Data

```typescript
// Mock Events
const mockEvents = [
  {
    id: '1',
    title: 'Rudrabhishekam',
    date: new Date('2026-06-15'),
    time: '6:30 PM',
    description: 'Sacred ritual'
  },
  // More events...
];

// Mock Programs
const mockPrograms = [
  {
    id: '1',
    name: 'Yoga Beginners',
    category: 'Yoga',
    description: 'Beginner yoga',
    schedule: 'Twice weekly',
    fee: 'Free'
  },
  // More programs...
];
```

### 6.2 Test Accounts

- Test User 1: test.user@example.com
- Test User 2: test.member@example.com
- Admin Account: test.admin@example.com

---

## 7. Defect Reporting

### 7.1 Defect Priority

| Priority | Description | Resolution Time |
|----------|-------------|-----------------|
| Critical | App crash, major functionality broken | 24 hours |
| High | Important feature not working | 48 hours |
| Medium | Minor issues, workaround exists | 1 week |
| Low | Cosmetic issues, no workaround needed | 2 weeks |

### 7.2 Defect Template

```
Defect ID: [AUTO-GENERATED]
Title: [Brief description]
Priority: [Critical/High/Medium/Low]
Component: [Page/Feature]
Description: [Detailed description]
Steps to Reproduce: [Step-by-step]
Expected Result: [What should happen]
Actual Result: [What actually happened]
Screenshots/Logs: [Attach if available]
Environment: [Device, OS, Version]
Status: [New/In Progress/Fixed/Closed]
```

---

## 8. Test Execution Schedule

### 8.1 Test Timeline

```
Week 3-5: Component Testing
├── Unit tests written and executed
├── Component tests written
└── Initial defect reporting

Week 6-7: Integration Testing
├── Service integration tested
├── API mocking and testing
└── Navigation testing

Week 8-9: System Testing
├── End-to-end testing
├── User workflows tested
└── Platform compatibility

Week 10-11: UAT & Performance
├── User acceptance testing
├── Performance testing
└── Security audit

Week 12: Final QA & Sign-off
├── Regression testing
├── Critical path testing
└── Final approval
```

---

## 9. Test Environment

### 9.1 Development Environment
- Node.js v18+
- Angular CLI 17
- Ionic CLI 7
- Android Studio (for Android testing)
- Xcode (for iOS testing)

### 9.2 Test Devices

**iOS**:
- iPhone 12 or later
- iPad Air or later
- iOS 13+

**Android**:
- Pixel 4a or similar
- Samsung Galaxy S21 or similar
- Android 8+

### 9.3 Test Tools

- **Unit Testing**: Jasmine, Karma
- **E2E Testing**: Protractor
- **Performance**: Lighthouse, Chrome DevTools
- **Bug Tracking**: Jira
- **Test Management**: Zephyr/TestRail

---

## 10. Acceptance Criteria

### 10.1 Test Pass Criteria

- ✓ 95% test pass rate
- ✓ No critical bugs
- ✓ No high-priority bugs unresolved
- ✓ 70%+ code coverage
- ✓ Performance targets met
- ✓ Security audit passed
- ✓ Accessibility standards met

### 10.2 Release Criteria

- ✓ All acceptance criteria met
- ✓ Documentation complete
- ✓ Client approval received
- ✓ Production environment ready
- ✓ Support team trained

---

## 11. Sign-Off

### 11.1 Test Completion Sign-Off

| Role | Name | Date | Approval |
|------|------|------|----------|
| QA Lead | __________ | _____ | ☐ |
| Tech Lead | __________ | _____ | ☐ |
| Product Owner | __________ | _____ | ☐ |

---

**Document Status**: Draft - Ready for Review

---

*End of Test Plan*
