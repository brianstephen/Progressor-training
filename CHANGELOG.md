# Changelog

## Unreleased

## v3.3.0-rc.1 (2026-12-13)
- Copy CSV now waits for the clipboard, so "Copy failed." shows when the copy doesn't work. It also sends the history_exported Track Event with a clipboard delivery method and a success or failure outcome.
- In Peak force mode, the Test message now asks you to connect the Progressor when it isn't connected, and updates when the device connects or disconnects.
- The Test tab shows a Connect button while no Progressor is connected, with a note that Save turns on once a peak comes in. It uses the same connect flow as the header button and hides once connected.
- Copy CSV now waits for the clipboard and shows "Copied" or "Copy failed" on the button for a few seconds, so the result is visible from History.
- New Settings tab with body weight, peak smoothing, the backup-on-save option, and the optional "Your name or email" setting. When set, it identifies you in Novus analytics. When blank, each browser uses a random ID stored on the device instead of an anonymous visitor.
- Optional "Your name or email" setting in Settings. When set, it identifies you in Novus analytics. When blank, each browser uses a random ID stored on the device instead of an anonymous visitor.
- In Peak force mode, the Test message now says to wake the Progressor and tap Connect when no device is connected, and updates on connect and disconnect.
- Import or restore now shows its result (restored, imported, or not recognised) in a status line under the History buttons as well as in the page header.
- Closing the device chooser without picking a Progressor now shows a calm message to wake it and tap Connect again, instead of a red "Could not connect" error.
- Import or restore now shows an error and records a failed import when the chosen file can't be read, or when an unexpected error stops a Tindeq CSV import.
- The `device_connected` Track Event is now sent only for successful connections. Closed device choosers, failed connect attempts, and browsers without Web Bluetooth send `device_not_connected` with an `outcome` of `cancelled`, `failed`, or `unsupported`.
- Closing the Import or restore file picker without choosing a file now shows "No file chosen. Your history is unchanged." and records a separate `history_import_cancelled` event.
- Added installable PWA metadata and offline caching for the app shell and local assets.
- Mirrored local history to IndexedDB while retaining localStorage compatibility and existing JSON backups.
- Added automated tests for history normalization, duplicate handling, merging, force calculations, imbalance, and CSV parsing.
- Added skip navigation and accessible descriptions for force graphs.
- Bluetooth and test calculations still need validation with a physical Progressor; this is a prerelease.

## v3.2
- Connecting no longer hangs on "Scanning…" if a Bluetooth step never returns. Each step now times out and the message names the step that failed.
- The restart and "no weight data" fallbacks are set up before the start commands are sent.

## v3.1
- Novus (Pendo) analytics: install script in the page head, anonymous start on load, and the signed-in account ID when history syncs to Claude.
- Pendo Track Events for connection, test, save, personal best, import, export, delete and cloud sync outcomes. They do nothing when the Pendo agent is not loaded.

## v3.0
- Redesign: bottom tab bar with icons, header with connection dot and battery, hero cards for live and test readouts, force meter, consistent left (teal) and right (amber) colours, History as session cards, tidier chart axes, dark mode polish.

## v2.2
- Connect button hides while connected and returns on disconnect.

## v2.1
- Body weight and %BW, critical force test, 7 s hold, ±10% guide on the gap chart, Tindeq-format CSV export, peak smoothing, session notes.

## v2.0
- Blank tags default to `Low 22mm` everywhere, including imports and existing history.

## v1.9
- Optional automatic backup download on every save.

## v1.8
- Peak force tracks the selected hand continuously (no Start). Defaults to Right.

## v1.7
- Peak bar only on the Test tab.

## v1.6
- Always-visible Left/Right peak bar with a Save button. Nothing saved automatically. Delete sessions from History.

## v1.5
- Fixes: local timestamps, timestamp-reset handling, reconnect without the device picker, no duplicate listeners, quoted CSV fields, wake lock.

## v1.4
- Peak force test has no timer; Stop saves the peak.

## v1.3
- Live and Test separated. Peak test has no countdown.

## v1.2
- Bluetooth writes queued to avoid "GATT operation already in progress".

## v1.1
- Retry/restart logic that watches weight samples, Restart data button, packet counter.

## v1.0
- Version label added.

## Before v1.0
- Left/right peak recording, history with import of the Tindeq CSV export and duplicate handling, progress charts, personal bests, tags with filters, session pairing of left and right.
