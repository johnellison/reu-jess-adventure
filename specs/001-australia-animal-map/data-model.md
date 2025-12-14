# Data Model: Interactive Australia Dangerous Animals Map

**Date**: 2025-12-14
**Branch**: `001-australia-animal-map`

## Overview

Simple JSON-based data model. No database - all data lives in static JSON files loaded at runtime. Progress stored in browser localStorage.

---

## Entity: Animal

Represents a dangerous Australian animal with all display content.

```typescript
interface Animal {
  id: string;              // Unique identifier (e.g., "box-jellyfish")
  name: string;            // Display name (e.g., "Box Jellyfish")
  regionId: string;        // Foreign key to Region
  image: string;           // Path to photo (e.g., "images/animals/box-jellyfish.jpg")
  facts: string[];         // 2-3 fun facts for kids
  safetyTip: string;       // What to do if encountered
  dangerLevel: string;     // Kid-friendly danger description (e.g., "Very Dangerous!")
}
```

**Validation Rules**:
- `id`: lowercase, hyphenated, unique across all animals
- `name`: Title case, max 30 characters
- `regionId`: Must match an existing Region.id
- `image`: Must be valid path to existing image file
- `facts`: Array of 2-3 strings, each max 100 characters, kid-friendly language
- `safetyTip`: Single string, max 150 characters, actionable advice
- `dangerLevel`: One of: "Dangerous!", "Very Dangerous!", "Super Dangerous!"

---

## Entity: Region

Represents a tappable area on the Australia map.

```typescript
interface Region {
  id: string;              // Unique identifier matching SVG path ID
  name: string;            // Display name (e.g., "Great Barrier Reef")
  description: string;     // Short description of the area
  color: string;           // Hex color for the region on map
  highlightColor: string;  // Hex color when region is tapped/hovered
}
```

**Validation Rules**:
- `id`: lowercase, hyphenated, must match corresponding `<path id="">` in SVG
- `name`: Title case, max 25 characters
- `description`: Max 80 characters
- `color`: Valid hex color (e.g., "#4CAF50")
- `highlightColor`: Valid hex color, should be brighter/lighter than `color`

---

## Entity: Progress

Represents a user's discovery progress, stored in localStorage.

```typescript
interface Progress {
  discoveredRegions: string[];  // Array of Region IDs that have been discovered
  lastVisit: string;            // ISO date string of last visit
}
```

**Storage Key**: `australia-animals-progress`

**Validation Rules**:
- `discoveredRegions`: Array of valid Region IDs, no duplicates
- `lastVisit`: Valid ISO 8601 date string

**State Transitions**:
```
[Empty] → First region tapped → [1 region discovered]
         ↓
[N regions discovered] → New region tapped → [N+1 regions discovered]
         ↓
[All regions discovered] → "You found them all!" celebration
```

---

## Data File: animals.json

Complete data file structure:

```json
{
  "regions": [
    {
      "id": "great-barrier-reef",
      "name": "Great Barrier Reef",
      "description": "A magical underwater world full of coral and fish",
      "color": "#00BCD4",
      "highlightColor": "#4DD0E1"
    }
  ],
  "animals": [
    {
      "id": "box-jellyfish",
      "name": "Box Jellyfish",
      "regionId": "great-barrier-reef",
      "image": "images/animals/box-jellyfish.jpg",
      "facts": [
        "Box jellyfish have 24 eyes but no brain!",
        "They can swim up to 4 miles per hour - faster than most people can walk!",
        "Their tentacles can be 3 metres long - as long as a car!"
      ],
      "safetyTip": "If you see a jellyfish on the beach, don't touch it! Tell a grown-up right away.",
      "dangerLevel": "Very Dangerous!"
    }
  ]
}
```

---

## localStorage Schema

**Key**: `australia-animals-progress`

**Value** (JSON string):
```json
{
  "discoveredRegions": ["great-barrier-reef", "outback"],
  "lastVisit": "2025-12-14T10:30:00Z"
}
```

**Operations**:
```javascript
// Read progress
const progress = JSON.parse(localStorage.getItem('australia-animals-progress')) || {
  discoveredRegions: [],
  lastVisit: null
};

// Save progress
localStorage.setItem('australia-animals-progress', JSON.stringify({
  discoveredRegions: [...progress.discoveredRegions, newRegionId],
  lastVisit: new Date().toISOString()
}));

// Check if region discovered
const isDiscovered = progress.discoveredRegions.includes(regionId);

// Get discovery count
const count = progress.discoveredRegions.length;
const total = animals.length;
const displayText = `${count} of ${total} found!`;
```

---

## Relationships

```
┌─────────────┐       ┌─────────────┐
│   Region    │       │   Animal    │
├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ regionId    │
│ name        │  1:1  │ id (PK)     │
│ description │       │ name        │
│ color       │       │ image       │
│ highlight   │       │ facts[]     │
└─────────────┘       │ safetyTip   │
                      │ dangerLevel │
                      └─────────────┘

┌─────────────┐
│  Progress   │
├─────────────┤
│ discovered  │───► Array of Region.id
│ lastVisit   │
└─────────────┘
(stored in localStorage)
```

**Cardinality**:
- Region → Animal: 1:1 (each region has exactly one animal)
- Progress → Region: 0:N (user can discover 0 to all regions)

---

## Sample Data (MVP - 8 Animals)

| Region | Animal | Danger Level |
|--------|--------|--------------|
| Great Barrier Reef | Box Jellyfish | Very Dangerous! |
| Tropical North | Stonefish | Super Dangerous! |
| Rainforest | Cassowary | Dangerous! |
| Crocodile Country | Saltwater Crocodile | Super Dangerous! |
| The Outback | Redback Spider | Dangerous! |
| Eastern Forests | Eastern Brown Snake | Very Dangerous! |
| Sydney Region | Funnel-web Spider | Very Dangerous! |
| Southern Coast | Blue-ringed Octopus | Super Dangerous! |
