---
name: ricks-clips-style
description: Dipakai saat Rama minta ide, judul, hook, script, storyboard, atau rencana produksi YouTube Shorts gaya Ricks Clips (karakter 2D bean-head di dunia 3D, narasi cerita, satu camera flight).
---

# Ricks Clips Style

Ringkasan dari Ricks Clips Style Kit buatan @caesarscales (MIT), disusun dari
RULEBOOK.md + docs kit tersebut. Skill ini memuat aturan gaya, script, dan
pipeline dalam bentuk teks.

## Fondasi kerja: kit lengkap di workspace

Kit lengkapnya ada di folder **`ricksclips-style/`** di dalam paket ini
(biasanya `~/ricks-clips-agy-hp/ricksclips-style/` di HP Rama; cari dulu
pakai `ls`, jangan berasumsi path). Baca
`ricksclips-style/CATATAN-RAMA.md` dulu, lalu `RULEBOOK.md` + `CLAUDE.md`
di folder itu sebelum mengerjakan animasi apa pun.

- Untuk animasi yang mirip referensi, kerjakan **di dalam folder proyek
  itu** memakai engine dan asetnya: `characters/rick.js` (renderer karakter
  terkunci) + `rick_ext.js`, `engine/web/` (dunia three.js, ink/DOF/grade,
  motion, `main_template.js`), `tools/` (tts, timing, captions, build_toon,
  new_project, render/render_pc, qa_motion), `docs/`, dan `reference/`
  sebagai acuan visual studi gaya.
- **Jangan mengarang animasi dari nol** pakai bentuk primitif sendiri di
  luar kit — hasilnya kaku, datar, dan tidak mirip (pelajaran Lemon EP1).
  Skill teks ini saja tidak cukup untuk visual yang mirip; engine kit-nya
  yang jadi fondasi.
- `reference/` hanya studi gaya milik kreator asli; jangan dipakai sebagai
  aset. Yang ditiru hanya gaya, cerita/karakter/shot selalu orisinal.

## Batas jujur skill ini

- Yang bisa dilakukan agent dengan skill ini: ide cerita, judul, hook,
  script narasi, cast sheet, timeline aksi per kata, rencana shot/kamera/set,
  cue musik/SFX, checklist QA, dan membangun proyek animasi di dalam
  `ricksclips-style/` memakai engine kit.
- Render final berat lewat `tools/RENDER.bat` di PC Rama. Di HP (Termux)
  stills/preview headless hanya kalau Chromium + Playwright benar-benar
  jalan; cek dulu, dan kalau gagal bilang jujur lalu kirim source-nya.
  Jangan render MP4 penuh sembarangan di HP. Jangan mengklaim video
  sudah dirender kalau belum ada file hasil render.
- Voice ElevenLabs memakai API key milik Rama sendiri: satu take saja,
  sebutkan perkiraan biaya kredit dulu dan tunggu OK Rama sebelum generate.
  Jangan pernah meminta atau menyimpan API key di chat/file skill.
- Yang ditiru hanya GAYA. Cerita, script, karakter, dan shot selalu orisinal.
  Material reference (frame sheets, transkrip) hanya untuk studi gaya;
  video aslinya milik kreatornya (@RicksClips3000), kit ini tidak berafiliasi.
- Format target: Shorts 1080x1920, 30 fps, sekitar 40-65 detik.

## Timing caption dari VO asli (wajib, bukan perkiraan)

Timing caption wajib dari timestamp kata asli VO — jangan perkiraan
dibagi rata (subtitle Lemon EP1 lebih cepat dari VO karena itu).

- Di HP/Termux, faster-whisper biasanya TIDAK tersedia (wheel
  ctranslate2 tidak resmi buat Android). Cek dulu pakai bash
  (`python3 -c "import faster_whisper"`, `which ffmpeg`) sebelum
  menyimpulkan apa pun; jangan berasumsi alat tidak ada.
