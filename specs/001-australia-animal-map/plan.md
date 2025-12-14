# Implementation Plan: Interactive Australia Dangerous Animals Map

**Branch**: `001-australia-animal-map` | **Date**: 2025-12-14 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-australia-animal-map/spec.md`

## Summary

Build an interactive treasure hunt map of Australia for kids (ages 5-10) where tapping regions reveals dangerous animals with real photographs, fun facts, safety tips, and audio narration. Uses vanilla HTML/CSS/JavaScript with no build step, SVG for the interactive map, Web Speech API for text-to-speech, and localStorage for progress persistence. Hosted on GitHub Pages for zero-cost deployment.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript (ES6+) - no framework, no build step
**Primary Dependencies**: None - browser-native APIs only (Web Speech API, localStorage)
**Storage**: localStorage for discovery progress persistence
**Testing**: Manual browser testing (scope: 2 users - family only)
**Target Platform**: Modern browsers (Chrome, Safari, Firefox, Edge) on desktop, tablet, mobile
**Project Type**: Static web application (single project)
**Performance Goals**: First interaction <10 seconds, audio playback <1 second (easily met with static files)
**Constraints**: Must work offline after initial load; no backend required
**Scale/Scope**: 2 users (family), 8-12 animals, single-page application

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Player Experience First | ✅ PASS | Colorful map, immediate feedback on tap, audio narration, progress tracking - all focused on child engagement |
| II. Rapid Prototyping & Validation | ✅ PASS | Vanilla stack enables prototype in hours; no build step; can test immediately in browser |
| III. Modular Game Architecture | ✅ PASS | Data-driven design: animals.json separates content from code; SVG map separates visuals from logic |
| IV. Progressive Complexity | ✅ PASS | Simplest possible stack (no framework, no build, no backend); localStorage over cloud sync |
| V. Playable at All Times | ✅ PASS | Static files = always deployable; open index.html locally to play |

**All gates passed. No violations requiring justification.**

## Project Structure

### Documentation (this feature)

```text
specs/001-australia-animal-map/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (data schemas)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
index.html               # Single-page application entry point
style.css                # All styles (colorful, kid-friendly)
app.js                   # All interactivity (~200-300 lines)
data/
└── animals.json         # Animal data (names, facts, safety tips, regions)
images/
├── map-australia.svg    # Interactive SVG map with clickable regions
└── animals/
    ├── box-jellyfish.jpg
    ├── funnel-web-spider.jpg
    ├── eastern-brown-snake.jpg
    ├── saltwater-crocodile.jpg
    ├── blue-ringed-octopus.jpg
    ├── redback-spider.jpg
    ├── stonefish.jpg
    └── cassowary.jpg
```

**Structure Decision**: Flat static site structure. No src/ folder needed - this is a simple single-page app with ~4 core files. Images organized in subdirectory for clarity.

## Complexity Tracking

> **No violations to justify - all constitution principles satisfied with simplest approach.**

| Aspect | Decision | Simpler Alternative | Why This Is Already Simple |
|--------|----------|---------------------|---------------------------|
| No framework | Vanilla JS | N/A | Already the simplest option |
| No build step | Direct browser execution | N/A | Already the simplest option |
| No backend | Static files + localStorage | N/A | Already the simplest option |
