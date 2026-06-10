# HCC Temple Mobile App - SDLC Process Guide

**Purpose**: Guide for following Specification-Driven Development with Agentic SDLC Process  
**Version**: 1.0  
**Date**: 2026-06-10  

---

## 1. Introduction to Spec-Driven SDLC

### 1.1 What is Specification-Driven Development?

Specification-Driven Development is a software development approach where:

1. **Specifications are Created First** - Before any code is written
2. **All Work References Specs** - Developers code to the spec, not their interpretation
3. **Testing is Spec-Based** - QA creates tests from the spec
4. **Change is Controlled** - Any deviation requires spec update + approval
5. **Traceability is Maintained** - Every requirement → design → code → test

### 1.2 Agentic SDLC Flow

```
Phase 1: GATHER SPECS
  ↓ (Agent analyzes requirements)
Phase 2: DESIGN FROM SPECS
  ↓ (Agent creates architecture)
Phase 3: DEVELOP BY SPECS
  ↓ (Developers code to design)
Phase 4: TEST BY SPECS
  ↓ (QA validates against requirements)
Phase 5: DEPLOY BY SPECS
  ↓ (Ops follows deployment plan)
Phase 6: MONITOR & ITERATE
  (Track metrics against success criteria)
```

---

## 2. SDLC Artifacts Overview

### 2.1 The 7 Core Documents

| # | Document | Owner | Duration | Status |
|---|----------|-------|----------|--------|
| 1 | Requirements Specification (RSD) | BA/PM | Week 1 | ✓ Done |
| 2 | Technical Design (TDS) | Architect/Tech Lead | Week 1 | ✓ Done |
| 3 | Project Plan (PP) | Project Manager | Week 1-2 | ✓ Done |
| 4 | API Specification (API) | Backend Lead | Week 1-2 | ✓ Done |
| 5 | Database Schema (DB) | DBA | Week 1-2 | ✓ Done |
| 6 | Test Plan (TP) | QA Lead | Week 2 | ✓ Done |
| 7 | Deployment Plan (DP) | DevOps Lead | Week 2-3 | ✓ Done |

**Location**: `/docs/` folder in project root

---

## 3. How to Use Each Specification

### 3.1 When Starting Development

**Step 1: Read RSD First**
```
Why: Understand WHAT you're building
Location: docs/01-REQUIREMENTS_SPECIFICATION.md
Time: 30 minutes
Action: Highlight your component's requirements
```

**Step 2: Read TDS**
```
Why: Understand HOW it fits in architecture
Location: docs/02-TECHNICAL_DESIGN_SPECIFICATION.md
Time: 30 minutes
Action: Find your component in module structure
```

**Step 3: Read API Spec (if using API)**
```
Why: Understand API contracts
Location: docs/05-API_SPECIFICATION.md
Time: 20 minutes
Action: Note endpoints your page will call
```

**Step 4: Read DB Schema (if using database)**
```
Why: Understand data models
Location: docs/06-DATABASE_SCHEMA.md
Time: 20 minutes
Action: Understand data your page needs
```

---

### 3.2 When Writing Code

**Reference Template**:
```typescript
/**
 * HomePage Component
 * 
 * REQUIREMENTS:
 * - REQ-HOME-01: Display temple hours (weekday and weekend)
 * - REQ-HOME-02: Show quick action buttons
 * - REQ-HOME-03: Display weekly events summary
 * 
 * DESIGN REFERENCE:
 * - See TDS Section 2.2 Component Hierarchy
 * - See TDS Section 4.1 Data Models
 * 
 * API REFERENCE:
 * - GET /api/temple/info (TDS Section 5.1)
 * - GET /api/events (TDS Section 5.1)
 * 
 * TEST CASES:
 * - TC-HP-01: Verify temple hours display
 * - TC-HP-02: Verify call button functionality
 */
export class HomePage implements OnInit {
  // Code referencing spec
}
```

---

### 3.3 When Writing Tests

**Step 1: Find your requirement in RSD**
```
Example: REQ-HOME-01: Display temple hours
```