- Jalur bawaan kit: `python3 tools/timing.py <voice> [script.txt] --out work/`
  dari folder `ricksclips-style/`. Kalau faster-whisper/openai-whisper
  bisa diimpor, dia pakai timestamp kata asli (terbaik). Kalau tidak,
  dia butuh teks script dan menyelaraskan frasa ke segmen suara
  (ffmpeg silencedetect + DP) — hasilkan words.json, lalu WAJIB cek
  phrases.json terhadap waveform dan betulkan manual frasa yang
  mendarat di jeda yang salah.
- Alternatif paling akurat: minta Rama mengirim VO ke Muse/bot
  Telegram, di sana faster-whisper lokal menghasilkan words.json,
  lalu file itu dipakai di sini.
- Aturan umum: sebelum bilang alat/library tidak tersedia, cek dulu
  pakai bash (`which`, `ls`, `--version`). Jangan berasumsi.

## Ide dan judul (ini yang menentukan 4M vs 32M)

- Bukan explainer. Setiap video adalah CERITA: orang spesifik, trik/celah
  cerdik, dan twist. "The Science Behind X" flop; cerita orang + trik yang hit.
- Jalur utama: uang, penipuan, judi, lotere, taruhan, perampokan, loophole,
  scam, kekayaan. Teknologi lama yang cerdik dan psikologi boleh, asal ada
  orang dan triknya.
- Tes judul: tulis 3 judul pola hit, pilih yang paling mustahil terdengar.
  Kalau bisa jadi judul pelajaran sekolah, tulis ulang.
  Pola: "The [objek/orang spesifik] That [melakukan hal mustahil]",
  "Why [hal sempurna/jelas] Doesn't Work", "The [pekerjaan/tempat/aturan]
  Nobody [duga]", "Why [kelompok] [melakukan hal aneh]",
  "The [X] That Breaks [hukum/aturan]".
- Sebelum menulis, cek topiknya belum jenuh video copycat; kalau sudah,
  cari sudut yang lebih segar atau cerita lain.

## Hook: triple hook (kalimat 1, sekitar 3 detik, 8-20 kata)

1. Context: kalimat pertama langsung bilang video ini tentang apa
   (audio, visual, dan caption sekaligus).
2. Lean: bikin penasaran satu arah (bukti/statistik, rasa sakit/manfaat,
   atau hal mengejutkan).
3. Snapback: yank berlawanan arah dari lean, loop penasaran tetap terbuka.

Empat formula hook: aksi + detail absurd; paradoks; tantangan "you";
aturan/legenda. Visual: frame 0 sudah di tengah aksi yang menunjukkan hook
secara harfiah, kamera sudah bergerak cepat, beat visual kedua (reveal,
impact, glow, follow-object) sebelum 2,5 detik. Jangan pernah membuka
dengan establishing shot, set kosong, atau push lambat.

## Script (formula Ricks)

- Kerangka: hook -> "You see," konteks -> hero diejek dalam baris kutipan
  pendek -> eskalasi penanda waktu ("Weeks later...", "Then one night...")
  -> beat "Wait, ...?" -> twist -> "You see," + satu analogi sehari-hari
  -> gambar fisik terakhir yang callback ke hook. Tanpa CTA/outro.
- 145-250 kata, sekitar 3,7 kata/detik, jeda hampir tidak ada.
- Lelucon sekitar tiap 10 detik (perbandingan hiperbolik). Present tense,
  pakai "you" bila bisa, angka spesifik di mana-mana.
- Setiap klausa harus bisa diaktkan: kata kerja yang bisa dilakukan
  karakter atau benda yang bisa ditunjukkan kamera. Tulis ulang kalimat
  abstrak; ide abstrak jadi prop fisik berlabel (kotak bertuliskan "LAW").
- Jelaskan bagaimana konflik bermula. Ending jangan berlarut: gambar
  terakhir mendarat, lalu cut sekitar 0,3 detik setelah kata terakhir.
