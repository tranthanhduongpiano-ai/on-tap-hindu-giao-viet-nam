import sys, zipfile, json, re
sys.stdout.reconfigure(encoding="utf-8")
import xml.etree.ElementTree as ET
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
z=zipfile.ZipFile(sys.argv[1])
root=ET.fromstring(z.read('word/document.xml'))
body=root.find(W+'body')

def on(rpr, tag):
    if rpr is None: return False
    e=rpr.find(W+tag)
    if e is None: return False
    v=e.get(W+'val')
    return v not in ('0','false')

def esc(s): return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')

def runs_html(p):
    parts=[]
    for r in p.iter(W+'r'):
        rpr=r.find(W+'rPr')
        t=''
        for n in r:
            if n.tag==W+'t': t+=n.text or ''
            elif n.tag==W+'tab': t+=' '
            elif n.tag==W+'br': t+=' '
        if not t: continue
        b=on(rpr,'b'); i=on(rpr,'i')
        parts.append([t,b,i])
    # merge adjacent same-format
    m=[]
    for t,b,i in parts:
        if m and m[-1][1]==b and m[-1][2]==i: m[-1][0]+=t
        else: m.append([t,b,i])
    out=''
    for t,b,i in m:
        s=esc(t)
        if not t.strip(): out+=s; continue
        lead=re.match(r'^\s*',s).group(0); trail=re.search(r'\s*$',s).group(0)
        core=s.strip()
        if i: core='<em>'+core+'</em>'
        if b: core='<strong>'+core+'</strong>'
        out+=lead+core+trail
    return out.strip()

def style(p):
    ps=p.find(W+'pPr')
    if ps is None: return '-'
    st=ps.find(W+'pStyle')
    return st.get(W+'val') if st is not None else '-'

blocks=[]
for el in body:
    if el.tag==W+'p':
        h=runs_html(el)
        if not h: continue
        st=style(el)
        typ={'Title':'title','Heading1':'h1','Heading2':'h2','ListBullet':'li','ListBullet2':'li2'}.get(st,'p')
        blocks.append({'t':typ,'h':h})
    elif el.tag==W+'tbl':
        rows=[]
        for tr in el.findall(W+'tr'):
            cells=[]
            for tc in tr.findall(W+'tc'):
                ps=[runs_html(p) for p in tc.findall('.//'+W+'p')]
                ps=[x for x in ps if x]
                cells.append(ps)
            rows.append(cells)
        if len(rows)==1 and len(rows[0])==1:
            blocks.append({'t':'box','ps':rows[0][0]})
        else:
            blocks.append({'t':'table','rows':[[ '<br>'.join(c) for c in r] for r in rows]})
json.dump(blocks,open(sys.argv[2],'w',encoding='utf-8'),ensure_ascii=False,indent=0)
print(len(blocks))
