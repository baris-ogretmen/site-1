import sys
from PIL import Image
o,*ids=sys.argv[1:];I=[Image.open(f'/tmp/oz/{i}.jpg') for i in ids];W=max(i.width for i in I);c=Image.new('RGB',(W,sum(i.height for i in I)));y=0
for i in I:c.paste(i,(0,y));y+=i.height
c.save(o,quality=80)