- Tag audio ElevenLabs v3 buat ekspresivitas ([excited], [whispers],
  [amazed], [wry], pertanyaan); target delivery hidup, bukan monoton.
  Kalimat pendek berdiri sendiri terdengar lebih natural daripada rantai koma.
- Retelling film/buku: kata-kata sendiri, kredit sumber di
  caption/deskripsi/pinned comment.

## Karakter dan cast

- Gaya terkunci: kepala bulat putih sedikit lebih lebar dari tinggi, tanpa
  hidung; outline kuas cokelat sangat gelap tebal (sekitar 6% lebar kepala,
  lebih berat di bawah); badan pill bentuk pir, baju dicat di badan
  (jahitan, kantong, lengan puffy, kerah); tungkai cokelat chunky, tangan
  kecil gelap, sepatu oval kecil gelap.
- Mata oval gelap tinggi (default), garis tebal (bosan/ngantuk/kedip),
  cincin putih pupil titik (shock), setengah mata datar (marah/sombong),
  `><` (tertawa). Alis tebal melengkung tinggi di dahi, SELALU terlihat.
  Mulut grin D lebar gelap dengan deret gigi putih; frown lebar berat.
- Topi duduk DI mahkota kepala (dipakai, bukan melayang), alis tetap
  terlihat di bawah brim. Kumis di bawah posisi hidung, tidak masuk mulut;
  jenggot mulai di bawah mulut.
- Cast BARU setiap video, jangan pakai ulang karakter lama. Tunjukkan
  design sheet dan minta OK Rama sebelum membangun.
- Wajah tetap PUTIH MURNI di semua scene: karakter dirender unlit
  (basis putih + shade lembut tetap); lampu scene, tint, dan grade warna
  tidak pernah menyentuh karakter. Face glow terlihat tapi tipis
  (screen blend 0,4).
- Ekstra: 3+ karakter di layar pada >= 25% frame (kerumunan, rival, saksi).
  Setiap shot punya seseorang yang bisa bereaksi.
- HANYA karakter yang berupa kartu 2D. Semua yang lain geometri 3D asli
  ber-outline tinta: koin, chip, uang kertas, asap, debu, keringat,
  sparkle, lalat, lampu, prop, papan tanda, tanda "!", confetti.
  Tidak ada stiker/partikel 2D datar, selamanya.

## Motion: sesuatu terjadi setiap frame

- Bangun timeline aksi kata-per-kata dulu: setiap klausa dapat (a) aksi
  cerita dan (b) gerakan kamera. Tidak ada klausa tanpa keduanya.
- Setiap shot menumpuk minimal 4 dari 7 lapis, selalu termasuk A atau D,
  plus F dan G:
  A. Aksi cerita: karakter melakukan persis yang narator bilang, PADA kata itu.
  B. Wajah: ekspresi berubah tiap 0,3-0,8 detik sesuai makna; mata melirik;
     kedip; mulut flap di baris kutipan.
  C. Badan: goyang, pindah berat, fidget, prop di tangan bergerak.
  D. Reaktor: yang lain tertawa, mencondong, masuk frame, menunjuk, jatuh.
  E. Prop/FX: percikan, kilau, tuangan, asap, uap, glow-up, kertas
     berkibar, impact, hujan uang.
  F. Lingkungan hidup: air, cuaca, api, jam, burung/serangga, asap,
     kerlip, kerumunan. Selalu menyala.
  G. Parallax: objek foreground dekat lensa saat kamera meluncur.
- Sesuatu yang baru mulai sekitar tiap 1 detik. Setiap kata benda dan kata
  kerja narasi dapat visualnya.
- Wiggle prosedural bukan pengganti akting: tidak ada anggukan/lompatan
  berdenyut mengikuti suku kata. Jangan kuantisasi motion lebih kasar
  dari 0,02 (blend gestur 0,1 bikin gerakan patah-patah).

## Kamera dan transisi

