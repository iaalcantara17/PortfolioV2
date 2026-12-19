# CLAUDE.md — Portfolio V2 project rules

This file is read automatically at the start of every session. Follow 
it in full, every session, without being reminded.

## What this project is

A personal portfolio site for Israel Alcantara. React + Vite, deployed 
to Vercel at israelalcantara.vercel.app. The structured hardening pass 
is complete, Phases 0 through 9, all on main:

- Phases 0 through 4: read-only audit, architecture refactor, the 
  restraint pass and content decisions, and accessibility/motion 
  safety. The restraint pass's keep/cut decisions for the effects that 
  stayed are under "Effects: keep/cut decisions" below.
- Phase 5 (performance and resilience): the main work in PR #10, and 
  the follow-up fixes in PR #11 (the contact email copies on click 
  instead of opening a mail app, and the Education hover floaters work 
  with trackpads).
- Phase 6 (SEO and search rankings): canonical URLs and 
  site.config.js's BASE_URL, robots.txt and sitemap.xml, heading 
  structure and section anchor fixes, Person and WebSite structured 
  data, permanent redirects for /index.html and /resume.pdf, resume PDF 
  metadata, and the Live Demo hover tooltip (PR #13).
- Phase 7 (infrastructure): PRs #25, #26 and #30 through #32. Security 
  headers, the static 404 page, the Content-Security-Policy (report-only, 
  then enforced), asset inlining turned off, and Vercel Web Analytics 
  with the resume download counter.
- Phase 8 (docs and tests): PR #29 (this file and the README brought 
  current) and PR #37 (the Playwright smoke tests).
- Phase 9 (final QA): production checked in Chrome, Firefox and WebKit, 
  light and dark, at desktop and phone sizes: scrolling both ways at 
  normal and fast speed, the Gallery reel by touch and mouse, every 
  link, the share previews, the resume counter and analytics. Its 
  fixes are PR #39. Lighthouse against production (13.5.0, median of 
  3 runs) against the Phase 0 baseline, Performance / Accessibility / 
  Best Practices / SEO: mobile 99 / 96 / 100 / 100, up from 63 / 92 / 
  100 / 100; desktop 100 / 96 / 100 / 100, up from 74 / 87 / 100 / 100. 
  The 4 Accessibility points left are the gold pills' contrast, open by 
  choice (under "Accessibility status").

## Changes since Phase 6

One line per merged PR. #17 and #18 were closed without merging.

- #14: noted Phase 6 as complete in this file.
- #15: wheel scrolling eased by Lenis (utils/pageScroll.js). Touch stays 
  native, and Lenis is off under reduced motion.
- #16: LinkdUp's capstone certificate, opened in the Lightbox from a 
  Certificate button in Projects.
- #19: the Gallery's stage and strip replaced by the looping film reel 
  (components/FilmReel.jsx).
- #20: the speed blur, the page blurring slightly while it scrolls fast 
  (utils/scrollBlur.js).
- #21: locked the film reel in this file.
- #22: removed the Life section, moved the Spotify widget from Hero to 
  About, and restored the period in the nav logo ("I.A.").
- #23: Open Graph and Twitter card tags, "MBA Candidate" in the title, 
  the I.A. favicon set, and the share image.
- #24: a skip link and a <main> landmark, the About quote author on 
  --color-muted, the film reel's frames named by their photo 
  descriptions, and a closer description of the friends photo.
- #25: three security headers in vercel.json, and a static 404 page.
- #26: a Content-Security-Policy in report-only mode, and the 404 page's 
  styles moved into 404.css.
- #27: the film reel's photo size can no longer go negative on very 
  small windows.
- #28: dependencies updated within their version ranges, no major 
  version crossed.
- #29: brought this file current through #28, and replaced Vite's 
  starter README with one for this project.
- #30: the Content-Security-Policy enforced instead of report-only, 
  with data: dropped from img-src.
- #31: asset inlining turned off (build.assetsInlineLimit: 0), so no 
  asset can end up as a data: URI.
- #32: Vercel Web Analytics for pageviews, and a resume download 
  counter in Upstash Redis, one count per Vercel environment.
- #33: photo originals stripped of their metadata, automatically by 
  both photo scripts from now on, and stored in Git LFS.
