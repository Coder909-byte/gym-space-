"""Turns Overture Maps places into public/food.json: places to eat whose own name, or whose category in the source, says salad,
healthy, protein, millet or diet food. Nobody has checked the food, and the site says so. Run after gyms.py: python3 food.py places.parquet"""
import duckdb,json,re,math,sys,os,unicodedata
from collections import Counter,defaultdict
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public');I=json.load(open(D+'/gyms/index.json'))['cities']
R=duckdb.connect().execute(f"""select names.primary,taxonomy.primary,basic_category,confidence,addresses[1].locality,addresses[1].freeform,phones[1],websites[1],(bbox.ymin+bbox.ymax)/2,(bbox.xmin+bbox.xmax)/2 from '{sys.argv[1]}'
 where addresses[1].country='IN' and coalesce(operating_status,'open')='open' and names.primary is not null order by confidence desc""").fetchall()
EAT=re.compile('restaurant|cafe|salad|eatery|diner|food_delivery|food_and_drink|smoothie|sandwich')
NAME=[('salads',r'salad'),('protein',r'protein|macros?\b'),('millets',r'millet'),('diet',r'\bdiet|calorie|\bketo\b'),('healthy',r'\bhealth(y|ier)?\b|eat[ .-]?fit|\bfit ?(meal|food|kitchen|bite|bowl|eat|feast|chef|cafe|café)|nutri|clean eat|wholesome|sprout')]
NO=re.compile(r'supplement|store|mart\b|shop\b|clinic|hospital|gym\b|dietic?ian|diet ?(plan|clinic|consult|cent)|coach|consult|pvt|private|limited|\bltd\b|\bllp\b|distribut|wholesal|manufactur|bakers?\b|bakery|sweets|ice ?cream|juice|shakes?\b|chicken cent|bar ?(&|and) ?grill|insurance|care\b|club|herbalife|academy|products?\b|industr|bites? india foods|whey|tuition|school|classes|farm|organics?\b|pet\b|dog|traders?|agro|masala|spices|foods\b|nutrition|wellness|centre|center|unhealthy|studio|pizza|kulcha|fans of|cakes?\b|bakes\b|burfi|talk\b|\bplay\b|world net|subway|pan house|\brice\b|junction|point$|snacks|breakfast',re.I)
KIND={'salad_bar':'salads'}
km=lambda a,b,c,d:math.hypot((a-c)*111.2,(b-d)*111.2*math.cos(math.radians(a)))
out=defaultdict(list);n=Counter();seen=defaultdict(list)
for nm,tx,bc,cf,lo,ad,ph,web,y,x in R:
    s=re.sub(r'\s+',' ',unicodedata.normalize('NFKC',nm)).strip(' .,-|')
    s=re.split(r'\s*\|\s*',s)[0];tx=tx or '';why=next((k for k,r in NAME if re.search(r,s,re.I)),None);by='name' if why else ''
    if not why and tx in KIND:why,by=KIND[tx],'map'
    if not why or (cf or 0)<.6 or not(tx in KIND or tx=='health_food_restaurant' or EAT.search(tx+' '+(bc or ''))) or NO.search(s) or not 3<=len(s)<=60 or not re.search('[A-Za-z]{3}',s):continue
    c=min(I,key=lambda c:km(y,x,c[2],c[3]))
    if km(y,x,c[2],c[3])>45:n['far from any town']+=1;continue
    k=re.sub(r'[^a-z0-9]','',s.lower())
    if any(km(y,x,a,b)<1 for a,b in seen[k]):n['repeat']+=1;continue
    seen[k].append((y,x));a=re.sub(r'\s+',' ',unicodedata.normalize('NFKC',ad or '').replace('\\','')).strip(' ,.-');a=re.sub(r'\+?\d[\d\s-]{8,}\d|\b[1-9]\d{5}\b|(,\s*)?\bIndia$','',a)
    a=re.sub(r'(?:^|\s*[,.-]+\s*)'+re.escape(c[0])+r'\b[\s,.-]*$','',a,flags=re.I).strip(' ,.-');a=a if len(a)<=80 else a[:80].rsplit(' ',1)[0].rstrip(' ,.-')
    if not re.search('[A-Za-z]{3}',a):a=lo if lo and lo!=c[0] else ''
    p=re.sub(r'\D','',ph or '');p='+'+p if len(p)==12 and p[:2]=='91' else'';w=web if re.fullmatch(r'https?://[\w.-]+\.[a-z]{2,}(?:[/?#][^\s"\'<>]*)?',web or '',re.I) and len(web)<=160 and not re.search(r'google\.|goo\.gl|bit\.ly',web) else ''
    out[c[0]].append([s,a,round(y,4),round(x,4),p,w,why,by])
json.dump({'from':'Overture Maps 2026-12-16','cities':{c:sorted(out[c],key=lambda r:(r[7]!='name',r[0])) for c in sorted(out)}},open(D+'/food.json','w'),ensure_ascii=False,separators=(',',':'))
print(sum(map(len,out.values())),'places in',len(out),'towns',dict(n),Counter(r[6] for l in out.values() for r in l),Counter(r[7] for l in out.values() for r in l))
