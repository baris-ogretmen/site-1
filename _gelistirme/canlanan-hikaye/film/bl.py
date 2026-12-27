import bpy,math,numpy as np,sys
from mathutils import Vector
def temiz():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.render.threads_mode='AUTO'
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; return s
def gok(s,yuk,yon,guc=.12,sicak=1):
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']; sk=nt.nodes.new('ShaderNodeTexSky')
    print([e.identifier for e in sk.bl_rna.properties['sky_type'].enum_items])
    sk.sun_disc=False; sk.sun_elevation=math.radians(yuk); sk.sun_rotation=math.radians(yon); 
    nt.links.new(sk.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=guc
    l=bpy.data.lights.new('g','SUN'); o=bpy.data.objects.new('g',l); s.collection.objects.link(o); l.energy=4.2; l.angle=math.radians(1.2); l.color=(1,.86,.66) if yuk>25 else (1,.70,.42)
    a=math.radians(yon); e=math.radians(yuk); d=Vector((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e))); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return bg,l
def kam(s,yer,bak,mm=35,w=1920,h=1080,shift=0):
    c=bpy.data.cameras.new('k'); o=bpy.data.objects.new('k',c); s.collection.objects.link(o); o.location=yer; o.rotation_euler=(Vector(bak)-Vector(yer)).to_track_quat('-Z','Y').to_euler(); c.lens=mm; c.clip_end=9000; s.camera=o; s.render.resolution_x=w; s.render.resolution_y=h; return o
def mal(ad,renk,puruz=.9):
    m=bpy.data.materials.new(ad); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*renk,1); b.inputs['Roughness'].default_value=puruz; return m
def kum(ripple=1.0,renk=(.62,.36,.13),r2=(.74,.47,.20)):
    m=mal('kum',renk,1); nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; tc=N.new('ShaderNodeTexCoord')
    n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=.05; L.new(tc.outputs['Object'],n1.inputs['Vector'])
    cr=N.new('ShaderNodeMix'); cr.data_type='RGBA'; cr.inputs['A'].default_value=(*renk,1); cr.inputs['B'].default_value=(*r2,1); L.new(n1.outputs[0],cr.inputs['Factor']); L.new(cr.outputs['Result'],b.inputs['Base Color'])
    w=N.new('ShaderNodeTexWave'); w.wave_type='BANDS'; w.bands_direction='X'; w.inputs['Scale'].default_value=1.1; w.inputs['Distortion'].default_value=5; w.inputs['Detail'].default_value=2; w.inputs['Detail Scale'].default_value=.35; L.new(tc.outputs['Object'],w.inputs['Vector'])
    f=N.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value=60; L.new(tc.outputs['Object'],f.inputs['Vector'])
    b1=N.new('ShaderNodeBump'); b1.inputs['Strength'].default_value=.45*ripple; b1.inputs['Distance'].default_value=.12; L.new(w.outputs[1],b1.inputs['Height'])
    b2=N.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.12; b2.inputs['Distance'].default_value=.02; L.new(f.outputs[0],b2.inputs['Height']); L.new(b1.outputs[0],b2.inputs['Normal']); L.new(b2.outputs[0],b.inputs['Normal']); return m
def izgara(s,fn,x0,x1,y0,y1,nx,ny,m,ysik=1):
    X=np.linspace(x0,x1,nx); u=np.linspace(0,1,ny)**ysik; Y=y0+(y1-y0)*u; xx,yy=np.meshgrid(X,Y); zz=fn(xx,yy); V=np.stack([xx,yy,zz],-1).reshape(-1,3)
    i=np.arange(ny-1)[:,None]*nx+np.arange(nx-1)[None]; F=np.stack([i,i+1,i+1+nx,i+nx],-1).reshape(-1,4)
    me=bpy.data.meshes.new('z'); me.from_pydata(V.tolist(),[],F.tolist()); me.shade_smooth(); me.materials.append(m); o=bpy.data.objects.new('z',me); s.collection.objects.link(o); return o
def sis(s,yogun=.0006,renk=(1,.86,.68)):
    pass
def cek(s,yol,n=64):
    s.cycles.samples=n; s.render.filepath=yol; s.render.image_settings.file_format='PNG'; bpy.ops.render.render(write_still=True)
def G(x):
    i=np.floor(x); f=x-i; u=f*f*(3-2*f); return i,f,u
def vn(x,y,sd=0):
    ix,fx,ux=G(x); iy,fy,uy=G(y); H=lambda a,b: np.modf(np.abs(np.sin(a*127.1+b*311.7+sd*74.7)*43758.5453))[0]
    return (H(ix,iy)*(1-ux)+H(ix+1,iy)*ux)*(1-uy)+(H(ix,iy+1)*(1-ux)+H(ix+1,iy+1)*ux)*uy
def kumul(x,y,L=60,H=9,sd=0,duz=0):
    """keskin sırtlı barkan kumulları: rüzgâr +x"""
    w=(vn(x/L*.5,y/L*.5,sd)-.5)*L*1.5+(vn(x/L*1.3,y/L*1.3,sd+3)-.5)*L*.35
    p=((x+w+y*.25)/L); k=p-np.floor(p); a=.72; pr=np.where(k<a,(k/a)**1.35,((1-k)/(1-a))**1.05)
    amp=.35+1.1*vn(x/L*.33,y/L*.45,sd+9); return H*pr*amp
