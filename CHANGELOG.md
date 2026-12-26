# Changelog

Changes visitors can see, newest first. The site goes live from `main` with no version numbers, so entries are grouped by the day they shipped, in the [Keep a Changelog](https://keepachangelog.com) style. When you ship a change visitors will notice, add a line under today's date (start the section if it isn't there).

## Unreleased

### Added

- MIT license for Pale Blue · Web's source code, credited to Scott Henson; third-party material keeps its own terms.

## 2026-12-26

### Added
- Show tags loads an Unsplash photo's first three tags on demand as clickable Unsplash searches, caches the answer, and keeps known tags in Favorites files. Loading, no-tags and retry states are included.
- Unsplash photos show the photographer's description below the title when available, without extra API requests; descriptions carry across Mac and web Favorites files.
- A speaker button below Settings mutes or unmutes sound in one tap and shows and fades with the other controls.
- The photo filter also applies to the small map in the credit, so Ansel Adams shows the map in stark black and white too. The pin and the OpenStreetMap credit stay clear.

## 2026-12-21

### Added
- How to use includes a **Full Screen** tab with instructions for the current device and browser.

### Changed
- Credits names Claude Code from Anthropic and CODEX from OpenAI, with links to both tools and their makers.
- About and Credits are now in How to use Pale Blue, opened with **?**. Settings has four tabs.
- On short screens, the photo controls run across the top. In landscape, the credit and playback controls sit side by side.

### Fixed
- The How to use dialog keeps Done in view and lets Enter activate the focused control.
- Unavailable photos show a Try again action.

## 2026-12-20

### Changed
- ‹ ❚❚ › (previous, pause/play, next) now sit on top of the photo's credit, links and map, so a tap on them never hits what's underneath. Tapping or clicking the photo hides those three at once; the credit, links and other buttons stay a couple of seconds, so you can still use them, then fade.

## 2026-12-19

### Added
- Hovering over a button shows what it does, in the same words as the How to guide. That works with a mouse or trackpad on an iPhone or iPad too, where Safari shows no tooltips. Hovering over the date, time or weather says where to turn them on or off and choose how long they stay.
- The How to guide's parts (the buttons, the keys, the gestures) fold open and closed, and start folded, so it takes little room.
- A "How to" guide on the first visit shows each button with its icon and what it does, plus the keys and gestures. The new **?** button (or the ? key) brings it back.
- Swiping up on the photo pauses the slideshow and stops the sound, like ✕. On iPhone and iPad, leaving for the Home Screen or another app does the same.
- A ✕ at the top left closes Pale Blue when it fills the screen (full screen, or opened as an app), as on the Mac. iPhone and iPad don't let a Home Screen app close itself, so there it says to swipe up.
- Dates in About and Credits, and on NASA's whole-Earth pictures, follow your own language and region settings, and Credits link to everything they credit.
- Credits have their own tab in Settings, to the right of About, and say Pale Blue was created by Scott Henson and Claude and is freely available.
- Settings › About plays Carl Sagan reading Pale Blue Dot (the official video) right in place, small beside the story, with a Full screen button to see it bigger.
- The Sagan video starts with captions off, and About's credits now name the sources of Carl Sagan's words, the video and the Pale Blue Dot photo, and credit NASA's picture sources (APOD, the NASA Image and Video Library and the EPIC Team).
- Settings › Zen & Sound explains why Zen mode calms: which photos and sounds it picks and what the research says, with links to the full research.
- An About tab in Settings: why Pale Blue exists, how the name comes from Carl Sagan's "pale blue dot", and links to his words and Voyager's photo. The credits moved there from Favorites.
- The date, time and weather can fade away a few seconds after each new photo (Settings › Screen › Fade the date, time and weather), so the photo fills the screen.

### Changed
- The round buttons sit in one column at the top right, as in the Mac app: ? on top, then ⚙︎ Settings, ⤢ full screen, ⤓ download, ♥ and 👎.
- ✕ now also pauses the slideshow and stops the sound, so nothing keeps playing or loading in the background.
- The screen stays awake while the slideshow plays (the new default), so an iPhone or iPad no longer goes dark a few minutes in; paused or in the background it sleeps as usual. The timed choices are still in Settings › Screen.
- Credits in Settings use two columns on wide screens such as an iPad in landscape, so they fit without scrolling.

### Fixed
- iPhone and iPad keep the screen awake: Safari only allows it after a tap, so Pale Blue now asks again on your first tap (and after coming back to it), instead of letting the screen go dark after the Auto-Lock time.
- The ▶ on the Play button sits in the middle of its circle, as in the Mac app (it sat too far right).
- A photo hidden with 👎 no longer comes back when you go back through the history.
- Wide photos pan across an iPhone in portrait again, as they do on an iPad.
- The controls now fade away a few seconds after you stop using the mouse or tapping, even while paused.
- Downloads (⤓) stop being reported to Unsplash while its hourly allowance is nearly used, like typed searches, so nobody can use up the requests the photo list and the Mac app need.
- If the 3-hourly photo refresh can't read the live photo list, it now skips that run instead of publishing a much shorter list.
- Importing a Favorites file skips photos with malformed IDs, and the Save message shows the file name safely, so a crafted file can't run code in the page.

## 2026-12-18

### Added
- Pausing and playing are plain to see: a "Paused" or "Playing" badge, a "Paused" pill in the corner while paused, and a ring around the button that fills up until the next photo.
- Zen mode's sounds can play outside Zen mode (Settings › Sound).

### Changed
- ‹ and › sit beside the Pause button in the middle instead of at the screen edges.
- Settings: the categories fold to one line saying what's chosen, so the panel is shorter on small screens.
- Settings is split into four tabs (Photos, Zen & Sound, Screen, Favorites) with Done always in view; on phones, settings take one line each, with menus in place of rows of buttons.

## 2026-12-17

### Added
- A check on pull requests that flags code changes without a CHANGELOG line (add the `no changelog` label for changes nobody will notice).
- Your own categories, like the Mac app: type any word in Settings and its photos come from the search Worker.

### Changed
- Downloads are reported to Unsplash, so they count for the photographer, as Unsplash's guidelines ask.
- Renamed from Nature Frames · Web to Pale Blue · Web, with the new logo, icons and brand guidelines, at a new address. Settings and Favorites carry over.
- Typed words say when they're waiting and retry.

### Fixed
- Zen mode's sound starts on the first click, tap or key.
- Merging typed-word results no longer uses up Unsplash requests.

## 2026-12-15

### Added
- Click or tap the weather for the full forecast on AccuWeather.

## 2026-12-14

### Added
- Parity with the Mac app: Zen mode, weather, sleep overnight, Not for me and more.
- Zen mode's Birdsong and Lo-fi beats sounds, made in the browser.
- A NASA category with NASA's own imagery (APOD, EPIC and the Image Library), with a short description, NASA credit and a Wikipedia link; a separate NASA (Unsplash) category.

### Changed
- In portrait, the clock and weather sit in the lower right with the credit above them.

## 2026-12-13

### Added
- First release as Nature Frames · Web: the website version of the Mac slideshow, with categories each visitor chooses.
- Touch-first controls and full screen from the Home Screen on iPhone and iPad.
- Favorites, with a Favorites-only slideshow, export and import to move them to the Mac app and back.
- Double-tap to favorite, pause and play, and an optional clock.
- Night mode, and "Right now" photos for the time of day and the season.
