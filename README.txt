SKY BLOOM / NANDISHA MAHARJAN
Portfolio PWA and owner content studio | Version 1.0 | December 5, 2026
====================================================================

1. QUICK START — WINDOWS
------------------------
Extract this ZIP into a folder you choose, for example:
  C:\Users\<your-user>\Documents\nandisha-portfolio
The folder is not already on your computer. It was created in a temporary
ChatGPT workspace, then packaged. No remote deployment has been made.

For a visual review without any installation, open preview\index.html.
The static preview has light/dark mode, project details, navigation and a
linked printable resume. It does not include a working owner dashboard,
service worker or backend. Keep preview/index.html and resume.html together.

For the real site, install Node.js 20 or newer from https://nodejs.org/.
Double-click Start-Windows.cmd, or open PowerShell in the extracted folder:
  node --version
  npm start
Open in your own browser:
  http://localhost:3000/            Public portfolio
  http://localhost:3000/resume      Printable resume
  http://localhost:3000/dashboard   Owner login / dashboard
Leave terminal running while reviewing. Ctrl+C stops the server.
No npm dependencies are required for this baseline. The site runs using Node
built-ins, ordinary HTML, CSS and JavaScript. Do not double-click files in
public/ expecting a complete website; use the server or preview folder.
If port 3000 is busy, set $env:PORT='3001' before npm start.
On macOS/Linux: cd to the folder and run npm start.

2. OWNER DASHBOARD SETUP
------------------------
Copy .env.example to .env, edit it locally, and set ADMIN_PASSWORD to a
unique strong password (12+ characters). Do not send your password in chat,
commit it to source control, or reuse a Replit account password. For local
HTTP use SECURE_COOKIE=false; behind trusted HTTPS use SECURE_COOKIE=true.
The editor is disabled until a valid password is configured. Restart Node.
Open /dashboard and sign in. The login and API use an HttpOnly, SameSite=Strict
session cookie, random session/CSRF tokens, eight-hour expiry, and a per-IP
failed-login limit. The app checks same-origin POST requests. Data is validated,
HTML escaped, and written atomically. Authentication is single-owner and
sessions are in memory: restarting the server signs you out. Do not deploy
this as a multi-user or high-risk service without a security review, HTTPS,
shared session storage and stronger operational rate limits. The server binds
0.0.0.0 for Replit compatibility; avoid exposing the local dev port to the
public internet. The dashboard cannot access your Replit account credentials.

Content editor tabs: Profile, Projects, Skills, Experience, Education,
Leadership. Edit individual fields, add/remove records, move records up,
import/export JSON, discard a draft or Publish changes. Publishing saves the
JSON file and re-renders the public portfolio and printable resume from it.
The frame controls show the published website at 390px, 768px or full width.
The published preview is not a preview of unpublished drafts. Export draft
JSON before making major edits. Export a separate backup of the published
content before deployment. Rebuild offline preview after changing content:
  node scripts/export-preview.mjs

3. DESIGN & USER PSYCHOLOGY
--------------------------
Objective: give recruiters a clear, honest explanation of Nandisha's work
and background, with an emphasis on software development, relational data
and financial services. An immediate identity and professional headline
answer who she is and what she does. The primary action opens project work;
the secondary action opens a printable resume. A compact identity panel
reinforces education, GPA and counts derived from the resume. Section numbers,
repeated card layouts, consistent alignment and short paragraphs reduce
scanning effort. This follows established visual hierarchy and grouping
principles rather than assuming particular colors produce universal emotions.
The project details are expandable, so readers can scan first and examine
contributions later. Concrete actions replace buzzwords and unsupported
metrics. No testimonials, fake GitHub statistics, stock headshots, fabricated
interfaces, or invented product screenshots are included.

Inspiration: https://www.builtbyprince.com/ — reviewed public page structure:
identity/hero, selected work, case-study details, experience and skill groups.
No color scheme, code, photography, copy or achievements were copied. This
portfolio uses the supplied Sky Bloom brand rather than the reference's style.

