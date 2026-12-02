import numpy as np, json, wave
SR=44100; D=json.load(open('timeline2.json'))['duration']+1
N=int(SR*D); y=np.zeros((N,2))
bpm=104; beat=60/bpm; bar=beat*4
def note(f): return 440*2**((f-69)/12)
chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]  # Cmaj7 Am7 Fmaj7 G7
rng=np.random.default_rng(1)
def add(sig,start,gain,pan=0.5):
    i=int(start*SR); j=min(N,i+len(sig))
    if i>=N: return
    y[i:j,0]+=sig[:j-i]*gain*(1-pan); y[i:j,1]+=sig[:j-i]*gain*pan
t=0; b=0
while t<D:
    ch=chords[b%4]
    # pad
    L=int(bar*SR); tt=np.arange(L)/SR; env=np.minimum(1,tt/0.4)*np.minimum(1,(bar-tt)/0.4)
    pad=sum(np.sin(2*np.pi*note(n-12)*tt)+0.3*np.sin(2*np.pi*note(n-12)*2.003*tt) for n in ch)*env/6
    add(pad,t,0.10)
    # bass
    for k in range(4):
        L=int(beat*SR); tt=np.arange(L)/SR
        bs=np.sin(2*np.pi*note(ch[0]-24)*tt)*np.exp(-tt*4)
        add(bs,t+k*beat,0.22)
    # pluck arp 8ths
    for k in range(8):
        n=ch[[0,1,2,3,2,1,3,2][k]]+12
        L=int(0.5*SR); tt=np.arange(L)/SR
        pl=(np.sin(2*np.pi*note(n)*tt)+0.4*np.sin(4*np.pi*note(n)*tt))*np.exp(-tt*9)
        add(pl,t+k*beat/2,0.07,pan=0.3+0.4*(k%2))
    # drums
    for k in range(4):
        L=int(0.3*SR); tt=np.arange(L)/SR
        kick=np.sin(2*np.pi*(45+80*np.exp(-tt*30))*tt)*np.exp(-tt*9)
        add(kick,t+k*beat,0.35)
        hat=rng.standard_normal(int(0.05*SR))*np.exp(-np.arange(int(0.05*SR))/SR*80)
        add(np.diff(hat,prepend=0),t+k*beat+beat/2,0.05)
        if k in (1,3):
            sn=rng.standard_normal(int(0.2*SR))*np.exp(-np.arange(int(0.2*SR))/SR*22)
            add(sn,t+k*beat,0.07)
    t+=bar; b+=1
fade=int(2*SR); y[-fade:]*=np.linspace(1,0,fade)[:,None]; y[:int(SR)]*=np.linspace(0,1,int(SR))[:,None]
y=y/np.max(np.abs(y))*0.8
with wave.open('music2.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes())
print('ok',D)
