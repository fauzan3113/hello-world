import wave, json, numpy as np, sys
from piper import PiperVoice, SynthesisConfig
sys.path.insert(0,'.'); from script import SCENES
d="../voice/vits-piper-id_ID-news_tts-medium/"
v=PiperVoice.load(d+"id_ID-news_tts-medium.onnx", d+"id_ID-news_tts-medium.onnx.json")
cfg=SynthesisConfig(length_scale=0.86, noise_scale=0.6, noise_w_scale=0.8)
SR=v.config.sample_rate
def synth(t):
    return np.concatenate([c.audio_float_array for c in v.synthesize(t, syn_config=cfg)])
out=[]; tl=[]; t=0.0
GAP=0.16; HEAD=0.3; TAIL=0.45
for key,title,lines in SCENES:
    sc={"key":key,"title":title,"start":t,"lines":[]}
    out.append(np.zeros(int(HEAD*SR))); t+=HEAD
    for cap,spk in lines:
        a=synth(spk); dur=len(a)/SR
        sc["lines"].append({"cap":cap,"start":round(t,3),"end":round(t+dur,3)})
        out.append(a); t+=dur
        out.append(np.zeros(int(GAP*SR))); t+=GAP
    out.append(np.zeros(int(TAIL*SR))); t+=TAIL
    sc["end"]=round(t,3); sc["start"]=round(sc["start"],3); tl.append(sc)
    print(key, round(sc["end"]-sc["start"],1))
y=np.concatenate(out); y=y/np.max(np.abs(y))*0.9
with wave.open("narration.wav","wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes())
json.dump({"duration":round(t,3),"scenes":tl},open("timeline.json","w"),ensure_ascii=False,indent=1)
print("TOTAL",round(t,1))
