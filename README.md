# ’Twas the Night Before Christmas

Clement Clarke Moore's 1823 poem (public domain) as a tap-along bedtime picture book.
Plain HTML, CSS and JavaScript. All the art is hand-written SVG and all the sound is
synthesized in the browser, so there are no image or audio files and no build step.

**Read it:** https://markeichenlaub.github.io/night-before-christmas/

- Turn pages with the arrows, a swipe, the arrow keys, or the string of lights.
- Tap anything. A mouse hides on every page.
- Dotted words explain themselves when tapped.
- Names on the stockings: use the link on the cover, or add `#for=Holly,Jack` to the
  address. Names stay in that browser; nothing is sent anywhere.

## Files

- `js/art.js`: the shared drawings (St. Nick, reindeer, sleigh, rooms, toys)
- `js/scenes.js`: the cover, 14 stanzas and the last page, with what each tap does
- `js/sound.js`: sound effects and music-box tunes
- `js/app.js`: page turning, sparkles, speech bubbles, read-aloud, layout

To work on it, run `python -m http.server` here. `#p=6` opens page 6.

Fonts: Alegreya and Berkshire Swash, both under the SIL Open Font License.
