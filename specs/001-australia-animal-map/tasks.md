# Tasks: Interactive Australia Dangerous Animals Map

**Input**: Design documents from `/specs/001-australia-animal-map/`
**Prerequisites**: plan.md, spec.md, data-model.md, research.md, quickstart.md, contracts/

**Tests**: No automated tests requested - manual browser testing only (family side project).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

This is a flat static site with no build step:
- `index.html` - main entry point
- `style.css` - all styles
- `app.js` - all JavaScript
- `data/animals.json` - animal/region data
- `images/` - SVG map and animal photos

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create project file structure and base files

- [x] T001 Create project directories: `data/` and `images/animals/` at repository root
- [x] T002 [P] Create base HTML structure in `index.html` with semantic elements (header, main, footer)
- [x] T003 [P] Create base CSS file `style.css` with CSS custom properties for colors and kid-friendly typography
- [x] T004 [P] Create base JavaScript file `app.js` with module structure and DOMContentLoaded listener

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core assets and data that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create or source Australia SVG map with 8 clickable region paths in `images/map-australia.svg` (each path needs unique id matching region ids from data-model.md)
- [x] T006 [P] Create complete `data/animals.json` with all 8 regions and 8 animals per data-model.md schema
- [x] T007 [P] Source and add 8 real animal photos to `images/animals/` (using Wikimedia Commons URLs for real photos)
- [x] T008 Implement `loadData()` function in `app.js` to fetch and parse `data/animals.json`
- [x] T009 Implement `loadProgress()` and `saveProgress()` functions in `app.js` for localStorage operations per data-model.md schema
- [x] T010 Embed SVG map inline in `index.html` and style base map appearance in `style.css`

**Checkpoint**: Foundation ready - open index.html shows Australia map, data loads, progress functions work

---

## Phase 3: User Story 1 - Discover Animals by Region (Priority: P1) 🎯 MVP

**Goal**: Child taps a region → sees animal card with photo, facts, and audio narration

**Independent Test**: Open index.html, tap any region, verify animal card appears with photo, name, 2-3 facts, and audio button plays narration

### Implementation for User Story 1

- [x] T011 [US1] Add click event listeners to all SVG region paths in `app.js`
- [x] T012 [US1] Implement `showAnimalCard(regionId)` function in `app.js` to display animal modal/overlay
- [x] T013 [US1] Create animal card HTML structure in `index.html` (hidden modal with photo, name, facts, close button)
- [x] T014 [US1] Style animal card modal in `style.css` (colorful, large text, centered overlay, 44x44pt touch targets)
- [x] T015 [US1] Implement `speakText(text)` function in `app.js` using Web Speech API (`speechSynthesis`)
- [x] T016 [US1] Add audio button to animal card and wire up click handler to speak animal name and facts
- [x] T017 [US1] Add region highlight effect on tap in `style.css` (change fill color briefly)
- [x] T018 [US1] Implement `closeAnimalCard()` function and wire to close button and overlay background click

**Checkpoint**: MVP complete - child can tap regions, see animals, hear facts. Test with kids!

---

## Phase 4: User Story 2 - Track Discovery Progress (Priority: P2)

**Goal**: Map shows discovered regions, progress counter displays, collection view shows found animals

**Independent Test**: Discover 3 animals, refresh page, verify discovered regions show indicators and collection shows 3 animals

### Implementation for User Story 2

- [x] T019 [US2] Implement `markRegionDiscovered(regionId)` function in `app.js` to add CSS class to SVG path
- [x] T020 [US2] Add discovered region styles in `style.css` (checkmark/star overlay or color change)
- [x] T021 [US2] Call `saveProgress()` when animal is discovered in `showAnimalCard()` function in `app.js`
- [x] T022 [US2] Create progress counter HTML element in `index.html` (e.g., "3 of 8 found!")
- [x] T023 [US2] Implement `updateProgressDisplay()` function in `app.js` to update counter text
- [x] T024 [US2] Create collection view HTML structure in `index.html` (grid of discovered animal thumbnails)
- [x] T025 [US2] Add collection button to header in `index.html` and implement `showCollection()` function in `app.js`
- [x] T026 [US2] Style collection view in `style.css` (grid layout, clickable thumbnails)
- [x] T027 [US2] Wire collection thumbnails to show animal card when tapped
- [x] T028 [US2] Implement `checkAllDiscovered()` function in `app.js` to show celebration when all 8 found
- [x] T029 [US2] On page load, restore discovered state by calling `loadProgress()` and marking regions in `app.js`

