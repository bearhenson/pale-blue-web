# Decision records

Short notes on the big choices in Pale Blue · Web: what we decided, why, and what it costs us. One file per decision, numbered in order. When a decision changes, write a new record that replaces the old one, and mark the old one "Replaced by" the new number rather than deleting it.

| No. | Decision | Status |
| --- | --- | --- |
| 0001 | `0001-photo-list-built-by-action.md`: a scheduled GitHub Action builds the photo list, so no key reaches the page | Accepted |
| 0002 | `0002-search-worker.md`: a Cloudflare Worker answers typed searches | Accepted |
| 0003 | `0003-keep-old-identifiers.md`: keep the Nature Frames identifiers after the rename | Accepted |
| 0004 | `0004-sagan-video-youtube-player.md`: play Carl Sagan's Pale Blue Dot video with YouTube's own player | Accepted |
| 0005 | `0005-ponytail-coding-rules.md`: follow the Ponytail coding rules in `AGENTS.md` | Accepted |
| 0006 | `0006-unsplash-tags-on-demand.md`: load the first three Unsplash tags only on request | Accepted |

## Writing a new one

Name it `docs/adr/NNNN-short-title.md` with the next number, create its Project Docs page in Notion first, and add a row above. Each record has:
- a title with its number, and a line with the date and status (Proposed, Accepted, or Replaced by NNNN)
- **Context:** the problem and what pushed us to decide
- **Decision:** what we chose, in a sentence or two
- **Consequences:** what gets easier, what gets harder, and what we gave up
