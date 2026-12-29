import base64,io,os,re
from fontTools import subset
from fontTools.ttLib import TTFont
S=os.path.dirname(os.path.abspath(__file__))+'/src/';F=os.environ.get('FONT_DIR',os.path.join(os.path.dirname(os.path.abspath(__file__)),'fonts'))+'/'
rd=lambda n:open(S+n,encoding='utf8').read()
css,data,art,game=[rd(n) for n in('style.css','data.js','art.js','game.js')]
used=set(data+game+art);latin={chr(c) for c in range(0x20,0x7f)}|set('’‘“”·…')
ks=set()
for a in range(0xb0,0xc9):
    for b in range(0xa1,0xff):
        try: ks.add(bytes([a,b]).decode('euc-kr'))
        except: pass
def face(fam,file,chars,w='400',rng=''):
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern'];o.hinting=False
    f=TTFont(F+file);s=subset.Subsetter(o);s.populate(text=''.join(chars));s.subset(f);f.flavor='woff2';b=io.BytesIO();f.save(b)
    print(file,len(b.getvalue()))
    return f"@font-face{{font-family:{fam};font-weight:{w};{rng}font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')}}\n"
body={c for c in used if ord(c)>0x7f}|latin|ks
fonts=face('Maple','Maplestory Light.ttf',body)+face('Maple','Maplestory Bold.ttf',{c for c in used if ord(c)>0x7f}|latin,'700')+face('Cookie','CookieRun Bold.ttf',used|latin|ks)
for n in('Maplestory Light.ttf','Maplestory Bold.ttf','CookieRun Bold.ttf'):
    cm=TTFont(F+n).getBestCmap();print(n,'없는 글자:',''.join(sorted(c for c in body if ord(c) not in cm)))
html=f'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>English Island for 4th Grade</title>
<meta name="claude:search" content="초등학교 4학년 영어 복습 게임입니다. 단어 맞히기, 단어 스크램블, 문장의 뜻 맞히기, 문장 스크램블의 4단계를 통과하며 여우와 배를 타고 섬을 탐험합니다. English review quiz game with word and sentence scramble.">
<style>
{css}
{fonts}</style></head><body><div id="app"></div>
<script>
{data}
{art}
{game}</script></body></html>'''
open(os.path.dirname(S[:-1])+'/index.html','w',encoding='utf8').write(html);print(len(html))
