# HCC Temple Mobile App - Specification-Driven Project Master Guide

**Purpose**: Master guide for understanding spec-driven SDLC with agentic workflow  
**Version**: 1.0  
**Date**: 2026-06-10  
**Start Here**: This document provides the overview; read this first

---

## Executive Summary

This project follows a **Specification-Driven Software Development (SDLC) Process** with an **Agentic Workflow**. 

### What This Means

1. **Specifications Created First** - All planning, design, and requirements documented before coding starts
2. **Agentic Workflow** - Different agents (developers, QA, DevOps) work autonomously but within clear specifications
3. **Traceability Maintained** - Every line of code traces back to a requirement
4. **Quality Built In** - Testing and validation occur at every stage

---

## The Complete Specification Package

### 📋 7 Core Documents (Located in `/docs/`)

```
00-SDLC_PROCESS_GUIDE.md
   ↓ (How to use specs)
   
01-REQUIREMENTS_SPECIFICATION.md
   ↓ (WHAT to build)
   
02-TECHNICAL_DESIGN_SPECIFICATION.md
   ↓ (HOW to build it)
   
03-PROJECT_PLAN_ROADMAP.md
   ↓ (WHEN & WHO)
   
04-TEST_PLAN.md
   ↓ (HOW to verify)
   
05-API_SPECIFICATION.md
   ↓ (Interface contracts)
   
06-DATABASE_SCHEMA.md
   ↓ (Data structure)
   
07-DEPLOYMENT_PLAN.md
   ↓ (HOW to release)
```

---

## How It All Works Together

### The Agentic Flow

```
┌─────────────────────────────────────────────────────────────┐
│ REQUIREMENTS AGENT (Week 1)                                 │
│ ├─ Gathers requirements from stakeholders                   │
│ ├─ Creates RSD with all functional/non-functional needs    │
│ └─ Gets approval from business                              │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ DESIGN AGENT (Week 1)                                        │
│ ├─ Reads RSD to understand requirements                     │
│ ├─ Creates TDS with architecture & design decisions        │
│ ├─ Creates API Spec and DB Schema                          │
│ └─ Gets approval from technical team                        │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ PROJECT PLANNING AGENT (Week 1-2)                            │
│ ├─ Reads RSD & TDS to understand scope                      │
│ ├─ Creates Project Plan with timeline & resources           │
│ ├─ Creates Test Plan with test cases                        │
│ ├─ Creates Deployment Plan                                  │
│ └─ Gets all approvals                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ FRONTEND AGENT (Weeks 3-8)                                  │
│ ├─ Reads: TDS, API Spec, DB Schema                         │
│ ├─ Implements each page to exact specification             │
│ ├─ References requirements in code                          │
│ ├─ Creates unit tests matching test plan                   │
│ └─ Updates RTM (Requirement Traceability Matrix)           │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ BACKEND AGENT (Weeks 3-8)                                   │
│ ├─ Reads: API Spec, DB Schema                              │
│ ├─ Creates API endpoints per specification                 │
│ ├─ Creates database tables per schema                      │
│ ├─ Creates integration tests                               │
│ └─ Updates RTM                                             │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ QA AGENT (Weeks 9-12)                                        │
│ ├─ Reads: Test Plan, RSD, TDS                              │
│ ├─ Executes all test cases per specification               │
│ ├─ Validates every requirement is met                      │
│ ├─ Tests performance & security                            │
│ ├─ Creates test report                                     │
│ └─ Signs off on release readiness                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────────┐
│ DEVOPS AGENT (Weeks 13-16)                                  │
│ ├─ Reads: Deployment Plan, all specs                       │
│ ├─ Builds production release packages                      │
│ ├─ Follows deployment steps exactly                        │
│ ├─ Submits to app stores                                   │
│ ├─ Monitors production deployment                          │
│ └─ Implements rollback if needed                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ✓ LAUNCH COMPLETE
```

---

## How Each Team Uses the Specs

### Frontend Team

**Start Here**: TDS (Technical Design Specification)

**Workflow**:
```
Read TDS
├─ Understand component hierarchy (Section 2.2)
├─ Understand data models (Section 4.1)
└─ Find your component's requirements

Read RSD
├─ Find functional requirements for your page
└─ Create mapping of REQ-ID → Test Case

Code Implementation
├─ Reference requirement IDs in code comments
├─ Follow design patterns from TDS
├─ Use data models from TDS
└─ Test as you go

Test Creation
├─ Create test cases per Test Plan
├─ Map tests to requirements
└─ Update RTM with completion
```

**Example** (Home Page Development):
```typescript
// This implements RSD Section 3.1.1 (Home Page Requirements)
// Architecture from TDS Section 2.2 (Component Hierarchy)
// Data model from TDS Section 4.1

export class HomePage implements OnInit {
  // REQ-HOME-01: Display temple hours
  hours: any;

  constructor(private templeService: TempleService) {}

  ngOnInit() {
    // TDS Section 6.1: Service-Based State
    this.hours = this.templeService.getHours();
  }

  // REQ-HOME-02: Verify call button functionality
  callTemple() {
    // Implementation
  }
}
```