- Satu camera flight berkelanjutan: kamera bergerak di >= 83% frame dan
  tidak pernah parkir. Gerakan cepat eased (0,3-0,6 detik) membawa tiap
  komposisi, lalu drift lambat dengan roll +-1-3 derajat, noise handheld
  halus, shake asli saat impact.
- Komposisi baru tiap <= 2,2 detik, lewat gerakan kamera bukan cut.
  Hard cut <= 2 per video, pada onset kata.
- Toolkit transisi (rotasikan): moving dissolve 6-10 frame, pull-back
  reveal dari detail makro, tilt-up reveal, follow-the-object, orbit,
  foreground wipe, push through pintu/jendela atau masuk ke objek,
  look-through iris, speed whip dengan motion blur, X-ray/cutaway dive.
- Selang-seling skala: makro -> wide -> wajah. Jangan dua medium shot
  berturut-turut. Kepala biasanya kecil (sekitar 7% lebar frame); close-up
  besar disimpan buat reaksi dan punchline. Wajah maks sekitar 60% lebar frame.
- Tidak ada frame bagian tubuh saja (kaki, tungkai, torso tanpa wajah),
  tidak ada frame topi saja/wajah terpotong, tidak over-zoom, tidak
  gerakan lurus lambat, tidak set kosong. Frame tanpa wajah hanya boleh
  makro objek bernama yang sedang beraksi, di dalam gerakan yang kembali
  ke karakter.
- Setiap kunci kamera tetap di dalam dinding dan plafon set; kamera yang
  "memuat semua orang" bisa terbang menembus dinding.
- Flash putih 0-1 per video, hanya untuk cahaya harfiah (ledakan, petir).
- 9:16 sempit: jaga two-shot dalam sekitar +-0,5-0,7 m dari titik lihat.

## Look dan dunia

- Terang keseluruhan (brightness target sekitar 0,64). Malam = biru jenuh
  yang terbaca, bukan abu gelap. >= 4 keluarga hue berbeda per frame;
  jangan grade satu warna atau tint oranye berat.
- Set 3D padat, detail, ber-outline tinta, tekstur dicat (beludru, bata,
  wallpaper, papan). Background terbaca tapi dilembutkan depth of field,
  tidak pernah void gelap kosong.
- Set adalah atraksi utama: arsitektur asli (trim, mullion, siding, teras),
  tanah bertekstur dengan clutter 3D, prop di setiap sudut, sesuatu yang
  hidup (hewan, burung, orang), haze dan depth of field, cahaya/cuaca
  yang digerakkan cerita. Lantai dan dinding datar tanpa tekstur, kotak
  sebagai bangunan, papan tanda persegi bersih = set murah.
- 3-6 papan tanda/label in-world per video yang membawa lelucon atau fakta;
  teks papan auto-fit, tipografi period yang lapuk, bukan teks bersih di
  persegi berwarna.
- Analogi "it's like..." ditunjukkan sebagai karakter dan setnya sendiri.
- Caption: 1-2 kata, Lilita One, putih outline hitam, tengah di
  y sekitar 1250-1350 dari 1920, pop 88->100%.

## Standar tekstur dan detail (wajib, pelajaran Pet Rock EP2)

Episode Pet Rock ("Jualan BATU, Laku Lebih dari Sejuta Ekor", @StickStory-b8e)
dapat 1.089 views tapi cuma 7 like. Frame-nya kelihatan murah: pohon blob
hijau polos, tanah/pagar/rumput warna flat, set kosong, tanpa shadow dan
depth yang kaya. Angka itu bukan bukti tunggal penyebabnya, tapi standar
visual di bawah ini sekarang gerbang wajib sebelum ZIP dikirim — bukan
hiasan opsional kalau sempat.

### Tekstur prosedural, bukan warna polos

- **Tidak ada permukaan besar warna polos.** Permukaan apa pun yang mengisi
  >10% frame (tanah, rumput, dinding, langit, atap, jalan) wajib punya
  tekstur, gradasi, pola, atau detail geometri yang terbaca di still.