Color system (HEX):
  Token                 Light         Dark
  Background            #F7FBFF       #101729
  Surface               #E3F0FF       #1C2B47
  Primary               #4C6FFF       #91A5FF
  Accent                #FF4FA3       #FF86C1
  Text                  #1A2340       #F1F5FF
  Muted text            #52617D       #B2BFD9
  Text links            #354ED1       #A8B8FF
  Solid CTA             #354ED1       #A8B8FF
  CTA foreground        #FFFFFF       #15203E
  Border                #CDDBED       #344766
  Pink text             #A32465       #FFC2E2
Dark is a semantic inversion, not a mathematical RGB negative. The base
palette stays recognizable. Primary and accent are used for brand details;
contrast-adjusted versions handle normal-sized text and solid buttons. Glass
cards are largely opaque so readability survives background gradients. The
interface uses system fonts (Segoe UI on Windows), 15-17px copy, responsive
headlines, 44px core controls, focus rings, semantic headings and native
expandable elements. No font files are distributed. Reduced motion is respected.

Responsive design: use content-driven breakpoints at 980, 760 and 420px,
not fixed device brand assumptions. Desktop: 1160px maximum container, hero
split and two-column project grid. Tablet: compact header; mobile: one-column
hero/projects, collapsible navigation, larger targets. 320px narrow devices
are supported by wrapping. The dashboard also includes frame controls.
No device mockup image is used; the portfolio itself adapts to the device.

4. CONTENT AUDIT & VERIFICATION
------------------------------
Source: Nandisha Maharjan - Resume.pdf (1 page). Read the entire PDF via text
extraction and visual inspection. The original file is not in public/ and is
not copied into this archive. Phone number deliberately omitted from the web
and printable resume; contact email and professional links retained from the
supplied resume. Confirm the owner's consent before making those public.

Source-to-page mapping:
  Profile/objective -> hero, about, contact. Summer 2026 internship target
  was past at build date, so it was replaced with an evergreen interest
  statement, not an assertion of present job availability. Confirm next target.
  Education -> four cards and printable resume. UTA Aug 2024-Dec 2026, GPA
  3.55; Dallas College Jan 2023-May 2024, 3.72; NAU Jan-Dec 2022, 3.76;
  Golden Gate Jan 2018-Feb 2021, 3.52. NAU is prior study, not claimed as a
  completed second BS. UTA expected completion needs confirmation after Dec.
  Projects -> all four. TeachTrack and To-do are explicitly in progress.
  Physicians Database System and Checkers are dated 2024; no claim of
  production usage, measured impact or security certification. TeachTrack
  has a 5-member team per resume. Project detail describes actual work:
  PostgreSQL schema/migrations/seeding, normalized MySQL tables and keys,
  SQL CRUD/reporting, web checkers auth/statistics design and task management.
  Technical/business skills -> original languages, web, databases, tools and
  business plus technologies explicitly listed in projects. No proficiency
  percentages or unsubstantiated years of experience.
  Experience -> Pathogen & Microbiome Institute, Globe Saving and Credit
  Cooperative, Sodexo and NAU High Conference Center; all four roles retained.
  Leadership -> basketball captain, Green House captain, Eco Club, private
  tutor and online clothing business; all five retained. No invented awards.
  Contact -> Hurst, TX, email, GitHub and LinkedIn. Source URLs preserved.
  Replit URL -> blank until owner provides a public link.

First-person descriptions are editorial paraphrases, not newly verified facts.
Project repository/demo URLs are deliberately blank until approved. Project
IDs are internal identifiers, not external repository slugs. Verify dates,
current project statuses, education completion, links and public contact
permission with Nandisha before sharing. The profile identity panel's UTA
class label and portfolio year are editorial template labels; update
src/render.mjs if academic status changes. The data editor controls the
content records, not all design or fixed section headings.

