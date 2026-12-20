# Checkpoint EP03 — Pisang 6 Juta Dolar Ini Malah Dimakan

## Status Terbaru — SELESAI (Revisi Tekstur/Detail & QA Stills Final)
- **Tahap selesai:**
  1. Verifikasi renderer still lokal (Puppeteer + Chromium headless) dan audit 16 still awal vs referensi `reference/ricks-study/` & `reference/celyxi/`.
  2. Revisi penuh tekstur prosedural, arsitektur dinding, properti set, papan teks auto-fit, pencahayaan per-lokasi, dan staging karakter 9:16 di `web/set.js` dan `web/story.js`:
     - **Galeri (Shot 0, 1, 2, 5):** plester Venesia seamless halus, lantai ubin terrazzo, pilaster & panel wainscot dalam bingkai 9:16, rel lampu sorot museum, lukisan modern samping, tiang pembatas tali beludru merah, tanaman pot, meja kurator + sertifikat bersegel lilin, pemisahan bersih `US$6,2 JUTA` vs `COMEDIAN` dan `PETUNJUK PEMASANGAN` tanpa kepotong.
     - **Lelang Sotheby's (Shot 3, 4):** tekstur damask ungu plum berpola prosedural, 3 bay panel arsitektur + pilaster mahoni/kuningan dalam bingkai 9:16, tirai beludru marun, sconce dinding menyala, lampu gantung, lukisan lot, karpet merah-emas, podium berlapis + mic + katalog + palu, papan penawar `24` & `07` terbaca jelas, pemisahan vertikal `SOTHEBY'S / NEW YORK • 2024` di atas `LOT • B-01` / `US$6,2 JUTA`.
     - **Konferensi Pers Hong Kong (Shot 6, 7):** tekstur dinding akustik navy Art-Deco + backdrop step-and-repeat + bilah kayu jati vertikal hangat + trim kuningan/baja + sconce & softbox studio + lencana `LIVE` bertitik merah 3D, meja pers bertaplak navy-emas + papan nama `JUSTIN SUN`, 5 mikrofon wartawan berwarna berlabel (`NEWS`, `LIVE`, `HK`, `TV`, `PERS`).
  3. Render 16 still QA putaran 1 (1080×1920) dan audit satu-satu terhadap referensi kit (`jar_sheet.jpg`, `coaster_sheet.jpg`, `detail_frames.jpg`, `sheet0.jpg`).
  4. Perbaikan menyeluruh temuan QA putaran 1:
     - Partikel debu/kilau di-set `ndSkip = true` & diposisikan tinggi di dekat lampu agar tidak menimbulkan bintik hitam ber-outline di wajah/papan.
     - Plester Venesia galeri dihaluskan agar tidak terlihat berbintik bulat.
     - Pemisahan vertikal `COMEDIAN / MIAMI • 2019`, `US$6,2 JUTA`, dan pisang hero Shot 0 (tidak menyentuh kepala/dagu Justin).
     - Papan penawar `07` & `24` Shot 3 digeser keluar agar gagang tidak melintasi wajah; palu dipindah ke kiri-tengah podium.
     - Palu lelang (kiri-tengah) dipisah bersih dari pisang berbintik (kanan podium) di Shot 4 tanpa tabrakan, bintik matang disebar organik, dan penawar kanan digeser agar wajah tidak tertutup ujung pisang.
     - Sertifikat Shot 5 dinaikkan ke atas kepala karakter & awal kamera dipusatkan sehingga ketiga wajah 100% utuh dalam bingkai.
     - Titik ganda pada lencana `LIVE` Hong Kong dihapus, serta posisi & sudut pisang kupas Shot 6–7 diturunkan tepat ke mulut Justin tanpa menutupi mata/dahi.
  5. Render ulang & verifikasi visual satu-satu 16 still QA putaran 2 (1080×1920) — semua 16 still lolos QA tanpa teks kepotong, tanpa tabrakan properti, dan tanpa wajah tertutup.
  6. Pembuatan contact sheet 4×4 `samples.jpg` (1080×1920), cek sintaks seluruh file JS (`node --check` OK), pengemasan `Pisang-EP03-revisi.zip` (30 file, 3,9 MB, `unzip -t` OK, tidak menimpa `Pisang-EP03.zip` lama).
- **File yang sudah diperbarui / dihasilkan:**
  - `web/set.js`
  - `web/story.js`
  - `samples.jpg`
  - `Pisang-EP03-revisi.zip`
  - `checkpoint.md`
- **Sisa tahap:**
  - Tidak ada untuk revisi visual/QA stills. Siap dikirim ke PC Windows untuk render final MP4 via `RENDER.bat` (belum dirender ke full MP4 sesuai instruksi).