---

### Backend Team

**Start Here**: API Specification

**Workflow**:
```
Read API Spec
├─ Understand all endpoint requirements
├─ Understand request/response formats
└─ Understand error handling

Read DB Schema
├─ Understand database structure
├─ Understand relationships
└─ Understand indexes & constraints

Read RSD
├─ Understand business requirements
└─ Understand use cases

Code Implementation
├─ Create endpoints per API spec exactly
├─ Create database tables per schema
├─ Add proper error handling
└─ Add logging for debugging

Test Creation
├─ Unit test each endpoint
├─ Integration test workflows
├─ Load test critical paths
└─ Security test authentication
```

**Example** (Events Endpoint):
```typescript
// Implements: API Spec Section 4.1 GET /api/events
// Data Model: DB Schema Section 3.2 Events Table
// Business Logic: RSD Section 3.1.2 (Events & Calendar)

@Get('/events')
async getEvents(
  @Query('limit') limit = 20,
  @Query('offset') offset = 0
) {
  // Validated against API Spec Section 4.1
  const events = await this.eventRepository.find({
    take: limit,
    skip: offset
  });

  // Response format per API Spec Section 1.2
  return {
    status: 'success',
    code: 200,
    data: events,
    pagination: { total, limit, offset }
  };
}
```

---

### QA Team

**Start Here**: Test Plan

**Workflow**:
```
Read Test Plan
├─ Understand all test cases
├─ Understand test phases
└─ Understand acceptance criteria

Read RSD
├─ Understand every requirement
└─ Map requirements to test cases

Test Execution
├─ Execute each test case
├─ Document results
├─ Report defects with req-id traceability
└─ Re-test when fixed

Sign-Off
├─ Verify RTM is 100% complete
├─ Verify all requirements tested
├─ Verify quality metrics met
└─ Provide go/no-go for deployment
```

**Example Test Case** (From Test Plan):
```gherkin
# TC-HP-01: Verify temple hours display
# Requirement: REQ-HOME-01
# Component: HomePage

Feature: Temple Hours Display
  Scenario: User views home page and sees correct hours
    Given I am on the Home page
    When the page loads
    Then I should see "Monday-Friday: 8:00am-12:00pm, 5:30pm-8:30pm"
    And I should see "Saturday-Sunday: 9:00am-9:00pm"
    And hours should be fetched from TempleService
    And hours should match TempleService.getHours() return value
```

---

### DevOps Team

**Start Here**: Deployment Plan

**Workflow**:
```
Read Deployment Plan
├─ Follow web deployment steps (Section 2)
├─ Follow Android steps (Section 3)
├─ Follow iOS steps (Section 4)
└─ Follow backend steps (Section 5)

Pre-Deployment
├─ Build production packages
├─ Run final tests
├─ Set up monitoring
└─ Test rollback procedures

Deployment
├─ Deploy web version (Firebase/AWS/Netlify)
├─ Submit Android to Play Store
├─ Submit iOS to App Store
└─ Deploy backend API

Post-Deployment
├─ Monitor metrics
├─ Watch crash reports
├─ Be ready to rollback
└─ Document any issues
```

---

## The Requirement Traceability Matrix (RTM)

This is the "glue" that ties everything together:

```
REQ-ID → Design → Code → Test → Status
   ↓       ↓       ↓      ↓       ↓
REQ-HOME-01 → Component → home.page.ts → TC-HP-01 → ✓ Complete
```

### Example RTM

| Req ID | Requirement | Component | Code File | Test Case | Status |
|--------|-------------|-----------|-----------|-----------|--------|
| REQ-HOME-01 | Display temple hours | HomePage | home.page.ts:42 | TC-HP-01 | ✓ Done |
| REQ-HOME-02 | Quick actions | HomePage | home.page.html:30 | TC-HP-02 | ✓ Done |
| REQ-EVENTS-01 | Display events | EventsPage | events.page.ts:20 | TC-EP-01 | ✓ Done |
| REQ-API-01 | GET /api/events | EventController | event.controller.ts:10 | TC-API-01 | ✓ Done |

---

## Document Reading Order

### By Role

**Frontend Developer**:
1. This document (overview)
2. SDLC Process Guide (how to work)
3. TDS (design reference)
4. RSD (requirements)
5. Test Plan (what to test)

**Backend Developer**:
1. This document (overview)
2. SDLC Process Guide (how to work)
3. API Spec (endpoints)
4. DB Schema (data structure)
5. Test Plan (what to test)

**QA Engineer**:
1. This document (overview)
2. Test Plan (test cases)
3. RSD (requirements)
4. TDS (architecture understanding)
5. API Spec (API testing)

**DevOps Engineer**:
1. This document (overview)
2. Deployment Plan (deployment steps)
3. TDS (architecture understanding)
4. DB Schema (database setup)

**Project Manager**:
1. This document (overview)
2. Project Plan (timeline)
3. RSD (scope)
4. RTM (progress tracking)

---

## Key Success Factors

### ✓ Spec-Driven Development Works When:

1. **Specifications are Read** - Before starting work
2. **Code References Specs** - In comments, commit messages
3. **Tests Match Specs** - Test cases from requirements
4. **RTM is Maintained** - Updated as work progresses
5. **Changes are Controlled** - Spec changes → code changes
6. **Communication is Clear** - Everyone knows their role

### ✗ Problems Occur When:

1. **Specs are Ignored** - "Just build what you think"
2. **No Traceability** - Can't find what requirement a test covers
3. **Specs Diverge from Code** - Specs and code don't match
4. **No Change Control** - Changing code without updating specs
5. **Poor Documentation** - Nobody knows the current state

---

## Quick Reference Checklist

### Before You Start Coding

- [ ] Read RSD for your feature
- [ ] Read TDS for your architecture
- [ ] Read API Spec if using API
- [ ] Read DB Schema if using database
- [ ] Find requirement IDs for your work
- [ ] Find corresponding test cases

### While You Code

- [ ] Reference requirement IDs in comments
- [ ] Follow design patterns from TDS
- [ ] Use data models from RSD/TDS/DB Schema
- [ ] Create unit tests per test plan
- [ ] Keep RTM updated

### Before Submitting Code

- [ ] All unit tests pass
- [ ] Code review completed
- [ ] All requirements met
- [ ] RTM shows progress
- [ ] No spec gaps or issues

### Before QA

- [ ] All code reviewed and merged
- [ ] All unit tests passing
- [ ] RTM shows 100% implementation
- [ ] Integration tests passing
- [ ] No known critical issues

### Before Deployment

- [ ] All QA tests passed
- [ ] Performance targets met
- [ ] Security audit passed
- [ ] RTM shows 100% completion
- [ ] Rollback plan tested

---

## File Structure

```
hcc-app/
├── src/
│   ├── app/
│   │   ├── pages/           (Implements RSD & TDS)
│   │   ├── services/        (Implements TDS)
│   │   └── app.module.ts
│   └── index.html
├── docs/                     ← YOU ARE HERE
│   ├── 00-SDLC_PROCESS_GUIDE.md
│   ├── 01-REQUIREMENTS_SPECIFICATION.md
│   ├── 02-TECHNICAL_DESIGN_SPECIFICATION.md
│   ├── 03-PROJECT_PLAN_ROADMAP.md
│   ├── 04-TEST_PLAN.md
│   ├── 05-API_SPECIFICATION.md
│   ├── 06-DATABASE_SCHEMA.md
│   ├── 07-DEPLOYMENT_PLAN.md
│   └── SDLC_ARTIFACTS_INDEX.md
├── src/
├── package.json
└── README.md
```

---

## Glossary

| Term | Definition |
|------|-----------|
| **RSD** | Requirements Specification Document - what to build |
| **TDS** | Technical Design Specification - how to build it |
| **API Spec** | API Specification - interfaces between systems |
| **DB Schema** | Database Schema - data structure |
| **RTM** | Requirement Traceability Matrix - req → code → test mapping |
| **Agentic** | Different teams/agents work autonomously within specs |
| **Spec-Driven** | Specifications created first, development follows specs |
| **TC** | Test Case - specific test for a requirement |
| **REQ** | Requirement - something the system must do |

---

## Next Steps

### 🚀 To Get Started

1. **Read This Document** (you're doing it!)
2. **Read SDLC Process Guide** - How to use the specs
3. **Meet with Your Team** - Discuss roles and responsibilities
4. **Get Spec Approvals** - Stakeholder sign-off
5. **Brief Development Team** - Training on spec process
6. **Create RTM Spreadsheet** - Set up tracking
7. **Start Development** - Week 3 according to Project Plan

### 📚 References

- **SDLC_ARTIFACTS_INDEX.md** - All documents indexed
- **00-SDLC_PROCESS_GUIDE.md** - How to follow the process
- **03-PROJECT_PLAN_ROADMAP.md** - Timeline and phases

---

## Questions?

**Common Questions Answered in**:
- SDLC Process Guide (Section 11: FAQ)
- Specific spec documents (their introduction)

**For Issues**:
1. Create Change Request (see SDLC Process Guide)
2. Discuss in standup
3. Get approval
4. Update specs
5. Notify team

---

## Summary

This project uses **Specification-Driven Development with an Agentic SDLC Process**:

✓ **Specifications are Created First** - Before any code  
✓ **All Work References Specs** - Code, tests trace back to requirements  
✓ **Different Teams Work Autonomously** - But within the specification framework  
✓ **Traceability is Maintained** - Every requirement has tests and code  
✓ **Quality is Built In** - Testing at every stage  

The 7 core documents are your blueprints. Read them, follow them, reference them throughout the project.

---

**Document Version**: 1.0  
**Status**: Approved  
**Created**: 2026-06-10  
**Project Start**: Week 3 (2026-06-17)  
**Target Launch**: Week 16 (2026-10-10)

---

**👉 Next: Read `00-SDLC_PROCESS_GUIDE.md` for how to use these specifications**

*This completes the Specification-Driven project setup. All development will now follow these specifications.*

*End of Master Guide*