- #34: .env files and audit/ ignored, and a quiet tile (MissingImage) 
  shown where an image fails to load: the film reel, the Lightbox, the 
  hover previews and the Education logos.
- #35: the page inert behind the Lightbox and the mobile menu, so a 
  screen reader's virtual cursor stays in them (utils/inertOutside.js).
- #36: the section counter under the Lightbox's backdrop, a visible 
  cursor dot on the LinkdUp card, a print stylesheet (src/print.css), 
  the Gallery's alt text made permanent, a meta description that starts 
  with the role, and an "Updated" month in the Contact footer, set at 
  build time (buildDate in vite.config.js) along with its year.
- #37: Playwright smoke tests (e2e/, npm test) against a preview build, 
  in Chromium, Firefox and WebKit.
- #38: a dark theme, the system setting by default with a sun/moon 
  toggle in the nav to choose (public/theme.js, src/utils/theme.js), 
  the LinkdUp card and Download Resume inverting to light, and the 
  smoke tests run in both themes.
- #39: Phase 9's fixes. The nav's logo, theme toggle and menu button 
  given a 44px tap area (.hit-area in index.css), About's "notices" and 
  Education's date lines brought to 4.5:1 contrast, the smoke test's 
  rel check made to wait for the page to render, and this file closed 
  out.
- #40: lockfile-only bumps to browserslist, caniuse-lite and 
  electron-to-chromium. package.json unchanged.
- #41: the Lightbox ready as soon as it appears, even when its code 
  arrives late: focus on Close, the page inert and its keys working, 
  with focus returned to the opener after React's commit. A smoke test 
  holds the Lightbox's chunk back to check it.
- #42: the vercel CLI removed from devDependencies, and dev:vercel runs 
  it through npx (npx vercel dev). npm audit at 0 vulnerabilities, 
  down from 30, all of which came from the CLI.
- #43: dead code removed from utils/scrollBlur.js: the always-false 
  ON_TOUCH_SCREENS flag, and the export on five tuning constants that 
  nothing imported. The speed blur still runs on fine pointers only.
- #44: the README's smoke-test, public/, hooks/ and utils/ lists 
  brought current.
- #45: /api/spotify answers 405 (Allow: GET) to anything but GET, the 
  way the resume counter already rejected methods it doesn't take.
- #46: brought this file's change list current through #45.
- #47: the page cross-fades between themes (a 200ms view transition, 
  instant under reduced motion or without view transitions), the menu 
  toggle's bars morph into an X, intro copy for the Gallery and each 
  Education card (a blurb and its coursework; Education now grows to 
  fit on short desktop screens), and a "More on GitHub" link at the end 
  of Projects.
- #48: the final audit's fixes. The cursor dot grows over controls 
  mounted after load, Projects' and Contact's left columns keep their 
  gap when stacked below 1024px, Contact's ↗ arrows are on 
  --color-purple-deep (6.20:1), the project cards' body text and 
  Skills' title are on the type scale, Projects' repeated note and its 
  "3 / Projects I own" stat are gone, and dead code and stale comments 
  were removed.
- #49: the October 2026 redesign, its decisions recorded under 
  "Locked". The new section order, the side dots, Hero's Scroll cue and 
  "Built with craft." removed, the Hero's availability line with Email 
  me and Download resume, gold for what's ahead and purple for what's 
  done, the Skills and Experience number blocks dropped, LinkdUp's 
  Live Demo replaced by Screenshots (five real screens in a hover 
  preview and the Lightbox), "Alcantara" without the accent everywhere, 
  14 sourced quotes in About's rotation, and Contact's resume button 
  and About's camera chip removed.
- #50: the identity /api rewrite (/api/(.*) to /api/$1) removed from 
  vercel.json. Vercel routes /api/ to its functions on its own; the 
  Spotify widget and the resume counter were checked on the preview 
  first.
- #51: brought this file's change list current through #50.
- #52: nine car show photos added to the Gallery (car-* in the photo 
  pipeline), the Gallery's photos shuffled once when it mounts 
  (Fisher-Yates, in useState's initializer; nothing reorders them 
  after), and photoFocus in data/photos.js, a per-photo object-position 
  for the reel's square crop, set only for car-porsche-930 (50% 85%). 
  Every other photo is cropped from the middle, and the Lightbox shows 
  each one whole.
