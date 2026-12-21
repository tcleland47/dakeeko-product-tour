# Dakeeko product tour

Use the approved Kokoro `af_heart` (Heart) voice for every narrated Dakeeko video, including replacement clips. Use the existing Heart pronunciation rules and 0.98 speed, then retime visuals and captions to the new audio. Verify desktop and mobile playback. If Heart is unavailable, restore it before recording. Never substitute a Windows system voice or another narrator.

Review each changed recording against the approved Heart narration, its current workflow and the exported English captions. Verify both the mobile MP4 and HLS playback. After review, update only the changed lesson IDs in `.github/scripts/heart-narration.json` with the SHA-256 digest of the corresponding desktop MP4. This records the version reviewed and prevents silent substitutions. Run `python .github/scripts/check-tour-media.py` before publishing.