5. FILE STRUCTURE
-----------------
  README.txt                     This build guide
  Start-Windows.cmd              Windows start shortcut
  .env.example                   Environment variable template, no credentials
  .replit                        Node run / port configuration
  .gitignore                     Excludes secrets and optional build assets
  package.json                   Start/test/enhancement scripts
  data/portfolio.json            Source of truth: editable content
  src/render.mjs                 Server-rendered HTML templates, escaping/icons
  src/schema.mjs                 Section fields and server validation
  src/icons.json                 Existing Font Awesome icon outlines
  src/motion-enhance.js          Optional Motion animation module
  server/index.mjs               HTTP server, auth, API, persistence
  public/style.css               Design tokens, responsive grid, print CSS
  public/theme.js                Initial theme, prevents flash
  public/app.js                  Menu, theme, project motion, PWA install
  public/dashboard.js            Structured content editor
  public/manifest.webmanifest    PWA identity / app icons
  public/sw.js                   Offline caching (public pages only)
  public/offline.html            Offline fallback
  public/assets/                 Human-designed icon in SVG and PNG formats
  scripts/enhance.mjs            Optional npm enhancement build
  scripts/export-preview.mjs     Regenerate standalone preview
  scripts/smoke.test.mjs         Node HTTP and content tests
  docs/FONT-AWESOME-LICENSE.txt   Third-party attribution and license
  docs/TEST-REPORT.txt           Test results and limitations
  preview/index.html             Static visual preview
  preview/resume.html            Static printable resume

6. DATA MODEL
-------------
Portfolio = { profile: Profile, projects: Project[], skills: SkillGroup[],
              experience: Experience[], education: Education[],
              leadership: Leadership[] }
Profile = {name, role, headline, intro, location, email, github, linkedin,
           focus, about, objective, replit}
Project = {id, title, category, status, period, icon, summary, role,
           details: string[], stack: string[], url}
SkillGroup = {title, icon, items: string[]}
Experience = {title, organization, period, icon, description, tags: string[]}
Education = {school, degree, period, gpa, note}
Leadership = {title, organization, icon, description}
Unspecified fields are strings. URL fields allow HTTP(S) only, or empty.
The schema rejects malformed arrays, unknown icon values, and invalid URLs.
The server does not serve data/ directly; HTML contains published information.
Flow: JSON -> validation -> server templates -> public HTML.
Owner: authenticated browser -> GET /api/content -> local draft -> POST
/api/content with CSRF token -> validation -> atomic JSON write -> refreshed
HTML. Backups use JSON. A real database can replace the file later while
retaining the same schema. Set DATA_FILE to a writable persistent path for a
single-server installation. File locking across multiple server instances is
not implemented. Keep the dashboard single-instance until database migration.

7. OPTIONAL MOTION AND ICONSCOUT
--------------------------------
The build environment could not resolve registry.npmjs.org, and external asset
retrieval failed. Baseline uses browser Web Animations / CSS, and real Font
Awesome 4.7 icon outlines (Dave Gandy) from the installed open-source asset
set. The icon outlines were converted to SVG, and the existing code icon was
rasterized into standard PWA icon sizes on a Sky Bloom background. These are
not AI-generated illustrations. License: https://fontawesome.com/v4/license/.
No photos, illustrations, generated graphics or third-party tracking scripts.
The Motion package is the modern JavaScript version of the animation library
formerly known as Framer Motion; it fits the plain HTML/JS architecture without
requiring a React rewrite. The optional enhancement code is included, not
claimed to be installed or verified. On an internet-connected machine:
  npm install
  npm run enhance
  npm start
