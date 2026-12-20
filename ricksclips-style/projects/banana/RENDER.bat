@echo off
setlocal
cd /d "%~dp0"
where node >nul || goto fail
where ffmpeg >nul || goto fail
if exist voice.wav (
  where ffprobe >nul || goto fail
  node check_voice.mjs || goto fail
)
if not exist node_modules\playwright call npm install
if errorlevel 1 goto fail
if exist words.json if exist voice.wav (
  python captions.py words.json captions.ass
  if errorlevel 1 goto fail
)
set "VF=format=yuv420p"
if exist captions.ass if exist voice.wav set "VF=format=yuv420p,ass=captions.ass:fontsdir=fonts"
set "AUDIO=-i score.wav"
set "MAP=-map 0:v -map 1:a"
if exist voice.wav (
  set "AUDIO=-i score.wav -i voice.wav"
  set "MAP=-map 0:v -filter_complex [1:a]volume=0.44[m];[2:a]aresample=48000,apad[v];[m][v]amix=duration=first:normalize=0,alimiter=limit=0.94[a] -map [a]"
)
node render_pc.mjs frames 0-1355 || goto fail
ffmpeg -y -framerate 30 -i frames\f%%04d.jpg %AUDIO% -vf "%VF%" %MAP% -c:v libx264 -crf 18 -c:a aac -b:a 192k -t 45.2 -movflags +faststart Pisang-EP03.mp4 || goto fail
echo Selesai: Pisang-EP03.mp4
exit /b 0
:fail
echo Render gagal. Cek Node.js, FFmpeg, Edge dan log di atas.
pause
exit /b 1
