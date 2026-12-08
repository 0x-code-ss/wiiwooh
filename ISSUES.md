# 🕹️ <Project> — Issue Roadmap

Event: **13 Dec 2026 to about 27 Jan 2027** • Feature freeze: **16 Jan** • Maintainer: @shawarma-ship-it

Replace `wiiwooh` with the repo name before posting. Each `# Issue` below becomes one GitHub issue.

---

## 📌 Rules for All Issues

1. **Claim first:** comment "I'll take this". One assignee per issue. No activity for 5 days releases the claim.
2. **Points go to the merged PR.** Competitive issues: the first PR that meets the acceptance list and passes review is merged.
3. **Touch only the files listed** in your issue. Anything else needs a maintainer OK.
4. **Fork → branch → PR to `main`.** Never push to `main` directly. The **first line of the PR description must be** `Issue : #<issue_number>` (the `#` is mandatory). A bot validates it. See CONTRIBUTING.md.
5. **PR checklist:** CI passes (once #8 is live), screenshots or a short screen recording for UI, no new dependencies without asking.
6. **Reviews:** the maintainer aims to respond within 48 hours.
7. **Assets and code must be original or CC0/MIT-compatible.** No Nintendo or Wii assets, names or logos.
8. **After 16 Jan:** only bug fixes, tests and docs are accepted.
9. Questions? Ask on Discord: https://discord.com/invite/SxBATvUPnC.

## 🗺️ Roadmap at a Glance

| # | Title | Tag | Pts | Difficulty | Category | Opens | Needs first |
|---|---|---|---|---|---|---|---|
| 0 | Add yourself to contributors | Open-for-all | 5 | Very easy | Onboarding | 13 Dec | none |
| 0.5 | Design project logo | Competitive | 30 | Intermediate | UI/UX | 13 Dec | none |
| 1 | Design host and controller screens | Competitive | 30 | Intermediate | UI/UX | 13 Dec | none |
| 2 | Fruit Slash art and sound assets | Open-for-all | 10 | Beginner | Assets | 13 Dec | none |
| 3 | Target Rush art and sound assets | Open-for-all | 10 | Beginner | Assets | 13 Dec | none |
| 8 | GitHub Actions CI | Open-for-all | 15 | Intermediate | DevOps | 13 Dec | scaffold |
| 5 | Unit tests: motion helpers | Open-for-all | 15 | Beginner | Testing | ~16 Dec | motion stubs |
| 6 | Unit tests: schemas and room guards | Open-for-all | 15 | Intermediate | Testing | ~16 Dec | contract |
| 14 | Host lobby and results screens | Competitive | 30 | Intermediate | Frontend | 20 Dec | scaffold, mock input |
| 15 | Fruit Slash scene | Competitive | 40 | Advanced | Gameplay | 20 Dec | scaffold, mock input |
| 16 | Target Rush scene | Competitive | 40 | Advanced | Gameplay | 20 Dec | scaffold, mock input |
| 17 | Controller setup screens | Competitive | 25 | Intermediate | Frontend | 20 Dec | controller stub |
| 4 | Real-device compatibility report | Open-for-all | 10 each | Beginner | Testing | ~3 Jan | HTTPS + controller working |
| 7 | Per-OS HTTPS setup guide | Open-for-all | 10 | Beginner | Docs | ~3 Jan | HTTPS working |
| 9 | Local high scores and results polish | Competitive | 20 | Intermediate | Frontend | 10 Jan | #14 merged |
| 10 | Settings panel | Competitive | 25 | Intermediate | Frontend | 10 Jan | controller working |
| 11 | Live motion visualizer | Competitive | 25 | Intermediate | Frontend | 10 Jan | controller working |
| 12 | Co-op mode | Competitive | 30 | Advanced | Gameplay | 10 Jan | party mode working |
| 13 | Third game | Competitive | 40 | Advanced | Gameplay | stretch | scene template |

**Cap:** at most about 4 code issues open at one time so reviews stay fast.

## 📁 Repository Layout

```
wiiwooh/
├── apps/
│   ├── web/                 # React + Vite + TS (host and controller)
│   │   └── src/
│   │       ├── pages/       # HostPage.tsx, ControllerPage.tsx
│   │       ├── components/  # Lobby.tsx, Results.tsx, ...
│   │       └── games/
│   │           ├── PhaserGame.tsx
│   │           ├── scenes/  # FruitSlashScene.ts, TargetRushScene.ts
│   │           └── systems/ # InputAdapter.ts, ScoreManager.ts, GameTimer.ts
│   └── server/              # Express + Socket.IO
├── packages/
│   ├── shared/              # types, Zod schemas, constants
│   └── motion-engine/       # sensor, calibration, pointer, swing, smoothing
├── contributors/
│   ├── iiita/               # <github_username>.txt
│   └── outside_iiita/       # <github_username>.txt
├── ARCHITECTURE.md  SETUP.md  CONTRIBUTING.md
├── design/                  # logo/ and screens/ per contributor
└── docs/
```

---

# 🌟 Issue #0 — Add Yourself to the Contributors Guild

**Tags:** Open-for-all • 5 points
**Difficulty:** Very Easy
**Category:** Onboarding

## 📝 Task Description

Fork and clone the repo, then add yourself as a contributor by creating one text file.

## 📁 Where the file goes

```
wiiwooh/
└── contributors/
    ├── iiita/            ← students of IIIT Allahabad
    │   └── <your_github_username>.txt
    └── outside_iiita/    ← everyone else
        └── <your_github_username>.txt
```

## 🔧 Steps

1. **Fork** the repo and clone your fork: `git clone <your_forked_repo_url>`
2. Create `<your_github_username>.txt` in the correct folder with:

```
Name:
GitHub Username:
College / Year:
Roll Number (IIITA students only):
Devices you can test on (e.g. Android Chrome, iPhone Safari):
One line about yourself:
```

3. Commit and push to a branch:
   `git checkout -b 0-add-<username>`
   `git add contributors/<folder>/<username>.txt`
   `git commit -m "Add <username> to contributors (#0)"`
   `git push origin 0-add-<username>`
4. Open a Pull Request to `main`.

## 📤 PR Rules

- Title: `Add <username> to contributors`
- First line of the description: `Issue : #0`
- The filename must exactly match your GitHub username. Only that one file may change.

---

# 🎨 Issue #0.5 — Design the Project Logo

**Tags:** Competitive • 30 points
**Difficulty:** Intermediate
**Category:** UI/UX Design

## 📝 Task Description

Design the logo for a **browser-based motion arcade where your phone is the controller and your computer runs the games.** Make **three variants**: (1) circular icon only, (2) banner with a short tagline, (3) icon and banner combined.

## 🎨 Guidelines

- Canva or Figma. Free-to-use fonts only (e.g. Google Fonts, OFL).
- Original work. Do **not** imitate Nintendo, Wii or other trademarked logos.
- Consistent colours, spacing and typography. Readable at 64×64 px and on light and dark backgrounds.

## 📤 PR Instructions

1. `design/logo/<username>/` with PNG exports of all three variants (transparent background), plus an SVG if possible.
2. `design/logo/<username>/design.txt` with the view-only Canva/Figma link, HEX colours and fonts.
3. PNGs attached as a comment on this issue.

**Judging:** fit with the project, readability at small sizes, originality, consistency.

---

# 🖼️ Issue #1 — Design the Host and Controller Screens (UI Only)

**Tags:** Competitive • 30 points
**Difficulty:** Intermediate
**Category:** UI/UX Design

## 📝 Task Description

Design only, no code. Developers build from your designs. **Host** screens are landscape 1920×1080. **Controller** screens are phone landscape, 844×390.

## 🖥️ Host Screens

| # | Screen | Must show |
|---|---|---|
| H1 | Landing / Create room | Large QR code, 4-letter room code, "how to join" hint |
| H2 | Lobby | Player list (name, colour, motion ready / not ready), Kick button, mode selector (Party / Co-op), game picker, Start button (incl. disabled state) |
| H3 | Countdown | 3-2-1 overlay |
| H4 | Fruit Slash HUD | Timer, per-player scores with colours |
| H5 | Target Rush HUD | Timer, per-player scores, crosshair colours |
| H6 | Results | Ranked scores, "disconnected" mark, Play Again / Back to Lobby |
| H7 | Host problem | "Host reconnecting…" and error states |

## 📱 Controller Screens

| # | Screen | Must show |
|---|---|---|
| C1 | Join | Room code, name, colour picker |
| C2 | Enable motion | **Enable Motion Controls** button and states: granted, denied, unsupported, unavailable, each with retry or help |
| C3 | Calibrate | "Hold your phone level", **Calibrate** button, success state |
| C4 | Lobby wait | "You're in. Waiting for the host" |
| C5 | Play screen | Large **Fire** button, **Recenter** button, minimal chrome for Fruit Slash |
| C6 | Rotate overlay | "Rotate your phone" for portrait |
| C7 | Settings sheet | Sensitivity slider, dead zone, invert toggles |
| C8 | Status | Disconnected, "Host reconnecting…", kicked from room |

## 🎯 Requirements

- Controller touch targets at least **48×48 px**.
- Contrast passing **WCAG AA**. Colour is never the only signal (name too).
- A **4-colour player palette** distinguishable for colour-blind users.
- Reusable components (buttons, cards, player chip). Friendly microcopy.

## 📤 PR Instructions

1. `design/screens/<username>/` with a PNG per screen, named as in the tables.
2. `design/screens/<username>/design.txt` with the view-only Figma link, HEX colours, fonts, spacing scale.
3. PNGs attached as a comment on this issue.

**Note:** core UI starts from simple wireframes. Earlier complete designs are applied first.

---

# 🎵 Issue #2 — Fruit Slash Art and Sound Assets

**Tags:** Open-for-all • 10 points
**Difficulty:** Beginner
**Category:** Assets

## 🎯 Goal

Provide the visual and audio assets for Fruit Slash so the scene can look and sound finished.

## 📝 What To Do

Create or source (CC0 or your own work):

- At least **5 fruit sprites** (whole) plus a **cut-half** version for each.
- **1 bomb** sprite and an explosion or puff effect.
- A slash trail or hit-spark image.
- Sound effects: slice, bomb, miss/drop, countdown tick, round end.
- One background image or tile (1920×1080).

## 📁 Where Files Go

```
apps/web/public/assets/fruit-slash/
├── sprites/      (PNG, transparent, max 512×512 each)
├── audio/        (OGG or MP3, each under 200 KB)
├── background.png
└── LICENSE-ASSETS.md   (source and license for every file)
```

## ✅ Expected Output

- Consistent art style across all sprites.
- `LICENSE-ASSETS.md` lists each file with author or source URL and license.
- Total folder under 3 MB.

## 📤 PR Rules

Only add files inside `apps/web/public/assets/fruit-slash/`. Include a preview image of all sprites in the PR.

---

# 🎵 Issue #3 — Target Rush Art and Sound Assets

**Tags:** Open-for-all • 10 points
**Difficulty:** Beginner
**Category:** Assets

## 🎯 Goal

Provide the assets for Target Rush.

## 📝 What To Do

- **3 target types** (normal, small/bonus, penalty) with a hit and a miss state.
- **4 crosshairs**, one per player colour, in your palette.
- A fire flash or hit-burst effect.
- Sound effects: fire, hit, bonus, penalty, countdown tick, round end.
- One background image (1920×1080).

## 📁 Where Files Go

```
apps/web/public/assets/target-rush/
├── sprites/
├── audio/
├── background.png
└── LICENSE-ASSETS.md
```

## ✅ Expected Output

Same quality rules as Issue #2. Crosshairs must be visible on the background and distinguishable without colour alone (different shapes or markers are welcome).

## 📤 PR Rules

Only add files inside `apps/web/public/assets/target-rush/`. Include a preview image.

---

# ⚙️ Issue #8 — GitHub Actions CI

**Tags:** Open-for-all • 15 points
**Difficulty:** Intermediate
**Category:** DevOps

## 🎯 Goal

Run checks on every pull request so reviews stay fast.

## 📝 What To Do

Create `.github/workflows/ci.yml` that, on every PR and on pushes to `main`:

1. Uses Node 22 and caches npm.
2. Runs `npm ci`.
3. Runs `npm run typecheck`, `npm run lint` and `npm test` (workspace-wide). If a script is missing, add a placeholder script that exits 0 and mention it in the PR.
4. Fails the job if any step fails.

Also add a PR template at `.github/pull_request_template.md` with the checklist from "Rules for All Issues".

## ✅ Expected Output

- Green check on a PR that is correct, red on one with a type error (show both in your PR description).
- Total run time under 3 minutes.

## 📤 PR Rules

Only touch `.github/` (do not change `pr-validation.yml`). Do not edit application code.

---

# 🧪 Issue #5 — Unit Tests: Motion Helpers

**Tags:** Open-for-all • 15 points
**Difficulty:** Beginner
**Category:** Testing

**Needs first:** motion-engine stubs merged.

## 🎯 Goal

Lock down the pure math of the motion engine so later tuning does not break it.

## 📝 What To Do

Using Vitest, write tests in `packages/motion-engine/src/` for:

- `smoothing.ts`: EMA converges to a constant input, reacts faster with a higher alpha, handles the first sample.
- Dead zone: values inside the threshold return 0, values outside are continuous (no jump).
- Clamp: outputs stay within -1 to +1 for extreme inputs.
- Angle convention (0 = right, positive = clockwise, range -π to π): at least 8 directions including the ±π boundary.
- Swing cooldown: one burst produces one event, a second burst after the cooldown produces another.

## ✅ Expected Output

- `npm test -w packages/motion-engine` passes.
- If you find a bug, open a separate issue instead of fixing it in this PR.

## 📤 PR Rules

Add only `*.test.ts` files. Do not change source files.

---

# 🧪 Issue #6 — Unit Tests: Schemas and Room Guards

**Tags:** Open-for-all • 15 points
**Difficulty:** Intermediate
**Category:** Testing

**Needs first:** event contract and room state machine merged.

## 🎯 Goal

Make sure bad or out-of-order messages are rejected.

## 📝 What To Do

- `packages/shared`: for every Zod schema, test one valid payload and several invalid ones (missing fields, extra fields, out-of-range pointer values, over-long names, non-integer `seq`).
- `apps/server`: test the state guard table. Examples: `input:pointer` is rejected in `lobby`, `room:start` is rejected from a phone, `game:result` is rejected from a non-host connection, `room:start` is rejected while a player is not `motionReady`.

## ✅ Expected Output

- Tests pass with `npm test`.
- A short table in the PR of every event and every room state, marked allowed or rejected.

## 📤 PR Rules

Add only test files.

---

# 🖥️ Issue #14 — Host Lobby and Results Screens

**Tags:** Competitive • 30 points
**Difficulty:** Intermediate
**Category:** Frontend (React)

**Needs first:** scaffold and mock input merged.

## 🎯 Goal

Build the host-side lobby and results screens using the `room:state` snapshot.

## 📝 What To Do

- `apps/web/src/components/Lobby.tsx`: QR code, room code, player list with colour and motion-ready status, Kick button, mode selector (Party / Co-op, Co-op may be disabled), game picker, Start button (disabled until every connected player is ready and at least one is connected, and shows who is blocking).
- `apps/web/src/components/Results.tsx`: ranked scores, "disconnected" label, Play Again and Back to Lobby.
- Use Tailwind. Follow Issue #1 designs if available, otherwise a clean simple layout.
- Develop against the mock `room:state` data in `apps/web/src/dev/mockRoomState.ts`.

## ✅ Expected Output

- All states visible in a dev page: empty lobby, 1 to 4 players, one not ready, start disabled, results with a disconnected player.
- Works at 1280×720 and 1920×1080.

## 📤 PR Rules

Touch only `Lobby.tsx`, `Results.tsx` and files under `apps/web/src/dev/`. Add screenshots for every state.

---

# 🍉 Issue #15 — Fruit Slash Scene

**Tags:** Competitive • 40 points
**Difficulty:** Advanced
**Category:** Gameplay (Phaser)

**Needs first:** scaffold, mock input, `InputAdapter`.

## 🎯 Goal

Implement the Fruit Slash gameplay in `FruitSlashScene.ts`, driven only by swing events from the `InputAdapter`.

## 📝 What To Do

- Spawn fruit at varied positions and speeds; a bomb appears occasionally.
- On a swing event (`angle`, `strength`, `playerId`, `seq`): check fruit near the slash path and register hits for that player.
- Rules: fruit hit = points; fruit missed = nothing; bomb hit = penalty.
- Fixed round duration with `GameTimer`. At the end, return results as `{ playerId, score, disconnected }[]` through the scene's finish callback.
- Ignore duplicate or out-of-order `seq` per player.
- Remove all listeners and timers on scene shutdown.
- Do **not** import Socket.IO or Zustand in the scene. Use the `InputAdapter` only.
- Use assets from Issue #2 if merged, otherwise placeholder shapes.

## 🧭 Testing Without a Phone

The mock input page (`/dev/mock`) sends swing events from mouse drags. Describe how you tested in the PR.

## ✅ Expected Output

- Playable round with 1 to 4 mock players, score updates, bombs, timer, results callback.
- Restarting the scene works with no leftover timers.

## 📤 PR Rules

Touch only `FruitSlashScene.ts` and new files in `apps/web/src/games/fruit-slash/`. Short screen recording required.

---

# 🎯 Issue #16 — Target Rush Scene

**Tags:** Competitive • 40 points
**Difficulty:** Advanced
**Category:** Gameplay (Phaser)

**Needs first:** scaffold, mock input, `InputAdapter`.

## 🎯 Goal

Implement Target Rush in `TargetRushScene.ts`, driven by pointer and fire events.

## 📝 What To Do

- Per-player crosshair follows `pointer` input (x, y from -1 to +1, mapped to the screen).
- Targets spawn across the screen and disappear after a lifetime.
- On a fire event (`x`, `y`, `seq`, `playerId`): hit-test **using the coordinates in the event**, not the latest pointer. Hit = points, bonus targets worth more, penalty targets cost points.
- Latest-state-wins: only the newest pointer value per player is used each frame.
- Round timer, results callback, duplicate `seq` ignored, cleanup on shutdown.
- No Socket.IO or Zustand in the scene.

## ✅ Expected Output

- Playable with 1 to 4 mock players, distinct crosshairs, score updates, results callback.

## 📤 PR Rules

Touch only `TargetRushScene.ts` and new files in `apps/web/src/games/target-rush/`. Screen recording required.

---

# 📱 Issue #17 — Controller Setup Screens

**Tags:** Competitive • 25 points
**Difficulty:** Intermediate
**Category:** Frontend (React)

**Needs first:** `ControllerPage.tsx` stub and motion-engine `permissions.ts` stub.

## 🎯 Goal

Build the phone-side flow: join → enable motion → calibrate → wait → play.

## 📝 What To Do

In `apps/web/src/pages/ControllerPage.tsx` and components under `apps/web/src/components/controller/`:

- Join form: room code (prefilled from the QR link), name, colour.
- **Enable Motion Controls** button that calls the permission helper from a tap. Show the states: granted, denied, unsupported, unavailable, with a retry path.
- **Calibrate** step and success state.
- Waiting-in-lobby state and a Play screen with **Fire** and **Recenter** buttons.
- **Rotate your phone** overlay when in portrait. Report `portrait` and `motionReady` through `player:status`.
- Landscape layout, touch targets at least 48×48 px.

## ✅ Expected Output

- Every state is reachable via a dev switcher at `/dev/controller-states`.
- Works on a real phone in landscape. Include one photo or recording.

## 📤 PR Rules

Do not edit `packages/motion-engine` internals. If a helper is missing, open an issue.

---

# 📋 Issue #4 — Real-Device Compatibility Report

**Tags:** Open-for-all • 10 points per device model
**Difficulty:** Beginner
**Category:** Testing

**Needs first:** LAN HTTPS and the controller flow working on `main`.

## 🎯 Goal

Tell us how the controller behaves on your phone.

## 📝 What To Do

Follow `docs/https-setup.md`, then run this checklist on your phone:

1. Open the QR link. Does the page load (certificate warning handled)?
2. Tap **Enable Motion Controls**. Permission prompt shown? Granted?
3. Calibrate. Pointer sits near the centre?
4. Tilt left, right, up, down. Directions correct?
5. Recenter works?
6. Do a swing. One swing equals one event?
7. Lock the screen for 10 seconds and unlock. What happens?
8. Switch to another app and back.
9. Turn Wi-Fi off and on.

## 📁 Where It Goes

`docs/device-reports/<username>-<device-model>.md` containing: device, OS version, browser version, the 9 results (pass / fail / notes), and a screenshot or short video of any failure.

## ✅ Expected Output

One report per distinct device model. Duplicate model and browser combinations earn no points.

## 📤 PR Rules

Add only report files.

---

# 📖 Issue #7 — Per-OS HTTPS Setup Guide

**Tags:** Open-for-all • 10 points
**Difficulty:** Beginner
**Category:** Docs

**Needs first:** LAN HTTPS working.

## 🎯 Goal

Make the hardest setup step easy for new users.

## 📝 What To Do

Write `docs/https-setup.md` covering **Windows, macOS and Linux**:

- Prerequisites and the one-command start.
- How to find the computer's LAN IP address.
- How to accept or trust the certificate on **Android Chrome** and **iPhone Safari**, with screenshots.
- Troubleshooting: firewall prompts, guest or isolated Wi-Fi, "motion does not work", mixed-network issues.

## ✅ Expected Output

A person who has never seen the project can join from their phone following only the guide. State which OS and phone you tested on.

## 📤 PR Rules

Docs and images only.

---

# 🏆 Issue #9 — Local High Scores and Results Polish

**Tags:** Competitive • 20 points
**Difficulty:** Intermediate
**Category:** Frontend (React)

**Needs first:** Issue #14 merged.

## 🎯 Goal

Keep the best scores per game on this computer.

## 📝 What To Do

- `apps/web/src/lib/highScores.ts`: save, load and clear the top 5 scores per game in `localStorage`. Wrap reads and writes in `try/catch`.
- Show "New high score" on the results screen and a High Scores panel in the lobby.
- Validate stored data on load. Corrupt data must not crash the app.
- Unit tests for the module.

## ✅ Expected Output

Scores persist after a refresh, only the top 5 are kept, clearing works.

## 📤 PR Rules

Touch `highScores.ts` and the minimum needed in `Results.tsx` and `Lobby.tsx`.

---

# 🎚️ Issue #10 — Settings Panel (Sensitivity, Dead Zone, Invert)

**Tags:** Competitive • 25 points
**Difficulty:** Intermediate
**Category:** Frontend (React)

**Needs first:** controller flow working.

## 🎯 Goal

Let players tune the controller.

## 📝 What To Do

- `apps/web/src/components/controller/SettingsSheet.tsx` with: sensitivity slider, dead zone slider, invert X and invert Y toggles, **Reset to defaults**.
- Store settings in the existing Zustand controller store and in `localStorage`.
- Changes apply live to the motion engine options (use the existing options interface, do not change the engine's internals).
- Reachable from the Play screen without leaving the game.

## ✅ Expected Output

Settings persist across refreshes and affect pointer behaviour immediately. Recording attached.

## 📤 PR Rules

Do not edit `packages/motion-engine`. Missing option fields go in a separate issue.

---

# 📈 Issue #11 — Live Motion Visualizer

**Tags:** Competitive • 25 points
**Difficulty:** Intermediate
**Category:** Frontend (React)

**Needs first:** controller flow working.

## 🎯 Goal

Show the player what the controller "sees" so calibration problems are obvious.

## 📝 What To Do

- `apps/web/src/components/controller/MotionVisualizer.tsx`: a small canvas showing the current pointer dot (x, y), a short trail, and a bar for swing strength.
- Toggle it from the settings or calibrate screen.
- Must run at 30+ fps on a mid-range phone and stop updating when hidden.

## ✅ Expected Output

The dot matches phone movement, and the component adds no noticeable input lag. Recording attached.

## 📤 PR Rules

New file plus a minimal hook-up in the controller page.

---

# 🤝 Issue #12 — Co-op Mode

**Tags:** Competitive • 30 points
**Difficulty:** Advanced
**Category:** Gameplay

**Needs first:** party mode works end to end.

## 🎯 Goal

Players share one team score.

## 📝 What To Do

- Use the `mode: "party" | "coop"` field already in room state.
- Update `ScoreManager.ts` to support a shared team score alongside individual contributions.
- Update both scenes' results to include a `team` summary, and update `Results.tsx` to show the team result and each player's contribution.
- Enable the Co-op option in the lobby.
- Disconnected players keep their contribution in the team total.

## ✅ Expected Output

A full co-op round for both games with 2 to 4 mock players. Party mode must still pass its tests.

## 📤 PR Rules

Coordinate with the maintainer before changing shared types. Add tests for `ScoreManager`.

---

# 🎮 Issue #13 — Third Game (Stretch)

**Tags:** Competitive • 40 points
**Difficulty:** Advanced
**Category:** Gameplay (Phaser)

**Needs first:** both scenes merged, a scene template documented.

## 🎯 Goal

Add one new game that uses either pointer or swing input.

## 📝 What To Do

- Create `apps/web/src/games/scenes/<YourGame>Scene.ts` following the pattern of the existing scenes.
- Use only the `InputAdapter` for input. No Socket.IO or Zustand in the scene.
- Round timer, scoring through the shared result shape, cleanup on shutdown.
- Original idea and original or CC0 assets, with `LICENSE-ASSETS.md`.
- Add a short `docs/games/<yourgame>.md` (rules and controls).

## ✅ Expected Output

Selectable from the lobby, playable by 1 to 4 players, returns standard results. Recording attached.

## 📤 PR Rules

Open a short proposal comment first and wait for the maintainer's OK. This issue is not accepted after the freeze on **16 Jan**.

---

## ✅ Final Integration Checklist (Maintainer, Week 6)

1. Join from a real phone by QR code on Android Chrome and iPhone Safari.
2. Permission → calibrate → both games → results.
3. Four-player party session.
4. Phone sleep, host refresh, duplicate swing, two fires at once.
5. README, demo recording and release tag.
