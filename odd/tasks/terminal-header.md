# Terminal header
Preserve main's UI while bringing over only the studio artwork and navigation for more visual character. Local only.
- [x] H1 Use responsive decorative terminal texture behind the original hero and right-align studio navigation with colorful hover and focus states. Preserve readability and both themes.
Checks: ordinary mode per portfolio-studio task (no strict TDD or test runner); pnpm exec astro check, pnpm build, git diff --check.
Passed Astro check, build, diff check and independent static checks of assets, anchors and styles. Next: visual browser check.
- [x] H2 Replace the intro-only artwork with a large fixed viewport background per the clarified reference. Verify text contrast bounds in both themes and rerun checks.
H2: Astro check, build, diff and static contrast checks passed (at least 5:1 for checked text colors). Browser inspection pending.
