# Flow Clicker

Flow Clicker is a small Phaser game about tracking a custom on-screen cursor and snapping onto glowing orbs before they disappear. The current build already includes both a playable prototype and an in-game level editor, so the project is part reflex toy, part timeline authoring tool.

## What The Game Is

You move a blue circular cursor around the playfield and click when it overlaps an orb. Collecting an orb creates a burst of fragments that home back into your cursor, adds audio feedback, and triggers a short hitstop/shake effect to make each hit feel punchy.

Right now the game supports two ways to play:

- `Random Test World`: a sandbox mode that keeps spawning random orb patterns so you can test the feel of the core loop.
- `Load Saved Editor Level`: plays the currently active level created in the built-in editor and stored in browser local storage.

## Features So Far

### Gameplay

- Custom hidden system cursor with a visible in-game blue cursor.
- Click-to-collect orb interactions based on cursor overlap.
- Four orb behaviors in the prototype runtime:
  - `static`
  - `drifting`
  - `falling`
  - `sine-falling`
- Orb spawn, warning flash, despawn, fragment burst, camera shake, and hitstop feedback.
- Lightweight procedural sound effects generated with the Web Audio API.
- Pause flow on `Esc`, including a resume system that asks the player to realign their real mouse with the in-game cursor before play continues.
- `Save & Quit` from the pause menu when playing an editor-authored level.

### Main Menu

- Start screen with a mode picker.
- Direct entry into the level editor.
- Saved-level play option that enables automatically when at least one editor level exists.

### Level Editor

- Full in-game editor scene with preview, inspector, level library, and timeline.
- Timeline-based authoring with a default level length of 5 minutes.
- Keyframe creation by spawning orbs at the current scrub time.
- Preview scrubbing by clicking or dragging across the timeline.
- Timeline zoom with the mouse wheel or on-screen zoom buttons.
- Timeline panning through a scrollbar.
- Keyboard timeline stepping with `A` and `D`.
- Shifted `A` / `D` jumps between keyframes.
- Preview-space orb placement based on the mouse position.
- Dragging spawned orbs around the preview to reposition them.
- Orb selection plus a simple inspector panel.
- Orb deletion from the inspector.
- Keyframe deletion from the level library panel.
- Save, Save As New, Rename, and Load flows for editor levels.
- Saved levels persisted in browser `localStorage`, including migration from an older save format.

### Editor-Orb Support

The editor currently exposes these spawn types:

- `static`
- `drifting`

The runtime already supports `falling` and `sine-falling`, but those are only used by the random test mode at the moment.

## Controls

### Game

- Move mouse: move the in-game cursor
- Left click: collect an orb when the cursor overlaps it
- `Esc`: pause or resume

### Editor

- Move mouse: position spawn point / interact with UI
- Left click on timeline: scrub time or select a nearby keyframe
- Mouse wheel over timeline: zoom timeline
- Drag orb in preview: move orb spawn position
- `A` / `D`: step backward or forward by 1 second
- `Shift` + `A` / `Shift` + `D`: jump to previous or next keyframe
- `Esc`: return to the main menu

## Tech Stack

- TypeScript
- Phaser 3 loaded from CDN
- Plain HTML entrypoint
- No backend; saved editor data lives in the browser

## Project Layout

- [`src/main.ts`](/mnt/c/Users/Deadb/flow-clicker/src/main.ts): game code, scenes, audio, orb behavior, and editor logic
- [`index.html`](/mnt/c/Users/Deadb/flow-clicker/index.html): browser entrypoint that loads Phaser and the compiled script
- [`scripts/tsc.sh`](/mnt/c/Users/Deadb/flow-clicker/scripts/tsc.sh): TypeScript build helper
- [`docs/flow-design.md`](/mnt/c/Users/Deadb/flow-clicker/docs/flow-design.md): practical design framework for levels, difficulty tiers, and an endless flow mode
- [`docs/playtest-checklist.md`](/mnt/c/Users/Deadb/flow-clicker/docs/playtest-checklist.md): reusable review checklist for built-in levels
- [`docs/phrase-families.md`](/mnt/c/Users/Deadb/flow-clicker/docs/phrase-families.md): named pattern families for future authored content

## Running The Project

Compile the TypeScript:

```bash
./scripts/tsc.sh
```

Then open [`index.html`](/mnt/c/Users/Deadb/flow-clicker/index.html) in a browser.

## Current State

This is still a prototype, but the core feel systems are already in place and there is a usable level editor for authored test content. The biggest current gap is that editor-authored levels only expose part of the runtime's orb behavior set, so the authoring tools have room to catch up with the gameplay systems that already exist.
