import csv,json,re,collections
SRC=str((__import__('pathlib').Path(__file__).parent/'sample'/'Sheet1.csv'))
rows=list(csv.reader(open(SRC)))
# top-level section -> category
TOP=[('World Jamboree','WJ'),('Merit Badges: (Only','MB'),('Books:','BK'),('“Boys Life”:','BL'),('Leadership Badges:','AW'),
('Uniforms:','UN'),('Trail Medals:','AW'),('BSA Toys:','TOY'),('Knives / Hand Ax','KN'),('Order of the Arrow:','OA'),('Flags:','FL'),
('Lone Scouts:','MISC'),('Camping Equipment:','CP'),('Miscellaneous Items/Equipment:','MISC'),('Pin Back Buttons','PIN'),('BSA Cameras:','CP'),
('BSA First Aid Kits:','CP'),('BSA Identification/Membership','PA'),('World’s Fair:','MISC'),('Fire Building','CP'),('Patches: A bunch','PT'),
('Pictures / Photos','PH'),('Miscellaneous Paper','PA'),('Chewing Gum Cards:','PA'),('Post Cards:','PA'),('Recordings / Music','MISC'),
('Plates and Porcelain:','MISC'),('Plaques, Statuettes:','MISC'),('International Scouting','INT'),('Reference Books','BK'),('Compact Disc:','BK'),('BSA Equipment Catalogs:','CAT')]
SUB_CAT={'Eagle Scout Badges/Items:':'AW','Boy Scout Year Book':'BK','BSA Jewelry:':'PIN','BSA Timepieces (Watches & Clocks):':'MISC','Neckerchiefs Misc.':'UN',
'Pennants & Banners:':'FL','Coins & Banks:':'MISC','Firearms:':'MISC','Hats:':'UN','Patrol Insignia:':'UN','Medals:':'AW'}
CATNAMES={'NJ':'National Jamboree','WJ':'World Jamboree','MB':'Merit Badges','BK':'Books','BL':"Boys' Life",'AW':'Awards & Badges','UN':'Uniforms & Insignia',
'TOY':'Toys & Games','KN':'Knives & Tools','OA':'Order of the Arrow','FL':'Flags & Pennants','CP':'Camping & Equipment','PIN':'Pins & Jewelry',
'PT':'Patches','PH':'Pictures & Posters','PA':'Paper & Ephemera','INT':'International','CAT':'Catalogs','MISC':'Miscellaneous'}
def fixspell(s):
    s=re.sub(r'\be-?bay\b','eBay',s,flags=re.I); s=re.sub(r'\bstationary\b','stationery',s,flags=re.I)
    s=s.replace('Knifes','Knives').replace('Sisth','Sixth').replace('Virgina','Virginia')
    return re.sub(r'\s+',' ',s).strip()
def cond(t):
    l=t.lower()
    for k,v in [('mint','Mint'),('excellent','Excellent'),('v good','Excellent'),('very good','Excellent'),('good','Good'),('fair','Fair'),('poor','Poor')]:
        if re.search(r'\b'+k+r'\b',l): return v
    return 'Unknown'
def money(v):
    v=v.strip()
    if not v: return None,''
    m=re.search(r'(\d[\d,]*(?:\.\d+)?)',v.replace('$8,00','8.00'))
    try: return float(v),''
    except: pass
    if m and not re.search(r'[a-zA-Z]',v.replace('Est','').replace('ea','')): return float(m.group(1).replace(',','')),v
    if m: return float(m.group(1).replace(',','')),v
    return None,v
def year(b,text):
    b=b.strip().rstrip(':').strip()
    if re.fullmatch(r'\d{4}\.0',b): b=b[:4]
    m=re.match(r'(\d{4})-\d\d-\d\d',b)
    if m: b=m.group(1)
    if b and b!='.': return b
    m=re.search(r'\b(19\d\d|20[0-2]\d)\b',text)
    return m.group(1) if m else ''
items=[];review=[];section='';sub='';cat='NJ';pending=None;njyear=''
total=0.0
def is_header(a,b,d,cost):
    if cost or a: return False
    if d.endswith(':') : return True
    if re.search(r'\b(NJ|WJ)\b.*\bheld\b|No Jamboree|was to be|still undecided',d,re.I): return True
    if len(d)<26 and not b.strip() and not re.search(r'\d',d): return True
    return False
