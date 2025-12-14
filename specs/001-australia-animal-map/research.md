# Research: Interactive Australia Dangerous Animals Map

**Date**: 2025-12-14
**Branch**: `001-australia-animal-map`

## Executive Summary

All technology decisions resolved. Stack is intentionally minimal: vanilla HTML/CSS/JS with browser-native APIs. No external dependencies, no build step, no backend. This enables rapid development and zero-cost hosting.

---

## Decision 1: Frontend Framework

**Decision**: Vanilla HTML/CSS/JavaScript (no framework)

**Rationale**:
- Project scope is a single-page app with ~8-12 interactive elements
- No complex state management needed (just track discovered animals)
- No routing required (single view with modal overlays)
- Build step adds friction for a side project
- Can test by opening `index.html` directly in browser

**Alternatives Considered**:
| Option | Pros | Cons | Rejected Because |
|--------|------|------|------------------|
| React | Component model, large ecosystem | Requires build step, npm, bundler | Overkill for ~300 lines of JS |
| Vue | Simpler than React, good DX | Still requires build for SFC | Unnecessary complexity |
| Svelte | Minimal runtime, compiles away | Requires build step | Build step friction |
| Alpine.js | Lightweight, no build | Another dependency to learn | Vanilla is simpler |

---

## Decision 2: Interactive Map Implementation

**Decision**: SVG with inline `<path>` elements for each region

**Rationale**:
- SVG scales perfectly on any screen size (responsive by default)
- Each region is a DOM element → native click handlers work
- Can style regions with CSS (hover states, discovered indicators)
- Free Australia SVG maps available from Wikimedia Commons
- No external mapping library needed

**Alternatives Considered**:
| Option | Pros | Cons | Rejected Because |
|--------|------|------|------------------|
| Image map (`<map>`) | Simple HTML | Doesn't scale, no styling, outdated | Poor mobile experience |
| Canvas | Full control | Must manually implement hit detection | More code, accessibility issues |
| Leaflet/MapLibre | Real maps, pan/zoom | Heavy dependency, geographic accuracy unnecessary | Overkill - we want illustration, not GIS |
| D3.js | Powerful SVG manipulation | Learning curve, large library | Vanilla SVG is sufficient |

**SVG Source**: [Wikimedia Commons - Australia Blank Map](https://commons.wikimedia.org/wiki/File:Australia_location_map.svg) or similar, modified to define 8 tappable regions.

---

## Decision 3: Text-to-Speech Implementation

**Decision**: Web Speech API (`speechSynthesis`)

**Rationale**:
- Built into all modern browsers (Chrome, Safari, Firefox, Edge)
- Zero cost - no API keys or external services
- Works offline after page load
- Simple API: `speechSynthesis.speak(new SpeechSynthesisUtterance(text))`
- Architected for future swap to pre-recorded audio files

**Alternatives Considered**:
| Option | Pros | Cons | Rejected Because |
|--------|------|------|------------------|
| Pre-recorded audio | Professional quality, consistent | Requires voice talent, re-record for changes | MVP scope - use TTS now, upgrade later |
| Google Cloud TTS | High quality voices | Costs money, requires API key, backend | Side project - avoid costs and complexity |
| Amazon Polly | Good voices | Same issues as Google | Same reasons |
| ElevenLabs | Best quality | Expensive, API integration | Overkill for family project |

**Implementation Notes**:
- Use `speechSynthesis.getVoices()` to find a child-friendly voice
- Prefer voices with "en-AU" locale for Australian pronunciation
- Fallback to any English voice if Australian not available
- Structure code so audio source is swappable (TTS → audio files)

---

## Decision 4: Progress Persistence

**Decision**: localStorage

**Rationale**:
- Built into all browsers, zero dependencies
- Persists across browser sessions
- Simple key-value API: `localStorage.setItem('discovered', JSON.stringify([...]))`
- No backend, no database, no user accounts needed
- Scope: 2 users on same device is acceptable

**Alternatives Considered**:
| Option | Pros | Cons | Rejected Because |
|--------|------|------|------------------|
| sessionStorage | Built-in | Clears when tab closes | Spec requires cross-session persistence |
| IndexedDB | More storage, structured | Complex API | Overkill for storing ~12 booleans |
| Cloud database | Cross-device sync | Requires backend, auth, costs | Scope explicitly excludes cross-device |
| Cookies | Built-in | Size limits, sent with requests | localStorage is simpler |

**Storage Schema**:
```javascript
// Key: 'australia-animals-progress'
// Value: JSON array of discovered region IDs
["great-barrier-reef", "outback", "sydney-region"]
```

---

## Decision 5: Hosting

**Decision**: GitHub Pages

**Rationale**:
- Free forever for public repos
- Deploys automatically on git push
- Custom domain support (optional)
- HTTPS included
- Perfect for static sites

**Alternatives Considered**:
| Option | Pros | Cons | Rejected Because |
|--------|------|------|------------------|
| Netlify | Great DX, instant deploys | Another account to manage | GitHub Pages is sufficient |
| Vercel | Fast, good DX | Another account | Same |
| Cloudflare Pages | Fast CDN | Another account | Same |
| Self-hosted | Full control | Costs money, maintenance | Unnecessary for family project |

**Deployment**:
1. Enable GitHub Pages in repo settings
2. Set source to `main` branch, root folder
3. Push changes → site updates automatically
4. Access at `https://johnellison.github.io/reu-jess-adventure/`

---

## Decision 6: Animal Image Sourcing

**Decision**: Wikimedia Commons (Creative Commons licensed images)

**Rationale**:
- Free to use with attribution
- High-quality real photographs available
- No copyright concerns for personal project
- Can download and include directly in repo

**Image Requirements**:
- Real photographs (not illustrations) - per spec
- Clear, well-lit images showing the animal
- Appropriate for children (not gory or disturbing)
- Landscape or square orientation preferred

**Target Animals** (8 for MVP):
1. Box Jellyfish - Great Barrier Reef region
2. Funnel-web Spider - Sydney/NSW region
3. Eastern Brown Snake - Eastern Australia region
4. Saltwater Crocodile - Northern Territory region
5. Blue-ringed Octopus - Southern coast region
6. Redback Spider - Outback/Central region
7. Stonefish - Tropical North region
8. Cassowary - Queensland rainforest region

---

## Decision 7: Map Regions

**Decision**: 8 custom-defined regions (not political boundaries)

**Rationale**:
- Political state boundaries don't align with animal habitats
- Custom regions allow grouping by ecosystem/habitat type
- Simpler for kids to understand ("the reef" vs "Queensland")
- 8 regions = 8 animals = manageable scope

**Proposed Regions**:
| Region ID | Display Name | Animal | Habitat Type |
|-----------|--------------|--------|--------------|
| `great-barrier-reef` | Great Barrier Reef | Box Jellyfish | Marine/coral |
| `tropical-north` | Tropical North | Stonefish | Coastal tropical |
| `rainforest` | Rainforest | Cassowary | Dense forest |
| `northern-territory` | Crocodile Country | Saltwater Crocodile | Rivers/wetlands |
| `outback` | The Outback | Redback Spider | Desert/arid |
| `eastern-forests` | Eastern Forests | Eastern Brown Snake | Woodland |
| `sydney-region` | Sydney Region | Funnel-web Spider | Urban/suburban |
| `southern-coast` | Southern Coast | Blue-ringed Octopus | Rocky shores |

---

## Open Questions (None)

All technical decisions resolved. Ready for Phase 1 design artifacts.
