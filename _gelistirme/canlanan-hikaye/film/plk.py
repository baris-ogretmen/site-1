from bl import *
import sys
ad=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 24; W,H=(2208,1242) if n>12 else (960,540)
s=temiz()
if ad=='yol':   # kumlu yol, kuşluk
    bg,l=gok(s,34,-122,.10); l.energy=5; l.color=(1,.80,.55)
    m=kum(.5,(.72,.37,.11),(.86,.50,.18))
    fn=lambda x,y: kumul(x,y,46,8.5,7)*np.clip((y-24)/60,0,1)+np.clip((y-200)/700,0,1)*kumul(x,y,170,55,5)+(vn(x/7,y/7,4)-.5)*.45
    izgara(s,fn,-460,460,-8,1500,1100,1000,m,2.6); kam(s,(0,-3,1.75),(0,60,3.6),34,W,H); s.view_settings.exposure=.35
if ad=='ev':    # Ebû Tâlib'in evinin kapısı
    bg,l=gok(s,38,128,.16); l.energy=4.6; l.color=(1,.84,.62)
    kr=gurultu(mal('kerpic',(.60,.36,.19)),1.6,.55,.10,(.70,.45,.26),.72); sv=gurultu(mal('siva',(.80,.70,.55)),2.2,.45,.06,(.88,.79,.64),.8); ah=ahsap((.24,.12,.055)); ah2=ahsap((.20,.10,.05),1,(1,1,.07)); ts=gurultu(mal('tas',(.52,.38,.25)),4,.6,.05,(.66,.50,.34),.65)
    # duvar: kapı boşluğu bırakarak
    kutu(s,-3.75,0,-.1,5.5,.6,4.3,kr,0,titre=.08);kutu(s,3.75,0,-.1,5.5,.6,4.3,kr,0,titre=.08);kutu(s,0,0,2.45,2.1,.6,1.75,kr,0,titre=.05)
    kutu(s,-1.32,-.10,0,.62,.62,2.62,sv,.05,titre=.0);kutu(s,1.32,-.10,0,.62,.62,2.62,sv,.05,titre=.0);kutu(s,0,-.10,2.52,3.3,.62,.42,sv,.05,titre=.0)
    kutu(s,0,-.36,2.34,2.7,.24,.20,ahsap((.24,.12,.055),1,(.08,1,1)),.02);kutu(s,-.98,-.12,0,.12,.4,2.36,ah2,.01);kutu(s,.98,-.12,0,.12,.4,2.36,ah2,.01)
    for i in range(5): kutu(s,.93-.03,.12+.17*i+.1,.06,.05,.165,2.2,ah2,.008)   # içeri açılmış kanat
    kutu(s,0,-.35,-.02,2.0,.75,.14,ts,.03,titre=.03)
    r=random.Random(4)
    for sx in(-1,1):
        for sat in range(4):
            x=sx*1.75
            while abs(x)<6.4:
                w=r.uniform(.34,.6); kutu(s,x+sx*w/2,-.34,sat*.23-.03,w-.03,.13,.205,ts,.04,titre=.02); x+=sx*w
    for x in(-5.2,-3.3,3.0,4.9): silindir(s,(x,-.85,3.45),(x,.2,3.42),.085,ah)
    for i in range(26): tas(r.uniform(-6,6),r.uniform(-4.6,-.6),-.01,r.uniform(.02,.09)*(2.2 if i%9==0 else 1),ts,i)
    # ip + küp
    kp=gurultu(mal('kup',(.46,.20,.10),.7),5,.2,.02); 
    pr=[(.10,0),(.20,.05),(.27,.2),(.27,.34),(.19,.5),(.11,.58),(.13,.66)];
    import bmesh
    def cevir(P,x,y,z,mm,k=1):
        V=[];F=[];N=40
        for a in range(N):
            for (q,h) in P: V.append((x+math.cos(a/N*TA)*q*k,y+math.sin(a/N*TA)*q*k,z+h*k))
        L=len(P)
        for a in range(N):
            for b in range(L-1): F.append((a*L+b,((a+1)%N)*L+b,((a+1)%N)*L+b+1,a*L+b+1))
        me=bpy.data.meshes.new('v');me.from_pydata(V,[],F);me.shade_smooth();me.materials.append(mm);o=bpy.data.objects.new('v',me);s.collection.objects.link(o);q=o.modifiers.new('k','SOLIDIFY');q.thickness=.02;return o
    TA=math.tau; cevir(pr,-4.4,-.95,0,kp,1.25);cevir(pr,-3.75,-1.05,0,kp,.8)
    m=kum(.12,(.62,.38,.19),(.74,.49,.27)); fn=lambda x,y:(vn(x*.8,y*.8,1)-.5)*.10+(vn(x*4,y*4,3)-.5)*.018
    izgara(s,fn,-14,14,-12,.5,500,300,m); izgara(s,fn,-14,14,.5,8,60,60,mal('ic',(.10,.06,.035)))
    # içerisi karanlık oda
    dk=mal('oda',(.10,.06,.035)); kutu(s,0,4.5,-.1,8,.2,4.4,dk,0);kutu(s,-3,2.4,-.1,.2,4.4,4.4,dk,0);kutu(s,3,2.4,-.1,.2,4.4,4.4,dk,0);kutu(s,0,2.6,3.6,8,4.8,.2,dk,0)
    kam(s,(0,-6.6,1.45),(0,0,1.62),33,W,H); s.view_settings.exposure=.15

