"""Turns Overture Maps places (a parquet of gym-like places in India) into the small files in public/gyms/.
Run: python3 gyms.py places.parquet. Keeps only places that look like a real gym, one entry each, and only what the source says."""
import duckdb,json,re,math,sys,os,hashlib,unicodedata
from collections import defaultdict,Counter
SRC=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/gyms')
CORE=re.search(r"CITIES='([^']+)'",open(os.path.join(OUT,'../data.js')).read())[1].split(',')
R=duckdb.connect().execute(f"""select id,names.primary,confidence,taxonomy.primary,addresses[1].freeform,addresses[1].locality,addresses[1].region,phones[1],websites[1],(bbox.ymin+bbox.ymax)/2,(bbox.xmin+bbox.xmax)/2 from '{SRC}'
 where addresses[1].country='IN' and coalesce(operating_status,'open')='open' and names.primary is not null""").fetchall()
YES=re.compile(r'\b(gym|gyms|fitness|fitnes|crossfit|cross fit|barbell|health club|akhada|akhara|vyayam\w*|muscles?|body ?build\w*|anytime fitness|gold.?s gym|cult|cultfit|unisex)\b|gym\b|fitness',re.I)
GYM=re.compile(r'\b(gym|gyms|crossfit|health club|akhada|akhara|vyayam\w*)\b|gym\b|fitness|fitnes|fit\b|muscle|barbell|power ?house|strength',re.I)
NO=re.compile(r'equipment|equipe?ment|manufactur|supplier|suppl[ie]ment|nutrition|protein|\bstores?\b|\bshop\b|\bmart\b|trad(ers?|ing)\b|wholesale|enterprise|industr|clothing|apparel|garment|\bwear\b|sportswear|footwear|gymkhana|gymnast|\bsteel\b|\biron works|welding|scrap|hardware|dance|zumba|yoga|yog\b|pilates|swimming|\bpool\b|billiard|snooker|skating|cricket|football|badminton|tennis|chess|karate|taekwondo|kabaddi|school|college|universit|institut|hospital|clinic|physio|ayurved|\bspa\b|salon|saloon|parlou?r|massage|hotel|resort|restaurant|caf[eé]\b|kitchen|\bdiet\b|dietician|academy of|courses?\b|certificat|personal trainer|trainers?\b|\bcoach\b|online|blog|magazine|channel|motivation|quotes|fan ?club|\bapp\b|software|event|photograph|repair|servic(e|es|ing)\b|rental|on rent|tattoo|mobile|electronic|\bcar\b|auto|\bbike|cycle|baby|kids|play ?school|play ?area|open gym|park\b|garden|society|apartment|association|federation|temple|\bjobs?\b|closed|for sale|\bcoming soon|opening soon|test\b|my home|mental|brain|memory|real estate|propert|consult|solution|pvt|private limited|\bltd\b|\bllp\b|pharma|drinks?\b|juice|foods?\b|vlog|youtube|lover|addict|freak|boyz?\b|squad|\bteam\b|\bworld ?wide|dealer|distribut|interior|flooring|mats?\b|mirror|accessor|machine|wellness cent|performing|aerobic|corporate|training\b|martial art|\bmma\b academy|astrolog|\bnews\b|matrimon',re.I)
CAT={'gym','boot_camp'};MAY={'fitness_trainer','sport_or_fitness_facility','martial_arts_club','boxing_class','sports_and_recreation','sport_or_recreation_club',None,'weight_loss_center','health_care'}
def clean(n):
    n=unicodedata.normalize('NFKC',n);n=re.split(r'\s*[|]\s*|\s+[-–]\s+(?=available|gyms? in|best|cult|unisex gym in)|\s*,?\s*(?:gyms? in|best gym in)\s',n,flags=re.I)[0] if len(n)>18 else n
    n=re.sub(r'[^\w\s&\'’.,()+\-/!#:@]','',n);n=re.sub(r'\b[1-9]\d{5}\b','',n);n=re.sub(r'\s+',' ',n).strip(' .,-/:&(');
    if n.isupper() and len(n)>5:n=' '.join(w if len(w)<=3 and w not in('GYM','THE','AND','FIT','OF') else w.capitalize() for w in n.split())
    elif n.islower():n=n.title().replace("'S","'s").replace("’S","’s")
    return n
