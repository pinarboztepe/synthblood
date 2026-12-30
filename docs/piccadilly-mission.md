# Mission 06 · The Lost 8 Seconds (V37)

The episode follows the offline clinic in Shoreditch and precedes the Vesper archive beneath Battersea. The player initially sees only a normal visit to Piccadilly, not a recording tutorial.

## Story and timing

- **0–2.5 s:** Nexovant's calm public campaign, “A life without pain.”
- **2.5–4.2 s:** the advertiser is interrupted by a leaked patient testimony. The patient explains that she walked into the trial but could not walk out.
- **4.2–6.9 s:** a confidential clinical record exposes loss of mobility, a missing consent record, and Vesper's deletion request. The document's reference is NXV-47-C.
- **6.9–8 s:** the feed is interrupted. A soft blackout represents a forced neural synchronisation. The optical clip freezes.
- **After the blackout:** the advertising returns. NYX cannot remember why she stopped. Duman has no implant and has not forgotten.
- Checking Duman reveals that the optical implant stored the last eight seconds locally when it detected tampering. The player opens the clip, seeks or pauses, and chooses **Inspect this frame**. Inspecting the clinical document (not the advert or testimony) reveals the reference. The player sends it to Kora, who locates the original trial ledger and the deletion audit under Battersea.

## Production notes

Five original full-scene cinematic illustrations use a consistent Piccadilly viewpoint and futuristic skyline. The advertisement, patient testimony and clinical disclosure are integrated into the curved screen itself, including perspective, screen glow, rain and reflected light; they are not separate rectangular screen overlays. The crowd and Duman appear in static shots, with short dissolves between broadcast events and separate shots after the wipe and when Duman looks back. This replaces V36's experimental walking sprites to preserve the visual grammar of the 2D story.

The local optical recording is an eight-second, full-frame 1280×720 MP4 composed of three cinematic stills and a soft blackout (240 frames at 30 fps). The same recording is used for live playback and replay, with a deterministic image timeline as fallback. The English in-world display is retained in Turkish with a localized testimony subtitle. The clip is not full-motion footage of people. The content is fictional, including all companies and documents.

## 3D handoff for Ferit

Preserve the real Piccadilly Lights curve. Play the commercial as a screen texture, substitute the leak and clinical ledger, then briefly interrupt the display. Use both an implant-neural memory network and an isolated eight-second optical camera buffer. The remote wipe must never erase the latter; freeze it at the tamper event. NPC crowd animation resumes as normal, whereas Duman does not forget and keeps watching the screen. The player discovers the buffer only by investigating Duman. Use recorded camera frames/visual event replay with pause, seek and explicit document inspection instead of a password prompt. Kora must receive a record locator, not simply an arbitrary code. Retain the Battersea finale.

## Compatibility and testing

The original numeric campaign steps remain unchanged. V34 adds the persisted `piccadillyEyeChecked` checkpoint, while V33 saves and already recovered case references still work. Run `node tests/piccadilly-buffer.test.mjs` for the story, timing, seek, incorrect-frame, capture, resume and no-video fallback checks.
