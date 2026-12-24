# Changelog

What's new in each version of Ondes. The release workflow copies the section of the released version into the
GitHub release and the in-app update notice.

Write each section for users, under these headings (leave out the empty ones): `### New features`, `### Bug fixes`,
`### Other changes`.

## 1.2.4 - 2026-12-24

### Bug fixes

- Live: the video moved up behind the top bar when scrolling the panel on the right. It now stays in place, only the programme details scroll.
- Live: in a small window, the buttons under the video no longer overflow the panel.

## 1.2.3 - 2026-12-20

### New features

- Windows: the mpv playback engine, as on macOS. Interlaced broadcast TV (1080i), AC-3 and HEVC streams play, with audio and subtitle track selection.

### Bug fixes

- Windows: the interface could not reach the app's native side, which downloads, full screen and automatic updates need. If the app does not offer this version by itself, install it by hand once.
- The picture could be misplaced after leaving full screen.
- Switching the audio track of a live channel could take more than 10 seconds.

## 1.2.2 - 2026-12-19

### Other changes

- Updated Tauri, React and hls.js to their latest fixes.

## 1.2.1 - 2026-12-19

### New features

- New logo: blue play bars on black.
- Series that the provider only modified are listed in a separate "Recently updated" category.

### Bug fixes

- New movies and series could take up to a day to appear: the playlist now reloads every 3 hours, also while the app stays open.
- "Recently added" listed old series that the provider had merely modified.

## 1.2.0 - 2026-12-06

### New features

- Automatic updates: Ondes checks for a new version at startup and every 6 hours, then offers to install it and restart. See Settings → Updates.

## 1.1.1 - 2026-12-06

### Other changes

- New app icon.

## 1.1.0 - 2026-11-26

### New features

- "Recently added" category for movies and series, with the titles of the last 30 days.

## 1.0.0 - 2026-11-15

### New features

- Downloads resume by themselves after a network cut or an app restart, and keep the Mac awake while running.

### Bug fixes

- macOS: the video was slightly too high, and a line of the interface showed over it.
- Downloads stopped at the first network error.

## 0.4.0 - 2026-11-14

### New features

- English interface, with a language setting. Ondes follows the system language on first launch.

## 0.3.1 - 2026-11-14

### Bug fixes

- macOS: the interface was very slow during live playback.

## 0.3.0 - 2026-11-08

### New features

- Favorites for movies and series, gathered with channels in a Favorites tab.
- Personal channel lists.
- Organize: filter groups, and show or hide many at once.
- Choose the tabs shown for each source.

## 0.2.0 - 2026-11-08

### New features

- macOS: mpv playback engine, which plays interlaced broadcast TV, AC-3 and HEVC, with audio and subtitle track selection.

### Bug fixes

- Some `.ts` movies stayed frozen at the start.
- The web player kept reconnecting forever after a decoding error.

## 0.1.0 - 2026-11-08

First release.