import random
def cek2(s,ad,n=32,exr=True):
    """renk PNG + derinlik npy + K"""
    s.view_layers[0].use_pass_z=True; s.cycles.samples=n
    im=s.render.image_settings
    try: im.media_type='MULTI_LAYER_IMAGE'
    except Exception as e: pass
    im.file_format='OPEN_EXR_MULTILAYER'; im.color_depth='32'; s.render.filepath=f'/tmp/{ad}.exr'; bpy.ops.render.render(write_still=True)
    # aynı sonucu görünüm dönüşümüyle PNG olarak da yaz
    try: im.media_type='IMAGE'
    except Exception: pass
    im.file_format='PNG'; im.color_depth='16'; im.color_mode='RGBA' if s.render.film_transparent else 'RGB'
    bpy.data.images['Render Result'].save_render(f'/home/user/w/pl/{ad}.png',scene=s)
    import OpenEXR
    with OpenEXR.File(f'/tmp/{ad}.exr') as f:
        for p in f.parts:
            for k,c in p.channels.items():
                if 'Depth' in k or k.endswith('.Z') or k=='Z': np.save(f'/home/user/w/pl/{ad}_z.npy',np.asarray(c.pixels,dtype=np.float32) if c.pixels.ndim==2 else c.pixels[...,0].astype(np.float32)); print('derinlik',k,c.pixels.shape)
    c=s.camera.data; json_=dict(f=c.lens/c.sensor_width*s.render.resolution_x); import json; json.dump(json_,open(f'/home/user/w/pl/{ad}.json','w'))
def gurultu(m,olcek=3,guc=.25,uz=.1,rk=None,koyu=.6,detay=8):
    """malzemeye leke + kabartma"""
    nt=m.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=olcek;n.inputs['Detail'].default_value=detay;n.inputs['Roughness'].default_value=.62;L.new(tc.outputs['Object'],n.inputs['Vector'])
    base=list(b.inputs['Base Color'].default_value)[:3];mx=N.new('ShaderNodeMix');mx.data_type='RGBA';r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.36;r.inputs[2].default_value=.66;L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],mx.inputs['Factor']);mx.inputs['A'].default_value=(*[c*koyu for c in base],1);mx.inputs['B'].default_value=(*(rk or base),1);L.new(mx.outputs['Result'],b.inputs['Base Color'])
    n2=N.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=olcek*7;n2.inputs['Detail'].default_value=8;L.new(tc.outputs['Object'],n2.inputs['Vector']);ad=N.new('ShaderNodeMath');ad.operation='MULTIPLY_ADD';ad.inputs[1].default_value=.35;L.new(n2.outputs[0],ad.inputs[0]);L.new(n.outputs[0],ad.inputs[2]);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=guc;bp.inputs['Distance'].default_value=uz;L.new(ad.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal']);return m
def ahsap(renk=(.22,.11,.05),sc=1.0,yon=(1,1,.08)):
    m=mal('ahsap',renk,.75);nt=m.node_tree;N=nt.nodes;L=nt.links;b=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=[v*sc*14 for v in yon];L.new(tc.outputs['Object'],mp.inputs['Vector']);n=N.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=10;n.inputs['Distortion'].default_value=1.2;L.new(mp.outputs[0],n.inputs['Vector']);mx=N.new('ShaderNodeMix');mx.data_type='RGBA';r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.35;r.inputs[2].default_value=.68;L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],mx.inputs['Factor']);mx.inputs['A'].default_value=(*[c*.38 for c in renk],1);mx.inputs['B'].default_value=(*[min(1,c*1.75) for c in renk],1);L.new(mx.outputs['Result'],b.inputs['Base Color']);bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.35;bp.inputs['Distance'].default_value=.02;L.new(n.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],b.inputs['Normal']);return m
def kutu(s,x,y,z,w,d,h,m,pah=.02,rot=0,bol=0,titre=0):
    """merkez x,y; taban z"""
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z+h/2),rotation=(0,0,rot));o=bpy.context.object;o.scale=(w,d,h);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if pah: q=o.modifiers.new('b','BEVEL');q.width=pah;q.segments=3
    if titre:
        su=o.modifiers.new('s','SUBSURF');su.subdivision_type='SIMPLE';su.levels=su.render_levels=5;t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=.55;dp=o.modifiers.new('d','DISPLACE');dp.texture=t;dp.strength=titre;dp.mid_level=.5;dp.texture_coords='GLOBAL'
    o.data.materials.append(m);
    for p in o.data.polygons:p.use_smooth=True
    return o
def silindir(s,a,b,r,m,r2=None,v=24):
    a=Vector(a);b=Vector(b);d=b-a;bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2 if r2 is not None else r,depth=d.length,location=(a+b)/2);o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=len(p.vertices)<5
    return o
def tas(x,y,z,r,m,sd=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=r,location=(x,y,z));o=bpy.context.object;rs=random.Random(sd);o.scale=(rs.uniform(.8,1.3),rs.uniform(.7,1.1),rs.uniform(.5,.75));o.rotation_euler[2]=rs.uniform(0,6);t=bpy.data.textures.new('t','CLOUDS');t.noise_scale=r*1.1;q=o.modifiers.new('d','DISPLACE');q.texture=t;q.strength=r*.45;q.texture_coords='GLOBAL';o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
