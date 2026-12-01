# Reports still moments where bright content goes above TOP% or below BOT% of a vertical video.
import subprocess, sys, numpy as np
f=sys.argv[1]; TOP=float(sys.argv[2]) if len(sys.argv)>2 else 14; BOT=float(sys.argv[3]) if len(sys.argv)>3 else 65
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-vf','fps=4,scale=270:480,format=gray','-f','rawvideo','-'],capture_output=True).stdout
v=np.frombuffer(raw,np.uint8).reshape(-1,480,270).astype(float)
hi=[];lo=[];edge=[]
for i,fr in enumerate(v):
    moving=i>0 and np.abs(fr-v[i-1]).mean()>4
    if moving: continue
    rows=np.where((fr[:,20:250]>120).sum(1)>2)[0]
    if len(rows):
        if rows.min()/480*100<TOP: hi.append((round(i/4,2),round(rows.min()/480*100)))
        if rows.max()/480*100>BOT: lo.append((round(i/4,2),round(rows.max()/480*100)))
    cols=(fr[100:400]>120)
    if cols[:,0:2].any() or cols[:,-2:].any(): edge.append(round(i/4,2))
print('too high:',len(hi),hi[:40]); print('too low:',len(lo),lo[:20]); print('side edge:',edge[:20])
