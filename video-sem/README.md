# Reels PLS-SEM — Proyek Arunika (SI-5101)

`Reels_PLS-SEM_Arunika.mp4` — video vertikal 1080×1920, 30 fps, 4:44, animasi 3D + narasi Bahasa Indonesia + subtitle + musik latar.

## Cara bikin ulang
1. `src/script.py` — naskah (caption + teks yang diucapkan).
2. `python3 src/build_audio.py` — narasi TTS (Piper, suara `id_ID-news_tts-medium`) → `narration.wav` + `timeline.json`.
3. `python3 src/music.py` — musik latar sintetis (bebas copyright).
4. `npm i three@0.160.0 @fontsource/poppins@5.0.8`, sajikan folder via `python3 -m http.server 8765`.
5. `node src/render.js <frame_awal> <frame_akhir> part.mp4` — render frame three.js lewat Chromium headless.
6. Mix audio (musik di-duck di bawah narasi) dan gabung pakai ffmpeg.
