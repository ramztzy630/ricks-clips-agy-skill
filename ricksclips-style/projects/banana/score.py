import math, random, wave
from array import array
R=48000; N=round(R*45.2); a=array('f',[0])*N; rnd=random.Random(3)
def hit(t,d,g,n=None,bend=0):
    j=round(t*R)
    for k in range(min(round(d*R),N-j)):
        x=k/R
        p=math.tau*440*2**((n-69)/12)*x*(1+bend*x/d) if n is not None else 0
        a[j+k]+=g*min(1,x*800)*math.exp(-6*x/d)*(math.sin(p)+.2*math.sin(2*p) if n is not None else rnd.uniform(-1,1))
for bar in range(26):
    t=bar*1.74; root=[48,45,50,43][bar%4]
    for j,n in enumerate([0,19,12,16,7,24,19,14]): hit(t+j*.2175,.39,.058,root+n)
    for j in [0,.87]: hit(t+j,.32,.07,root-12)
for t,n in [(0,84),(4,76),(9,65),(15,72),(16.6,81),(21.22,37),(27.65,88),(33.4,78),(35.8,71),(39.8,49),(43.3,84)]:
    hit(t,.64,.16,n,-.25 if n<60 else .05); hit(t,.19,.11)
with wave.open('score.wav','wb') as w:
    w.setparams((1,2,R,0,'NONE','not compressed'))
    w.writeframes(array('h',(round(x*32767) for x in a)).tobytes())
