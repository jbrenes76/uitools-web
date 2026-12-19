"""Pack rasterized 4:3 flags into one local lossless WebP and a lightweight map."""
import json, pathlib, sys
from PIL import Image

source=pathlib.Path(sys.argv[1])
target=pathlib.Path(sys.argv[2])
codes=json.loads((source/"regions.json").read_text())
cols,width,height=16,72,54
rows=(len(codes)+cols-1)//cols
atlas=Image.new("RGBA",(cols*width,rows*height))
for i,code in enumerate(codes):
    im=Image.open(source/(code+".png")).convert("RGBA")
    if im.size != (width,height):
        if code != "cq":
            raise ValueError((code,im.size))
        im=im.resize((width,height),Image.Resampling.LANCZOS)
    atlas.paste(im,((i%cols)*width,(i//cols)*height))
atlas.save(target/"flag-atlas.webp",lossless=True,method=6)
(target/"flag-atlas.mjs").write_text(
    f"// Flag Icons 7.5.0, MIT; see LICENSE-flags.txt.\nexport const flagCols={cols}, flagRows={rows};\n"
    +"export const flags=new Map("+json.dumps(codes,separators=(",",":"))+".map((code,i)=>[code,i]));\n"
)
