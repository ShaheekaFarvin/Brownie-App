# Replacing the placeholder frames
Current frames are generated PLACEHOLDERS. To use the real animation:
1. Make one video of the 7 stages (ingredients > mixing > pouring > baking > baked > cutting > final product).
2. Desktop frames (landscape, ~70-150):
   ffmpeg -i brownie.mp4 -vf "fps=12,scale=1920:-2" -c:v libwebp -quality 70 desktop/frame_%04d.webp
3. Mobile frames (keep subject centred, ~35-60, smaller):
   ffmpeg -i brownie.mp4 -vf "fps=6,scale=720:-2" -c:v libwebp -quality 65 mobile/frame_%04d.webp
4. Delete the old frames, then set `count` for both in src/config/sequence.js to the new totals.
Tip: target under ~8 MB (desktop) and ~2 MB (mobile) total.