**Step 2: Create test case**
```
Example: TC-HP-01: Verify temple hours display
```

**Step 3: Write test that validates requirement**
```typescript
// In test file, comment requirement ID
describe('HomePage', () => {
  it('TC-HP-01: should display temple hours', () => {
    // REQ-HOME-01
    const hours = component.hours;
    expect(hours.weekday.open).toBe('8:00 AM');
  });
});
```

---

### 3.4 When Deploying

**Reference**: docs/07-DEPLOYMENT_PLAN.md

```
Week 13: Follow web deployment steps
Week 14: Follow Android deployment steps
Week 15: Follow iOS deployment steps
Week 16: Go-live checklist
```

---

## 4. Requirement Traceability Matrix (RTM)

### 4.1 What is RTM?

A matrix that shows:
- **Requirement ID** → Which requirement
- **Test Case ID** → How it's tested
- **Code Location** → Where it's implemented
- **Status** → Done/In Progress/TODO

### 4.2 Sample RTM for Home Page

| Req ID | Requirement | Component | Test Case | Code File | Status |
|--------|-------------|-----------|-----------|-----------|--------|
| REQ-HOME-01 | Display temple hours | HomePage | TC-HP-01 | home.page.ts:42 | ✓ |
| REQ-HOME-02 | Quick action buttons | HomePage | TC-HP-02 | home.page.html:30 | ✓ |
| REQ-HOME-03 | Weekly events list | HomePage | TC-HP-03 | home.page.ts:50 | ✓ |
| REQ-HOME-04 | Contact information | HomePage | TC-HP-04 | home.page.html:80 | ✓ |
| REQ-HOME-05 | Direct call button | HomePage | TC-HP-05 | home.page.ts:75 | ✓ |

### 4.3 Building Your RTM

1. Extract requirements from RSD
2. Map to test cases in TP
3. Map to code files created
4. Update as work progresses

**Template**:
```markdown
# RTM - Home Page

| REQ-ID | Description | Component | Test | Code | Status |
|--------|-------------|-----------|------|------|--------|
| REQ-HOME-01 | ... | ... | ... | ... | ☐ |
```

---

## 5. Development Workflow

### 5.1 Daily Workflow

**Morning**:
1. Check requirements and design docs
2. Review spec for your task
3. Check test plan for acceptance criteria
4. Review RTM for traceability

**Development**:
1. Code to spec (not your interpretation)
2. Reference requirement IDs in comments
3. Follow design patterns from TDS
4. Use data models from DB schema

**Testing**:
1. Self-test against spec
2. Verify all requirements met
3. Check test cases from TP
4. Update RTM status

**End of Day**:
1. Commit with requirement references
2. Update RTM
3. Flag any spec issues

### 5.2 Example Commit Message

```
feat(home): Implement temple hours display

- REQ-HOME-01: Display temple hours (weekday and weekend)
- Component: HomePage
- Test: TC-HP-01
- Design: TDS Section 2.2, 4.1

Changes:
- Added hours field to TempleService
- Updated HomePage to display hours
- Added test for hours display
- Updated RTM with completion status
```

---

## 6. Handling Spec Changes

### 6.1 Change Process

```
DISCOVER ISSUE
  ↓
DOCUMENT CHANGE REQUEST
  Format: "Change-001: Description"
  
  ↓
ANALYZE IMPACT
  Which docs affected?
  Budget/timeline impact?
  
  ↓
GET APPROVAL
  PM + Tech Lead + PO approval needed
  
  ↓
UPDATE SPECS
  - Update RSD, TDS, TP, etc.
  - Update version numbers
  - Add change log entry
  
  ↓
NOTIFY TEAM
  - Update Jira
  - Standup announcement
  - Impact communication
  
  ↓
ADJUST WORK
  - Adjust code if needed
  - Update tests
  - Update timeline
```

### 6.2 Change Request Template

