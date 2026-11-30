# MY CLOUD AI — Universal Mobile + Desktop Upgrade

This is the complete replacement package based on the uploaded 48-file MY CLOUD AI project. Existing pages, cloud scripts, backup pages and configuration are retained; the shared interface and requested pages are upgraded.

## Included upgrades

- Animated MY CLOUD AI opening screen on the first page open in a browser tab.
- Live local device clock with date and seconds.
- Global navigation on all active pages: Home, Back, Forward, Apps, Top, Bottom, Undo, Redo, Settings and Hide/Reopen.
- Mobile bottom quick navigation and an app-launcher grid for the main MY CLOUD AI pages.
- Smooth internal page transitions and optional touch feedback.
- Shared settings: Light/Dark/System theme, accent colour, brightness, text scale, font, high contrast, app icon size, navigation position/layout, animation switch, touch effects, clock visibility, assistant visibility and compact layout.
- Built-in website guide assistant with Hindi, English and Hinglish answers, optional browser speech input and spoken answers.
- Prompt Studio now has visible Home, Workspace, My All Files and Settings links.
- My All Files multiple upload panels have a refreshed design, file selection summary and drag/drop support.
- My Files upload area has a redesigned drop zone, selected-file list and retains the existing IndexedDB pending-upload queue and sequential upload flow.
- Existing Supabase integration and shared `MYCloudFiles.save()` / `download()` interface are retained.

## Install once

1. Keep a backup of the current GitHub repository.
2. Extract this ZIP and open the `my-cloud-ai-main` folder.
3. Upload the CONTENTS of that folder to the repository root: `bksahare70/my-cloud-ai`.
4. Replace matching files when GitHub asks.
5. **Important:** if the live repository has a newer working `config.js`, keep that live file. Do not overwrite it with the archive copy.
6. Commit the replacement and wait for GitHub Pages to deploy.
7. Open `https://bksahare70.github.io/my-cloud-ai/` and refresh.

## Files changed

- `ui-enhancements.js` — shared global UI, clock, app launcher, navigation, settings and assistant.
- `mycloud-files.js` — shared cloud save/download API and upgraded multiple-upload panel.
- `AI-Prompt-Studio.html` — visible Home and page navigation.
- `My-Files.html` — refreshed multiple-upload UI, drag/drop and selected-file preview.
- `Settings.html` — legacy theme and text-size controls now sync with shared settings.
- `README.md`, `VERSION.txt`, and final installation notes.

## Honest limitations

- The assistant is a built-in website guide, not a live Google Assistant or AI model. It answers from the website's feature guide; it does not call a paid AI API.
- Speech input/output depends on browser support and microphone permission. The assistant can always be used by typing.
- Clock time comes from the phone/computer's local clock.
- UI preferences are saved in this browser/device and do not automatically sync to other devices.
- Uploads still depend on the existing Supabase project, login, private bucket policies, network and provider quotas. The panel cannot increase free storage or file-size limits.
- The durable pending upload queue on My Files uses browser IndexedDB. Keep the page open while a current upload is in progress.
- GitHub Pages is static hosting; this package does not add a self-hosted AI model, GPU, unlimited storage or background automation.
- Static checks do not replace testing on the user's actual phone/browser. No software update can honestly guarantee zero issues on every device.

## Validation in this package

- JavaScript syntax checks passed for shared scripts and inline scripts.
- Internal local HTML/script links were checked; no missing local targets were found.
- Shared UI script is included in all 28 active pages.
- ZIP integrity is checked after packaging.
