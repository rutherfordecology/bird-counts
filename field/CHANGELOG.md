# Bird Count Field — changelog

## v0.9.3 — 2026-12-03
- **Your track**: the app records where you walk (fixes within ±30 m, every 5 m or more) and shows today's track in blue on the map. In the Android app the alert service keeps recording while the screen is off, and those fixes are added when the app comes back on screen. Data shows each day's distance, exports all tracks as GPX, and can stop recording. Tracks are in backups and the GitHub backup.
- **Distances to the points either side**: the next-point card shows how far you are from the point before it and the one after it (e.g. "You: 182 m from P04 · 205 m to P06"), so you can see what moving the point here would do. Tapping a point shows its distances to its neighbours, and "Move … to where I am" says how far the new spot would be from each.

## v0.9.2 — 2026-12-01
- **Add a line…** in Setup adds the points from a KML (or GPX / GeoJSON) as a new line, keeping the points you have. Line and station numbers come from the file's fields when it has them (as in the stations KML), or from names like 5-03; otherwise you name the line (it suggests the next number). A file holding several lines adds each one. Photopoints and paths in the file are left out; KMZ needs saving as KML first.
- Lines added on the phone stay when the planner's newer version of the site comes in, and can be replaced by adding the same name again or removed in Setup. They exist only on that phone: add them in the planner too if they should be kept for next time.

## v0.9.1 — 2026-12-01
- **⬆ Next** on the map turns it so the point you're heading to is at the top, and keeps you on screen. It re-centres only once you've walked well off the middle, so the map doesn't jump with every GPS fix. Moving the map by hand pauses following for 30 s (◎ Me picks it up again). Tap **N ⬆ North** to go back to north at the top. The arrow on the next-point card points relative to the top of the map. Uses leaflet-rotate 0.2.8, bundled in the Android app.
- A LINZ Basemaps key is built in, so the sharp LINZ aerial needs no setup. A key typed in Setup still wins. It's a personal key: a public release would need a LINZ developer key.
- LINZ imagery is only fetched by **Download map**, never while you move, zoom or turn the map. Where no LINZ tile is saved, the map shows the Esri aerial for that spot instead.

## v0.9.0 — 2026-11-24
- Record photopoints. Tap a purple ring, or **📷 Photo** on the map (it offers the photopoints within 40 m, or a new one where you stand). The sheet names the photopoint "<year> <place> <number>", e.g. "2026 Monowai 6". The number is the photopoint's own (1p 6 → 6), and a new one gets the next free number on that line. Place starts as Monowai for line 1. Type it for other lines; the app remembers each line's place.
- It records where you stood (the best GPS fix while the sheet is open, with NZTM and distance from the planned spot), the time the sheet opened and was saved, whether you took SLR photos, optional SLR frame numbers, and a note.
- **Phone photo** (Android app): opens the camera and saves the photo straight into Pictures/Photopoints as "2026 Monowai 6.jpg". A second photo becomes "2026 Monowai 6 (1).jpg". In a browser it downloads under that name.
- SLR photos are matched later by time: anything the SLR took between the sheet opening and saving belongs to that photopoint. Set the SLR clock to the phone's time before you go.
- A photopoint being recorded survives the app closing behind the camera. Recorded photopoints turn solid purple for the year. The Data tab lists them with a CSV export. GitHub backup uploads `photopoints/photopoints-<phone>.csv`. Backups include them, and Restore brings them back.
- New laptop page, **Photopoint Namer** (`photos/`): give it that CSV and the SLR card's folder. It copies the SLR photos with the photopoint names, matched by time or frame number.

## v0.8.2 — 2026-11-24
- No sound when the 5 minutes are up, just a vibration. This applies on screen and, in the Android app, with the screen off. Arrival at a point still beeps if "beep as well as vibrate" is on in Setup.

## v0.8.1 — 2026-11-24
- Android app: your LINZ key and GitHub access key can be built into the APK, from `android/secrets.properties` on the laptop. That file is git-ignored and never goes into the public repo or the web app. The app uses them whenever none has been entered in Setup, so a fresh install needs no setup. A key typed in Setup still wins. "Forget key" turns off the built-in GitHub key on that phone too. Keep the APK to yourself, as anyone with it could pull the keys out.
- Web app: no change.

## v0.8.0 — 2026-11-24
- Sharper aerial imagery: with your LINZ Basemaps key (Setup → Offline map, the same free key as the Forest Monitor planner), the map shows LINZ aerial, which is much sharper over NZ than Esri. Without a key it stays on Esri. The layer menu offers Aerial (LINZ), Aerial (Esri) and Topo. The key is kept apart from your data, so it never ends up in a backup or export.
- Sharper on phone screens: phones have 2–3 pixels per point, so tiles now come from one zoom level deeper and look twice as sharp at every zoom.
- Saved map tiles load more reliably: the page now looks for each tile on the phone itself before going to the network, instead of relying only on the service worker. That's what may have left tiles blank in the field.
- The map download adds the deepest aerial (zoom 19) within 60 m of each point. It saves whichever aerial the map shows, so download again after adding a LINZ key.

