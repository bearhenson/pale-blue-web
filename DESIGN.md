# Pale Blue · Web design

How the website looks and behaves on screen. The logo, colours and type for the brand are in `BRAND.md`; what each feature does is in `README.md`; how the code fits together is in `ARCHITECTURE.md`. The Mac app follows the same design (see its own `DESIGN.md`).

## Principles

- **The photo comes first.** Text and controls stay hidden except the brief credit on each new photo, or while the mouse moves or after a tap. A click or tap on the photo fades them away again.
- **Calm, never busy.** Slow drift, gentle transitions, nothing that blinks or bounces. Zen mode slows it all further.
- **One look for every control.** Round, frosted "glass" buttons: a dark see-through fill (`--glass`, black at 62%) with a thin white edge (`--line`) and a blurred backdrop. Pills (hint, notes, link buttons) use the same glass. The one accent colour is `--blue` (#285ead), for the chosen option and the main button.
- **Every photo is credited.** The photographer's name and links to Unsplash (or NASA's credit) are always part of the credit.
- **Plain words.** Labels say what happens, and tooltips give the keyboard shortcut.

## Where things are on screen

| Place | What sits there |
| --- | --- |
| Top left | ✕ when Pale Blue fills the screen (shows and fades with the controls), then the "❚❚ Paused · tap ▶ to play" pill (or "Space to play"), while paused |
| Top right | The hint pill and ? How to, followed by Settings, Full screen, Download, Favorites and Not for me. On short screens the controls run across the top. |
| Middle | ‹ previous, ❚❚ Pause / ▶ Play, › next, side by side. While playing, a thin white ring around Pause fills up until the next photo. "❚❚ Paused" or "▶ Playing" pops up just above it for a moment. The three controls sit above the credit on phones in portrait and to its right in short landscape views |
| Bottom left | The credit: category, title (serif), byline, place, the small map and local time, the link pills |
| Bottom right | Weather above the clock (both optional). They stay on, or fade away a chosen number of seconds after each new photo and come back with the controls. In portrait the credit sits just above them |

