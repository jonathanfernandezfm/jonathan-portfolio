# Portfolio redesign
Replace the toy-like launcher with a professional, distinctive portfolio recruiters can scan. Scope: portfolio UI and supporting components only in feat/re-design; preserve career facts, projects, media, links, metadata and accessibility. No push.
- [x] R1 Design and implement a responsive profile, career, work and contact experience. Verify pnpm build and pnpm exec astro check.
- [x] R2 Validate rendered navigation, project details, mobile layout and keyboard access. Check git diff --check and record limitations.
No strict TDD configuration or test script found; use ordinary functional checks above. RDD off.
R1: pnpm build passed, pnpm exec astro check zero diagnostics. Offline install initially lacked metadata; local dependencies and cache restored build. Real project imagery anchors the profile instead of launcher chrome.
R2: Chromium 320/390/768/1024/1440 px, no overflow. Navigation, theme, keyboard carousel, dialogs, Escape and focus restoration passed. Build repeated and git diff --check passed. Other browsers untested. Roll back the redesign as a single commit.
Next: user review; no push.