def donel(P,x,y,z,mm,k=1,ic=.02,N=48):
    V=[];F=[];L=len(P)
    for a in range(N):
        for (q,h) in P: V.append((x+math.cos(a/N*math.tau)*q*k,y+math.sin(a/N*math.tau)*q*k,z+h*k))
    for a in range(N):
        for b in range(L-1): F.append((a*L+b,((a+1)%N)*L+b,((a+1)%N)*L+b+1,a*L+b+1))
    me=bpy.data.meshes.new('v');me.from_pydata(V,[],F);me.shade_smooth();me.materials.append(mm);o=bpy.data.objects.new('v',me);s.collection.objects.link(o);q=o.modifiers.new('k','SOLIDIFY');q.thickness=ic;return o
def ev_kutu(x,y,z,w,d,h,rot,m,ko,r):
    kutu(s,x,y,z-1.5,w,d,h+1.5,m,.10,rot,titre=.10); c,n=math.cos(rot),math.sin(rot); D=lambda a,b:(x+a*c-b*n,y+a*n+b*c)
    for (a,b,ww,dd) in((0,-d/2,w,.22),(0,d/2,w,.22),(-w/2,0,.22,d),(w/2,0,.22,d)): p=D(a,b); kutu(s,p[0],p[1],z+h-.05,ww+.1,dd,.42,m,.07,rot)
    for i in range(r.randint(1,3)):
        a=r.uniform(-w*.36,w*.36); p=D(a,-d/2-.01); kutu(s,p[0],p[1],z+h*r.uniform(.5,.72),.42,.16,.62,ko,.02,rot)
    if r.random()<.6: a=r.uniform(-w*.3,w*.3); p=D(a,-d/2-.01); kutu(s,p[0],p[1],z,.85,.14,1.75,ko,.02,rot)
    for i in range(3): a=-w*.3+i*w*.3; p=D(a,-d/2-.3);q=D(a,-d/2+.2); silindir(s,(p[0],p[1],z+h-.35),(q[0],q[1],z+h-.35),.07,ko,v=10)