```markdown
# Change Request - CHG-001

**Title**: Change title here

**Description**: 
What needs to change and why?

**Affected Documents**:
- [ ] RSD (01-REQUIREMENTS_SPECIFICATION.md)
- [ ] TDS (02-TECHNICAL_DESIGN_SPECIFICATION.md)
- [ ] PP (03-PROJECT_PLAN_ROADMAP.md)
- [ ] API (05-API_SPECIFICATION.md)
- [ ] DB (06-DATABASE_SCHEMA.md)
- [ ] TP (04-TEST_PLAN.md)

**Impact Analysis**:
- Budget impact: +/- $X
- Timeline impact: +/- Y days
- Effort: Z developer days

**Approvals Needed**:
- [ ] PM Approval
- [ ] Tech Lead Approval
- [ ] PO Approval

**Status**: Draft / Approved / Rejected
```

---

## 7. Quality Gates & Checkpoints

### 7.1 Entry/Exit Criteria by Phase

#### Phase 1: Planning (Week 1-2)

**Entry Criteria**:
- ✓ Business requirements gathered
- ✓ Kickoff meeting held

**Work**:
- Create RSD, TDS, Project Plan

**Exit Criteria**:
- ✓ All specs written
- ✓ Stakeholders reviewed
- ✓ Development team trained

---

#### Phase 2: Development (Week 3-8)

**Entry Criteria**:
- ✓ Specs approved
- ✓ Resources allocated
- ✓ Development environment ready

**Work**:
- Implement features per spec
- Create unit tests
- Create integration tests

**Exit Criteria**:
- ✓ All requirements coded
- ✓ Unit test coverage 70%+
- ✓ Code review completed
- ✓ RTM 100% implemented

---

#### Phase 3: QA (Week 9-12)

**Entry Criteria**:
- ✓ All code complete
- ✓ Unit tests passing
- ✓ Test plan approved

**Work**:
- Execute test cases
- Report defects
- Performance testing
- Security testing

**Exit Criteria**:
- ✓ All test cases executed
- ✓ No critical/high bugs
- ✓ Performance targets met
- ✓ Security audit passed

---

#### Phase 4: Deployment (Week 13-16)

**Entry Criteria**:
- ✓ QA sign-off
- ✓ Deployment plan approved
- ✓ Rollback procedures tested

**Work**:
- Build release packages
- Submit to app stores
- Deploy web version
- Monitor production

**Exit Criteria**:
- ✓ App live on stores
- ✓ No critical issues
- ✓ Metrics meeting targets
- ✓ Team trained on support

---

## 8. Metrics & Success Tracking

### 8.1 Requirement Coverage

```
Total Requirements: 50
Implemented: 50 (100%)
Tested: 50 (100%)
UAT Approved: 50 (100%)

Target: 100% by end of development
```

### 8.2 Quality Metrics

```
Code Coverage: 70%+
Bug Escape Rate: <1%
Performance Score: 90+
Security Issues: 0 critical

Target: All green before launch
```

### 8.3 Schedule Metrics

```
Phase 1 (Plan): On track ✓
Phase 2 (Dev): +5% variance
Phase 3 (QA): -2% ahead
Phase 4 (Deploy): TBD

Target: Within ±10%
```

---

## 9. Documentation Maintenance

### 9.1 Living Documents

These specs are NOT static:

- **Weekly Review**: Check for needed changes
- **Feedback Incorporation**: Include team feedback
- **Version Tracking**: Update version numbers
- **Change Log**: Document all changes

### 9.2 Version Format

```
Version X.Y.Z

X = Major (breaking changes)
Y = Minor (new sections)
Z = Patch (corrections)

Example: v1.2.3
- Major release 1
- Minor version 2 (requirements expanded)
- Patch 3 (clarifications made)
```

### 9.3 Document Review Schedule

| Document | Review Frequency | Next Review | Owner |
|----------|------------------|-------------|-------|
| RSD | Monthly | 2026-07-10 | PM |
| TDS | Monthly | 2026-07-10 | Tech Lead |
| Project Plan | Weekly | 2026-06-17 | PM |
| API Spec | As needed | 2026-06-24 | Backend Lead |
| DB Schema | As needed | 2026-06-24 | DBA |
| Test Plan | Weekly | 2026-06-17 | QA Lead |
| Deployment | Pre-launch | 2026-09-01 | DevOps |

