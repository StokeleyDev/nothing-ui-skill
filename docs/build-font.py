"""Builds Tick Dots, the skill's dot-matrix digit font. Needs: pip install fonttools brotli
Usage: python docs/build-font.py   (writes into nothing-design/assets)"""
import math
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

# Rows top to bottom, "#" is a dot. Every digit is 5 dots wide, so timers do not jitter.
GLYPHS = {'0':'.###. #...# #...# #...# #...# #...# .###.','1':'..#.. .##.. ..#.. ..#.. ..#.. ..#.. ..#..','2':'.###. #...# ....# ..##. .#... #.... #####','3':'.###. #...# ....# ..##. ....# #...# .###.',
'4':'...#. ..##. .#.#. #..#. ##### ...#. ...#.','5':'##### #.... ####. ....# ....# #...# .###.','6':'..##. .#... #.... ####. #...# #...# .###.','7':'##### ....# ...#. ...#. ..#.. ..#.. ..#..',
'8':'.###. #...# #...# .###. #...# #...# .###.','9':'.###. #...# #...# .#### ....# ...#. .##..',':':'. . # . # . .','.':'. . . . . . #',',':'... ... ... ... ... .#. #..','-':'... ... ... ### ... ... ...','%':'#...# ...#. ...#. ..#.. .#... .#... #...#','°':'## ## .. .. .. .. ..','/':'....# ...#. ...#. ..#.. .#... .#... #....',' ':'.. .. .. .. .. .. ..'}
GLYPHS['\u2212'] = GLYPHS['-']   # true minus
GLYPHS['\u00a0'] = GLYPHS[' ']   # non-breaking space

def build(name,G,dx,dy,d,file):
    names={c:f'u{ord(c):04X}' for c in G}; gl={}; hm={}
    def dot(p,x,y):
        R=d/2/math.cos(math.pi/8)
        p.qCurveTo(*[(round(x+R*math.cos(a)),round(y+R*math.sin(a))) for a in (math.pi/8-k*math.pi/4 for k in range(8))],None); p.closePath()
    for c,s in G.items():
        rows=s.split(); assert len({len(r) for r in rows})==1 and len(rows)==len(G['0'].split()),c
        p=TTGlyphPen(None)
        for j,r in enumerate(rows):
            for i,v in enumerate(r):
                if v=='#': dot(p,dx*(i+.5)+dx/2,(len(rows)-1-j)*dy+d/2)
        g=p.glyph()
        if g.numberOfContours>0: g.flags[0]|=0x40
        gl[names[c]]=g; hm[names[c]]=(round(dx*(len(rows[0])+1)),0)
    gl['.notdef']=TTGlyphPen(None).glyph(); hm['.notdef']=(600,0)
    order=['.notdef']+list(names.values()); H=round((len(rows)-1)*dy+d)
    fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap({ord(c):n for c,n in names.items()}); fb.setupGlyf(gl)
    hm={k:(w,fb.font['glyf'][k].xMin if fb.font['glyf'][k].numberOfContours>0 else 0) for k,(w,_) in hm.items()}
    fb.setupHorizontalMetrics(hm); fb.setupHorizontalHeader(ascent=850,descent=-150)
    fb.setupNameTable({'familyName':name,'styleName':'Regular','fullName':name,'psName':'TickDots-Regular','uniqueFontIdentifier':'TickDots-1.0','version':'Version 1.0','licenseDescription':'MIT'}); fb.setupOS2(sTypoAscender=850,sTypoDescender=-150,usWinAscent=850,usWinDescent=150,sCapHeight=H); fb.setupPost()
    fb.save(file + ".ttf")
    fb.font.flavor = "woff2"
    fb.save(file + ".woff2")

OUT = Path(__file__).resolve().parent.parent / "nothing-design" / "assets" / "tick-dots"
build("Tick Dots", GLYPHS, 100, 110, 96, str(OUT))
