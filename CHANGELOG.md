# Changelog

All notable changes are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Changed
- Positioning: free-first, not free-only. Paid APIs are an explicit opt-in
  behind `HYDRA_STRICT_ZERO_COST=false`, with an exact model pin or `hydra-paid`,
  and never an automatic fallback.
- Brand refresh: one-hub mark, social preview, project website and refreshed
  PWA icons from the same brand kit.
- Discoverability: repository description, topics and README keywords.

### Added
- Language switch: English by default, Polish optional.
- Command center with live host snapshot, queue, usage and latency.
- Android client: single-line composer, streaming replies, voice mode.
- Project website under `docs/`, served by GitHub Pages.

### Fixed
- Project website: mobile stylesheet parsing, stray encoding characters in the
  FAQ toggle, and the mobile hero now leads with the headline and install CTA.
- PWA: installable PNG icons (including maskable and Apple touch icons) and an
  offline cache that works with versioned `?v=` assets.
- Security headers now also cover static UI locations in both nginx configs;
  inline `style` attributes were moved into stylesheets so the strict CSP holds.
- Android client: English UI strings that were assembled from fragments now
  translate as whole sentences instead of falling back to Polish.
- Host snapshot endpoint missing on older host builds, which made the command
  center show "Offline".

## [0.1.12] - 2026-12-09

### Added
- Android client release with pairing, chat, tasks and settings.
- English and Polish interface.

## [0.1.0] - 2026-11

### Added
- Initial zero-cost gateway: policy engine, routing, failover, quota ledger.
- FastAPI backend, PostgreSQL schema, nginx front end.
- Static admin dashboard.
- Android/Termux host scripts.
- Installable PWA assistant.
