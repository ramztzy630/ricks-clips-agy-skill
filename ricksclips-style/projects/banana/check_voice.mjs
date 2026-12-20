import { execFileSync } from 'node:child_process';
const seconds = Number(execFileSync('ffprobe', ['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1','voice.wav'], {encoding:'utf8'}).trim());
if (!(seconds > 0 && seconds <= 45.2)) {
  console.error(`VO: ${seconds} detik. Sesuaikan durasi ke timeline 45,2 detik supaya tidak terpotong.`);
  process.exitCode = 1;
}
