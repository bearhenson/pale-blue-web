# Pale Blue · Web design

How the website looks and behaves on screen, as of 18 December 2026. The logo, colours and type for the brand are in `BRAND.md`; what each feature does is in `README.md`; how the code fits together is in `ARCHITECTURE.md`. The Mac app follows the same design (see its own `DESIGN.md`).

## Principles

- **The photo comes first.** Text and controls stay hidden except the brief credit on each new photo, or while the mouse moves or after a tap. A click or tap on the photo fades them away again.
- **Calm, never busy.** Slow drift, gentle transitions, nothing that blinks or bounces. Zen mode slows it all further.
- **One look for every control.** Round, frosted "glass" buttons: a dark see-through fill (`--glass`, black at 38%) with a thin white edge (`--line`) and a blurred backdrop. Pills (hint, notes, link buttons) use the same glass. The one accent colour is `--blue` (#3b82f6), for the chosen option and the main button.
- **Every photo is credited.** The photographer's name and links to Unsplash (or NASA's credit) are always part of the credit.
- **Plain words.** Labels say what happens, and tooltips give the keyboard shortcut.

## Where things are on screen

| Place | What sits there |
| --- | --- |
| Top left | ✕ when Pale Blue fills the screen (shows and fades with the controls), then the "❚❚ Paused · tap ▶ to play" pill (or "Space to play"), while paused |
| Top right | The hint pill and ? How to; below ?, in one column: ⚙︎ Settings, ⤢ full screen, ⤓ download, ♥ Favorites, 👎 Not for me (as on the Mac; it fits even an iPhone mini on its side) |
| Middle | ‹ previous, ❚❚ Pause / ▶ Play, › next, side by side. While playing, a thin white ring around Pause fills up until the next photo. "❚❚ Paused" or "▶ Playing" pops up just above it for a moment. All three sit on top of everything else on the photo (the credit, its links, the map) |
| Bottom left | The credit: category, title (serif), byline, place, the small map and local time, the link pills |
| Bottom right | Weather above the clock (both optional). They stay on, or fade away a chosen number of seconds after each new photo and come back with the controls. In portrait the credit sits just above them |

The ✕ (top left, as on the Mac; the Paused pill sits beside it) shows only when Pale Blue fills the screen: in full screen it leaves full screen, in an installed app window it closes it, and on iPhone and iPad (where a Home Screen app can't close itself) it says to swipe up. It always pauses and stops the sound first. In an ordinary browser tab there's no ✕: the page is closed with the browser. All controls stay clear of the notch, rounded corners and home bar (`env(safe-area-inset-*)`).

## Touch

Swipe left or right for the next or previous photo (the photo follows the finger), tap for the options, double-tap for ♥, press and hold for Settings, swipe up to pause and stop the sound (like ✕; leaving for another app does the same). Touch screens get bigger targets (44 px).

The How to guide shows on the first visit (after Settings, when that opens first) and from the ? button or key: each button with its own icon (copied from the real button), then the keys (computers and iPads) and the gestures (touch screens), in two columns where there's room. Each of those parts folds open and closed with a chevron, folded each time the guide opens, so it fits a phone without scrolling.

Each round button's tooltip is its line from the guide, without the icon. Desktop browsers show it as the usual tooltip. On touch screens, where Safari shows none, a mouse or trackpad resting on a button gets the same words in a small dark pill beside it, or above ‹ ❚❚ ›, which fades with the buttons.

## Settings

A frosted panel in six tabs, so each part fits a small screen:

| Tab | What's in it |
| --- | --- |
| Photos | Categories (folded to one line that says what's chosen; tap to open, with Edit list and Add your own), time on each photo, transition, filter |
| Zen & Sound | Zen mode, its sound and volume, Play it outside Zen mode too ("Zen" on phones, so the tabs fit); under a thin line, Why Zen mode calms (Photos, Sounds, a caveat in small grey type, and two pill links: Read the research, How Zen mode works), sized so the tab still fits the iPad mini without scrolling |
| Screen | Keep the screen awake, clock, weather, fade the date, time and weather, night mode, sleep overnight |
| Favorites | Export and Import ♥ Favorites, Hidden with 👎 |
| About | The tagline, why Pale Blue exists, why "Pale Blue" (Voyager 1's pale blue dot, with Carl Sagan's words in the serif), Carl Sagan reading it (a small 16:9 poster beside the name's story, under it on phones, drawn like the logo, with a round glass ▶; a click puts YouTube's player in its place; ⤢ Full screen and Watch on YouTube under it), two pill links (Sagan's Pale Blue Dot at The Planetary Society, Voyager's photo at NASA) |
| Credits | The tagline (“Made with care, free for everyone.”), who made Pale Blue (Scott Henson and Claude, an AI by Anthropic) and that it's freely available, then Photos (Unsplash; NASA's three sources, as NASA asks), Carl Sagan (his book, the estate's video, the Voyager photo) and Also (weather, maps, sound), with a link on every name it credits, in two columns on wide screens (900 px or more). Dates follow the reader's language and region settings |

The heading, the tabs and Done stay put while a tab scrolls, and the panel keeps one height, so switching tabs doesn't make it jump. On the first visit Settings opens on Photos with the categories open, and Done reads Start.

## Small screens

The design points are an **iPad mini in landscape** (1133 × 744) and an **iPhone mini in portrait** (375 wide). On the iPad mini every settings tab fits without scrolling, Credits included (About, which is reading, scrolls). On phones (640 px wide or less):
- a setting's name and its menu share one line, with the description in small text under the name;
- the rows of buttons (Transition, Filter, Clock, Weather) become one-line menus, kept in step with the buttons;
- the tabs take the width their names need, so all six fit (down to 320 px);
- category notes wrap under their names, and Done fills the width at the bottom.

On short screens (phones in landscape) the heading shrinks and the welcome line hides.

## Motion

- Drift toward a random point (wide photos pan across tall screens, moved with a transform: the photo is laid out at full width and slides across).
- Transitions with Web Animations: Cross-fade, Fade to Black, Slide, Push or Zoom; Zen mode always uses a 4-second cross-fade.
- Controls fade in and out over 0.4 s; the credit over 1.2 s. A click or tap on the photo fades ‹ ❚❚ › in 0.15 s and leaves the rest up for 2.5 s before they fade.

## Type and colour

- Titles: a serif (New York, Iowan Old Style, Palatino or Georgia). Everything else: the system font.
- White text with a soft dark shadow, over a dark gradient at the bottom of the screen.
- ♥ fills red; Edit list's ⊖ is red; the chosen option and main buttons are blue.

## Keeping the website and the Mac app alike

The two share this design: the same controls in the same places, the same Settings tabs, the same words. Where they differ, it's because of the platform. Change both together, and note any gap in the Parity section of `ROADMAP.md`.
