# Changelog

All notable project changes are documented here.

## [Unreleased] — 2026-12-05

### Added
- Four original Spanish character-coloring books for ages 3–5, 6–8, 9–12, and teens/adults.
- Forty-eight original character scenes across the four collections.
- Public URL checks and PDF/UA-1 QA coverage for the four additional book pages and downloads.

### Fixed
- PDF text validation now normalizes whitespace and line breaks when checking long cover titles, welcome headings, and back-page text. This prevents legitimate line wrapping from causing false validation failures while preserving page-location checks.

### Release status
- PR #15 is merged into `main` (merge commit `97eae883e931e063c46b83b6c56068c3978083d9`).
- The first post-merge validation and GitHub Pages runs failed on the wrapped cover-title check. The new validation fix must pass CI, PDF/UA-1, build, and public HTTP checks before this release is considered published.
