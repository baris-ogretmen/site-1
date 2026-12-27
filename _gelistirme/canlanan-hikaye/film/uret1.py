import sys,json,re,difflib,soundfile as sf
from ses import *; from metin import S
from faster_whisper import WhisperModel
import os
part=int(sys.argv[1]); n=int(sys.argv[2]); os.makedirs('c',exist_ok=True)
L=[(i,j,m) for i,(a,b) in enumerate(S) for j,m in enumerate(b)]
t=tts(); w=WhisperModel('wm',device='cpu',compute_type='int8',cpu_threads=2)
SOZ={"1. Kitap · Amcamın Oğlunun Evine.":"Birinci kitap: Amcamın Oğlunun Evine."}
norm=lambda s:re.sub(r'[^a-zçğıöşü]','',s.lower().replace('â','a').replace('î','i').replace('û','u').replace('i̇','i'))
for i,j,m in L[part::n]:
    soz=SOZ.get(m,m).replace('"','').replace(';',',')
    best=None
    for hiz in (.88,.9,.86):
        x,sr=oku(t,soz,6,hiz,16)
        segs,_=w.transcribe(r16(x,sr),language='tr',beam_size=5,word_timestamps=True)
        ws=[(q.word,q.start,q.end) for s in segs for q in s.words]
        r=difflib.SequenceMatcher(None,norm(soz),norm(''.join(q[0] for q in ws))).ratio()
        if best is None or r>best[0]: best=(r,x,sr,ws)
        if r>.97: break
    r,x,sr,ws=best; sf.write(f'c/{i}_{j}.wav',x,sr); json.dump(dict(m=m,r=r,sn=len(x)/sr,w=ws),open(f'c/{i}_{j}.json','w'),ensure_ascii=False)
    print(i,j,round(len(x)/sr,2),round(r,3),''.join(q[0] for q in ws),flush=True)
