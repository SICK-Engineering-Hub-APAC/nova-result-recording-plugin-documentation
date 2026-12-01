# Documentation Evidence: Version 1.0.0

Review date: 2026-12-01. Application: Nova Result Recording 1.0.0. Documentation: 1.0.0. This maintainer record is excluded from the generated website.

## Reviewed Inputs

The entire supplied `NovaResultRecording` application directory was reviewed, not only its manifest:

- `project.mf.xml`: version, application entry and exposed controls.
- `scripts/Bootstrap.lua`: Nova initialization.
- `scripts/NovaResultRecording.lua`: all parameters, source types, metadata, recording intent, mode/job gating, storage worker use, commands, download and failure handling.
- `scripts/CsvRecorder.lua`: quoting, formula protection, compatibility checks, row validation, resume confirmation, file limits, preview and clearing.
- `scripts/IoWorker.lua`: asynchronous storage behavior and queue/error handling.
- `resources/ui/nova-result-recording.component.ts`: refresh, command controls, browser download, pause/continue behavior and connection notices.
- `resources/ui/nova-result-recording.component.html`: all controls, labels, disabled conditions and confirmations.
- `resources/ui/nova-result-recording.component.css`: scrollable preview and visible UI layout.
- `resources/ui/recorder-state.ts`: file-size formatting, preview and download decoding.
- `resources/lang/en.json`: all visible setting and source labels.
- `resources/help/en.html`: supported user workflow, persistence and intended manual URL.
- `resources/NovaResultRecording.svg`: tool icon.

All eleven supplied screenshots were visually inspected. SICK transparent logo and S-mark assets were copied from the reference manual's shared image directory. Its transparent logo matches the versioned manual logo byte-for-byte (SHA-256 `bf895b7a5fc37eb63b68274ec4318e7c848f703e8dfad89d66a79bb8d4a64712`).

The reference manual's overview HTML, shared manual CSS/JavaScript, README, package metadata and Pages workflow were inspected. The new manual retains the fixed sidebar, grouped chapter navigation, sticky page heading, restrained SICK blue/neutral styling, numbered instructions, callouts, tables, figures, version footer and print support. It uses direct HTML chapter paths under the requested `usage-manual/` URL.

## Behavior Decisions

- The latest source takes precedence over older screenshots. Recorded quantity includes existing rows after successful resume; preview history is session-only. File sizes use KB/MB/GB.
- Record in Configure mode defaults off, despite older screenshots showing recording in Configure mode. Both current setting state and eligibility are explained.
- Record enables persisted job intent; Stop persists disabled intent. Faults can stop writing without clearing enabled intent. Browser closure is not Stop.
- Stop, download pauses and mode/job changes can cancel pending records. The manual recommends stopping incoming inspections and allowing quantity to settle before end-of-batch export.
- Downloads automatically pause and request continuation if recording had been active. The recovery timeout is not described as guaranteed successful continuation. Download ready is not proof of resumed writes.
- Filename, delimiter, protection, size limit, source selection, column names and order participate in file compatibility. The documented general change procedure is archive, Stop/Clear with original settings, then edit. A filename change alone is not promised to release an established file.
- Clear uses the established configuration when present, not necessarily a filename just edited in the form. This destructive-action caveat is explicit.
- Legacy resume confirmation is for missing saved source settings, not for ignoring incompatible or incomplete records.
- No automatic rotation, historical file browser, upload, image recording, record-result filtering or communication outputs are claimed.
- Supported camera/firmware/Nova versions and installer screens are not established by the source. The manual refers to the AppPool publication and device-specific supported installation instructions rather than inventing a compatibility matrix.

## Screenshot Placement

| Original | Subject | Chapter |
| --- | --- | --- |
| Screenshot_1 | Results > Add tool | Setup |
| Screenshot_2 | Initial tool and Time source | Setup |
| Screenshot_3 | Source dropdown | Result Sources |
| Screenshot_4 | OCR column mapping | Result Sources |
| Screenshot_5 | Record changes to Stop | Recording & Monitoring |
| Screenshot_6 | Populated two-column preview | Overview |
| Screenshot_7 | Clear confirmation | Download & Data Care |
| Screenshot_8 | Run mode context | Recording & Monitoring |
| Screenshot_9 | Current CSV Settings | CSV Settings |
| Screenshot_10 | Current recording labels | Recording & Monitoring |
| Screenshot_11 | Four-column source example | Result Sources |

Original screenshots are preserved. Nine focused panel crops improve text legibility; full screenshots remain linked. Earlier capture differences are explained in captions and the reference chapter. Example inspection values are not customer requirements or performance guarantees.

## Verification Scope

- Parser-based checks for all chapter HTML, local assets, links, anchors, headings, alternative text, canonical URLs and version footers.
- Browser checks of every chapter at desktop and mobile widths, image decoding, active navigation, page overflow, mobile menu opening, Escape dismissal and chapter navigation.
- Visual inspection of desktop/mobile renders and a current-settings panel crop.
- Dependency security audit and static publication build.

This documentation task does not execute the plugin on a physical camera or certify camera/firmware compatibility, storage throughput or uninterrupted capture. Installation details must remain tied to the supported device and AppPool instructions.