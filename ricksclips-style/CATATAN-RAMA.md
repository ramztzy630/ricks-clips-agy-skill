# Catatan Rama — Kit Lengkap Ricks Clips

Folder ini (`ricksclips-style/` di workspace bot) adalah **kit lengkapnya**,
diekstrak utuh dari `Ricks_Clips_Inspired_0_1z0w.zip` pada 2026-12-19.
Skill `ricks-clips-style` yang terpasang di bot (permission ask) hanyalah
**ringkasan teks** dari RULEBOOK + docs kit ini — bukan pengganti kit-nya.

## Aturan kerja

- Untuk animasi yang mirip referensi, **kerjakan di dalam folder proyek ini**
  memakai engine dan asetnya: `characters/rick.js` (renderer karakter
  terkunci) + `rick_ext.js`, `engine/web/` (dunia three.js, ink/DOF/grade,
  motion helpers, `main_template.js`), dan `tools/`
  (tts, tighten_voice, timing, captions, build_toon, new_project,
  render/render_pc, qa_motion). **Jangan mengarang animasi dari nol**
  pakai bentuk primitif sendiri — itu yang bikin hasil Lemon EP1 kaku dan
  tidak mirip.
- Baca dulu sebelum kerja: `RULEBOOK.md` (wajib), `CLAUDE.md`,
  `docs/01_STYLE_BIBLE.md`, `docs/04_PIPELINE.md`,
  `docs/05_LESSONS_AND_FEEDBACK.md`, `docs/07_RICKS_DEEP_STUDY.md`.
- Pipeline singkat (detail di docs/04): script → voice ElevenLabs →
  tighten → timing kata (faster-whisper) → captions → cast baru tiap video
  → world/story di engine → stills check tiap shot → mix musik/SFX →
  render. Target 1080x1920, 30 fps.
- Render: `tools/render.mjs` (Playwright Chromium headless, swiftshader)
  untuk stills/preview; render final berat lewat `tools/RENDER.bat` +
  `render_pc.mjs` di PC Rama (Edge/Brave GPU). Kebutuhan: Node.js,
  Playwright 1.49.1, ffmpeg, Python + faster-whisper untuk timing.
  Sebelum render penuh: `python3 tools/study/qa_motion.py <preview.mp4>`.
- `reference/` (22 MB frame sheets, data studi, transkrip) **hanya untuk
  studi gaya**; video aslinya milik kreatornya (@RicksClips3000). Yang
  ditiru hanya gaya — cerita, script, karakter, dan shot selalu orisinal.
  Jangan pakai material reference sebagai aset video.
- ElevenLabs hanya dengan API key milik Rama sendiri, **satu take**,
  sebutkan perkiraan biaya kredit dulu dan tunggu OK Rama. Jangan pernah
  meminta, menampilkan, atau menyimpan API key di chat/file.
- Musik/SFX asli bebas lisensi, pelan di bawah voice, baru tiap video.
  Jangan pernah memotong kata saat trimming voice.

Kit: Ricks Clips Style Kit buatan @caesarscales (MIT), dibangun di atas
cartoon-short-kit dan mromidev/claude-animated-shorts (MIT). Tidak
berafiliasi dengan channel Ricks Clips.
