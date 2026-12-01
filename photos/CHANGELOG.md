# Photopoint Namer — changelog

## v1.0.0 — 2026-11-24
- First version. Copies SLR photos into a folder you choose, named after the photopoints recorded in the field app (v0.9.0 or later): "2026 Monowai 6.jpg", then "2026 Monowai 6 (1).jpg" and so on in the order taken. That's the same pattern as the app's phone photos.
- Input: the field app's photopoints CSV (Data tab or the GitHub backup) and the folder off the SLR card. The time each photo was taken is read from the file: JPEG and TIFF-based RAW (NEF, CR2, ARW, ORF, DNG and others). CR3 isn't read.
- Matching:
  - Frame numbers typed in the app win.
  - Otherwise a photo belongs to the photopoint whose sheet was open when it was taken, with a leeway you set (60 s by default).
  - A RAW and a JPEG of the same shot get the same name.
  - Any photo can be set or left out by hand in the table.
- Camera clock: type how far the SLR clock was ahead or behind, or tap "Work it out" to find the difference that fits the most photos into photopoints.
- Originals are never changed. Copies never overwrite a file already in the output folder. "List of names (CSV)" records each original name against its new one. Copying needs Chrome or Edge. Nothing leaves the computer.
