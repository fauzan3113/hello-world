import wave, json, re, sys, numpy as np, pyworld as pw
from piper import PiperVoice, SynthesisConfig
sys.path.insert(0,'.'); from script3 import SCENES
d="../voice/vits-piper-id_ID-news_tts-medium/"
v=PiperVoice.load(d+"id_ID-news_tts-medium.onnx", d+"id_ID-news_tts-medium.onnx.json")
SR=v.config.sample_rate
cfg=SynthesisConfig(length_scale=0.88, noise_scale=0.55, noise_w_scale=0.0)
ST=np.log(2)/12
def synth(t): return np.concatenate([c.audio_float_array for c in v.synthesize(t, syn_config=cfg)]).astype(np.float64)
def trimdur(a,th=0.01):
    idx=np.where(np.abs(a)>th)[0]; return (idx[-1]/SR) if len(idx) else 0
def lead(a,th=0.01):
    idx=np.where(np.abs(a)>th)[0]; return (idx[0]/SR) if len(idx) else 0
def speak(marked, exclaim):
    plain=marked.replace('*','')
    y=synth(plain)
    # emphasis spans via prefix synthesis
    spans=[]
    for m in re.finditer(r'\*([^*]+)\*',marked):
        pre=marked[:m.start()].replace('*','').rstrip()
        t0=trimdur(synth(pre)) if pre else lead(y)
        t1=trimdur(synth((pre+' '+m.group(1)).strip()))
        spans.append((t0,t1))
    f0,sp,ap=pw.wav2world(y,SR,frame_period=5.0)
    t=np.arange(len(f0))*0.005; vo=f0>0
    lf=np.log(np.where(vo,f0,1)); m=np.median(lf[vo])
    lf2=m+(lf-m)*1.35-1.2*ST            # lebarkan intonasi, turunkan nada dasar
    gain=np.ones_like(t)
    for (a,b) in spans:
        a-=0.04; b+=0.04; w=np.clip(np.minimum((t-a)/0.06,(b-t)/0.06),0,1); w=0.5-0.5*np.cos(np.pi*w)
        lf2+=w*3.2*ST; gain*=1+w*0.9      # naik ~3 semitone, +~2.8 dB
    if exclaim:                            # akhir kalimat seru: tekanan naik lalu tegas turun
        end=t[vo][-1] if vo.any() else t[-1]; w=np.clip(1-np.abs(t-(end-0.25))/0.3,0,1)
        lf2+=w*1.5*ST
    f0n=np.where(vo,np.exp(lf2),0)
    out=pw.synthesize(f0n,sp*gain[:,None]**2,ap,SR,frame_period=5.0)
    return out
out=[];tl=[];T=0.0;GAP=0.12;HEAD=0.25;TAIL=0.4
for S_ in SCENES:
    key,title,lines=S_[:3]
    sc={"key":key,"title":title,"start":round(T,3),"lines":[]}
    if len(S_)>3 and S_[3]: sc["header"]=S_[3]
    if len(S_)>4: sc["opts"]=S_[4]
    out.append(np.zeros(int(HEAD*SR)));T+=HEAD
    for ln in lines:
        cap,spk=ln[:2]
        sents=re.split(r'(?<=[.!?])\s+',spk.strip()); parts=[]
        for s in sents:
            a=speak(s,s.endswith('!'))
            a=a[int(max(0,lead(a)-0.02)*SR):int((trimdur(a)+0.06)*SR)]
            parts+=[a,np.zeros(int(0.2*SR))]
        a=np.concatenate(parts[:-1]); dur=len(a)/SR
        sc["lines"].append({"cap":cap,"start":round(T,3),"end":round(T+dur,3),**({"row":ln[2]} if len(ln)>2 else {})})
        out+= [a,np.zeros(int(GAP*SR))]; T+=dur+GAP
    out.append(np.zeros(int(TAIL*SR)));T+=TAIL
    sc["end"]=round(T,3);tl.append(sc);print(key,round(sc["end"]-sc["start"],1),flush=True)
y=np.concatenate(out);y=y/np.max(np.abs(y))*0.9
with wave.open("narr3_raw.wav","wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype(np.int16).tobytes())
json.dump({"duration":round(T,3),"scenes":tl},open("timeline3.json","w"),ensure_ascii=False,indent=1)
print("TOTAL",round(T,1))
