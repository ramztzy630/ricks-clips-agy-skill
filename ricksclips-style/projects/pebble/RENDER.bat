@echo off
cd /d "%~dp0"
where node >nul || exit /b 1
where ffmpeg >nul || exit /b 1
if not exist node_modules\playwright call npm install playwright@1.49.1
if errorlevel 1 exit /b 1
node render_pc.mjs frames 0-1357
if errorlevel 1 exit /b 1
ffmpeg -y -framerate 30 -i frames\f%%04d.jpg -i mix.wav -filter_complex "[0:v]format=yuv420p,ass=captions.ass:fontsdir=web[v]" -map "[v]" -map 1:a -c:v libx264 -crf 18 -c:a aac -b:a 192k -shortest -movflags +faststart PetRock.mp4