This installs the optional motion, esbuild and @iconscout/unicons packages,
bundles Motion locally and copies available IconScout SVGs. Server-rendered
icons switch to Unicons when a matching file exists; otherwise they retain
the Font Awesome fallback. The motion bundle is loaded when it exists and
supersedes the baseline scroll-reveal animation. Check the npm output; some
optional icon names may be absent and will fall back safely. Review third-
party licenses before redistribution. No external font or CDN is required.
No dependency lock was included because the offline environment could not
resolve optional packages; generate package-lock.json on the connected machine
and keep it under version control after confirming the installed versions.

8. PWA, SEO & ACCESSIBILITY
---------------------------
Manifest defines standalone display, name, scope, 192/512 PNG icons and theme.
Service worker pre-caches public HTML, CSS, JS and icons on first successful
load. Network-first for / and /resume, cache-first for static assets. Owner
routes and API are excluded from the service worker's cache. A previously
cached public page can be available offline. Version the cache name in sw.js
when releasing changes to static assets. Offline content may be stale until
reconnected. PWA installation depends on the browser and secure context;
localhost is a development secure context. For public deployment use HTTPS.
Browser install control appears only if supported; use browser menu or
Add to Home Screen on supported devices. Real browser install/offline and
Lighthouse audits remain to be tested on your machine.
SEO: server-rendered content, descriptive title/description, Open Graph,
Person/ProfilePage JSON-LD, semantic HTML, crawlable links, robots disallow
owner/API routes, project headings, naturally relevant keywords. No fake
keyword stuffing or SEO ranking guarantee. After deployment add canonical URL,
sitemap and social preview image only if an approved real asset is available.
Privacy: no analytics/cookies except auth/session, theme local storage and
public offline cache. No phone number. No third-party login or account scraping.

9. REPLIT & DEPLOYMENT
----------------------
Replit account authentication and private data sync are NOT implemented.
Do not provide your Replit password, session cookies or API key in the dashboard.
The dashboard can store a public Replit project URL and render it as a link.
It can also request public GitHub repository metadata using the server API
when outbound internet is available; results are for inspection only, and
are not automatically published or taken as verified accomplishments.
GitHub API response was not tested against the live API in the offline build.
For Replit, create/import a Node project using these files, set ADMIN_PASSWORD
and SECURE_COOKIE=true in Replit Secrets for HTTPS, choose a server deployment
(not static) and run npm start. Set the same secrets for production if required.
Replit deployment filesystems may be ephemeral; local JSON changes can be lost
on redeployment or restart. For reliable live publishing, migrate persistence
to a managed database or supported persistent storage. Use Replit's current
supported authentication and data interfaces if account integration is later
required; design an OAuth/consent flow only after verifying API capability.
Do not deploy with an unreviewed environment or claim a native Replit login.

10. RESEARCH REFERENCES
-----------------------
- BuiltByPrince, information architecture: https://www.builtbyprince.com/
- Nielsen Norman Group, visual hierarchy:
  https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
  https://www.nngroup.com/articles/good-visual-design/
- WCAG 2.2 and contrast: https://www.w3.org/TR/WCAG22/
  https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum
- Responsive layout: https://web.dev/articles/responsive-web-design-basics
- PWA installation and offline behavior:
  https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
  https://web.dev/articles/pwa-checklist
- Motion: https://motion.dev/docs/quick-start
  https://motion.dev/docs/inview
- IconScout Unicons: https://github.com/Iconscout/unicons
- Font Awesome 4 license: https://fontawesome.com/v4/license/
- Google Search: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
  https://developers.google.com/search/docs/appearance/structured-data/profile-page
- Replit secrets: https://replit-help.replit.app/help/answers/what-is-the-best-way-to-store-api-keys-securely-in-replit
  https://replit.com/blog/deployments-launch