- Buat tekstur pakai `CanvasTexture` 256-512 px yang digenerate di kode:
  noise/grain halus + bercak besar (patchiness) + pola khas material
  (serat kayu, bata, siding, shingle atap, wallpaper, kain, batu).
  `wrapS/wrapT = RepeatWrapping`, atur `repeat` per skala dunia supaya
  grain tidak melar, `colorSpace = SRGBColorSpace` untuk map warna,
  `anisotropy` dari renderer. Satu canvas yang sama boleh dipakai ulang
  sebagai `bumpMap` (bumpScale kecil) supaya cahaya menangkap permukaan.
- Material `MeshStandardMaterial` dengan `roughness` bervariasi per
  material (tanah 1, kayu 0,85, batu 0,95, logam 0,35 + metalness),
  bukan satu material flat untuk semua. Variasi warna per objek: geser
  hue/value tiap papan, batu, daun, dan genteng sedikit-sedikit
  (vertex colors atau material clone dengan offset warna) — keseragaman
  persis adalah tanda render murah.
- Langit bukan bidang biru polos: gradasi vertikal (dome/sphere besar
  vertex-colors atau shader sederhana) + awan 3D berlapis + haze di horizon.

### Alam dan set berlapis

- Pohon bukan satu blob: batang silinder meruncing bertekstur kulit kayu,
  kanopi 5-9 gumpalan `IcosahedronGeometry` detail 1 `flatShading` dengan
  skala/rotasi/hue hijau bervariasi + tekstur bintik daun, semak dan
  rumput tuft (InstancedMesh kerucut/cross-plane) di kakinya, batu dan
  bunga kecil sebagai clutter. Variasikan tinggi dan bentuk antar pohon.
- Tanah berlapis: tekstur dasar berbercak + jalur/jalan berbatu atau
  papan + decals noda tanah (plane tipis polygonOffset) + kerikil/rumput
  instanced + properti yang bercerita (ember, peti, papan tanda, pagar
  yang papannya satu-satu dengan rotasi dan warna sedikit beda + paku).
- Setiap shot punya 3 lapis kedalaman: foreground dekat lensa (daun,
  tiang, tepi meja — boleh sedikit blur DOF), midground aksi, background
  terbaca (bangunan/pohon/kerumunan) yang dilembutkan fog/DOF, tidak
  pernah void polos. `scene.fog` warna menyatu langit, jarak diatur
  supaya background melembut tapi tidak hilang.
- Bangunan: siding/bata bertekstur, trim dan kusen, jendela dengan
  mullion dan kaca sedikit emissive/reflektif, atap bershingle, fondasi,
  teras/undakan — bukan kotak berwarna dengan persegi jendela.

### Cahaya, shadow, dan grade

- Rig cahaya minimum: `HemisphereLight` (langit/tanah), `DirectionalLight`
  utama dengan shadow lembut (`PCFSoftShadowMap`, mapSize 2048, frustum
  shadow diketatkan ke area shot supaya tajam), plus rim/back light
  lembut dari belakang karakter supaya siluet lepas dari background.
  Karakter tetap unlit putih murni sesuai aturan cast; cahaya kaya hanya
  untuk dunia.
- Contact shadow di bawah karakter dan prop besar (plane radial-gradient
  gelap transparan) + AO palsu: gradasi gelap di kaki dinding, bawah
  atap/teras, dan sudut ruangan (plane gradient multiply/transparent).
  Objek yang melayang tanpa bayangan kontak = gagal QA.
- Grade: `outputColorSpace = SRGB`, `toneMapping = ACESFilmic` exposure
  sekitar 1,0-1,15, vignette tipis di komposit akhir. Cek still tidak
  pucat dan tidak oranye berat; >= 4 keluarga hue tetap berlaku.
- Performa HP/VM: tekstur dipakai ulang, clutter pakai InstancedMesh,
  shadow caster dibatasi ke objek penting, pixelRatio di-cap. Detail
  tidak boleh jadi alasan render stills meledak.

