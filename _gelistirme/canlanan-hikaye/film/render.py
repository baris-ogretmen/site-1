import sys,subprocess,time
from sahneler import *
a,b,cik=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; FPS=25
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p',cik],stdin=subprocess.PIPE); t0=time.time()
for i in range(a,b):
    p.stdin.write((np.clip(kare(i/FPS),0,1)*255+.5).astype(np.uint8).tobytes())
    if (i-a)%50==0: print(i,round((time.time()-t0)/(i-a+1),2),flush=True)
p.stdin.close(); p.wait(); print('bitti',flush=True)
