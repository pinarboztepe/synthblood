# Mission 06 · The Lost 8 Seconds (V36)

The episode follows the offline clinic in Shoreditch and precedes the Vesper archive beneath Battersea. The player initially sees only a normal visit to Piccadilly, not a recording tutorial.

## Story and timing

- **0–2.5 s:** Nexovant's calm public campaign, “A life without pain.”
- **2.5–4.2 s:** the advertiser is interrupted by a leaked patient testimony. The patient explains that she walked into the trial but could not walk out.
- **4.2–6.9 s:** a confidential clinical record exposes loss of mobility, a missing consent record, and Vesper's deletion request. The document's reference is NXV-47-C.
- **6.9–8 s:** the feed is interrupted. A soft blackout represents a forced neural synchronisation. The optical clip freezes.
- **After the blackout:** the advertising returns. NYX cannot remember why she stopped. Duman has no implant and has not forgotten.
- Checking Duman reveals that the optical implant stored the last eight seconds locally when it detected tampering. The player opens the clip, seeks or pauses, and chooses **Inspect this frame**. Inspecting the clinical document (not the advert or testimony) reveals the reference. The player sends it to Kora, who locates the original trial ledger and the deletion audit under Battersea.

## Production notes

The 2D billboard is a perspective-clipped local eight-second MP4 composed of three original cinematic stills with subtle camera motion and a single testimony subtitle. Both English and Turkish films are exactly 8.000 s (240 frames at 30 fps). This is not a real camera recording of animated people. The V36 square uses a clean photographic plate with layered two-dimensional character sprites and rain. The local optical clip uses the same film for live playback and replay; a deterministic image timeline is used if video decoding fails. The content is fictional, including all companies and documents.

V35 revises only the three billboard illustrations and their rendered films: a sleek implant-era Nexovant campaign, a cold futuristic clinic, and a dark clinical data interface. The story, eight-second timing, document reference, puzzle, and save logic are unchanged.

V36: the crowd walks on arrival, stops and looks up from 2.5 s, then continues from the same positions after the blackout. Duman moves ahead, stops, stays planted, and looks back toward NYX when checked. The optical replay reconstructs the same motion from the persisted arrival offset and recording time. This is sprite animation, not a fully filmed city or a 3D simulation. A static plate remains as a fallback on asset failure; reduced-motion preferences reduce idle movement.

## 3D handoff for Ferit

Preserve the real Piccadilly Lights curve. Play the commercial as a screen texture, substitute the leak and clinical ledger, then briefly interrupt the display. Use both an implant-neural memory network and an isolated eight-second optical camera buffer. The remote wipe must never erase the latter; freeze it at the tamper event. NPC crowd animation resumes as normal, whereas Duman does not forget and keeps watching the screen. The player discovers the buffer only by investigating Duman. Use recorded camera frames/visual event replay with pause, seek and explicit document inspection instead of a password prompt. Kora must receive a record locator, not simply an arbitrary code. Retain the Battersea finale.

## Compatibility and testing

The original numeric campaign steps remain unchanged. V34 adds the persisted `piccadillyEyeChecked` checkpoint, while V33 saves and already recovered case references still work. Run `node tests/piccadilly-buffer.test.mjs` for the story, timing, seek, incorrect-frame, capture, resume and no-video fallback checks.