- #53: brought this file's change list current through #52.
- #54: the resume PDF replaced with the version that lists the MBA's 
  coursework, its empty Title and Author set again by an appended 
  update (the same way as 1c815bc). The Montclair card's course name is 
  "Global Economy", matching the resume and the Montclair catalog.
- #55: the Hero name in two fixed versions, split at 600px. Above it, 
  Israel / Alcan — / tara. as before, unchanged; at 600px and below, 
  "Israel" then "Alcantara." with no dash. Both are in the markup and 
  CSS shows one (.hero-name-wide, .hero-name-narrow in index.css); the 
  typewriter types the one on screen and fills the other in at once. 
  Experience's category tags get a color each: Tech stays purple, 
  Leadership is blue (--color-blue, .pill-blue) and Operations 
  terracotta (--color-rust, .pill-rust), each with its own dark-theme 
  text color. The Hero's availability line has a comma where its em 
  dash was.
- #65: a Case study button after Certificate on the LinkdUp card, 
  opening components/CaseStudyDialog.jsx: the approved case study and 
  a four-step diagram of the group vote. It's modeled on the Lightbox 
  (focus on Close and back to the button, Tab trapped, the page inert 
  and scroll-locked, Escape and the backdrop close), without 
  framer-motion, and mounted outside the tilted card (Projects.jsx). 
  Its styles are in index.css: full screen below 600px, a short fade 
  and rise, none under reduced motion. The panel carries 
  data-lenis-prevent, so the mouse wheel scrolls it while Lenis is 
  stopped, and one line in useScrollLock.js lets scroll keys through 
  inside [data-lenis-prevent], so the keyboard scrolls it too. 
  print.css's comment lists Case study with the buttons it hides, and 
  e2e/smoke.spec.js covers it. The dialog's text is approved copy and 
  stays verbatim. It opens only from its button, never from a click 
  on the card.
- #66: the case study's third paragraph updated with the team's 
  credits: each teammate's role, and Luis Duarte as project manager.

## Accessibility status

- In place: a skip link to <main> (App.jsx), focus trapped in the 
  Lightbox and the mobile menu with Escape to close, keyboard focus 
  rings, alt text on every photo, and reduced-motion gating for every 
  effect in the list below.
- In place: the page behind the Lightbox and the mobile menu is inert 
  while either is open (utils/inertOutside.js), so a screen reader's 
  virtual cursor can't reach it either.
- In place: tap areas at least 44px square on the nav's logo, theme 
  toggle and menu button (.hit-area in index.css), and on the Hero's 
  Email me and Download resume buttons. On phones every other control 
  measured at least 24px in Phase 9. (The 24px section dots were 
  removed in the Oct 2026 redesign.)
