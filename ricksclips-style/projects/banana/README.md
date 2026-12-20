# EP03 — Pisang 6 Juta Dolar Ini Malah Dimakan

Short Indonesia, 8 shot, 45,2 detik, 1080 × 1920, 30 fps. Animasi memakai engine Three.js, renderer karakter, normal/depth ink, dan tekstur prosedural kit Ricks Clips. `STORYBOARD.md` berisi judul, pilihan hook, rujukan, dan breakdown; `script.txt` berisi naskah VO.

## Render di Windows
1. Ekstrak ZIP. Siapkan Node.js, FFmpeg + FFprobe (di PATH), dan Microsoft Edge. Jika tidak pakai Edge/Brave, jalankan `npm install` lalu `npx playwright install chromium`.
2. Untuk versi bernarasi, taruh audio ElevenLabs bernama `voice.wav` di folder ini. Edit tempo dan jeda agar sesuai batas 8 shot di storyboard; targetkan akhir VO sebelum 45,2 detik. Tanpa file itu, output hanya berisi musik dan SFX.
3. Opsional: untuk subtitle per kata, taruh `words.json` hasil Whisper dari **VO final yang sama**, dengan entri `{"w":"kata","s":0.1,"e":0.3}` (detik), lalu pasang Python 3 agar `captions.py` berjalan. Tanpa timestamp, subtitle tidak dibuat; tidak ada timing kata perkiraan. Hapus `captions.ass` lama jika mengganti VO dan tidak menyediakan timing baru.
4. Klik `RENDER.bat`. Output: `Pisang-EP03.mp4`. FFmpeg perlu dukungan libass untuk subtitle. Render dapat memakan waktu; `samples.jpg` hanya cuplikan frame, bukan preview sinkronisasi.

`score.wav` berisi musik dan SFX asli. Regenerasi dengan `python score.py`. Untuk tes 1 frame di PC: `node render_pc.mjs test-frame 660-660`.