The ✕ (top left, as on the Mac; the Paused pill sits beside it) shows only when Pale Blue fills the screen: in full screen it leaves full screen, in an installed app window it closes it, and on iPhone and iPad (where a Home Screen app can't close itself) it says to swipe up. It always pauses and stops the sound first. In an ordinary browser tab there's no ✕: the page is closed with the browser. All controls stay clear of the notch, rounded corners and home bar (`env(safe-area-inset-*)`).

## Touch

Swipe left or right for the next or previous photo (the photo follows the finger), tap for the options, double-tap for ♥, press and hold for Settings, swipe up to pause and stop the sound (like ✕; leaving for another app does the same). Touch screens get bigger targets (44 px).

## How to use Pale Blue

The guide opens from **?** and after the first visit’s Settings. **Guide**, **About**, **Credits** and **Full Screen** share the panel. Tabs and **Done** stay visible while each page scrolls. Arrow keys, Home and End move between tabs. Escape closes the panel and returns focus to **?**.

| Tab | What’s in it |
| --- | --- |
| Guide | The buttons open first. Keyboard shortcuts and gestures are available where the device supports them. |
| About | The tagline, why Pale Blue exists, why "Pale Blue" (Voyager 1's pale blue dot, with Carl Sagan's words in the serif), Carl Sagan reading it (a 16:9 poster beside the story on wide screens and above it on phones, drawn like the logo, with a round glass ▶; a click puts YouTube's player in its place; ⤢ Full screen and Watch on YouTube under it), two pill links (Sagan's Pale Blue Dot at The Planetary Society, Voyager's photo at NASA) |
| Credits | The tagline (“Made with care, free for everyone.”), who made Pale Blue (Scott Henson with Claude Code from Anthropic and CODEX from OpenAI) and that it's freely available, then Photos (Unsplash; NASA's three sources, as NASA asks), Carl Sagan (his book, the estate's video, the Voyager photo) and Also (weather, maps, sound), with a link on every name it credits, in two columns on wide screens (900 px or more). Dates follow the reader's language and region settings |
| Full Screen | Shows relevant steps for Apple mobile devices, Android, computers, TV browsers and other devices. Browser support determines whether it offers Enter Full Screen. When running as a web app, the tab confirms the current mode. The slideshow’s full-screen button leads here on Apple mobile devices and when the browser can’t enter full screen directly. |

Each round button's tooltip is its line from the guide, without the icon. Desktop browsers show it as the usual tooltip. On touch screens, where Safari shows none, a mouse or trackpad resting on a button gets the same words in a small dark pill beside it, or above ‹ ❚❚ ›, which fades with the buttons.

## Settings

A frosted panel in four tabs, so each part fits a small screen:

| Tab | What's in it |
| --- | --- |
| Photos | Categories (folded to one line that says what's chosen; tap to open, with Edit list and Add your own), time on each photo, transition, filter |
| Zen & Sound | Zen mode, its sound and volume, Play it outside Zen mode too ("Zen" on phones, so the tabs fit); under a thin line, Why Zen mode calms (Photos, Sounds, a caveat in small grey type, and two pill links: Read the research, How Zen mode works) |
| Screen | Keep the screen awake, clock, weather, fade the date, time and weather, night mode, sleep overnight |
| Favorites | Export and Import ♥ Favorites, Hidden with 👎 |

The heading, the tabs and Done stay put while a tab scrolls, and the panel keeps one height, so switching tabs doesn't make it jump. On the first visit Settings opens on Photos with the categories open, and Done reads Start.

## Small screens

The primary devices are the iPhone 13 mini and iPad mini 6, each in portrait and landscape. The layouts also support a Mac browser window and narrower windows at larger page zoom.

- Settings uses a fixed header and Done button with scrollable content. On phones, Transition, Filter, Clock and Weather use native menus. Category descriptions wrap below their labels.
- On short screens, the photo actions use a row and the credit scrolls within its available space. Landscape keeps the credit beside the transport so it remains available while viewing and navigating.
- Dialogs respect the available viewport and safe areas. Primary touch controls aim for 44 CSS px. Reduced motion removes interface transitions and photo drift. Reduced transparency uses solid panel surfaces.

## Local design audit

Scott verified Full Screen on iPhone 13 mini and iPad mini 6 in both orientations, including launching Pale Blue from the Home Screen and exiting. The remaining device checks below cover the wider design audit.

| Area | Finding and local change |
| --- | --- |
| Orientation and hierarchy | The original vertical tool column consumed nearly the full height in phone landscape. A horizontal row preserves 44 px touch targets, and transport and credit have separate space. Portrait keeps the column and gives long credit and map content a scrollable area. |
| Findability | Settings contains Photos, Zen & Sound, Screen and Favorites. How to use contains Guide, About, Credits and Full Screen. The control guide opens immediately. |
| Reading and dismissal | The original guide scrolled its dismissal away and treated Enter as a global close. The new guide pins Done and uses a native modal dialog, with keyboard tab navigation and return focus. |
| First use and recovery | The first visit keeps category selection and Start visible. Loading and empty states have readable messages. When photos are unavailable, Try again reloads the photo list using saved preferences. |
| Legibility | Darker glass improves contrast over bright photos, and the main blue button provides about 6.4:1 against white. Photo credit contrast still varies with the image. Settings and Guide keep their text readable over a more opaque surface. |

### Verification

| Check | Evidence |
| --- | --- |
| WebKit layouts | iPhone portrait 375 × 660, landscape 812 × 320; iPad portrait 744 × 1000, landscape 1133 × 650; Mac 1440 × 820. These browser viewport sizes allow for toolbar space. Stress views at 320 × 256 and 320 × 180 also passed. |
| Playback and navigation | Play/Pause, Favorites, Not for me, Settings and the guide worked in the checked viewports. In short stress views the guide and Settings keep a scrolling body and reachable Done. |
| Full Screen help | WebKit device profiles covered iPhone and iPad in both orientations, Android Chrome, an Android tablet presenting a desktop identity, Mac, Windows, Chromebook, TV, an unknown browser and Home Screen mode. Tests exercised entering, leaving and a rejected request with a simulated Fullscreen API. Scott confirmed the local preview’s Full Screen flow on iPhone 13 mini and iPad mini 6 in portrait and landscape, including Home Screen launch and exit. Android, Chromebook and TV paths were checked in emulation. |
| Mac Safari | First visit, Guide, keyboard navigation to About and Credits, Escape and return focus to **?** checked on the live HTTPS preview. |
| Recovery | WebKit exercised Hide this photo and Show them again, a missing photo catalogue and successful Try again. |
| Video | WebKit verified the embedded frame is created on activation and removed on leaving About using a test fixture. Live YouTube playback, full screen and system audio are pending device checks. |

### Acceptance checks

On iPhone 13 mini and iPad mini 6, open the local HTTPS preview in Safari. In both orientations, reveal the controls and check the credit and map, pause and resume, navigate to another photo, and open each Settings and How to use tab. Scroll to the end of About and Credits and use Done. Check expanded and collapsed Safari bars, the Home Screen preview if used, one long NASA credit, and the device-specific Full Screen tab. Tap the slideshow’s full-screen button to check that it opens Full Screen directly on each Apple mobile device.

Repeat the essential flows at 200% Safari page zoom and with VoiceOver on. Verify selected tabs, the dismissal and return focus, and access to the photo controls from the screen reader. Record device and OS, orientation, zoom, and the expected and actual result. WebKit viewport measurements support layout review. Safari browser chrome, device safe areas, touch accuracy and VoiceOver require device evidence.

## Motion

- Drift toward a random point (wide photos pan across tall screens, moved with a transform: the photo is laid out at full width and slides across).
- Transitions with Web Animations: Cross-fade, Fade to Black, Slide, Push or Zoom; Zen mode always uses a 4-second cross-fade.
- Controls fade in and out over 0.4 s; the credit over 1.2 s. A click or tap on the photo fades ‹ ❚❚ › in 0.15 s and leaves the rest up for 2.5 s before they fade.

## Type and colour

- Titles: a serif (New York, Iowan Old Style, Palatino or Georgia). Everything else: the system font.
- White text with a soft dark shadow, over a dark gradient at the bottom of the screen.
- ♥ fills red; Edit list's ⊖ is red; the chosen option and main buttons are blue.

## Keeping the website and the Mac app alike

Both apps share the same Settings categories and put About and Credits under How to use. The Web guide adds Full Screen instructions for browsers and Home Screen apps. Note platform differences in the Parity section of `ROADMAP.md`.

## Mute and unmute

The speaker button sits directly below Settings, using the same round glass button, spacing, hover treatment and shared show/hide animation. The icon changes between a speaker with waves and a crossed-out speaker; its accessible name and hover tip say Mute sound or Unmute sound. The guide explains it. Muting is remembered without changing the selected sound or volume. The output gain changes quickly to avoid a lingering sound or click. Unmuting respects Sound: Off, sleep and video playback. Touch targets inherit the existing 44 CSS pixel size and short screens keep the horizontal toolbar.

Verification (2026-12-26): the Node self-check verifies output gain, icon/name updates and unchanged sound/volume, including unmute while sound is unavailable. Chromium emulation checked 1280 × 800, 375 × 812, 812 × 375, 744 × 1133 and 1133 × 744: click/tap, keyboard Space, saved settings, on-screen bounds, 44 pixel touch targets and shared fade/pointer suppression passed; screenshots were inspected. Physical iPhone/iPad touch accuracy, Safari audio behavior, listening on physical audio hardware and VoiceOver remain unverified.

## Unsplash descriptions

The photographer's optional description sits directly below the serif title and above the photographer credit, in the existing system-font caption style. Empty descriptions and descriptions matching the title (ignoring case and surrounding whitespace) are omitted. It wraps to three lines, then truncates; the existing photo link opens the full description on Unsplash. NASA keeps its explanation below its byline. Text follows the credit's existing show/hide and reduced-motion behavior. Favorites preserve the optional description between Mac and web. No additional API requests are needed.

Verification (2026-12-26): Chromium emulation exercised 375 × 660 and 812 × 320 phone layouts, 744 × 1000 and 1133 × 650 tablet layouts, and 1440 × 820 desktop. Checks covered title → description → photographer order, horizontal bounds, missing/long/plain-text descriptions and recovery between them; phone portrait/landscape and desktop screenshots were inspected. The shared slim function passed missing/blank/duplicate/fallback-title and premium-photo checks. Newly refreshed catalogue and search results retain descriptions; older catalogue entries, cached searches (up to six hours) and Favorites without this field remain valid and gain no retroactive text. These checks used a fixture, rather than the live feed. VoiceOver, enlarged-text testing and physical-device review of this new caption remain unverified; no new accessibility conformance claim is made.

Release verification (2026-12-26): merged in web PR #43 (main c078164). GitHub Pages publication and the one requested photo-refresh run both succeeded; the live app.js contains the new caption rendering and the published catalogue contains 392 Unsplash photos with descriptions. The search Worker was deployed with the shared mapper (version 6a015c5e-50f5-4667-ae54-6d338db0d1ca). Existing search-cache entries expire normally within six hours.

## On-demand photo tags

Unsplash photos show a Show tags pill below the photographer credit. One click replaces it with Loading tags, then up to three tag pills in API order. Each opens that subject's photo search on Unsplash. An empty answer says No tags provided; a busy allowance or failure offers a retry. NASA has no tag control. Successful answers are reused and travel with Favorites files. Tags appear and fade with the credit; no tag requests happen in the background. Web tag targets are at least 44 CSS px and wrap on narrow screens; keyboard focus moves to the resulting link or retry control, and status changes use a polite live region.

Verification (2026-12-26, locally implemented): The shared mapper and Worker tests passed for ordered tags, cached and empty answers, invalid IDs/origins, hourly reserve, visitor throttling, malformed responses and network recovery. Chromium emulation at 375 × 660, 812 × 320, 744 × 1000, 1133 × 650 and 1440 × 820 verified no background tag requests, first-three links, 44 px targets, horizontal bounds, keyboard activation/focus, persisted cache and busy/empty retries. Phone portrait/landscape screenshots were inspected. These automated checks used fixtures. Live API/installed-app verification is recorded after deployment. VoiceOver and physical iPhone/iPad testing remain unverified.