## v0.7.7 — 2026-11-24
- Photopoints at the same spot as a station can be seen. Photopoints are now purple rings, wider than a station's dot and drawn under it, so a shared spot shows as a station with a purple halo. At Waimata, 18 of the 76 photopoints are within 5 m of a station and used to be hidden under it. Tap the ring for the photopoint, or the middle for the station.

## v0.7.6 — 2026-11-22
- Sun now carries over from the last count like the other conditions. Before, it was always left blank, so after tapping Done on unchanged conditions the button still showed ⚠ and Save still said Sun was missing. Change it in the sheet if the sun was different.

## v0.7.5 — 2026-11-22
- Species rows tighter again: about 36 px, with species names at 15 px. About 15 species fit on a phone screen.

## v0.7.4 — 2026-11-22
- Slimmer species rows (40 px, down from 56): about 14 species fit on a phone screen instead of 10. The + and − buttons still fill the row's height, with slightly smaller symbols.

## v0.7.3 — 2026-11-22
- More birds on the count screen: about 10 rows on a phone, up from about 4. Conditions have moved out of the top of the screen into a sheet opened by the **Conditions** button in the bottom bar. The button shows ✓ when all are filled in and ⚠ when any are missing. The sheet only pops up by itself on a count with nothing carried over. Saving with some missing still asks first, then opens the sheet if you say no.
- The "% of past counts" line under each species is gone. Species are still ordered by how often they turn up on that line. "Added by you" still shows.

## v0.7.2 — 2026-11-22
- Count conditions say what they mean, from the back of the DOC 5MBC notebook form. Each button shows its meaning under the code (temperature 4 is "11–15°", wind 1 is "rustle", precip amount 1 is "drips"…). The summary line spells them out: "Temperature 4 (mild 11–15 °C) · Wind 1 (leaves rustle) …". The eBird comments do the same. "Precip value" is now labelled "Precip amount". The data columns still hold just the codes.
- Each condition starts at its value from the last count that recorded it, on any day. Before, it only carried over within the same day. Sun is still filled in fresh each count, as it's minutes of sun during that count.
- Opening a count clears any "You're at…" banner still showing from earlier.

## v0.7.1 — 2026-11-22
- Zoom in further: the map now goes to zoom 21 (it stopped at 19). Beyond the deepest imagery there is, the map enlarges the nearest coarser tile, so it never goes blank. That includes offline, past the zooms you downloaded.
- The offline map download adds zoom 18 aerial within 150 m of each point (about 760 more tiles, ~20 MB, for Waimata). It stays sharp when you zoom in on a station. Tap Download again to fetch just the new tiles.

## v0.7.0 — 2026-11-22
- Android app (`android/`, APK). It's the same page as the web app, plus **alerts with the screen off**. A background service keeps GPS on and buzzes (and beeps, if that's on in Setup) when you reach a point not yet counted today. It also alerts when a running count's time is up. A notification shows while it runs, with the nearest point still to count. It stays quiet while the app is on screen, because the page alerts then. Tapping the alert opens the app on that point's banner.
- The service stops when nothing is left to count today, when you tap Stop on its notification, or when you swipe the app away. It starts again when you open the app. It can be turned off in Setup → Counting, which also shows whether it's running and flags missing location or notification permission.
- The app shows the planner's live site list when there's signal, and the copy it was built with when there isn't. Leaflet is built in, so the map works the first time it opens, even with no signal. Exports offer Save to Downloads or Share. The back button closes dialogs, then returns to the map.
- Web app: no change in behaviour. The service worker now fetches the live site files network-first when the Android app asks for them.

## v0.6.0 — 2026-11-12
- Count conditions, as on the 5-minute bird count sheet: temperature (1–6), wind (0–3), other noise (0–2), sun (minutes, 0–5), precipitation type (N, M, R, H, S) and value (0–5). They're big buttons at the top of the count screen, open before you start the timer, then folded into one line you can tap to change (e.g. to add sun minutes at the end). Each count starts with the last count's conditions that day, except sun. Saving asks first if any are missing.
- The count screen shows line number, station number and the NZTM grid reference (7-digit easting and northing), worked out from the point's position, plus the start time once the timer runs.
- New columns at the end of My data: line_number, station_number, nztm_e, nztm_n, temperature, wind, other_noise, sun_min, precip_type, precip_value. Older counts get line, station and grid ref filled in too. The eBird export adds the conditions to each checklist's comments. Conditions survive the app closing mid-count.