def palmiye(x,y,z,h,m,yp,sd,egik=.3,n=30,hurma=None):
    r=random.Random(sd); ex,ey=r.uniform(-1,1)*egik*h*.12,r.uniform(-1,1)*egik*h*.12; N=int(h*7)
    tp=lambda u:(x+ex*u*u,y+ey*u*u,z+h*u)
    VV=[];FF=[];n0=14
    for i in range(N):
        a=tp(i/N);b=tp((i+1.3)/N); rr=(.25-.08*(i/N)); j=len(VV)
        for q in range(n0):
            g=q/n0*math.tau+i*.6; dis=1+.10*math.cos(q*math.tau/2+i*math.pi); VV.append((a[0]+math.cos(g)*rr*.80,a[1]+math.sin(g)*rr*.80,a[2])); VV.append((b[0]+math.cos(g)*rr*1.10*dis,b[1]+math.sin(g)*rr*1.10*dis,b[2]+(.05 if q%2 else -.02)))
        for q in range(n0): e=(q+1)%n0; FF.append((j+2*q,j+2*e,j+2*e+1,j+2*q+1))
        FF.append([j+2*q+1 for q in range(n0)])
    me=bpy.data.meshes.new('gvd');me.from_pydata(VV,[],FF);me.materials.append(m);s.collection.objects.link(bpy.data.objects.new('gvd',me))
    T=tp(1); V=[];F=[]
    for k in range(n):
        az=k*2.39996+r.uniform(-.2,.2); yk=r.uniform(.1,1.25)*(1-k/n*.4)+.1-k/n*.55; L=r.uniform(2.5,3.4); 
        px,pz=0,0; ang=yk; pts=[]
        for q in range(15): pts.append((px,pz)); px+=math.cos(ang)*L/14; pz+=math.sin(ang)*L/14; ang-=.05+.115*q/14*2
        ca,sa=math.cos(az),math.sin(az)
        for q in range(14):
            for t2 in range(4):
                f=(q+t2/4); 
                if f<1.2: continue
                i0=min(13,int(f)); u=f-i0; X=pts[i0][0]*(1-u)+pts[i0+1][0]*u if i0<14 else pts[14][0]; Z=pts[i0][1]*(1-u)+pts[i0+1][1]*u
                ll=.62*math.sin(math.pi*min(1,.12+f/14*.88))**.7*r.uniform(.85,1.1)
                for sg in(-1,1):
                    d1=(ca*.45-sa*sg*.9,sa*.45+ca*sg*.9); dz=-.32+r.uniform(-.15,.15); b0=(T[0]+ca*X,T[1]+sa*X,T[2]+Z); w=.028; i=len(V)
                    V+= [b0,(b0[0]+d1[0]*ll*.5+ca*w,b0[1]+d1[1]*ll*.5+sa*w,b0[2]+dz*ll*.35+.02),(b0[0]+d1[0]*ll,b0[1]+d1[1]*ll,b0[2]+dz*ll),(b0[0]+d1[0]*ll*.5-ca*w,b0[1]+d1[1]*ll*.5-sa*w,b0[2]+dz*ll*.35)]; F.append((i,i+1,i+2,i+3))
        for q in range(0,13,1):
            a0=pts[q];a1=pts[q+1];i=len(V);w=.03*(1-q/16); V+=[(T[0]+ca*a0[0]-sa*w,T[1]+sa*a0[0]+ca*w,T[2]+a0[1]),(T[0]+ca*a0[0]+sa*w,T[1]+sa*a0[0]-ca*w,T[2]+a0[1]),(T[0]+ca*a1[0]+sa*w,T[1]+sa*a1[0]-ca*w,T[2]+a1[1]),(T[0]+ca*a1[0]-sa*w,T[1]+sa*a1[0]+ca*w,T[2]+a1[1])];F.append((i,i+1,i+2,i+3))
    me=bpy.data.meshes.new('y');me.from_pydata(V,[],F);me.materials.append(yp);o=bpy.data.objects.new('y',me);s.collection.objects.link(o)
    if hurma:
        V=[];F=[];BV=[];BF=[]
        import bmesh; bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=8,v_segments=6,radius=.05); bm.verts.ensure_lookup_table(); BV=[tuple(v.co) for v in bm.verts];BF=[[v.index for v in f.verts] for f in bm.faces]; bm.free()
        for k in range(4):
            az=k*1.57+r.uniform(-.4,.4);cx,cy,cz=T[0]+math.cos(az)*.62,T[1]+math.sin(az)*.62,T[2]-.75
            for q in range(150):
                h=r.uniform(-1,1); R0=.20*math.sqrt(max(0,1-h*h))*r.uniform(.8,1); g=r.uniform(0,6.28); o=(cx+math.cos(g)*R0,cy+math.sin(g)*R0,cz+h*.32); j=len(V); V+=[(o[0]+v[0],o[1]+v[1],o[2]+v[2]*1.3) for v in BV]; F+=[[j+i for i in f] for f in BF]
            for q in range(9): g=q/9*6.28; silindir(s,(T[0]+math.cos(az)*.12,T[1]+math.sin(az)*.12,T[2]-.02),(cx+math.cos(g)*.12,cy+math.sin(g)*.12,cz+.28),.012,hurma,v=5)
        me=bpy.data.meshes.new('hr');me.from_pydata(V,[],F);me.shade_smooth();me.materials.append(hurma);s.collection.objects.link(bpy.data.objects.new('hr',me))
def yaprak():
    m=mal('yp',(.10,.20,.035),.55); b=m.node_tree.nodes['Principled BSDF']; 
    try: b.inputs['Transmission Weight'].default_value=.0; b.inputs['Subsurface Weight'].default_value=.25; b.inputs['Subsurface Radius'].default_value=(.3,.5,.1)
    except Exception: pass
    return m
def daglar(renk=(.36,.22,.14),y0=120,y1=700,H=70,x=600,sd=3,m=None):
    f=lambda x,y: sum(a*(1-abs(2*vn(x/L,y/L,sd+i)-1))**1.6 for i,(L,a) in enumerate(((190,H),(80,H*.45),(34,H*.2),(13,H*.08),(5,H*.03))))*np.clip((y-y0)/140,0,1)-2
    izgara(s,f,-x,x,y0-10,y1,900,420,m or gurultu(mal('dag',renk),.05,.7,2.,tuple(c*1.5 for c in renk),.7))
if ad in('mekke','mekke2'):
    if ad=='mekke': bg,l=gok(s,11,-105,.09); l.energy=4.6; l.color=(1,.66,.38)
    else: bg,l=gok(s,34,-125,.12); l.energy=4.8; l.color=(1,.84,.62)
    m=kum(.22,(.60,.34,.15),(.74,.47,.24)); ze=lambda x,y:(vn(x/30,y/30,2)-.5)*3+np.clip((y-60)/110,0,1)**1.4*16+(vn(x/6,y/6,3)-.5)*.35-np.exp(-((y-6)/18)**2)*0
    izgara(s,ze,-220,220,-10,190,600,600,m,1.6); daglar(y0=150,y1=800,H=95,x=700)
    ko=mal('koyu',(.09,.05,.03)); M=[gurultu(mal('k%d'%i,c),.8,.5,.12,tuple(min(1,v*1.22) for v in c),.75) for i,c in enumerate([(.62,.43,.27),(.70,.53,.36),(.55,.36,.22),(.76,.62,.46)])]
    r=random.Random(11); yer=[]; 
    for i in range(1500):
        y=r.uniform(46,132); x=r.uniform(-1,1)*(26+y*.62); w=r.uniform(4.5,8.5); d=r.uniform(4.5,8); 
        if abs(x+4-(y-46)*.12)<3.2: continue
        if any(abs(x-a)<(w+c)/2+.35 and abs(y-b)<(d+e)/2+.5 for a,b,c,e in yer): continue
        yer.append((x,y,w,d)); ev_kutu(x,y,float(ze(np.array(x),np.array(y))),w,d,r.choice([3,3.2,3.6,5.6,6.2]),r.uniform(-.12,.12),r.choice(M),ko,r)
        if len(yer)>105: break
    gv=gurultu(mal('gv',(.22,.13,.07)),6,.7,.03); yp=yaprak()
    for i,(x,y) in enumerate([(-19,40),(-22,46),(17,42),(24,50),(-9,60),(30,60),(12,72),(-33,64)]): palmiye(x,y,float(ze(np.array(x),np.array(y)))-.3,r.uniform(5.5,8),gv,yp,i,n=22)
    kam(s,(0,-4,8.5),(0,70,8.5),32,W,H); s.view_settings.exposure=.2
