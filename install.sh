#!/data/data/com.termux/files/usr/bin/bash
# Pasang skill Ricks Clips ke agy CLI (Antigravity) di Termux.
# Menyalin ke dua lokasi global yang dibaca CLI; kit tetap di folder paket ini.
set -e
cd "$(dirname "$0")"
for dest in "$HOME/.gemini/config/skills" "$HOME/.gemini/antigravity-cli/skills"; do
  mkdir -p "$dest"
  cp -r skills/ricks-clips-style skills/shorts-local-render "$dest/"
  echo "terpasang di $dest"
done
echo
echo "Kit ada di: $(pwd)/ricksclips-style"
echo "Cek: jalankan agy, lalu ketik /ricks-clips-style"
echo "Kebutuhan Termux: pkg install nodejs ffmpeg python"
