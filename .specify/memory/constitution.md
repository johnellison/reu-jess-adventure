<!--
================================================================================
SYNC IMPACT REPORT
================================================================================
Version change: N/A → 1.0.0 (initial ratification)
Modified principles: N/A (new constitution)
Added sections:
  - Core Principles (5 principles)
  - Quality Gates section
  - Development Workflow section
  - Governance section
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md: ✅ compatible (Constitution Check section exists)
  - .specify/templates/spec-template.md: ✅ compatible (User Scenarios structure aligns)
  - .specify/templates/tasks-template.md: ✅ compatible (Phase structure supports rapid iteration)
Follow-up TODOs: None
================================================================================
-->

# Reu & Jess Adventure Constitution

## Core Principles

### I. Player Experience First

All development decisions MUST prioritize player enjoyment and engagement. Every feature,
mechanic, and interaction MUST be evaluated against the question: "Does this make the game
more fun and immersive for players?"

**Requirements**:
- Game mechanics MUST be intuitive and discoverable
- Story elements MUST be engaging and narratively coherent
- Feedback loops MUST be immediate and satisfying
- Player agency MUST be meaningful—choices should have visible consequences

**Rationale**: An interactive game succeeds or fails based on player experience. Technical
elegance without player enjoyment is failure; rough edges with great gameplay can succeed.

### II. Rapid Prototyping & Validation

Features MUST be prototyped quickly and validated with real feedback before heavy
investment. The goal is learning fast, not building perfectly on the first try.

**Requirements**:
- New mechanics MUST have a playable prototype within one development cycle
- Prototypes MUST be testable without requiring complete systems
- Failed experiments MUST be discarded quickly without attachment
- Successful prototypes MUST be refined iteratively based on feedback

**Rationale**: Interactive games require extensive playtesting to discover what's fun.
Spending weeks on untested features risks building elaborate systems nobody enjoys.

### III. Modular Game Architecture

Game systems MUST be built as independent, swappable modules. This enables rapid iteration
and prevents cascading failures when changing one system.

**Requirements**:
- Game state MUST be separable from rendering/presentation
- Story/narrative MUST be data-driven and editable without code changes
- Game mechanics MUST be independently testable
- Save/load systems MUST serialize complete game state

**Rationale**: Modular architecture allows changing the story without touching combat,
updating graphics without breaking game logic, and testing systems in isolation.

### IV. Progressive Complexity

Start simple. Add complexity only when validated by playtesting. Features MUST justify
their complexity with demonstrated player value.

**Requirements**:
- Initial implementation MUST be the simplest version that could work
- Additional complexity MUST be gated behind proven player demand
- Systems MUST remain understandable to a new contributor in under 30 minutes
- YAGNI (You Aren't Gonna Need It) MUST be the default assumption

**Rationale**: Game scope creep is the primary killer of indie projects. Constraints
breed creativity; complexity breeds bugs and burnout.

### V. Playable at All Times

The game MUST be runnable and playable after every significant change. Broken builds
block all progress and destroy iteration speed.

**Requirements**:
- Main branch MUST always produce a playable build
- Features MUST be developed behind feature flags if they risk breaking playability
- Integration MUST happen frequently—long-lived branches are forbidden
- Automated smoke tests MUST verify core game loop functionality

**Rationale**: A playable build enables daily playtesting, demo opportunities, and
maintains team morale. Broken builds compound into multi-day debugging sessions.

## Quality Gates

**Purpose**: Checkpoints that work items MUST pass before progression.

| Gate | Criteria | Applies To |
|------|----------|------------|
| Prototype Approval | Playable demo exists, initial feedback positive | New mechanics |
| Playtest Validation | 3+ playtest sessions with actionable feedback | Pre-refinement |
| Integration Ready | No breaking changes, feature-flagged if risky | Pre-merge |
| Release Candidate | Full playthrough possible, no blocking bugs | Pre-release |

## Development Workflow

**Iteration Cycle**:
1. **Idea** → Quick prototype (hours, not days)
2. **Prototype** → Internal playtest → Gather feedback
3. **Validated** → Refine implementation → External playtest
4. **Refined** → Polish and integrate → Release

**Branch Strategy**:
- `main`: Always playable, always deployable
- `feature/*`: Short-lived feature branches (max 3 days)
- `prototype/*`: Experimental branches for rapid testing (can be messy)

**Commit Standards**:
- Commits MUST describe what changed and why
- Commits MUST NOT break the build on main
- Large features MUST be broken into incremental, playable commits

## Governance

This constitution is the supreme authority for development decisions on Reu & Jess
Adventure. All contributions, code reviews, and architectural decisions MUST comply
with these principles.

**Amendment Process**:
1. Propose amendment with rationale
2. Document impact on existing systems
3. Obtain team consensus
4. Update constitution with version increment
5. Update dependent templates if affected

**Versioning Policy**:
- MAJOR: Principle removal or incompatible redefinition
- MINOR: New principle added or existing principle expanded
- PATCH: Clarification, wording improvement, typo fix

**Compliance Review**:
- All PRs MUST reference which principles they uphold
- Violations MUST be justified in Complexity Tracking section of plan.md
- Quarterly review of constitution relevance

**Version**: 1.0.0 | **Ratified**: 2025-12-14 | **Last Amended**: 2025-12-14