for i,r in enumerate(rows):
    if i==0: continue
    r=(r+['']*6)[:6]; a,b,d,q,add,cost=[x for x in r]; ds=d.strip(); cs=cost.strip()
    if cs.startswith('='): continue
    if not any(x.strip() for x in r): pending=None; continue
    hit=[c for k,c in TOP if ds.startswith(k)]
    if hit and not cs: cat=hit[0]; section=ds; sub=ds.rstrip(':'); pending=None; continue
    if is_header(a,b,ds,cs):
        if cat=='NJ' and re.match(r'\d{4}',b.strip()): njyear=b.strip()[:4]
        if cat=='WJ' and re.match(r'\d{4}',b.strip()): njyear=b.strip()[:4]
        sub=ds.rstrip(':'); section=ds; pending=None; continue
    indented=d.startswith('   ') and not a
    if indented and items and not cs and pending is None:
        items[-1]['description']+=' '+fixspell(d); items[-1]['_rows'].append(i+1); continue
    if indented and pending is not None:
        pending['text']+=' '+ds; pending['rows'].append(i+1)
        if cs: pass
        else: continue
    if not cs and not a:
        # possible lead line of a multi-row item
        nxt=(rows[i+1]+['']*6)[:6] if i+1<len(rows) else ['']*6
        if nxt[2].startswith('   ') and pending is None:
            pending={'text':ds,'rows':[i+1],'b':b,'q':q,'add':add}; continue
    base=pending if (pending and indented) else None
    text=fixspell(base['text'] if base else ds)
    addt=fixspell(' '.join(x for x in [(base['add'] if base else ''),add] if x.strip() and x.strip()!='.'))
    qt=(base['q'] if base else '')+' '+q
    pending=None
    legacy=a.strip().replace('NK35','NJ35')
    amt,note=money(cs)
    if amt is not None: total+=amt
    qty=1;flags=[]
    m=re.search(r'(\d+)\s*[xX]\s*\$?\s*([\d.]+)',qt) or re.search(r'(\d+)\s*(?:ea|Total|Items)\b',qt)
    if m: qty=int(m.group(1))
    elif re.search(r'set of (\d+)',qt,re.I): qty=int(re.search(r'set of (\d+)',qt,re.I).group(1))
    elif qt.strip(): flags.append('qty note unparsed: '+qt.strip())
    yr=year(b,text) or (njyear if cat in('NJ','WJ') else '')
    if a and not b.strip() and legacy[:2]=='NJ': yr='19'+legacy[2:4]
    ebay=re.findall(r'\d{9,13}',addt) if 'ebay' in addt.lower() else []
    addt=re.sub(r'\(?\s*eBay\s*#?[\s\d,&#]*\)?','',addt).strip(' ,;')
    text=re.sub(r'\(?\s*eBay\s*#?[\s\d,&#]*\)?','',text).strip(' ,;')
    if not cs: flags.append('no cost value')
    elif note: flags.append('cost note: '+note)
    if amt and amt>=500: flags.append('high cost')
    if len(text)<6: flags.append('very short title')
    title=re.split(r'[,(]',text)[0].strip()[:80] or text[:80]
    if len(title)<20 and sub and len(sub)<30 and sub.lower() not in title.lower(): title=(sub+' – '+title)[:90]
    if yr and not re.search(r'\d',yr): yr=''
    items.append(dict(legacy_id=legacy,title=title,description=(text+(' — '+addt if addt else '')).strip(),category=cat,subcategory=sub,
      section_raw=section,year=yr,condition=cond(text+' '+addt),condition_source='auto',quantity=qty,location='',photos='',acquired_date='',
      cost_amount='' if amt is None else round(amt,2),cost_note=note or cs if amt is None else note,acquired_source=('eBay #'+', '.join(ebay)) if ebay else '',
      status='In collection',price='',for_sale=False,_rows=(base['rows'] if base else [])+[i+1],_flags=flags))
cnt=collections.Counter()
for it in items:
    cnt[it['category']]+=1; it['id']=f"{it['category']}-{cnt[it['category']]:04d}"; it['sku']=it['id']; it['source_rows']=';'.join(map(str,it.pop('_rows')))
F=['id','legacy_id','title','description','category','subcategory','section_raw','year','condition','condition_source','quantity','location','photos','acquired_date','cost_amount','cost_note','acquired_source','status','price','for_sale','sku','source_rows']
out=str((__import__('pathlib').Path(__file__).parent/'out'))+'/'
__import__('pathlib').Path(out).mkdir(exist_ok=True)
with open(out+'inventory.csv','w',newline='') as f:
    w=csv.DictWriter(f,F,extrasaction='ignore');w.writeheader();[w.writerow(x) for x in items]
with open(out+'review.csv','w',newline='') as f:
    w=csv.writer(f);w.writerow(['id','source_rows','issues','description'])
    for x in items:
        if x['_flags']: w.writerow([x['id'],x['source_rows'],' | '.join(x['_flags']),x['description'][:150]])
with open(out+'legacy_to_new.csv','w',newline='') as f:
    w=csv.writer(f);w.writerow(['legacy_id','new_id','title'])
    for x in items:
        if x['legacy_id']: w.writerow([x['legacy_id'],x['id'],x['title']])
fl=collections.Counter(f.split(':')[0] for x in items for f in x['_flags'])
for x in items: x['flags']=x.pop('_flags')
json.dump({'categories':CATNAMES,'items':items},open(out+'inventory.json','w'),indent=1,ensure_ascii=False)
PRIV=['cost_amount','cost_note','acquired_source','acquired_date','source_rows','flags']
def red(t):
    t=re.sub(r'\(?\s*\d+\s*[xX]\s*\$\s*[\d.]+\s*(?:ea\.?)?\s*\)?','',t)
    t=re.sub(r'[Pp]aid \$[\d.]+(?: for each)?\.?','',t)
    return re.sub(r'\s+',' ',t).replace('—  ','').strip(' —,;')
pub=[]
for x in items:
    y={k:v for k,v in x.items() if k not in PRIV}; y['description']=red(y['description']); y['title']=red(y['title']); pub.append(y)
json.dump({'categories':CATNAMES,'items':pub},open(out+'inventory_public.json','w'),ensure_ascii=False)
json.dump({x['id']:{k:x[k] for k in PRIV} for x in items},open(out+'inventory_private.json','w'),ensure_ascii=False)
nflag=sum(1 for x in items if x['flags'])
print(len(items),round(total,2),dict(cnt),nflag,fl)
