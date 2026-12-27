import sherpa_onnx as s,numpy as np,soundfile as sf,sys
def tts():
    c=s.OfflineTtsConfig(); m=c.model
    m.supertonic=s.OfflineTtsSupertonicModelConfig('m/duration_predictor.onnx','m/text_encoder.onnx','m/vector_estimator.onnx','m/vocoder.onnx','m/tts.json','m/unicode_indexer.bin','m/voice.bin')
    m.num_threads=4; return s.OfflineTts(c)
def oku(t,metin,sid,hiz=1.0,adim=12):
    g=s.GenerationConfig(); g.sid=sid; g.speed=hiz; g.num_steps=adim; g.extra={'lang':'tr'}
    a=t.generate(metin,g); return np.array(a.samples,dtype=np.float32),a.sample_rate
def f0(x,sr):
    r=[]
    for i in range(0,len(x)-2048,2048):
        w=x[i:i+2048]*np.hanning(2048)
        if np.sqrt((w**2).mean())<.02: continue
        a=np.correlate(w,w,'full')[2047:]; lo,hi=int(sr/350),int(sr/65); k=lo+a[lo:hi].argmax()
        if a[k]>.35*a[0]: r.append(sr/k)
    return np.median(r) if r else 0
if __name__=='__main__':
    t=tts(); print(t.num_speakers,t.sample_rate)
    for i in range(t.num_speakers):
        x,sr=oku(t,"Güneş, Mekke'nin altın sarısı kumlarını ısıtıyordu. O yıl Mekke'de kıtlık vardı.",i)
        sf.write(f'd{i}.wav',x,sr); print(i,len(x)/sr,round(float(f0(x,sr))))
def r16(x,sr):
    n=int(len(x)*16000/sr); k=np.ones(3)/3
    return np.interp(np.arange(n)*sr/16000,np.arange(len(x)),np.convolve(x,k,'same')).astype(np.float32)
