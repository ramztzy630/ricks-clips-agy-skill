# Paket Ricks Clips buat agy CLI di HP (Termux)

Isi paket:

```
ricks-clips-agy-hp/
├── README-INSTAL-TERMUX.md   <- file ini
├── install.sh                <- pasang skill ke agy (sekali jalan)
├── skills/
│   ├── ricks-clips-style/SKILL.md
│   └── shorts-local-render/SKILL.md
└── ricksclips-style/         <- kit lengkap utuh (engine, characters,
                                 tools, docs, reference, projects)
```

Skill teks saja tidak cukup — kit-nya yang jadi fondasi visual
(pelajaran Lemon EP1). Dua-duanya harus ada di HP.

## Instal (paste-ready)

Unzip paket ini di home Termux, lalu:

```bash
cd ~/ricks-clips-agy-hp
bash install.sh
```

`install.sh` menyalin kedua skill ke dua lokasi global yang dibaca
Antigravity CLI menurut dokumentasinya:

- `~/.gemini/config/skills/<nama-skill>/SKILL.md` (global, dibagi
  dengan Antigravity App/IDE)
- `~/.gemini/antigravity-cli/skills/<nama-skill>/SKILL.md` (global
  khusus CLI)

Kit-nya tetap di `~/ricks-clips-agy-hp/ricksclips-style/` — skill
sudah diarahkan ke situ. Jangan pindahkan kit tanpa memberi tahu
agent-nya.

### Alternatif: skill per-workspace

Kalau mau skill hanya aktif di satu folder proyek, salin folder
skill ke `.agents/skills/` di root workspace itu (format lama
`.agent/skills/` juga masih dibaca):

```bash
mkdir -p ~/proyekku/.agents/skills
cp -r ~/ricks-clips-agy-hp/skills/* ~/proyekku/.agents/skills/
```

### Cara mengecek skill kebaca

1. Jalankan `agy` di Termux.
2. Ketik `/ricks-clips-style` — kalau skill terdaftar, dia muncul
   sebagai slash command. Atau tanya: "skill apa saja yang kamu
   punya?" dan sebut nama skill di prompt, misalnya:
   "pakai skill ricks-clips-style, buatkan ide episode baru".
3. Kalau tidak muncul: cek file-nya ada di salah satu lokasi di
   atas (`ls ~/.gemini/config/skills/`), nama folder sama dengan
   `name:` di frontmatter SKILL.md, dan agy direstart. Antigravity
   memindai `skills/` satu level saja, jadi folder skill harus
   langsung di dalam `skills/`, tidak boleh bersarang lebih dalam.

## Kebutuhan di Termux dan batasannya (jujur)

- **Node.js**: `pkg install nodejs` — buat tools render/stills kit.
- **ffmpeg**: `pkg install ffmpeg` — buat timing, mix audio, QA.
- **Python**: `pkg install python` — buat tools/*.py kit.
- **Chromium + Playwright**: ini bagian beratnya. Playwright resmi
  tidak mendukung Android/Termux dengan mulus; Chromium Termux ada
  (`pkg install chromium` di repo tertentu) tapi sering bermasalah
  dan render stills 1080x1920 di HP akan lambat serta makan RAM.
  Anggap stills QA di HP itu bonus kalau jalan, bukan jaminan.
- **faster-whisper**: biasanya tidak bisa dipasang di Termux
  (ctranslate2 tidak punya wheel Android resmi). Timing caption di
  HP pakai `tools/timing.py` bawaan kit (penyelarasan script ke
  segmen suara, wajib dicek manual), atau minta words.json dibuatkan
  Muse/bot Telegram dari VO — itu yang paling akurat.
- **Render final MP4**: tetap di PC (`tools/RENDER.bat` di kit).
  Di HP fokusnya ide, script, storyboard, bangun source proyek,
  dan stills kalau memungkinkan. Jangan render MP4 penuh di HP.

## Aturan Rama (sudah ditanam di skill)

- Kerja di dalam kit, jangan mengarang animasi primitif di luar kit.
- Tidak render MP4 penuh sembarangan; stills QA dulu, render final
  di PC.
- Caption dari timestamp kata asli VO, bukan perkiraan dibagi rata.
- Standar tekstur/detail wajib: tidak ada permukaan besar warna
  polos, tekstur prosedural, 3 lapis kedalaman, contact shadow,
  stills dibandingkan dengan `reference/` sebelum dinyatakan beres.
- ElevenLabs satu take, biaya kredit disebut dulu, tunggu OK.
  API key tidak pernah masuk chat/file.
- Yang ditiru hanya gaya; cerita/karakter/shot selalu orisinal.
  `reference/` hanya studi gaya milik kreator aslinya.

Kit: Ricks Clips Style Kit buatan @caesarscales (MIT), tidak
berafiliasi dengan channel Ricks Clips.