**Checkpoint**: Progress tracking complete - discovered animals persist across sessions, collection view works

---

## Phase 5: User Story 3 - Learn Animal Safety Tips (Priority: P3)

**Goal**: Each animal card shows a safety tip with audio option

**Independent Test**: View any animal card, see safety tip section, tap audio to hear tip read aloud

### Implementation for User Story 3

- [x] T030 [US3] Add safety tip section HTML to animal card modal in `index.html`
- [x] T031 [US3] Style safety tip section in `style.css` (distinct visual treatment, warning icon)
- [x] T032 [US3] Update `showAnimalCard()` in `app.js` to populate safety tip from animal data
- [x] T033 [US3] Add safety tip audio button and wire to `speakText()` with safety tip content in `app.js`

**Checkpoint**: Safety tips complete - all animal cards show safety information with audio option

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements, edge cases, and deployment

- [x] T034 [P] Add empty state message in `index.html` ("Tap a region to start your adventure!") when no animals discovered
- [x] T035 [P] Add audio error handling in `app.js` - show visual indicator if speechSynthesis fails
- [x] T036 [P] Add responsive styles in `style.css` for portrait orientation and small screens
- [x] T037 [P] Ensure all touch targets are minimum 44x44 points in `style.css`
- [ ] T038 Test in Chrome, Safari, Firefox, Edge - document any browser-specific issues
- [ ] T039 Test on mobile device (phone/tablet) - verify touch interactions work
- [ ] T040 Enable GitHub Pages in repository settings and verify deployment
- [ ] T041 Run through quickstart.md test checklist and verify all items pass

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1 (P1) must complete before US2 and US3 (they build on the animal card)
  - US2 and US3 could technically run in parallel but share the animal card
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Depends on US1 (needs animal card modal to exist)
- **User Story 3 (P3)**: Depends on US1 (adds to animal card modal)

### Within Each Phase

- Tasks marked [P] can run in parallel (different files)
- Tasks without [P] should run sequentially within the phase

### Parallel Opportunities

- **Phase 1**: T002, T003, T004 can all run in parallel (different files)
- **Phase 2**: T006, T007 can run in parallel (data file and images)
- **Phase 6**: T034, T035, T036, T037 can all run in parallel (different concerns)

---

## Parallel Example: Phase 1 Setup

```bash
# Launch all base file creation together:
Task T002: "Create base HTML structure in index.html"
Task T003: "Create base CSS file style.css"
Task T004: "Create base JavaScript file app.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (~15 min)
2. Complete Phase 2: Foundational (~1-2 hours, mostly sourcing assets)
3. Complete Phase 3: User Story 1 (~1-2 hours)
4. **STOP and VALIDATE**: Test with your kids! Can they tap and discover animals?
5. Deploy to GitHub Pages if MVP works

### Incremental Delivery

1. Setup + Foundational → Base app loads with map
2. **+ User Story 1** → Kids can discover animals (MVP!)
3. **+ User Story 2** → Progress saves, collection view works
4. **+ User Story 3** → Safety tips educate kids
5. **+ Polish** → Works great on all devices

### Time Estimate

| Phase | Estimated Time |
|-------|----------------|
| Phase 1: Setup | 15-30 minutes |
| Phase 2: Foundational | 1-2 hours (asset sourcing is the longest part) |
| Phase 3: User Story 1 (MVP) | 1-2 hours |
| Phase 4: User Story 2 | 1-2 hours |
| Phase 5: User Story 3 | 30 minutes |
| Phase 6: Polish | 1 hour |
| **Total** | **5-8 hours** |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently testable after its phase completes
- Commit after each task or phase completion
- Test with your kids after each user story - they're the real QA team!
- Asset sourcing (SVG map, animal photos) is the longest part - start early