FIX={'New Delhi':'Delhi','Central Delhi':'Delhi','South Delhi':'Delhi','North Delhi':'Delhi','West Delhi':'Delhi','East Delhi':'Delhi','North West Delhi':'Delhi','South West Delhi':'Delhi','Bangalore':'Bengaluru','Bengaluru Urban':'Bengaluru','Bombay':'Mumbai','Mumbai Suburban':'Mumbai','Calcutta':'Kolkata','Madras':'Chennai','Gurgaon':'Gurugram','Cochin':'Kochi','Ernakulam':'Kochi','Trivandrum':'Thiruvananthapuram','Calicut':'Kozhikode','Mysore':'Mysuru','Mangalore':'Mangaluru','Hubli':'Hubballi','Belgaum':'Belagavi','Baroda':'Vadodara','Allahabad':'Prayagraj','Trichy':'Tiruchirappalli','Vizag':'Visakhapatnam','Pondicherry':'Puducherry','Secunderabad':'Hyderabad','Sahibzada Ajit Singh Nagar':'Mohali','Sas Nagar':'Mohali','Banaras':'Varanasi','Poona':'Pune','Chhatrapati Sambhajinagar':'Aurangabad','Panaji':'Goa','Panjim':'Goa','Mapusa':'Goa','Margao':'Goa','Vasco Da Gama':'Goa','Calangute':'Goa','Ponda':'Goa','Hubballi-Dharwad':'Hubballi','Kanpur Nagar':'Kanpur','Kanpur City':'Kanpur','Guwahati City':'Guwahati','Tirupathi':'Tirupati','Jullundur':'Jalandhar','Navi Mumbai Panvel':'Navi Mumbai','Greater Hyderabad':'Hyderabad','Bhubaneshwar':'Bhubaneswar','Thrissur District':'Thrissur','Vishakhapatnam':'Visakhapatnam','Jammu Tawi':'Jammu','Chh Sambhajinagar':'Aurangabad','Chh. Sambhajinagar':'Aurangabad','Sambhaji Nagar':'Aurangabad','Sambhajinagar':'Aurangabad','Chhatrapati Sambhaji Nagar':'Aurangabad','Hanamkonda':'Warangal','Hanumakonda':'Warangal','Kazipet':'Warangal','Dispur':'Guwahati','Hinjawadi':'Pune','Pimpri-chinchwad':'Pimpri-Chinchwad','Pimpri Chinchwad':'Pimpri-Chinchwad'}
def city(s):
    s=re.sub(r'\s+',' ',unicodedata.normalize('NFKC',s or '')).strip(' ,.-');s=re.split(r'[,/(]',s)[0].strip();s=re.sub(r'\b(sub-?\s?district|district|dist\.?|taluka?|tehsil|tahsil|mandal|municipality|city|division|rural|urban|nagar palika|corporation|cantonment|cantt\.?)$','',s,flags=re.I).strip(' -.')
    s=re.sub(r'\s*\d{6}$','',s)
    if not re.fullmatch(r"[A-Za-z .'\-]{3,30}",s):return''
    s=' '.join(w[:1].upper()+w[1:].lower() for w in s.split());return FIX.get(s,s)
def km(a,b,c,d):return math.hypot((a-c)*111.2,(b-d)*111.2*math.cos(math.radians(a)))
def host(u):
    if not u:return''
    u=u.strip();m=re.fullmatch(r'https?://[\w.-]+\.[a-z]{2,}(?:[/?#][^\s"\'<>]*)?',u,re.I)
    return u[:160] if m and len(u)<=160 and not re.search(r'google\.|goo\.gl|bit\.ly',u) else''
drop=Counter();G=[]
for i,n,cf,tx,ad,lo,rg,ph,web,y,x in R:
    nm=clean(n)
    if not(6.5<y<37.1 and 68.1<x<97.4):drop['outside']+=1;continue
    if tx not in CAT and tx not in MAY:drop['other kind']+=1;continue
    if NO.search(n):drop['name says other']+=1;continue
    if tx in CAT:
        if (cf or 0)<(.6 if GYM.search(n) else .75):drop['weak evidence']+=1;continue
    elif not re.search(r'\bgyms?\b|gym\b|crossfit|fitness (club|centre|center|studio|point|zone|hub)|health club|anytime fitness',n,re.I) or (cf or 0)<.7:drop['not clearly a gym']+=1;continue
    if len(nm)<3 or len(nm)>60 or not re.search(r'[A-Za-z\u0900-\u0dff]{2}',nm) or re.fullmatch(r'(the )?(gym|fitness|fitness gym|gym fitness|fitness cent(er|re)|unisex gym|my gym|health club|local gym|home gym|gymnasium|jim|fit|gym time|at gym|in gym|gyming)',nm,re.I):drop['no real name']+=1;continue
    a=re.sub(r'\s+',' ',unicodedata.normalize('NFKC',(ad or '').replace('\\n',' ').replace('\\',''))).strip(' ,.-');a='' if re.fullmatch(r'[\W\d]*',a) or 'not-applicable' in a else a
    a=re.sub(r'\+?\d[\d\s-]{8,}\d','',a).strip(' ,.-')
    a=re.sub(r'[1-9]\d{5}\b','',a);a=re.sub(r'(,\s*)?\bIndia$','',a)
    if a.lower().startswith(nm.lower()):a=a[len(nm):]
    a=a.strip(' ,.-;:');a=a if len(a)>2 and re.search('[A-Za-z]{3}',a) else ''
    if len(a)>90:a=a[:90].rsplit(' ',1)[0].rstrip(' ,.-')
    p=re.sub(r'\D','',ph or '');p='+'+p if len(p)==12 and p[:2]=='91' and p[2] in'123456789' else''
    G.append(dict(i=i.replace('-',''),n=nm,c=cf or 0,a=a,l='Goa' if rg in('IN-GA','GA','Goa') else city(lo),p=p,w=host(web),y=y,x=x))