11. TESTS & HANDOFF
-------------------
Run npm test. Automated tests use a temporary copy of the portfolio file and
verify page routes, manifest/icon dimensions, source counts, protected API,
invalid login, cross-origin rejection, session cookie properties, CSRF,
invalid URL rejection, persisted edit, HTML escaping, and logout. See
TEST-REPORT.txt for the build environment's actual results. Responsive visual
checks used Chromium with rendered HTML and inline CSS because the managed
browser blocks direct localhost navigation. This is not a full end-to-end
browser/PWA audit. Run the real site locally, verify theme persistence, menu,
install behavior, dashboard changes and offline reload using DevTools. No
Lighthouse score or WCAG conformance certification is claimed. Review actual
content with owner before public launch. No public hosting or custom domain
has been purchased or configured.

VERSION 2.0 — DESIGN REVIEW CHANGES (December 2026)
------------------------------------------------
This revision retains the existing PWA, backend and password-protected dashboard.
Public navigation now uses the name only. Hero uses a direct professional headline,
without role badges, decorative dots or monograms. Section and project numbering
and the public dashboard/offline notice were removed. Glass surfaces share a
translucent gradient, subtle edge highlights, blur and a layered Sky Bloom backdrop.
Skills are grouped in horizontal rows (wrapping naturally on phones) and use brand
marks next to names where available. Project marks represent technologies, not
invented project identities. Eco Club and Private Tutor are removed from the public
content and data by request. The dashboard is still available at /dashboard.

OPEN THE PREVIEW
  preview/index.html  — starts in light mode
  preview/dark.html   — starts in dark mode
  Both have a working theme toggle; no Node installation needed for static review.
  Keep resume.html alongside these previews for the résumé link.

BRAND ASSET INSTALLATION
  npm run assets
  This downloads the public image URLs listed in src/brand-assets.json into
  public/assets/brands and rebuilds the standalone previews. Network access is
  needed. The initial package contains 11 genuine Font Awesome brand fallback
  SVGs; other marks use remote image sources until downloaded. If an image is
  inaccessible, it is hidden and the associated name remains readable. No fake
  business logo or generated illustration is substituted. The site intentionally
  uses text alone for generic skills with no brand, the unnamed clothing business,
  the unconfirmed middle school and Globe Saving and Credit Cooperative, whose
  specific mark could not be verified. The GoldenGate source is the affiliated
  college logo, and the conference center uses the parent NAU mark, pending exact
  unit assets. The institute logo is an older sourced mark; verify current brand
  guidelines before publishing. All marks are identification only, not endorsement.
  Devicon source: https://github.com/devicons/devicon (MIT; individual brands
  retain their trademark rights). Excel mark: Icons8 color icon; review applicable
  Icons8 attribution/license before production use. Institutional asset provenance
  is recorded in src/brand-assets.json; see docs/BRAND-SOURCES.txt for details.
  Browser network restrictions prevented downloads in this build environment;
  external images and their on-device rendering are not verified end to end.

ACADEMIC CONTENT
  UTA: https://catalog.uta.edu/engineering/computer/undergraduate/computer-science-bs/
  Dallas: https://www.dallascollege.edu/study/core-curriculum/
  NAU: https://catalog.nau.edu/Catalog/details?plan=CSBSCSX
  These descriptions concern degree program coverage, not completed coursework.
  Verify actual classes with Nandisha's transcripts before listing them as taken.
  NAU previous study is not represented as a separately earned degree.

TESTING V2
  npm test passed 3 suites (public routes, manifest/icons, owner authentication,
  CSRF, content publication, HTML escaping, schema and updated record counts).
  Chromium rendered the generated standalone HTML at widths 320, 390, 768 and
  1440 pixels with no horizontal overflow; both themes checked at 390 and 1440.
  Screenshot tests blocked remote image requests to exercise local fallbacks.
  25 repeated logo instances rendered using the 11 bundled fallback assets.
  Direct browser navigation was restricted; tests used generated HTML loaded
  into a browser rather than a full localhost navigation. Live PWA installation
  and actual remote image rendering remain untested. Do not interpret screenshots
  as showing every online logo. The user's Windows machine is not accessible here.
