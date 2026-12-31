# Romantic Birthday Surprise Website ❤️

A dreamy, interactive, zero-build romantic birthday gift crafted with pastel blush pink, soft lavender, pearl white, and rose-gold tones.

## Quick Customization (Just 1 File!)

Open [config.js](config.js) in any text editor to personalize everything:

1. **Her Photo (Hero Section)**: Put her photo inside `images/` and update `hero.photo` in `config.js`.
2. **Polaroid Memories Gallery**: Add, edit, or remove entries in the `memories` array (`image`, `caption`, `date`, `note`).
3. **Love Letter**: Edit `loveLetter.salutation`, `paragraphs`, `closing`, `signature`, and `sealInitials`.
4. **Reasons She's Special**: Edit the `specialReasons` array.
5. **Birthday Date & Celebration**: Set `celebration.birthdayDate` (e.g. `"2027-02-14T00:00:00+05:30"`). When the countdown reaches zero, the page automatically switches into full Birthday Celebration mode with confetti and balloons.
6. **Timeline**: Add or edit chapters inside `timelineMoments`.
7. **Final Surprise**: Customize `finalSurprise` message, promise quote, and closing signature.
8. **Background Music**: Automatically plays `audio/melody.mp3` in a continuous loop when entering the site (if a browser blocks unmuted autoplay, playback starts on the first tap, click, or keypress). To use another song, drop an MP3 into `audio/` and update `music.audioSrc` in `config.js` (or leave `audioSrc: ""` for the built-in music-box melody). Set `music.autoplay: false` to disable autoplay.

## How to View

Simply double-click `index.html` in any modern browser, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.
