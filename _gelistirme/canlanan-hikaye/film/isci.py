import subprocess,os,sys,glob
N=5975; adim=125; M=[(218.4,232.8,'kapi')]
hazir=os.path.exists('/tmp/plaka_bitti'); yap=[]
for a in range(0,N,adim):
    b=min(N,a+adim); 
    if not hazir and any(a/25<y and b/25>x for x,y,_ in M): continue
    yap.append((a,b))
for a,b in yap:
    k=f'seg/{a:05d}'
    try: os.close(os.open(k+'.kilit',os.O_CREAT|os.O_EXCL))
    except FileExistsError: continue
    r=subprocess.run(['python3','render.py',str(a),str(b),k+'.t.mp4'],stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL)
    if r.returncode==0: os.rename(k+'.t.mp4',k+'.mp4')
    else: print('HATA',a,flush=True); os.remove(k+'.kilit')
