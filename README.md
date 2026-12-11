# Rahul & Vaishnavi — Wedding Invitation

A mobile-first React + Vite wedding invitation.

## Run locally
```bash
npm install
npm run download:door-assets
npm run dev
```

## Experience
1. The supplied traditional door poster appears on launch.
2. The supplied MP4 plays immediately as the opening scene.
3. When the video ends, it remains paused on the final open-door frame. The invitation text and **Tap to Open** button appear over that frame.
4. Tapping **Tap to Open** opens the continuous scrolling invitation: Blessing, Our Story, Our Families, Wedding, Venue and Thank You.

## Scrolling-page backgrounds
Six locally bundled blush/cream Hampi and Indian classical-music artworks are applied to the six scrolling sections. The center is intentionally pale so invitation text remains the focus. Matching gold ornaments at the top and bottom of each image help the stacked mobile pages feel continuous.

The six images are in `public/assets/page-backgrounds/`.

## Opening video
The user-provided opening scene is bundled locally at:
- `public/assets/wedding-door-opening.mp4`
- `public/assets/wedding-door-final-frame.jpg` (fallback still)

The video is muted for reliable autoplay on mobile browsers. It stays mounted and paused on its final frame after playback; the invitation text and Tap to Open button are layered over that frame.
# invitation
# invitation
