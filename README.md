# Daria Yarkovska · Portfolio

Open dist/index.html directly in a modern browser. No npm, build or API keys are needed. For a local server run `python3 -m http.server 8000 --directory dist`. To put the site on another host, serve the contents of dist as static files.

## Editing the draft

- dist/content.js holds the homepage text, project catalogue, approximate order, track assignment and slide captions. Each project has one stable id. For example, #project/fdf opens its preview directly.
- Put new pictures into dist/media and set the photos object near the top of content.js. For example, use `const photos = {arduino: "media/robot.webp", volley: "media/volleyball.jpg"};`. Landscape pictures work best for covers. For the hero, change the portrait path in index.html. The stories object accepts [caption, path] pairs for photos, WebM or MP4. A single item hides navigation automatically.
- dist/art.js draws interim cover illustrations. The FdF frame is from the project demo. The TrueTwin slides are from the team deck.
- dist/map.js controls projection, filters and display modes. The oblique projection keeps the left edge lower. Both views use ring() to show the same track colours. To check for colour or ordering regressions, run `node verify.cjs`.
- dist/app.js handles navigation and project previews. dist/style.css controls colors and layout.

Before public release, confirm the relative order and individual roles, review all team images and slides, and add an up-to-date CV and preferred public email if desired. Contact currently goes to LinkedIn.

## Optional lab style

Add `?style=lab` to the homepage address to load lab.css and lab.js. The usual address keeps the original style. The lab variant reuses the project data, gallery, filters, map and dialogs. Its playful illustrations apply only to the temporary covers on the homepage. Switch between the photo and the C++ bio under the portrait.

## Language and appearance

Both designs start in Auto. The first supported browser language wins (English, German or Ukrainian), with English as the fallback. The color scheme follows the operating system or browser. Both react to changes while the page is open. Visitors can override each setting separately or select Auto to clear it. Overrides live in local storage when available.

Review the German and Ukrainian drafts in dist/translations.js. Each entry uses the English text as its key, followed by German and Ukrainian. When editing English copy, update the matching key. Missing entries fall back to English. Translations ship with the page and work offline. Screenshots, slide artwork and source code stay in their original language.

Run `node verify.cjs` to check the catalogue, map, language selection and themes.

## Media and language conventions

The public checkout uses illustrated covers and the existing public slides. Keep `includeMedia` in `dist/collection.js` false unless approved media is present in `dist/media/gallery/`. The optional gallery paths and captions are in `dist/content.js`. For video slides, use a caption, video path and WebP poster. The player loads on demand. New raw photos, videos and presentation files should stay outside the repository.

Keep code, file names, technology labels, technical tracks and programming jokes in English. Use `translate="no"` for inline exceptions and translate the surrounding copy separately.
