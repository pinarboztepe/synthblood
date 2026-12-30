# Mission 06 · The Lost 8 Seconds

The episode sits after the offline clinic in Shoreditch and before the Vesper archive beneath Battersea. Piccadilly Circus appears on the city map as a distinct objective.

## Narrative and timing

- 0–2.2 s: Nexovant and Vesper's public advert.
- 2.2–3.2 s: an anonymous broadcast interrupts the advert.
- 3.2–5.8 s: the trial number and case reference appear.
- 5.8–7.2 s: Vesper interrupts the feed and wipes the event from networked implants.
- 7.2–8 s: the advert returns. Only Duman, who has no implant, and NYX's isolated optical buffer retain evidence.
- The local buffer freezes and never expires. The player must pause/scrub to extract the reference. It is a record locator, not a password.
- Kora matches it to an original clinical-trial ledger, revealing the paid deletions and directing NYX to Battersea.
- No new downloadable soundtrack; the existing audio system is unchanged.

## Implementation for 3D

Reuse the same mission and evidence sequence on the 3D Piccadilly Lights. Separate the optical ring buffer from Vesper's networked neural memory. Record the camera's last eight seconds (or replay a scripted timeline), freeze on memory tampering, and expose controls for seeking, pausing, and capturing the exact evidence. Use a full, recognizable Piccadilly Circus plaza with the large curved advertising billboard. Crowd motion should pause briefly for the synchronisation pulse, then resume normally; Duman keeps watching the screen. Preserve the original Battersea finale.

## Save compatibility

The 2D build keeps the original persisted numeric mission steps. New fields clinicRecord, piccadillySeen and piccadillyCase gate the intermediate objective, so previously saved campaigns at the archive or beyond do not lose progress.