---

## 10. Quick Reference

### 10.1 Document Locations

```
/docs/
├── SDLC_ARTIFACTS_INDEX.md        ← START HERE
├── 01-REQUIREMENTS_SPECIFICATION.md
├── 02-TECHNICAL_DESIGN_SPECIFICATION.md
├── 03-PROJECT_PLAN_ROADMAP.md
├── 04-TEST_PLAN.md
├── 05-API_SPECIFICATION.md
├── 06-DATABASE_SCHEMA.md
└── 07-DEPLOYMENT_PLAN.md
```

### 10.2 When to Reference Each Doc

| Task | Reference Doc | Time |
|------|---------------|------|
| Starting feature | RSD + TDS | 30 min |
| Writing code | TDS + API Spec | 20 min |
| Writing tests | Test Plan | 15 min |
| Making changes | Project Plan | 10 min |
| Deploying | Deployment Plan | 20 min |

### 10.3 Key People & Roles

| Role | Name | Document Owner | Contact |
|------|------|----------------|---------|
| Product Owner | [Name] | RSD | [Email] |
| Tech Lead | [Name] | TDS | [Email] |
| Project Manager | [Name] | Project Plan | [Email] |
| Backend Lead | [Name] | API Spec | [Email] |
| DBA | [Name] | DB Schema | [Email] |
| QA Lead | [Name] | Test Plan | [Email] |
| DevOps Lead | [Name] | Deployment | [Email] |

---

## 11. FAQ - Common Questions

### Q: What if the requirement is unclear?

**A**: 
1. Document the question
2. Add to meeting agenda
3. Update RSD with clarification
4. Notify team of change

---

### Q: Should I code without referencing the spec?

**A**: 
No. Every line of code should trace back to a requirement.
Use comment format:
```typescript
// REQ-HOME-01: Display temple hours
this.templeHours = this.templeService.getHours();
```

---

### Q: What if I find an issue with the spec?

**A**:
1. Create Change Request
2. Discuss in standup
3. Get approval to proceed or wait for spec update
4. Do NOT change code without spec change

---

### Q: How do I know if I'm done?

**A**:
When:
- All related requirements coded ✓
- All related test cases pass ✓
- Code review completed ✓
- RTM shows 100% for your area ✓

---

### Q: What happens after launch?

**A**:
Monitor metrics against success criteria in Project Plan:
- App store ratings
- User feedback
- Booking increases
- Donation increases
- Member satisfaction

Iterate based on findings.

---

## 12. Next Steps

### Immediate (Week 1)

- [ ] All team members read this guide
- [ ] Schedule spec review meetings
- [ ] Get stakeholder approvals
- [ ] Set up RTM spreadsheet
- [ ] Create Jira epics/stories from requirements

### Week 2

- [ ] Finalize all specs
- [ ] Complete signoff forms
- [ ] Brief development team
- [ ] Start development Sprint 1

### Ongoing

- [ ] Reference specs in daily work
- [ ] Update RTM weekly
- [ ] Review for changes
- [ ] Track metrics

---

## 13. Document Sign-Off

**This document is approved when:**

- [ ] All SDLC Artifacts finalized
- [ ] All stakeholders have reviewed
- [ ] Team has been briefed
- [ ] Project Manager confirms ready to start

### Approvals

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Manager | __________ | _____ | __________ |
| Tech Lead | __________ | _____ | __________ |
| QA Lead | __________ | _____ | __________ |
| Product Owner | __________ | _____ | __________ |
| Business Owner | __________ | _____ | __________ |

---

**Document Version**: 1.0  
**Status**: Ready for Team Review  
**Created**: 2026-06-10  

---

*This process guide ensures that all development work is traceable, testable, and follows a spec-driven methodology. Bookmark this document and refer to it throughout the project.*

*End of SDLC Process Guide*
