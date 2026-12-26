from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset
import glob,os
P='node_modules/@fontsource-variable/playpen-sans/files/playpen-sans-%s-wght-normal.woff2'
A='node_modules/@fontsource/abeezee/files/abeezee-%s-400-normal.woff2'
S='/home/claude/site-1/_gelistirme/cize-cize/font/'
iste='√π≤≥≠≈∠∥⊥³¹⁰⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉→←↑↓∈∪∩∅∞αβ⅓⅔¿¡éÉñäßāēīōū€₺•∆Δ′″✓✗©ÛÎôÔ⁺⁻⅛⁄Ω'
var=set(TTFont(S+'playpen.woff2').getBestCmap())
os.makedirs('ttf',exist_ok=True)
import json
bul={}
for ad in['latin','latin-ext','math','greek','extra','vietnamese']:
    f=TTFont(P%ad);cm=set(f.getBestCmap())
    al=[ord(c) for c in iste if ord(c) in cm and ord(c) not in var and ord(c) not in bul]
    if not al: continue
    f=instantiateVariableFont(f,{'wght':700});o=subset.Options();o.flavor='woff2';o.layout_features=[];s=subset.Subsetter(o);s.populate(unicodes=al);s.subset(f)
    for a in al:bul[a]=ad
    f.flavor='woff2';f.save(f'ttf/pp-{ad}.woff2');print(ad,''.join(map(chr,al)),os.path.getsize(f'ttf/pp-{ad}.woff2'))
print('yok',''.join(c for c in iste if ord(c) not in bul and ord(c) not in var))
tv=set(TTFont(S+'temel.woff2').getBestCmap())
f=TTFont(A%'latin-ext');al=[ord(c) for c in 'ĞğİŞş' if ord(c) in f.getBestCmap()];o=subset.Options();o.layout_features=[];s=subset.Subsetter(o);s.populate(unicodes=al);s.subset(f);f.flavor='woff2';f.save('ttf/temel-ext.woff2');print('temel',''.join(map(chr,al)),os.path.getsize('ttf/temel-ext.woff2'))
