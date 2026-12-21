# Portfolio redesign
Replace the toy-like launcher with a professional, distinctive portfolio recruiters can scan. Scope: portfolio UI and supporting components only in feat/re-design; preserve career facts, projects, media, links, metadata and accessibility. No push.
- [x] R1 Design and implement a responsive profile, career, work and contact experience. Verify pnpm build and pnpm exec astro check.
- [x] R2 Validate rendered navigation, project details, mobile layout and keyboard access. Check git diff --check and record limitations.
No strict TDD configuration or test script found; use ordinary functional checks above. RDD off.
R1: pnpm build passed, pnpm exec astro check zero diagnostics. Offline install initially lacked metadata; local dependencies and cache restored build. Real project imagery anchors the profile instead of launcher chrome.
R2: Chromium 320/390/768/1024/1440 px, no overflow. Navigation, theme, keyboard carousel, dialogs, Escape and focus restoration passed. Build repeated and git diff --check passed. Other browsers untested. Roll back the redesign as a single commit.
## Second pass (base f36596b)
Make the selected work easier to assess and the identity more personal without sacrificing the restrained two-theme layout. Only edit the existing feat/re-design checkout. No push. Keep the existing facts, content, media and interactions. Ordinary checks as above; no configured TDD mode or test script.
- [x] R3 Refine identity, SVG icons, emphasis and work presentation. Show estimated scope for all 12 projects across cards, details and featured work, and link Avaworld to https://avalonian.world. Verify pnpm exec astro check, pnpm build and generated markup.
- [x] R4 Inspect responsive renderings and exercise keyboard, themes, project states, links, overflow and reduced motion in local Chromium. Check git diff --check.
Scope measures feature breadth, not headcount, duration or client budget. A site, an interactive tool and a multi-system product should read differently at a glance.
R3: pnpm exec astro check (zero diagnostics), pnpm build and git diff --check passed. Verified 27 size displays (12 cards, 12 details, 3 features) and both Avaworld destinations. The handwritten JFM mark echoes the existing signal art; icons and short, emphasized passages keep the split layout scannable.
R4: Independent build, Astro check and git diff --check passed. Offline Chromium verified both themes, keyboard navigation, carousel and disclosures, all 12 dialogs with Escape and focus restoration, reduced motion and accessible size labels. No overflow at 12 widths from 320 to 1440 px. Other browsers and live destinations untested. RDD off.
Rollback: revert the single second-pass commit after f36596b (R3 and R4 together) to restore the previous redesign.
Next: user review of estimates; no push.

## Featured project rotation (base cbf67db)
The manual showcase hides two projects until visitors act. Rotate the same three projects automatically, with restrained motion that matches the blue stage. Limit edits to the featured showcase and necessary icons on feat/re-design. No push. Ordinary verification as above (no configured strict TDD or test runner).
- [x] R5 Add a timed transition with progress, pause/resume and manual controls. Respect reduced motion, reading and keyboard interaction. Run pnpm exec astro check and pnpm build.
- [x] R6 Validate timing, controls, dialogs, motion preferences and stable mobile/desktop layout in local Chromium; run git diff --check.
R5: pnpm exec astro check (zero diagnostics), pnpm build and git diff --check passed. A single six-second progress ring drives timing and pauses; the slides share a fixed visual backdrop and reserved caption height.
R6: Independent offline Chromium recorded 1 to 2 to 3 to 1 at six-second intervals. Ring, hover, pause/resume, keyboard, dialogs, offscreen suspension, reduced motion and manual arrows passed. No overlapping or jumping controls at 320/390/896/1024/1440px. git diff --check passed. Background tabs and other browsers untested. RDD off.
Rollback: revert the carousel commit following cbf67db to restore manual-only navigation.
Next: user review; no push.