## v0.5.1 — 2026-11-09
- Each loop is drawn as a route joining its points in order (101 → 102 → …). The loop you have chosen is yellow; the others are faint grey.

## v0.5.0 — 2026-11-09
- Move a point you can't get to. Tapping Count far from the next point offers "Move it here and count"; tapping a point on the map offers "Move to where I am". Only points that have never been counted can move. Existing stations, which have past data, always stay put. A moved point can be put back until it has been counted.
- Moved points stay moved for later visits, even when a new version of the site arrives from the planner. Counts at a moved point keep its planned position (new `planned_lat`/`planned_lon` columns at the end of My data). The Data tab lists moved points with a CSV, and the GitHub backup uploads `points/moved-<phone>.csv`.
- Edits saved in the planner reach the phone: when the app opens or comes back to the front with signal, a built-in site that has changed is updated ("Waimata updated from the planner: 1 added, 1 moved"). It waits while a count is open. Counts already recorded are untouched.

## v0.4.0 — 2026-11-09
- Backup to GitHub (Setup): with a repo name and an access key, every saved count is copied to GitHub whenever there's reception. It tries right after each save, when signal comes back, when you return to the app, and every minute while something is waiting.
- Files in the repo: `counts/<date>-<phone>.csv` (same columns as "My data"), `counts/<date>-<phone>.json`, and `backups/<phone>-latest.json` (restorable). Deleting a count updates that day's files; the old version stays in the repo history. Unchanged files aren't re-committed.
- The Data tab shows the upload state ("✓ Every saved count is on GitHub" or "1 day waiting to upload"). Counts on GitHub count as backed up, so the "only on this phone" warning clears once they're uploaded.
- The access key is stored apart from your data, so it never ends up in a backup or export. "Forget key" removes it.

## v0.3.0 — 2026-11-09
- A count in progress is saved on the phone after every tap. If the phone dies, the app crashes, or Android closes it while you're in another app (e.g. Merlin), it reopens on that count exactly as you left it: birds, added species and timer. If the 5 minutes ran out meanwhile, it opens as finished.
- If the phone ever refuses to save (e.g. storage full), you get a loud warning and the count stays open instead of disappearing.
- Data tab warns when counts have never left the phone ("⚠ 3 counts only on this phone") with a "Back up now" button. Cancelling the share sheet doesn't count as backed up. Finishing a loop offers a backup straight away.
- The app asks the phone to protect its storage, and Setup shows whether it agreed. A new Setup card explains how data is kept safe.
- Discarding a count asks first and names the point.

## v0.2.0 — 2026-11-09
- Built-in sites: the Waimata stations (124 on Lines 1–4) are part of the app, so it opens ready to use with nothing to load. Setup → Built-in sites switches between sites; loading your own points file still works.
- Photopoints show on the map as small purple dots for reference (not counted).
- Counting screen: likelihood reads "41% of past counts on Line 1", or "not yet on Line 1 · 6% overall"; the species list opens at the top for each new count.
- App updates arrive on the next open when there's signal (it waits up to 3 s, then uses the saved copy).
- Map buttons rearranged so nothing covers the arrival banner or the next-point card.

## v0.1.0 — 2026-11-09
- First version of the phone app for five-minute bird counts, a companion to the Bird Count Points planner.
- Load points from the planner's GeoJSON. Existing stations become loops by line (Line 1–4) and are named as in past data (101, 102…); drawn paths become Path 1, Path 2…; photopoints are left out.
- Map with your position, the next point (distance, direction, arrow) and a dashed line to it. Points turn green once counted today.
- Arrival alert: vibrate, beep and a banner when you're within 25 m (adjustable) of a point not yet counted today. It works while the screen is on and the app open; the app keeps the screen awake.
- Count screen: start the 5-minute timer (or just tap the first bird). Species are listed in a fixed order of how often each was recorded on that loop in the 2023–24 Waimata counts, with the percentage shown. Tap to add one, − to take one off. At 5 minutes it buzzes and locks the counts (Edit to correct them).
- "Other…" searches eBird's full species list (English NZ names, common or scientific), or keeps a name exactly as typed. Added species stay on the list for next time.
- Data tab: counts by day, delete a count, and three exports: your own CSV (survey, loop, point, date, start time, duration, observer, point and GPS coordinates, species, count; one row per species, plus a row for counts with nothing seen); an eBird upload CSV (English NZ names, MM/DD/YYYY, no BOM, loop in the checklist comments); and a JSON backup that can be restored.
- Offline: the app caches itself, and Setup downloads aerial (optionally topo) map tiles around the points.
