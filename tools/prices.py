"""Puts prices that gyms publish on their own websites into public/gyms/. Run it after gyms.py, or after editing prices.json.

prices.json: {"<gym id>": {"p": [[months, rupees], ...], "u": page it was read from, "d": day it was read, "x": note or missing}}
Only a price for that very branch, read on the gym's own page. No estimates, no directories, and no site whose terms forbid reuse
(checked December 2026: cult.fit, goldsgym.in and fitnessfirst.net.in forbid it)."""
import json,os,re
R=os.path.join(os.path.dirname(__file__),'..');P=json.load(open(R+'/tools/prices.json'));G=R+'/public/gyms/';left=set(P);n=0
for f in sorted(os.listdir(G)):
    if f=='index.json':continue
    d=json.load(open(G+f));old=json.dumps(d)
    for r in d['gyms']:
        i='o'+f[:-5]+r[0];del r[7:]
        if i in P:
            x=P[i];assert re.match(r'https?://',x['u']) and re.match(r'\d{4}-\d\d-\d\d$',x['d']) and x['p'] and all(1<=m<=24 and 100<=v/m<=20000 for m,v in x['p']),i
            r.append(x);left.discard(i);n+=1
    if json.dumps(d)!=old:json.dump(d,open(G+f,'w'),ensure_ascii=False,separators=(',',':'))
I=json.load(open(G+'index.json'));I['priced']=n;json.dump(I,open(G+'index.json','w'),ensure_ascii=False,separators=(',',':'))
print('priced',n,'ids not found',sorted(left))
