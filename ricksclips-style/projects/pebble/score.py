import wave, subprocess
from array import array
from math import sin, tau, exp
from pathlib import Path

root = Path(__file__).resolve().parent
R = 48000
N = 2171520
buf = array('h', [0])*N

def pluck(start, midi, gain, length=.43, bend=0):
    offset = round(start*R)
    freq = 440*2**((midi-69)/12)
    for i in range(min(round(length*R), N-offset)):
        t = i/R
        p = tau*freq*t*(1+bend*t/(2*length))
        env = min(1, t*400)*exp(-7*t/length)
        buf[offset+i] += round(gain*env*(sin(p)+.24*sin(3*p)+.09*sin(5*p)))

for bar in range(22):
    bass, third = [(45,3),(41,4),(48,4),(43,4)][bar%4]
    for beat in (0,1):
        pluck(2*bar+beat,bass+beat*7,1300,.72)
    for step,note in enumerate([12,19,12+third,None,24,19,None,12+third]):
        if note is not None:
            pluck(bar*2+step*.25+.025*(step%2), bass+note+12*(bar%4==3 and step==4), 980)

cues = [3,10,15,20,27,33,40,44]
for i,s in enumerate(cues):
    pluck(s, 80 if i%2==0 else 64, 3100,.36,-.95 if i%2==0 else 2)
    pluck(s+.105, [76,72,81,67,79,74,76,81][i],1900,.52)
for n in (45,57,64,72):
    pluck(44,n,1250,1.2)

subprocess.run(['ffmpeg','-v','error','-y','-i','vo48.wav','-f','s16le','-ar','48000','-ac','1','-i','pipe:0','-filter_complex','[0:a]aresample=48000,apad[v];[v][1:a]amix=inputs=2:duration=shortest:normalize=0,alimiter=limit=0.94:level=false:latency=true,atrim=end_sample=2171520','-c:a','pcm_s16le','scoremix.wav'],cwd=root,input=buf.tobytes(),check=True)
with wave.open(str(root/'scoremix.wav')) as w:
    assert w.getnframes()==N and w.getframerate()==R
(root/'score.md').write_text(f'# Score Pebble — selesai\n`python3 score.py` (FFmpeg): pluck retro orisinal 120 BPM + vo48.wav → scoremix.wav. PCM16 48 kHz, 45,24 detik terverifikasi. Efek pitch glide dan ping pada detik {cues}.\n')