if ad=='kitlik':
    bg,l=gok(s,40,-118,.12); l.energy=5; l.color=(1,.85,.62)
    # çatlak toprak: voronoi
    r=np.random.RandomState(2); gx,gy=np.meshgrid(np.arange(-14,14),np.arange(-6,26)); C=np.stack([gx.ravel()+r.rand(gx.size)*.9,gy.ravel()+r.rand(gx.size)*.9],-1)*.42
    from scipy.spatial import cKDTree; T=cKDTree(C); hh=r.rand(len(C))
    def f(x,y):
        q=np.stack([x.ravel()+(vn(x*5,y*5,1).ravel()-.5)*.09,y.ravel()+(vn(x*5,y*5,8).ravel()-.5)*.09],-1); d,i=T.query(q,k=2); e=(d[:,1]-d[:,0]); z=-.10*(1-np.clip(e/.045,0,1))**1.0+.022*np.clip(e/.25,0,1)*-1+(hh[i[:,0]]-.5)*.03+.03*(1-np.clip(e/.10,0,1))*(e>.045); return z.reshape(x.shape)+(vn(x*18,y*18,4)-.5)*.008+(vn(x*.7,y*.7,5)-.5)*.10
    tp=gurultu(mal('tp',(.47,.29,.17)),2.6,.4,.02,(.66,.45,.29),.75); izgara(s,f,-9,9,-1.6,9,1700,1100,tp,1.5)
    izgara(s,lambda x,y:(vn(x*.3,y*.3)-.5)*.5-.1,-160,160,7.5,120,300,300,tp); daglar(y0=70,y1=400,H=40,x=300)
    kp=gurultu(mal('kp',(.50,.22,.11),.7),5,.2,.02,(.66,.34,.19),.75); pr=[(.02,0),(.16,.01),(.24,.10),(.27,.24),(.23,.40),(.14,.50),(.11,.55),(.145,.62)]
    o=donel(pr,0,0,0,kp,1.0); o.rotation_euler=(0,math.radians(96),math.radians(-25)); o.location=(-1.02,1.35,.26)
    # sepet
    sp=ahsap((.34,.20,.09),2,(1,1,1)); N=46
    for k in range(13):
        h=k*.026; R=.30+.07*(k/12)
        P=[(.98+math.cos(a/72*math.tau)*(R+.012*(1 if (a//2+k)%2 else -1)),1.12+math.sin(a/72*math.tau)*(R+.012*(1 if (a//2+k)%2 else -1)),h+.02) for a in range(73)]
        cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=.0145;sl=cu.splines.new('POLY');sl.points.add(len(P)-1)
        for q,p in zip(sl.points,P): q.co=(*p,1)
        cu.materials.append(sp);s.collection.objects.link(bpy.data.objects.new('c',cu))
    silindir(s,(.98,1.12,0),(.98,1.12,.175),.30,sp,.325,v=40)
    hr=mal('hr',(.17,.055,.02),.32); rr=random.Random(5)
    for i in range(7): bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.05,location=(.98+rr.uniform(-.15,.15),1.08+rr.uniform(-.13,.13),.20+.02*(i%3))); q=bpy.context.object;q.scale=(1.6,.85,.8);q.rotation_euler=(rr.uniform(-.3,.3),rr.uniform(-.3,.3),rr.uniform(0,6));q.data.materials.append(hr);[setattr(p,'use_smooth',True) for p in q.data.polygons]
    kam(s,(0,-1.75,1.25),(0,2.0,.12),32,W,H); s.view_settings.exposure=.1
if ad=='sofra':
    bg,l=gok(s,30,170,.10); l.energy=9; l.color=(1,.80,.55)
    kr=gurultu(mal('kerpic',(.52,.33,.19)),1.6,.55,.10,(.66,.45,.28),.72); ah=ahsap((.24,.12,.055)); ye=gurultu(mal('ye',(.46,.31,.18)),2,.35,.02,(.58,.41,.26),.8)
    izgara(s,lambda x,y:(vn(x*3,y*3)-.5)*.02,-5,5,-4,5,200,200,ye)
    kutu(s,0,4.3,-.1,9,.4,3.4,kr,0,titre=.06);kutu(s,-4.4,0,-.1,.4,9,3.4,kr,0,titre=.06)
    kutu(s,4.4,2.6,-.1,.4,4,3.4,kr,0,titre=.06);kutu(s,4.4,-3.2,-.1,.4,4.4,3.4,kr,0,titre=.06);kutu(s,4.4,-.2,2.2,.4,1.8,1.1,kr,.03)
    kutu(s,0,0,3.2,9.4,9.4,.2,kr,0)
    for i in range(6): silindir(s,(-4.2,-3+i*1.4,3.08),(4.2,-3+i*1.4,3.08),.09,ah)
    # hasır
    hs=ahsap((.56,.40,.20),1.6,(.12,1,1)); kutu(s,-.2,.6,0,4.7,1.75,.025,hs,.01)
    for i in range(9): kutu(s,-.2,-.18+i*.195,.024,4.68,.012,.008,ahsap((.40,.17,.09),1,(.1,1,1)) if i%4==0 else hs,0)
    cn=gurultu(mal('cn',(.40,.18,.09),.6),7,.15,.01,(.58,.30,.16),.7); R=random.Random(3); cp=[(.02,0),(.06,.0),(.075,.012),(.13,.045),(.165,.10),(.17,.105)]
    crb=mal('crb',(.52,.34,.14),.35)
    for i in range(4):
        for sy in(0,1): x=-1.95+i*1.17+R.uniform(-.04,.04);y=.02+sy*1.14; donel(cp,x,y,.03,cn,1.0,.014); bpy.ops.mesh.primitive_circle_add(vertices=32,radius=.095,fill_type='NGON',location=(x,y,.052)); bpy.context.object.data.materials.append(crb)
    ek=gurultu(mal('ek',(.58,.35,.15),.85),9,.4,.02,(.74,.52,.28),.62)
    donel([(.0,0),(.16,.0),(.20,.02),(.20,.045),(.15,.07),(.0,.082)],-.22,.62,.03,ek,1.0,.004)
    # sandaletler (çok çocuk)
    dr=gurultu(mal('dr',(.17,.085,.045),.6),12,.2,.01)
    for i in range(9):
        k=.62+.09*((i*5)%6)/1.6; bx=2.62+(i%3)*.50; by=.10+(i//3)*.60+R.uniform(-.05,.05); a0=R.uniform(-.35,.35)
        for sx in(-1,1):
            a=a0+sx*.08+R.uniform(-.12,.12); X=bx+sx*.085*k*1.2;Y=by
            bpy.ops.mesh.primitive_cylinder_add(vertices=28,radius=.5,depth=1,location=(X,Y,.016));q=bpy.context.object;q.scale=(.10*k,.26*k,.028);q.rotation_euler[2]=a;q.data.materials.append(dr);w=q.modifiers.new('b','BEVEL');w.width=.05
            for yy,rr in((.055,.048),(-.02,.052),(-.085,.044)):
                bpy.ops.mesh.primitive_torus_add(major_radius=rr*k,minor_radius=.0085,major_segments=26,minor_segments=6,location=(X-math.sin(a)*yy*k,Y+math.cos(a)*yy*k,.028),rotation=(math.pi/2,0,a));bpy.context.object.scale[2]=1;bpy.context.object.data.materials.append(dr)
    donel([(.10,0),(.20,.05),(.27,.2),(.27,.34),(.19,.5),(.11,.58),(.13,.66)],-3.7,3.3,0,cn,1.5)
    al=bpy.data.lights.new('a','AREA');ao=bpy.data.objects.new('a',al);s.collection.objects.link(ao);ao.location=(3.0,-2.6,2.7);al.energy=95;al.size=2.2;al.color=(1,.84,.66);ao.rotation_euler=(Vector((0,1,0))-Vector((3.0,-2.6,2.7))).to_track_quat('-Z','Y').to_euler()
    kam(s,(.75,-3.3,2.1),(.75,1.2,.15),27,W,H); s.view_settings.exposure=-.1
if ad=='hurma':
    bg,l=gok(s,42,-128,.14); l.energy=5.5; l.color=(1,.86,.62)
    ze=lambda x,y:(vn(x/9,y/9,2)-.5)*.5+(vn(x*.9,y*.9,3)-.5)*.10+np.clip((y-40)/60,0,1)*3
    izgara(s,ze,-60,60,-6,110,700,700,kum(.10,(.58,.37,.19),(.72,.50,.29)),1.8); gv=gurultu(mal('gv',(.26,.155,.08)),5,.8,.04,(.42,.27,.15),.55); yp=yaprak(); hm=mal('hm',(.55,.22,.03),.4)
    L=[(-3.5,3.6,5.6),(3.7,4.0,5.8),(-5.6,8,6.2),(5.9,8.8,6.0),(-2.6,12,6.4),(2.3,14,6.5),(-8.5,13,6.5),(8.8,14,6.8),(.2,20,7),(-5,20,7),(5,22,7),(-11,20,7),(11,21,7),(-15,26,7),(15,27,7),(-2.5,30,7.4),(8,31,7.5),(-8,32,7.5),(-5.2,.2,5.2),(5.6,.6,5.0)]
    for i,(x,y,h) in enumerate(L): palmiye(x,y,float(ze(np.array(x),np.array(y)))-.2,h,gv,yp,i+3,n=30 if y<16 else 20,hurma=hm if y<13 else None)
    # ot kümeleri
    r=random.Random(8);V=[];F=[]
    for i in range(110):
        x=r.uniform(-9,9);y=r.uniform(1.5,24); 
        if abs(x)<2.2: continue
        for k in range(26): a=r.uniform(0,6.28);h=r.uniform(.12,.42);b=r.uniform(0,.12);X=x+math.cos(a)*b;Y=y+math.sin(a)*b;z=float(ze(np.array(X),np.array(Y)));j=len(V);V+=[(X-.008,Y,z),(X+.008,Y,z),(X+math.cos(a)*h*.45,Y+math.sin(a)*h*.45,z+h)];F.append((j,j+1,j+2))
    me=bpy.data.meshes.new('o');me.from_pydata(V,[],F);me.materials.append(mal('ot',(.20,.26,.07)));s.collection.objects.link(bpy.data.objects.new('o',me))
    daglar(y0=130,y1=500,H=50,x=400); kam(s,(0,-4.2,1.7),(0,12,2.15),30,W,H); s.view_settings.exposure=.45
if ad=='ova':
    bg,l=gok(s,19,-122,.10); l.energy=5; l.color=(1,.72,.44)
    m=kum(.42,(.74,.38,.11),(.88,.52,.19)); fn=lambda x,y: kumul(x+12,y,58,9.5,11)*np.clip((y-16)/50,0,1)+np.clip((y-180)/600,0,1)*kumul(x,y,180,62,15)+(vn(x/8,y/8,4)-.5)*.5
    izgara(s,fn,-460,460,-8,1500,1100,1000,m,2.6); kam(s,(0,-3,1.6),(0,60,3.6),34,W,H); s.view_settings.exposure=.3
if ad.startswith('kapi'):  # kapi0 kapalı, kapi1.. aralık
    ac=int(ad[4:] or 0)
    bg,l=gok(s,24,152,.13); l.energy=5.2; l.color=(1,.70,.42)
    kr=gurultu(mal('kerpic',(.55,.31,.17)),1.3,.6,.12,(.68,.42,.25),.70); ah=ahsap((.30,.145,.06)); ah3=ahsap((.34,.17,.07),1,(1,1,.07)); dm=gurultu(mal('dm',(.05,.042,.038),.45),14,.3,.01); dm.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.8; ts=gurultu(mal('tas',(.50,.36,.24)),4,.6,.05,(.62,.47,.32),.65)
    kutu(s,-4.35,0,-.1,6,.7,5.2,kr,0,titre=.09);kutu(s,4.35,0,-.1,6,.7,5.2,kr,0,titre=.09);kutu(s,0,0,3.05,2.9,.7,2.1,kr,0,titre=.06)
    kutu(s,0,-.30,2.92,3.5,.34,.26,ahsap((.26,.13,.055),1,(.08,1,1)),.03)
    for sx in(-1,1): kutu(s,sx*1.30,-.12,0,.20,.5,2.95,ah,.02)
    for sx in(-1,1):
        kok=bpy.data.objects.new('k',None);s.collection.objects.link(kok);kok.location=(sx*1.19,.0,0);par=[]
        for i in range(5): par.append(kutu(s,-sx*(.12+.235*i),.0,.05,.228,.09,2.82,ah3 if (i+sx)%2 else ah,.012))
        for z in(.45,1.45,2.5):
            par.append(kutu(s,-sx*.59,-.055,z,1.15,.03,.12,dm,.008))
            for i in range(5): bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=8,radius=.034,location=(-sx*(.12+.235*i),-.08,z+.06));q=bpy.context.object;q.data.materials.append(dm);par.append(q);[setattr(p,'use_smooth',True) for p in q.data.polygons]
        bpy.ops.mesh.primitive_torus_add(major_radius=.115,minor_radius=.018,location=(-sx*.98,-.115,1.22),rotation=(math.pi/2,0,0));q=bpy.context.object;q.data.materials.append(dm);par.append(q);bpy.ops.mesh.primitive_uv_sphere_add(radius=.045,location=(-sx*.98,-.08,1.335));q=bpy.context.object;q.data.materials.append(dm);par.append(q)
        for q in par: q.parent=kok
        if sx==1: kok.rotation_euler[2]=-math.radians(ac)*1.0
    kutu(s,0,-.55,-.04,3.1,.85,.15,ts,.03,titre=.03)
    r=random.Random(9)
    for sx in(-1,1):
        for sat in range(5):
            x=sx*1.62
            while abs(x)<6.8: w=r.uniform(.36,.66);kutu(s,x+sx*w/2,-.40,sat*.24-.03,w-.03,.14,.215,ts,.04,titre=.02);x+=sx*w
    for i in range(24): tas(r.uniform(-6.5,6.5),r.uniform(-4.8,-1.1),-.01,r.uniform(.02,.08)*(2.4 if i%8==0 else 1),ts,i)
    for x in(-5.4,-3.2,3.2,5.4): silindir(s,(x,-1.0,4.3),(x,.2,4.25),.11,ah)
    izgara(s,lambda x,y:(vn(x*.8,y*.8,1)-.5)*.10+(vn(x*4,y*4,3)-.5)*.018,-14,14,-12,.3,500,300,kum(.12,(.60,.35,.17),(.72,.46,.25)))
    dk=mal('oda',(.035,.02,.012)); kutu(s,0,3.6,-.1,8,.2,4.4,dk,0);kutu(s,-3,2.0,-.1,.2,3.4,4.4,dk,0);kutu(s,3,2.0,-.1,.2,3.4,4.4,dk,0);kutu(s,0,2.2,3.3,8,3.4,.2,dk,0);kutu(s,0,2.2,-.2,8,3.4,.2,dk,0)
    kam(s,(0,-7.3,1.55),(0,0,1.80),33,W,H); s.view_settings.exposure=.25
if ad=='baslik':  # kuma kabartma yazı
    bg,l=gok(s,15,-100,.09); l.energy=5; l.color=(1,.70,.42)
    from PIL import Image,ImageDraw,ImageFont
    im=Image.new('L',(2400,1400),0);d=ImageDraw.Draw(im);F1=ImageFont.truetype('/home/user/w/baslik.ttf',470);F2=ImageFont.truetype('/home/user/w/baslik.ttf',176)
    d.text((1200,500),'BEN ALİ',255,font=F1,anchor='mm');d.text((1200,915),'Amcamın Oğlunun Evine',255,font=F2,anchor='mm')
    a=np.asarray(im,dtype=float)/255; from scipy.ndimage import gaussian_filter,map_coordinates; a=gaussian_filter(a,5)
    def f(x,y):
        u=(x+4.6)/9.2*2400; v=1400-(y-.2)/6.6*1400; t=map_coordinates(a,[v,u],order=1,mode='constant'); return t*np.where(y<2.6,.075,.16)+(vn(x*.5,y*.5,2)-.5)*.22+(vn(x*3,y*3,7)-.5)*.02+np.clip((y-9)/40,0,1)*kumul(x,y,40,8,3)
    izgara(s,f,-13,13,-1.2,7.6,3000,1100,kum(.05,(.74,.38,.11),(.88,.52,.19))); izgara(s,f,-300,300,7.5,900,900,700,kum(.25,(.74,.38,.11),(.88,.52,.19)),2.4)
    kam(s,(0,-3.7,4.5),(0,3.9,.2),33,W,H); s.view_settings.exposure=.25

if ad.startswith('esik') or ad.startswith('anne'):   # eşikten dışarısı · annenin arkadan görünüşü
    bg,l=gok(s,36,-40,.13); l.energy=5; l.color=(1,.84,.60)
    if ad.startswith('esik'):
        kr=gurultu(mal('kerpic',(.50,.31,.18)),1.6,.5,.10,(.62,.42,.26),.72); ah=ahsap((.24,.12,.055))
        kutu(s,-4.1,0,-.1,6,.6,4.3,kr,0,titre=.06);kutu(s,4.1,0,-.1,6,.6,4.3,kr,0,titre=.06);kutu(s,0,0,2.42,2.3,.6,1.8,kr,0,titre=.04)
        for sx in(-1,1): kutu(s,sx*1.03,-.08,0,.14,.5,2.42,ah,.02)
        kutu(s,0,-.08,2.34,2.2,.5,.16,ahsap((.24,.12,.055),1,(.08,1,1)),.02)
        kutu(s,0,-3,3.6,10,6,.2,kr,0);kutu(s,-4,-3,-.1,.2,6,4,kr,0);kutu(s,4,-3,-.1,.2,6,4,kr,0);kutu(s,0,-6,-.1,10,.2,4,kr,0)
        izgara(s,lambda x,y:(vn(x*.8,y*.8,1)-.5)*.10,-40,40,-6,60,500,500,kum(.14,(.62,.38,.19),(.74,.49,.27))); izgara(s,lambda x,y:np.maximum(kumul(x,y,60,9,4),0)*np.clip((y-34)/60,0,1)+np.clip((y-34)/14,0,1)*.35-.10,-300,300,34,600,400,300,kum(.3,(.72,.40,.15),(.84,.52,.24)))
        ko=mal('koyu',(.09,.05,.03)); R=random.Random(3); mm=gurultu(mal('k',(.64,.46,.30)),.8,.5,.12,(.78,.60,.42),.75); ev_kutu(-7.5,21,0,7,6,3.8,.1,mm,ko,R); ev_kutu(8.5,24,0,8,6,4.2,-.08,mm,ko,R); palmiye(5.0,17,-.1,6,gurultu(mal('gv',(.26,.155,.08)),5,.8,.04),yaprak(),4,n=24)
    else:
        s.render.film_transparent=True
        yes=gurultu(mal('yes',(.055,.145,.085)),9,.18,.01,(.075,.19,.115),.8); krm=gurultu(mal('krm',(.66,.55,.39)),14,.15,.008,(.76,.65,.48),.85); tn=mal('ten',(.62,.30,.16),.55)
        k=(int(ad[4:])-100)/4 if ad[4:].isdigit() else None
        def bez(R0,z0,z1,n,gen,mm,faz=0,yass=.72,X=0,Y=0):
            V=[];F=[];Na=220;Nz=60
            for i in range(Nz):
                u=i/(Nz-1);z=z0+(z1-z0)*u;r=np.interp(u,*R0)
                for q in range(Na):
                    a=q/Na*math.tau; kiv=1+gen*(1-u)**.8*(math.sin(a*n+faz+math.sin(u*3+a)*.8)*.6+math.sin(a*n*.5+1.3+faz)*.4); V.append((X+math.cos(a)*r*kiv,Y+math.sin(a)*r*yass*kiv,z))
            for i in range(Nz-1):
                for q in range(Na): F.append((i*Na+q,i*Na+(q+1)%Na,(i+1)*Na+(q+1)%Na,(i+1)*Na+q))
            me=bpy.data.meshes.new('b');me.from_pydata(V,[],F);me.shade_smooth();me.materials.append(mm);o=bpy.data.objects.new('b',me);s.collection.objects.link(o);return o
        if k is None:
            bez(([0,.25,.5,.68,.8,.9,.97,1],[.40,.33,.27,.235,.245,.235,.15,.09]),.0,1.44,11,.085,yes)
            # başörtüsü: baştan omuza dökülen tek parça, kıvrımlı örtü
            bez(([0,.18,.36,.50,.60,.68,.76,.84,.91,.96,.99,1],[.292,.297,.300,.262,.205,.163,.146,.140,.121,.086,.045,.004]),.84,1.765,15,.17,gurultu(mal('ort',(.72,.50,.30)),60,.05,.002,(.76,.54,.34),.93),.6,.80,0,-.005); o=bpy.context.scene.collection.objects[-1]
            for v in o.data.vertices: # etek ucu arkada sivrilir, tepe hafif geride
                if v.co.z<1.05: v.co.z-=(1.05-v.co.z)*.55*max(0,-v.co.y/.24)
                v.co.y+=.035*max(0,min(1,(v.co.z-1.45)/.2))
        else: # kalkan kol: omuz (.21,.0,1.38); dirsek dışarı, el başın hizasında; k: sallanma
            ac=math.radians(-24+k*6); om=Vector((.19,.0,1.36)); dr=om+Vector((.20,.05,.10)); u=Vector((math.sin(ac)*.9+.12,.10,math.cos(ac))).normalized(); bl=dr+u*.25; av=bl+u*.085; yan=u.cross(Vector((0,1,0))).normalized()
            def boru(P,Rr,mm,kv=0):
                V=[];F=[];Na=60
                for i,(p,r0) in enumerate(zip(P,Rr)):
                    d=((P[min(i+1,len(P)-1)]-P[max(0,i-1)])).normalized();x1=d.cross(Vector((0,1,0))).normalized();y1=d.cross(x1)
                    for q in range(Na): a=q/Na*math.tau;rr=r0*(1+kv*math.sin(a*5+i*.35));v=p+x1*math.cos(a)*rr+y1*math.sin(a)*rr*.85;V.append(tuple(v))
                for i in range(len(P)-1):
                    for q in range(Na):F.append((i*Na+q,i*Na+(q+1)%Na,(i+1)*Na+(q+1)%Na,(i+1)*Na+q))
                me=bpy.data.meshes.new('b');me.from_pydata(V,[],F);me.shade_smooth();me.materials.append(mm);o=bpy.data.objects.new('b',me);s.collection.objects.link(o);return o
            Q=[];
            for i in range(26): t=i/25;p=om.lerp(dr,t)*(1-t)+dr.lerp(bl,t)*t; Q.append(p)
            boru(Q,[.088-.030*i/25+.004*math.sin(i*.7) for i in range(26)],yes,.045)
            boru([dr.lerp(bl,.55),dr.lerp(bl,.8),bl,bl.lerp(av,.5),av],[.040,.036,.031,.033,.038],tn)
            def top(p,r,ol=(1,1,1),mm=tn): bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=r,location=p);o=bpy.context.object;o.scale=ol;o.rotation_euler=u.to_track_quat('Z','Y').to_euler();o.data.materials.append(mm);[setattr(q,'use_smooth',True) for q in o.data.polygons]
            top(av,.043,(.95,.45,1.05))
            for i,(ya,L) in enumerate(((-.030,.070),(-.010,.082),(.011,.078),(.030,.062))):
                a=av+u*.034+yan*ya; b=a+(u+yan*ya*4.5).normalized()*L; boru([a,a.lerp(b,.5),b],[.0105,.0100,.0080],tn); top(b,.0082)
            a=av-u*.005+yan*-.034; b=a+(u*.55-yan*.85).normalized()*.062; boru([a,a.lerp(b,.5),b],[.013,.012,.009],tn); top(b,.009)
    kam(s,(0,-3.4,1.55),(0,4,1.42),34,W,H); s.view_settings.exposure=.25
if __name__=='__main__': cek2(s,ad,n)
