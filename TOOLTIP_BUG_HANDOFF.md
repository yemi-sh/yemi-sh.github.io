# Handoff: Skill-pill tooltip requires two taps on mobile (fix applied, needs on-device verification)

Last updated: August 20, 2026

## Symptom
On the portfolio site (`yemi-sh.github.io`), tapping a skill pill (e.g. "Python") in the
Skills section does nothing on the first tap. A second tap on the same pill shows the
tooltip correctly. Desktop hover works fine every time. Reported while testing via an
ngrok tunnel to a phone — but this is very unlikely to be ngrok-specific; it's almost
certainly a mobile browser touch-event quirk that would reproduce the same way once
live on GitHub Pages.

## Where the relevant code lives
- `script.js` — function `initPillTooltips()`, near the bottom of the file
- `style.css` — `.pill`, `.pill--tooltip-source`, `.shared-tooltip` rules
- `index.html` — the `<div id="shared-tooltip">` element and the pills themselves
  (`<span class="pill" data-tooltip="..." tabindex="0">`)

## What the current code does
One shared tooltip `<div>` is repositioned and refilled with text on interaction,
instead of a separate tooltip per pill. Desktop (real hover/pointer) gets
`mouseenter`/`mouseleave`/`focus`/`blur` listeners. Touch-only devices (detected via
`window.matchMedia("(hover: hover) and (pointer: fine)")` being false) instead get a
single `click` listener per pill that toggles the tooltip, plus a `document`-level
click listener that closes it when tapping elsewhere.

## What's been tried, in order, and why each didn't fix it
1. **Fixed a real HTML bug** — the `<script>` tag was originally placed *before* the
   `#shared-tooltip` div in the HTML, so `document.getElementById` ran before that div
   existed and silently found nothing. This was a genuine bug and needed fixing, but
   fixing it alone didn't resolve the double-tap issue — it was a separate problem.
2. **Wrapped `.pill:hover` in `@media (hover: hover)`** — theory: iOS-style browsers
   treat the first tap on a `:hover`-styled element as "simulate hover" and only fire
   `click` on the second tap. This changed the *symptom* (the pill no longer visually
   raises/highlights on the first tap) but did **not** fix the underlying issue — the
   tooltip still doesn't appear until the second tap. This suggests the CSS `:hover`
   rule was not the (only) cause.
3. **Split hover-path and touch-path JS listeners entirely** (current state, described
   above) — theory: a single tap was firing both a synthetic `mouseenter` and
   `mouseleave` in quick succession, showing and immediately hiding the tooltip within
   the same tap. Removing all hover-related listeners for touch devices should have
   eliminated that race entirely. Per the user, this **still did not fix it** — first
   tap does nothing, second tap works.

## Honest assessment
Three plausible, individually reasonable theories have now been tried and none fully
fixed it. That pattern — the *reported* behavior staying identical (or nearly so)
across structurally different fixes — usually means the real cause hasn't been
correctly identified yet, and further theorizing without directly observing the device
is not a good use of time.

## What would actually resolve this
All fixes so far were reasoned from documentation/known browser quirks, not from
watching the real behavior on the real device. Every attempt in this session to verify
anything with a live browser failed for infrastructure reasons (no network access to
install a browser in Claude's sandbox; the user's own machine's `curl` was blocked from
reaching some external hosts partway through the session). The next real step should be
**actually inspecting the live event sequence on the phone**, e.g.:

- Use Safari's or Chrome's remote-debugging tools (connect the phone to a computer via
  USB, then open `chrome://inspect` on Android or the Safari Develop menu on iOS/macOS)
  to watch the Console/Elements panel while tapping a pill on the real device. Add a
  few `console.log()` lines inside `showTooltip`, `hideTooltip`, and each event
  listener to see exactly which events fire, in what order, on a real first tap.
- Specifically check: does `click` fire at all on the first tap? Does anything else
  (a scroll, a `touchmove`) get triggered that might be interfering — e.g. if the
  Skills section is being scrolled into view via the page's `IntersectionObserver`
  reveal animation at the same time the tap lands, a `touchmove`-vs-`tap` disambiguation
  by the browser could be swallowing the first tap's click.
- Worth ruling out: whether `event.stopPropagation()` in the touch click handler is
  interacting badly with the `document` click listener in an unexpected order on this
  specific browser.

## Fix #4 (applied, not yet verified on a real phone)
`style.css`'s `.pill` rule had `cursor: default;` set unconditionally (not
touch-specific). This matches a documented iOS Safari quirk: for a non-native-clickable
element (a `<span>`, not a link/button), Safari decides whether to fire `click` on the
*first* tap by checking whether the element looks "clickable" — one of the signals it
uses is `cursor: pointer`. Without it, the first tap only arms/simulates a hover-like
state and the real `click` doesn't fire until the second tap — independent of any
`:hover` CSS rule or JS listener setup. This is a different layer than fixes #1–3, which
is consistent with why none of them resolved it.

Changed `cursor: default` to `cursor: pointer` on `.pill` (style.css:312). This is a
one-line, low-risk change with no JS or HTML changes needed. Still needs to be verified
on an actual mobile device — the sandbox environment used to reason about this has no
way to run a real browser, so this has not been directly observed fixing the issue.

## Current file state
All three files (`index.html`, `style.css`, `script.js`) have the fixes from points 1–3
above already applied, plus fix #4 in `style.css`. Nothing is broken by them — desktop
still works. If fix #4 does *not* resolve it on-device, the next step is the live
event-sequence inspection described above (remote debugging + console.log in
showTooltip/hideTooltip/each listener) since four independent theories will have then
been tried.
