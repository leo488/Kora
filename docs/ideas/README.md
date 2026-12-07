# Ideas — parked until Leo asks for them

## Refreeg home thumbnail: new cut from the main launch film (parked 7 Dec 2026)

**The request:** make the Refreeg thumbnail on the home page from the main launch
film ("Main-Launch-refreeg.mp4", 4K, 56s), using only these parts:

1. The opening scene: the lady picks up her phone and the notifications come in.
2. The plain white interface scrolling through the steps (Open Refreeg → Create your
   wishlist → Add what you want → Share your link → Let them chip in, then the empty
   "My wishlists" screen).
3. The logo outro.

Then back to the blue still that was there before, and loop.

**Already made and ready:** `docs/ideas/refreeg-thumb-cut.mp4` (13.3s, 1920 wide, no sound).
Cuts from the source: 0–6.0s, 19.4–25.3s, 54.4s–end, joined with 0.3s fades.

**To use it:** copy it over `src/assets/refreeg/refreeg-launch-thumb.mp4` and set the
Refreeg film's `durationMs` to `13300` in `src/data.ts`. The still-first, play-once,
back-to-the-still behaviour is already in place.