print('kept before merging',len(G),dict(drop))
# one entry per gym: same phone nearby, or nearly the same name within a short walk
STOP=re.compile(r'\b(the|gym|gyms|fitness|fitnes|fit|club|centre|center|studio|unisex|health|and|a|pvt|ltd|india|branch|zone|point|hub|house|multi|ac|new)\b')
def key(n):
    k=re.sub(r'[^a-z0-9 ]','',n.lower().replace("'",'').replace('’',''));s=re.sub(r'\s+','',STOP.sub('',k));return s or k.replace(' ','')
G.sort(key=lambda g:(-g['c'],-len(g['a']),g['i']));grid=defaultdict(list);keep=[];dup=0
for g in G:
    g['k']=key(g['n']);cy,cx=int(g['y']/.02),int(g['x']/.02);hit=None
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            for o in grid[cy+dy,cx+dx]:
                d=km(g['y'],g['x'],o['y'],o['x'])
                if g['p'] and g['p']==o['p'] and d<2 or d<1 and (g['k']==o['k'] or min(len(g['k']),len(o['k']))>=5 and (g['k'].startswith(o['k']) or o['k'].startswith(g['k'])) ) or d<.03 and g['k'][:4]==o['k'][:4]:hit=o;break
            if hit:break
        if hit:break
    if hit:
        dup+=1
        for f in'apw':hit[f]=hit[f] or g[f]
        continue
    grid[cy,cx].append(g);keep.append(g)
print('merged',dup,'left',len(keep))
# same phone on many far-apart entries is a call centre, not the gym
pc=Counter(g['p'] for g in keep if g['p'])
for g in keep:
    if pc[g['p']]>3:g['p']=''
# exact same coordinates on many entries = the middle of a town, not a real pin
cc=Counter((round(g['y'],5),round(g['x'],5)) for g in keep)
for g in keep:g['pin']=cc[round(g['y'],5),round(g['x'],5)]<4
print('no exact place',sum(not g['pin'] for g in keep))
# cities: the source's town name when enough gyms share it, else the nearest such town
L=defaultdict(list)
for g in keep:
    if g['l']:L[g['l']].append(g)
def mid(l):s=sorted(g['y'] for g in l);t=sorted(g['x'] for g in l);return s[len(s)//2],t[len(t)//2]
big={c:mid(l) for c,l in L.items() if len(l)>=(4 if c in CORE else 12)}
C=defaultdict(list);lost=0
for g in keep:
    c=g['l'];sub=''
    if c not in big or km(g['y'],g['x'],*big[c])>70:
        b=min(big,key=lambda b:km(g['y'],g['x'],*big[b]));d=km(g['y'],g['x'],*big[b])
        if d>90 and not c:lost+=1;continue
        if d<=60:sub,c=c,b
        elif not c:sub,c='',b
        elif c in big:c=b
    if sub and sub.lower() not in g['a'].lower() and sub!=c:g['a']=(g['a']+', '+sub).strip(', ')
    # the town again at the end of the address adds nothing
    g['a']=re.sub(r'(?:^|\s*[,.-]+\s*)'+re.escape(c)+r'\b[\s,.-]*$','',g['a'],flags=re.I).strip(' ,.-');C[c].append(g)
print('no town',lost,'towns',len(C))
OLD={}
try:OLD={c:f for c,*_,f in json.load(open(OUT+'/index.json'))['cities']}
except FileNotFoundError:pass
os.makedirs(OUT,exist_ok=True)
for f in os.listdir(OUT):os.remove(os.path.join(OUT,f))
# id = o + 6 letters for the file + 10 from the source id, so the server can find a gym from its id alone
code=lambda s:''.join('abcdefghijklmnopqrstuvwxyz'[b%26] for b in hashlib.sha256(s.encode()).digest()[:6])
idx=[];used={};tot=0;ids=set()
for c in sorted(C):
    l=C[c];parts=max(1,math.ceil(len(l)/700));b=[[] for _ in range(parts)]
    for g in l:b[int(g['i'][-4:],16)%parts].append(g)
    fs=[]
    for k,q in enumerate(b):
        f=code(f'{c}/{k}');assert f not in used,(f,c,used.get(f));used[f]=c;fs.append(f);rows=[]
        for g in sorted(q,key=lambda g:g['i']):
            h=hashlib.sha256(g['i'].encode()).hexdigest()[:10];assert f+h not in ids;ids.add(f+h);rows.append([h,g['n'],g['a'],round(g['y'],5) if g['pin'] else None,round(g['x'],5) if g['pin'] else None,g['p'],g['w']])
        json.dump({'city':c,'gyms':rows},open(f'{OUT}/{f}.json','w'),ensure_ascii=False,separators=(',',':'))
    m=mid(l);idx.append([c,len(l),round(m[0],3),round(m[1],3),fs]);tot+=len(l)
json.dump({'from':'Overture Maps 2026-12-16','total':tot,'cities':idx},open(OUT+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
print('total',tot,'files',len(used))
