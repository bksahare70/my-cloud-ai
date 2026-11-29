# MY CLOUD AI — Complete Responsive Package

This package is based on the supplied `my-cloud-ai-main` repository archive. Existing pages, Studio files, Cloud client, My All Files integration, and the supplied `config.js` are preserved.

## New universal UI layer
- Universal floating/inline navigation dock on active pages.
- Browser Back/Forward and page Top/Bottom controls.
- Text-field Undo/Redo helper (best effort; browser-native editor history still applies).
- Brightness slider (50–150%) and text size (80–150%).
- Font family choices: System, Arial, Verdana, Georgia, Monospace.
- Light, Dark, System theme and editable accent colour.
- Gallery photo background, resized/compressed locally in the browser.
- Horizontal/vertical dock, top/bottom placement, floating/inline placement, left/center/right alignment.
- Smooth UI transitions with a switch to disable animations.
- Dashboard/tool-card drag reordering and custom gallery icons (where cards are supported).
- New Hindi/English-friendly manual and problem-report helper.

## Installation
1. Keep a backup of the current GitHub repository.
2. Extract this ZIP. Upload the files inside the `my-cloud-ai-main` folder to the repository root, preserving names and paths.
3. Replace matching files when GitHub asks. Keep backup pages.
4. `config.js` is preserved from the supplied archive. If your live GitHub version has a newer working Supabase URL/public publishable key, keep that live version instead of overwriting it.
5. Commit the upload and wait for GitHub Pages to deploy.

## Settings storage
UI preferences and gallery images are saved in this browser's localStorage. They do not automatically sync to other devices. Clearing browser site data may reset them. Custom tool icons and card order are also browser-local.

## Important limitations
- GitHub Pages is static hosting. This package does not add a private backend, self-hosted AI models, GPU, unlimited storage, or background automation.
- Supabase Auth/Storage still require the existing project configuration and correct private-bucket policies.
- AI generation depends on each external provider's account, API access, quota, service availability and pricing. ₹0/free usage cannot be guaranteed by the website.
- Undo/Redo works on supported text fields; it cannot reliably reverse actions inside every third-party embedded editor.
- The Help panel prepares a problem report; it does not automatically diagnose or fix every issue.
- Test login and cloud storage with non-sensitive files before relying on them.

## Test checklist
- Open dashboard and every main Studio page.
- Open Settings and test brightness, font, theme, accent colour, gallery image, navigation placement and animation switch.
- Test Back/Forward and Top/Bottom buttons.
- Reorder tool cards and set a custom icon where available.
- Test text Undo/Redo in Coding Studio and another text field.
- Open `MY-CLOUD-AI-MANUAL.html`.
- Test login, upload, download and delete using a harmless test file.