### Checklist QA visual sebelum ZIP dikirim

Stills tengah setiap shot WAJIB dibuka dan dilihat satu-satu (contact
sheet), dibandingkan berdampingan dengan frame `reference/`. ZIP tidak
boleh dikirim kalau ada satu saja yang gagal; perbaiki lalu stills ulang:

- [ ] Tidak ada permukaan >10% frame yang warna polos tanpa tekstur/
      gradasi/detail (tanah, langit, dinding, pohon, atap dicek eksplisit).
- [ ] Pohon, tanah, pagar, bangunan punya variasi bentuk dan warna,
      bukan klon identik berderet.
- [ ] 3 lapis kedalaman terbaca (foreground/midground/background) +
      fog atau DOF melembutkan background.
- [ ] Shadow arah cahaya konsisten, contact shadow di bawah karakter
      dan prop, tidak ada objek melayang.
- [ ] Rim light / pemisahan nilai membuat karakter lepas dari background;
      wajah putih murni, ekspresi terbaca di ukuran thumbnail.
- [ ] Set punya clutter dan prop berlabel yang bercerita; tidak ada
      sudut kosong besar, tidak ada frame set kosong.
- [ ] Grade tidak pucat/oranye berat, vignette tipis, caption tetap
      terbaca kontras di atas frame.
- [ ] Still lulus di zoom 100%: grain tekstur terbaca, tidak ada tekstur
      melar, tiling berulang yang kentara, atau tepi geometri kasar.

## Beat struktur di layar

- Frame 0 hook = hook sedang terjadi, kamera sudah bergerak cepat.
- Penjelasan "You see," tetap fisik: tur mekanisme, hero mendemonstrasikan,
  prop metafora, reenactment flashback di set baru, atau kamera menyelam
  ke yang dijelaskan. Tidak pernah talking head.
- Ending = tontonan terbesar video, lalu wajah reaksi atau papan ironis,
  lalu cut sekitar 0,3 detik setelah kata terakhir.

## Audio

- ElevenLabs: satu take, sebut biaya kredit dulu, tunggu OK.
- Rapikan dengan trimming hanya-hening (di bawah -58 dB, guard 90 ms).
  Tidak pernah memotong kata; video boleh lebih panjang. Time-stretch
  suara mengoleskannya; tulis script lebih pendek saja.
- Kompres suara (sekitar 3:1, rentang loudness 5-6 dB) supaya setiap kata
  sama hadirnya.
- Musik: track asli hasil unduhan, BARU setiap video (jangan pakai ulang;
  simpan log musik video -> track -> lisensi), ringan/playful, kontinu,
  ganti mood di twist, sekitar 20 dB di bawah suara. Kredit track CC BY
  di deskripsi.
- SFX: file asli saja (Mixkit/Pixabay/Freesound), tidak pernah hasil
  sintesis kode, sekitar 8 hit per 10 detik, sekitar 12 dB di bawah suara:
  whoosh di gerakan kamera, chime/glock di reveal, foley kartun terkunci
  ke aksi (decit, bloop, gesekan, thud, ding kasir). Sekitar 1 dari 3
  pergantian scene dapat hit.
- Master -14 LUFS, true peak -2 dBTP. Selesai sekitar 0,3 detik setelah
  kata terakhir.

## Pipeline (urutan kerja)

1. Script: setujui script sebelum voice apa pun digenerate.
2. Voice: ElevenLabs satu take (biaya disebut dulu), simpan juga ke
   folder Voiceovers.
3. Tighten: trimming hanya-hening, tidak memotong kata.
4. Timing: timestamp kata asli VO jadi words.json pakai
   `python3 tools/timing.py <voice> [script.txt] --out work/`
   (lihat bagian timing di atas); frame awal kata menggerakkan
   timeline aksi. Jangan perkiraan dibagi rata — subtitle episode 1
   lebih cepat dari VO karena itu.
