# 0004. Play Carl Sagan's Pale Blue Dot video with YouTube's own player

Date: 2026-12-19 · Status: Accepted

## Context
Scott wanted the About tab to let people hear Carl Sagan read the Pale Blue Dot passage without leaving Pale Blue. The official video ("Carl Sagan's Pale Blue Dot OFFICIAL") is on the Carl Sagan estate's YouTube channel, `carlsagandotcom`, and its owner allows it to play on other sites (YouTube's oEmbed answers for it). The estate owns the copyright and YouTube's terms don't allow downloading videos, so we can't host the file ourselves.

## Decision
The About tab shows a poster drawn like the logo (a pale blue dot in a sunbeam). A click replaces it with YouTube's privacy-enhanced player (`youtube-nocookie.com/embed/GO5FwsblpT8`, with `rel=0`) playing the video in place; nothing loads from YouTube before the click. Zen sound rests while it plays, and the player is removed when How to use Pale Blue closes or another tab is chosen. A "Watch on YouTube" link stays underneath. The Mac app does the same (its own decision record).

## Consequences
- Visitors hear Sagan without leaving the page, free and with no key.
- A new outside service: once someone clicks, YouTube sees their visit. It may show an ad, and suggestions at the end (kept to the same channel by `rel=0`).
- If the estate removes the video or turns off embedding, the player shows YouTube's error; the link still works, or the video id changes in one place (`SAGAN_VIDEO` in `site/app.js`).
- Offline, the video can't play.
