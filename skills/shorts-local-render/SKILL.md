---
name: shorts-local-render
description: Kemas animasi Three.js dan VO untuk render lokal.
---

Periksa durasi VO. Buat draw(t) deterministik, preview berbasis audio.currentTime dan renderer Puppeteer per frame ke FFmpeg. Sertakan README dan launcher. Cek node --check, uji render draft jika tersedia, cek ZIP dengan unzip -t, lalu kirim. Bedakan validasi sintaks dari QA visual dan sinkronisasi.

Timing caption/subtitle wajib dari timestamp kata asli VO, bukan
perkiraan dibagi rata (subtitle Lemon EP1 lebih cepat dari VO karena
itu). Di HP/Termux faster-whisper biasanya tidak tersedia; pakai
jalur bawaan kit dari folder `ricksclips-style/` (biasanya
`~/ricks-clips-agy-hp/ricksclips-style/`, cari pakai `ls` dulu):
`python3 tools/timing.py <voice> [script.txt] --out work/` — kalau
whisper bisa diimpor dia pakai timestamp asli, kalau tidak dia
menyelaraskan script ke segmen suara dan hasilnya wajib dicek manual
terhadap waveform. Alternatif akurat: words.json dibuatkan Muse/bot
Telegram dari VO Rama. Aturan umum: sebelum bilang alat/library tidak
tersedia, cek dulu pakai bash (`which`, `ls`, `--version`); jangan
berasumsi. Render final tetap di PC Rama (RENDER.bat); di HP hanya
stills/preview kalau Chromium benar-benar jalan, jangan render MP4
penuh sembarangan.

## Standar tekstur dan detail visual (wajib sebelum ZIP)

Pelajaran Pet Rock EP2 (@StickStory-b8e, "Jualan BATU, Laku Lebih dari
Sejuta Ekor"): 1.089 views tapi cuma 7 like; frame-nya tekstur datar
warna polos, pohon blob hijau, tanah/pagar flat, set kosong, tanpa
shadow/depth kaya. Render yang sekadar jalan tidak cukup; standar ini
gerbang sebelum ZIP dikirim, detail lengkapnya di skill
`ricks-clips-style` bagian "Standar tekstur dan detail".

- Tekstur prosedural `CanvasTexture` 256-512 px (noise/grain + bercak +
  pola material: serat kayu, bata, siding, shingle, wallpaper, batu),
  `RepeatWrapping` dengan repeat per skala dunia, `SRGBColorSpace`,
  canvas yang sama sebagai `bumpMap` tipis. Permukaan >10% frame tidak
  boleh warna polos tanpa tekstur/gradasi/detail.
- `MeshStandardMaterial` roughness bervariasi per material; variasi
  hue/value per objek (papan, batu, daun, genteng) supaya tidak seragam
  klon. Langit gradasi + awan 3D + haze, bukan bidang biru polos.
- Pohon: batang meruncing bertekstur kulit kayu + kanopi 5-9 gumpalan
  icosahedron flatShading bervariasi hue/skala + semak, rumput tuft,
  batu, bunga (InstancedMesh buat clutter). Tanah berlapis: tekstur
  berbercak + jalur berbatu/papan + decals noda + kerikil instanced.
  Pagar papannya satu-satu, rotasi/warna sedikit beda. Bangunan pakai
  trim, kusen, mullion, atap bershingle, fondasi — bukan kotak polos.
- Kedalaman 3 lapis tiap shot: foreground dekat lensa, midground aksi,
  background terbaca dilembutkan `scene.fog`/DOF kit. Tidak ada void
  atau sudut kosong besar.
- Cahaya: HemisphereLight + DirectionalLight shadow lembut
  (`PCFSoftShadowMap`, 2048, frustum diketatkan ke shot) + rim light
  belakang karakter. Contact shadow radial-gradient di bawah karakter
  dan prop; AO palsu gradasi gelap di kaki dinding/bawah atap/sudut.
  Karakter tetap unlit putih murni.
- Grade: output SRGB, ACESFilmic exposure ~1,0-1,15, vignette tipis di
  komposit; tidak pucat, tidak oranye berat, caption tetap kontras.
- Performa HP/VM: tekstur dipakai ulang, InstancedMesh buat clutter,
  shadow caster dibatasi, pixelRatio di-cap.

Checklist QA visual (stills tengah tiap shot dibuka satu-satu, contact
sheet, bandingkan berdampingan dengan `reference/`; gagal satu =
perbaiki + stills ulang, ZIP belum boleh dikirim): tidak ada permukaan
polos >10% frame; pohon/tanah/pagar/bangunan bervariasi bukan klon;
3 lapis kedalaman + fog/DOF; shadow konsisten + contact shadow, tidak
ada objek melayang; karakter lepas dari background, wajah putih murni,
ekspresi terbaca di thumbnail; clutter/prop berlabel bercerita, tidak
ada set kosong; grade dan vignette beres, caption terbaca; zoom 100%
grain terbaca, tidak ada tekstur melar atau tiling kentara.