5. Captions: dari words.json, baca ulang setiap kata.
6. Cast: cast baru gaya terkunci, design sheet, persetujuan Rama.
7. World + story: set 3D detail + SHOTS, kunci kamera, aktor, FX.
8. Preview stills: satu still dari tengah SETIAP shot, contact sheet
   dicek (karakter terlihat, wajah di frame, tidak kosong, ada yang beraksi).
9. Mix: musik + tabel cue SFX (frame -> file -> level).
10. Render final di PC Rama (RENDER.bat); HP hanya buat stills/preview kalau Chromium jalan.
    Hapus folder frames lama sebelum re-render. Jangan timpa render lama,
    beri nama _v2, _v3.
11. Setelah upload: catat statistik + diagnosis, tambahkan koreksi ke
    catatan pelajaran, perbarui aturan bila berubah.

## Gerbang QA sebelum render penuh

Tidak ada yang ship tanpa gerbang penuh, "gas"/"jalanin" tidak melewatinya:

- Proxy bergerak resolusi rendah SELURUH video lulus qa_motion:
  >= 95% frame bergerak, <= 4,5% mati, mati terpanjang <= 0,7 detik,
  area bergerak >= 30%, ganti komposisi <= 2,2 detik, hard cut <= 2.
- Still tengah setiap shot dicek: tidak ada frame kosong, terpotong,
  topi saja, atau over-zoom.
- Setiap set sudah detail pass dan dibandingkan berdampingan dengan
  frame referensi, dan lulus checklist QA visual di bagian "Standar
  tekstur dan detail" (tidak ada permukaan polos >10% frame, 3 lapis
  kedalaman, contact shadow, ekspresi terbaca di thumbnail). Gagal satu
  saja = perbaiki dan stills ulang, ZIP belum boleh dikirim.
- Setiap voice baru sudah diaudisi dan disetujui.
- Checklist: cerita orang+trik+twist lulus tes judul; hook lulus triple
  hook; tiap klausa punya aksi + gerakan kamera; tiap shot >= 4 lapis
  motion termasuk A/D + F + G; cast baru disetujui, wajah putih murni,
  ekstra >= 25% frame; hanya karakter 2D, semua FX 3D; >= 4 keluarga
  hue, terang, 3-6 papan tanda; audio satu take, musik -20 dB,
  SFX sekitar 8/10 detik di -12 dB, -14 LUFS, tidak ada kata terpotong;
  ending spektakel + reaksi/papan, cut 0,3 detik setelah kata terakhir;
  nama output tidak menimpa yang lama.

## Kesalahan yang sudah pernah terjadi (jangan ulangi)

- Karakter tidak cocok referensi membunuh look; outline dan tungkai tipis
  hilang di ukuran kecil (branding pakai weight 1,35).
- Kumis di hidung/mulut, jenggot menutupi mulut, topi melayang, alis
  tersembunyi: semua salah. FX jangan menutupi wajah/topi.
- Shot kosong dan kamera lurus lambat membunuh retensi; frame topi saja
  berarti kamera melihat terlalu tinggi.
- Trimming di timestamp whisper (-45 dB) memotong kata di tengah suku kata.
- Musik/SFX terlalu keras menenggelamkan narator; musik bed yang sama
  dipakai ulang; glow tidak terlihat (0,16 tak terlihat, 0,4 pas).
- Set kualitas rendah karena banyak set dibangun sekali jalan dan ship
  setelah satu putaran stills; TTS buruk karena voice ID tebakan yang
  tidak diaudisi; melewati gerbang QA.
- Tekstur datar warna polos (pohon blob, tanah/pagar flat, set kosong,
  tanpa shadow/depth) bikin episode kelihatan murah: Pet Rock EP2 dapat
  1.089 views tapi cuma 7 like. Standar tekstur dan detail di atas wajib,
  bukan opsional.
- API key tidak pernah masuk git/chat; rotasi key yang pernah terpaste
  di tempat publik.