- Resolved in Phase 9 (#39): two contrast misses outside the gold 
  exception. About's "notices" was --color-purple, 3.37:1 on phones 
  (22px); it's --color-purple-deep now, 6.20:1 (8.06:1 dark). 
  Education's date lines were --color-faint, 4.32:1 on the card; 
  they're --color-muted now, 4.87:1 (6.14:1 dark).
- Open, by choice: gold pill text (Education's "In progress") stays 
  below AA contrast (the note on the accent tokens in index.css). It's 
  the only contrast failure left, in either theme. Gold elsewhere is a fill, outline or dot, never text: 
  the Hero's buttons are gold with dark text (9.24:1).

## Effects: keep/cut decisions

The restraint pass (PRs #5 and #6) cut the gold scroll progress bar and 
dead effect code. Every effect still in the code is kept as it is, with 
its reduced-motion gating unchanged:

- Custom cursor (Cursor.jsx): KEEP. Fine pointers only.
- 3D hover tilt (utils/tilt.js, on the Education and Projects cards): 
  KEEP. Off under reduced motion.
- Speed blur (utils/scrollBlur.js): KEEP. Fine pointers only, never 
  under reduced motion.
- Lenis smooth scrolling (utils/pageScroll.js): KEEP. Not created under 
  reduced motion.
- Section counter scramble (SectionCounter.jsx): KEEP. Skipped under 
  reduced motion.
- Pointer followers (utils/follower.js: the diploma and certificate 
  previews, LinkdUp's screens preview, the "In progress" label, the 
  Live Demo note): KEEP. They follow mouse pointers only; the Live Demo 
  note also shows on keyboard focus. The screens preview cycles its 
  images while the card is hovered, without the cross-fade under 
  reduced motion; Screenshots opens them in the Lightbox for touch and 
  the keyboard.
- Hero typewriter and scramble (Hero.jsx): KEEP. A plain fade under 
  reduced motion.
- Film reel glide (FilmReel.jsx): KEEP. Instant under reduced motion.
- Theme toggle morph (ThemeToggle.jsx, .theme-toggle in index.css): 
  KEEP. The sun and moon swap instantly under reduced motion.

## How things are built

- Head tags: index.html holds the <title> and the meta description. 
  siteSeo() in vite.config.js reads both from index.html and builds the 
  Open Graph and Twitter card tags from them, with absolute URLs from 
  BASE_URL in site.config.js. The share image's size and alt text are 
  SHARE_IMAGE in site.config.js.
- Share image and icons: scripts/make-head-images.py writes 
  public/og-image.png, public/favicon.ico and public/apple-touch-icon.png 
  with Pillow, from the DM Serif Display file in src/assets/fonts/, 
  Arial, and photos-src/portrait.jpg. Regenerate them with 
  `python scripts/make-head-images.py` from the repo root. The script 
  does not make public/favicon.svg: that file is the same monogram as 
  vector outlines, drawn once from the font file.
- Photo originals: photos-src/ holds the originals the two photo 
  scripts read. Both first strip each original's metadata in place 
  with scripts/strip_metadata.py: EXIF, XMP, IPTC, C2PA and anything 
  appended after the image go; the image data, the ICC profile and a 
  lone orientation tag stay, and a clean file isn't rewritten. The 
  originals are in Git LFS (.gitattributes); the versions from before 
  that, metadata included, are still in normal history, which was 
  kept as is. Each machine needs `git lfs install` once. Re-running 
  optimize-photos.py re-encodes every AVIF, and this Windows machine's 
  encoder output differs from the committed files, so commit only a 
  new photo's own variants and its manifest entry.
- 404 page: public/404.html and public/404.css are static files that 
  Vercel serves with a 404 status for any path that matches nothing 
  else. Vite copies them untouched, so 404.css carries its own copy of 
  7 token values from index.css (two font stacks and five colors), plus 
  the dark theme's values for those five colors. A change to any of 
  those tokens, in either theme, needs the same edit in 404.css by hand. 
  404.html loads public/theme.js, so it follows the same theme as the 
  site.
- Headers: vercel.json sets X-Content-Type-Options, Referrer-Policy and 
  Permissions-Policy on /(.*), plus an enforced Content-Security-Policy 
  on the same route, so it covers the 404 page and the resume PDF too. 
  Everything is 'self' or 'none': no inline scripts or styles, no data: 
  URIs, nothing from another origin. Vercel does not apply header rules 
  to redirect responses, so the /resume.pdf and /index.html redirects 
  carry none of these headers.
- CSP rollback: if the enforced policy breaks something in production, 
  revert its PR, or set the header key in vercel.json back to 
  Content-Security-Policy-Report-Only, which keeps the policy but only 
  reports what it would block.
- Hero portrait: since Vite 8.3 (PR #28), the portrait's 400w AVIF 
  ships as its own file in dist/assets/ instead of being inlined as a 
  base64 data: URI in index.html and the main bundle. Inlining is now 
  off for every asset (build.assetsInlineLimit: 0 in vite.config.js), 
  so the build has no data: URIs whatever a file's size, and the 
  portrait's preload link is no longer what keeps it a file.
- Analytics: <Analytics /> from @vercel/analytics, at the end of 
  App.jsx. Pageviews only (custom events are a paid feature). In a 
  build it loads /_vercel/insights/script.js and posts to 
  /_vercel/insights/view, both same-origin, so the CSP needs nothing 
  for it. Vercel's script counts a pageview only when the pathname 
  changes, so section jumps (#projects) and Back between them don't 
  count. It skips headless and webdriver browsers.
- Resume download counter: api/track-resume-download.js keeps one 
  Upstash Redis key per Vercel environment, 
  resume_downloads_total:<VERCEL_ENV> (:production, :preview, or 
  :development when VERCEL_ENV is unset), through KV_REST_API_URL and 
  KV_REST_API_TOKEN (the Upstash integration, one database for 
  Production and Preview). Preview clicks never touch production's 
  count. POST adds one, GET only reads. Both resume links (Nav, Hero) 
  POST to it on click through utils/trackResumeDownload.js, fire and 
  forget. Only clicks count: not middle-clicks, "Open in new 
  tab", the noscript link, or direct visits to the PDF or /resume.pdf. 
  The endpoint is public, so anyone can read the count or add to it.

- Contact details and calls to action: src/data/contact.js holds the 
  email address and the resume's path for the Hero, Nav and Contact 
  (index.html's no-JavaScript page and the e2e tests write them out by 
  hand). The Hero's Email me copies the address through 
  hooks/useCopyText.js, the same copy-on-click as Contact's row (#11), 
  and falls back to a mailto: link where the clipboard refuses.
- Hover previews: components/HoverPreview.jsx, placed by 
  utils/follower.js. A follower's shown state is its own (.is-shown), 
  and followPointer/hideFollower take a follower selector, so the 
  LinkdUp card holds two: the certificate's (on its button) and the 
  screens' (on the card's body), which cycles while hovered. The 
  screens are linkdup-screen-1 to -5 in the photo pipeline: create a 
  party, its invite code, a swipe card, the group vote and the locked 
  plan, captured from a five-person run on a local copy of LinkdUp 
  (C:\CS_491\linkdup_v2\demo-shots). Screen 5 is taller than the rest 
  (its screen scrolls), so the preview keeps one frame at the others' 
  shape (aspect-ratio on .linkdup-screens in index.css) and fits each 
  screen inside it whole, 
  on the app's own background (#0A0A0F). Every photo named linkdup- 
  stays out of the Gallery.

## Locked — do not change without explicit approval

- The design system: DM Serif Display, the layout grid, and the purple/
  gold palette values themselves. Gold's meaning is now fixed as a
  "forward-looking" marker — the availability line, target-role text,
  and the Hero CTA buttons. Anything already completed/credentialed
  (degree, cum laude, finished internship, etc.) uses purple instead.
  Don't reassign gold to a different meaning without approval.
- The About bio, the pull quote, and approved section headings.
  Paragraphs 1 and 4 of the bio were changed with Israel's approval in
  Dec 2026 and are locked as they now read, verbatim.
  Paragraph 1 is "I'm a CS grad from NJIT, an AWS intern alum, and an
  MBA student at Montclair State. But that's the resume talking. I care
  about the details, in my code and in how I dress and show up. It's
  always been that way."
  Paragraph 4 is "I'm still figuring a lot out, but I know who I am."
  Paragraphs 2 and 3 and the pull quote are unchanged.
- The quote rotation list in src/data/quotes.js, including the 14
  quotes added in the Oct 2026 redesign pass — verbatim, punctuation
  included. No new additions without going through the sourcing/
  approval process this list was built with.
- Section order: Hero → Experience → Projects → Skills → Education →
  About → Gallery → Contact. Gallery stays its own full section, never
  folded into About.
- The per-section number-in-header system (the number follows the
  header text, switches only once pixel-aligned). This replaced the
  old side-dot nav, which is gone — don't bring it back.
- The Gallery film reel: one looping black 35mm band (cream sprocket 
  holes) that is both viewer and thumbnails, pinned to the full 1344px 
  content width so its edges line up under "Through the lens." and 
  "FULL GALLERY". Uniform square photos with no size hierarchy (340px at 
  full width): the current photo in the middle, one dimmed neighbor each 
  side, and a half-cut end sliver at each end. No matte around any photo, 
  square corners throughout. The current photo is marked mainly by full 
  brightness against its dimmed neighbors, with a 3px --color-night-ring 
  ring as a secondary cue (the purple-ink value, #403B6E; the reel moved 
  from --color-purple-ink to the night tokens with the dark theme, so it 
  looks the same in both themes). The section counter handoff behavior.
- The "play once and persist" animation behavior — entrance animations 
  fire once per element on first view and then stay visible permanently. 
  No reverse-on-scroll-up, no re-triggering.
- The custom cursor and the speed-based scroll blur, kept exactly as-is.
- The surname spelling: "Alcantara" (no accent mark), everywhere on
  the site, including inside otherwise-locked text like the About bio.

If you believe something locked has a real problem, say so and explain 
why, but do not change it unilaterally.

## Standing rules
- **No commit message attribution.** Never add "Generated with Claude 
  Code," a Co-Authored-By trailer, or any similar watermark to any 
  commit message, on any branch, ever.
- **No new dependencies** without explicit justification and approval 
  first. Ask before adding anything to package.json.
- **No secrets in chat or in any output.** If a task needs credentials, 
  say where they should be added (e.g. .env.local, Vercel dashboard) — 
  never print or request actual key/token values.
- **Work on a branch.** Never commit or push directly to main. Changes 
  get reviewed on a Vercel preview deployment before merging.
- **Existing site copy is fine as is.** Don't rewrite existing text. 
  Quotes stay verbatim, punctuation included.
- **Voice rule for any new or changed text:** it must sound like Israel, 
  never like AI-generated copy. No filler, no "not just X, but Y" 
  constructions, no buzzwords, no generic motivational language. Show 
  new copy for approval before it ships — don't assume.
- **Refactor-first protocol**, for every non-trivial change:
  1. Read every file the change touches, and every file sharing its 
     pattern. Summarize the conventions found before writing anything.
  2. Propose where the change belongs and what it extends, before 
     building. Wait for approval on anything non-trivial.
  3. If restructuring existing code, do that as its own commit first, 
     with zero visual or behavioral change. Take screenshots at 390px, 
     1024px, and 1440px before and after, and confirm they match.
  4. Then add the actual feature/fix as a separate commit.
  5. Clean up dead code, unused imports, and unused dependencies that 
     the change made obsolete.
  6. Verify: lint and build pass with zero errors/warnings, and check 
     all affected sections at mobile/tablet/desktop widths, scrolling 
     both directions, including fast scrolling.
  7. Report: files changed, what was refactored vs. added, anything 
     that couldn't be cleanly resolved, anything needing a decision.
- **Master profile sync.** Experience, Projects and Education copy 
  follows Israel's master profile (LinkedIn, Handshake and the resumes 
  match it). Don't change those titles, company names, dates or numbers 
  without new master text from Israel. Experience keeps exactly 5 
  entries, one paragraph each, numbers as digits, no I or my. Projects 
  stays 3 cards with sentence descriptions and dates. Portfolio v2 is 
  not listed as a project.

## Every task, every session

- End by stating plainly what was and wasn't touched.
- Include a verification list of what was checked and how.
- Stop and report back. Do not proceed to unrelated work, even if it 
  seems like a logical next step, without being told to.
- **End every session with a push.** Israel works across two machines 
  and pulls the same branch on the other one. Before finishing a 
  session, push every local commit to origin on its branch, then state 
  explicitly which branch is push-ready and give its exact name. This 
  never overrides "Work on a branch": main is never pushed directly. 
  If local main is ahead of origin/main, say so instead of pushing it.

## Known risks

- Experience centers its content and already touches the nav line at 
  600px and below, same failure class as Hero. Not broken yet, but worth 
  a height sweep before it becomes the next surprise.
- The Gallery film reel has no room on a desktop-width window below 
  about 425px tall (at 420px its photo is 5px wide). Since PR #27 it 
  shows no photo there instead of logging errors. Fixing it would mean 
  letting the Gallery grow past one screen, which touches the locked 
  reel.
- Unresolved: the Firefox failures seen on #40 never reproduced (not 
  seen in 8 test runs), and Safari loads the Lightbox chunk late 
  (covered by the #41 test).

## Reference material

- audit/before/ contains the Phase 0 baseline: Lighthouse reports 
  (mobile + desktop) and 25 screenshots at 390/1024/1440px, captured 
  against the live site after the hotfix/live-bugs merge. Use this as 
  the comparison baseline for any before/after verification.
- audit/after/ holds later captures: Lighthouse reports against 
  production and a preview, the Phase 4 screenshots (with their own 
  README), and comparison screenshots.
- Neither folder is in git (audit/ has been ignored since #34). Both 
  are on the Windows machine. On a machine without them, take the 
  "before" screenshots from a fresh build of main.