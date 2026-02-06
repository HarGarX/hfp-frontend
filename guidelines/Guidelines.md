**Add your own guidelines here**
# 🏗️ Frontend Implementation Plan  
## Household Financial Platform  
### Milestone-Based Execution Guide

This document breaks down the UI implementation into **clear, sequential milestones**.

The UI design is **final and frozen**.
All work is **refactor + integration**, not redesign.

Each milestone must be **fully completed and validated** before moving to the next.

---

## 🚦 Global Rules (Apply to All Milestones)

- ❌ Do NOT change visual design (colors, spacing, typography, layout)
- ❌ Do NOT introduce new UI patterns
- ❌ Do NOT redesign screens
- ✅ Refactor code only, not visuals
- ✅ Follow `guidelines/Guidelines.md` strictly

When in doubt:
> Preserve the design → improve the code → document decisions

---

# 🧱 Milestone 1 — Project Understanding & Design Lock

### 🎯 Goal
Establish a shared understanding of the project and lock the design contract.

### 📦 Scope
- Review the full repository structure
- Read `guidelines/Guidelines.md`
- Review all existing UI screens
- Identify existing components and pages

### ✅ Completion Criteria
- Design is treated as **final**
- No redesign proposals
- All future work assumes **visual immutability**

### 🚫 Do NOT
- Modify code
- Refactor anything yet

---

# 🎨 Milestone 2 — Design System Consolidation

### 🎯 Goal
Ensure the entire UI uses **one design system**.

### 📦 Scope
- Identify shared UI primitives:
  - Buttons
  - Cards
  - Inputs
  - Modals
  - Charts
- Centralize them in:
src/app/components/

- Move duplicated styles into shared components
- Normalize spacing, sizing, and variants

### ✅ Completion Criteria
- One button component per type
- One card style reused everywhere
- No visually different duplicates

### 🚫 Do NOT
- Change how components look
- Introduce new variants

---

# 🧩 Milestone 3 — Component Cleanup & Reuse

### 🎯 Goal
Make components reusable, predictable, and maintainable.

### 📦 Scope
- Refactor components to be:
- Prop-driven
- Stateless where possible
- Remove inline styles
- Move constants to shared files
- Ensure consistent naming

### ✅ Completion Criteria
- Components reused across pages
- No page-specific styling inside components
- Clean props interface

### 🚫 Do NOT
- Embed business logic in components
- Style components differently per page

---

# 📐 Milestone 4 — Layout & Navigation Unification

### 🎯 Goal
Enforce a **single global layout** across the app.

### 📦 Scope
- Centralize layout logic
- Ensure:
- Sidebar is global
- Top bar is shared
- Main content area is consistent
- Refactor pages to fit layout (not vice versa)

### Location
src/app/App.tsx


### ✅ Completion Criteria
- All pages use the same layout shell
- No layout duplication
- Navigation works consistently

### 🚫 Do NOT
- Create page-specific layouts
- Hack spacing per page

---

# 📄 Milestone 5 — Pages Refactor & Cleanup

### 🎯 Goal
Ensure pages are thin and clean.

### 📦 Scope
- Refactor files under:
src/app/pages/

- Pages should:
- Compose components
- Contain minimal logic
- Delegate UI to components

### ✅ Completion Criteria
- Pages are readable
- No duplicated UI logic
- Clear page responsibility

### 🚫 Do NOT
- Style directly inside pages
- Duplicate components

---

# 👥 Milestone 6 — Global State & Role-Based Logic

### 🎯 Goal
Centralize household, user, and role logic.

### 📦 Scope
- Implement or refactor context in:
src/app/context/

- Handle:
- Auth state
- Household data
- User roles

### Rules
- Roles affect visibility & actions only
- UI structure remains identical

### ✅ Completion Criteria
- Role logic centralized
- Conditional rendering works
- No role-based layout changes

---

# 🔌 Milestone 7 — Data Layer & API Readiness

### 🎯 Goal
Prepare UI for backend integration.

### 📦 Scope
- Create mock services in:
src/app/lib/

- Remove hardcoded data from components
- Define clear API contracts

### ✅ Completion Criteria
- UI data flows through services
- Backend can be plugged in without UI refactor

### 🚫 Do NOT
- Call APIs directly inside components
- Hardcode business data

---

# 🧪 Milestone 8 — UI States & Edge Cases

### 🎯 Goal
Ensure the UI is production-ready.

### 📦 Scope
- Add:
- Loading states
- Empty states
- Error states
- Use shared components only

### ✅ Completion Criteria
- No broken or blank states
- UI behaves gracefully under all conditions

---

# 🧼 Milestone 9 — Code Quality & Consistency Audit

### 🎯 Goal
Clean and stabilize the codebase.

### 📦 Scope
- Remove unused files
- Normalize naming
- Eliminate magic numbers
- Ensure folder responsibilities are respected

### ✅ Completion Criteria
- Codebase is clean and readable
- No duplication
- Clear ownership per folder

---

# 🔒 Milestone 10 — Final Validation & Freeze

### 🎯 Goal
Lock the UI for backend development.

### 📦 Scope
- Full walkthrough of the app
- Verify all pages are reachable
- Ensure UI matches design exactly

### ✅ Completion Criteria
- Design contract satisfied
- Ready for backend wiring
- No further UI refactors needed

---

## 🏁 Final Instruction

Do not move to the next milestone until the current one is **fully complete**.

If an issue is found late:
➡️ Fix it in the **earliest relevant milestone**, not with hacks.

---

This UI is a **system-level asset**, not a prototype.

Stability > cleverness  
Consistency > speed  
Design integrity > shortcuts
