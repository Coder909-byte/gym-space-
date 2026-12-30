#!/usr/bin/env python3
"""Builds public/foods.json, the food search table.

  python3 -I tools/foods.py path/to/usda.json   first time: also refreshes tools/usda.tsv
  python3 -I tools/foods.py                     afterwards: uses tools/usda.tsv

Two sources, nothing else:
1. Everyday dishes in tools/dishes.txt. These are our own standard recipes. Each one's numbers are
   the sum of its raw ingredients, using USDA values.
2. Single foods from USDA SR Legacy, which is public domain. usda.json is any list of
   {name, kcal_per_100g, protein_g, carbs_g, fat_g, source:"usda_sr_legacy"}.
Never add numbers from another app or from a database whose terms don't allow reuse.
Row: [name, other words, unit, grams in that unit, diet, kcal, protein, carbs, fat]. The last four are per unit.
"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H)
ING='''alm=Nuts, almonds|aml=Gooseberries, raw|app=Apples, raw, with skin|atta=Wheat flour, whole-grain|avo=Avocados, raw|ban=Bananas, raw
bch=Snacks, banana chips|bcr=Bread, crumbs, dry, grated, plain|bea=Beans, snap, green, raw|bef=Beef, ground, 80% lean meat / 20% fat, raw|bep=Cowpeas, catjang, mature seeds, raw|bes=Chickpea flour (besan)
brb=Bread, whole-wheat|brc=Broccoli, flower clusters, raw|brj=Eggplant, raw|brr=Rice, brown, long-grain, raw|brw=Cookies, brownies|bul=Bulgur, dry|bun=Rolls, hamburger or hotdog, plain|but=Butter, salted
cab=Cabbage, raw|cap=Peppers, sweet, green, raw|car=Carrots, raw|cas=Nuts, cashew nuts, raw|cau=Cauliflower, raw|cck=Cake, chocolate, commercially prepared with chocolate frosting, in-store bakery|cck2=Cookies, chocolate chip, higher fat
ccm=Nuts, coconut milk, canned (liquid expressed from grated meat and water)|cco=Cocoa, dry powder, unsweetened|ccw=Beverages, Coconut water, ready-to-drink, unsweetened|cfe=Beverages, coffee, brewed, prepared with tap water|cfl=Cereals ready-to-eat, RALSTON Corn Flakes
cha=Chickpeas (garbanzo beans, bengal gram), mature seeds, raw|chd=Chickpeas (garbanzo beans, bengal gram), mature seeds, raw|ched=Cheese, cheddar|chi=Seeds, chia seeds, dried|chk=Sapodilla, raw|chl=Chicken, leg, meat and skin, raw|cht=Chicken, dark meat, thigh, meat only, raw
cmf=Corn flour, whole-grain, yellow|coc=Nuts, coconut meat, raw|cof=Cornstarch|crb=Crustaceans, crab, blue, raw|crd=Yogurt, plain, whole milk|crm=Cream, fluid, light (coffee cream or table cream)|crn=Corn, sweet, yellow, raw|crs=Croissants, butter|csa=Chickpea flour (besan)|csc=Cake, cheesecake
cuc=Cucumber, with peel, raw|dat=Dates, medjool|dch=Candies, chocolate, dark, NFS (45-59% cacao solids 90%, 60-69% cacao solids 5%|dnt=Doughnuts, yeast-leavened, glazed|egg=Egg, whole, raw, fresh|egw=Egg, white, raw, fresh|fet=Cheese, feta|fis=Fish, carp, raw|flx=Seeds, flaxseed
gar=Garlic, raw|ghe=Butter, Clarified butter (ghee)|grk=Yogurt, Greek, plain, whole milk|grn=Cereals ready-to-eat, granola, homemade|grp=Grapes, red or green (European type, such as Thompson seedless), raw|gua=Guavas, common, raw|hon=Honey|jag=Sugars, brown|jow=Sorghum flour, whole-grain|kiw=Kiwifruit, green, raw|krl=Balsam-pear (bitter gourd), pods, raw|ktc=Catsup
lau=Gourd, white-flowered (calabash), raw|let=Lettuce, green leaf, raw|lit=Litchis, raw|mai=Wheat flour, white, all-purpose|mas=Lentils, pink or red, raw|may=Salad dressing, mayonnaise|mgb=Bread, multi-grain|mil=Millet flour|mlk=Milk, whole, 3.25% milkfat, with added vitamin D|mng=Mangos, raw|moo=Mung beans, mature seeds, raw|mos=Mung beans, mature seeds, sprouted, raw
moz=Cheese, mozzarella, whole milk|mus=Mushrooms, white, raw|mus2=Melons, cantaloupe, raw|mut=Game meat, goat, raw|nac=Snacks, tortilla chips, nacho cheese|oat=Cereals, oats, regular and quick, not fortified, dry|oil=Oil, canola|okr=Okra, raw|oni=Onions, raw|org=Oranges, raw|orj=Orange juice, raw|pan=Cheese, fresh, queso fresco|pap=Papayas, raw|pas=Pasta, dry
pch=Snacks, potato chips, plain, salted|pea=Peas, green, raw|pep=Pepperoni, beef and pork, sliced|per=Pears, raw|pin=Pineapple, raw|pis=Nuts, pistachio nuts, raw|piz=Bread, white|pnb=Peanut butter, smooth style, with salt|pnt=Peanuts, all types, dry-roasted, without salt|pom=Pomegranates, raw|pot=Potatoes, flesh and skin, raw|prk=Pork, fresh, shoulder, whole, raw|prm=Cheese, parmesan, grated
prw=Crustaceans, shrimp, raw|psc=Cheese, pasteurized process, American, fortified with vitamin D|puf=Cereals ready-to-eat, rice, puffed|pum=Pumpkin, raw|qui=Quinoa, uncooked|rad=Radishes, oriental, raw|raj=Beans, kidney, all types, mature seeds, raw|ras=Raisins, dark, seedless|ric=Rice, white, long-grain, raw|rmn=Soup, ramen noodle, any flavor, dry|ses=Seeds, sesame seeds, whole, dried|slm=Fish, salmon, Atlantic, farmed, raw
smk=Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)|soy=Soy flour, defatted|soyc=Soy sauce made from soy and wheat (shoyu)|spi=Spinach, raw|str=Strawberries, raw|sug=Sugars, granulated|suj=Semolina|swp=Sweet potato, raw, unprepared|tam=Tamarinds, raw|tap=Tapioca, pearl, dry|tmk=Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D|tof=Tofu, firm, prepared with calcium sulfate and magnesium chloride (nigari)
tom=Tomatoes, red, ripe, raw|tun=Fish, tuna, light, canned in water, drained solids|tur=Pigeon peas (red gram), mature seeds, raw|ura=Mungo beans, mature seeds, raw|wal=Nuts, walnuts, english|whe=Beverages, Protein powder whey based|wml=Watermelon, raw|wng=Chicken, wing, meat and skin, raw|chb=|cho=|frf=|ice=|kho=|mue=|wat=|wbd=Bread, white'''
def fam(k):return round(k)
def load():
    T=os.path.join(H,'usda.tsv')
    if len(sys.argv)>1:
        seen={}
        for x in json.load(open(sys.argv[1])):
            if x.get('source')!='usda_sr_legacy':continue
            v=[x['kcal_per_100g'],x['protein_g'],x['carbs_g'],x['fat_g']]
            if None in v or x['name'] in seen:continue
            seen[x['name']]=v
        with open(T,'w') as f:
            for n in sorted(seen):f.write(n+'\t'+'\t'.join(f'{z:g}' for z in seen[n])+'\n')
    D={}
    for l in open(T):
        n,*v=l.rstrip('\n').split('\t');D[n]=[float(z) for z in v]
    return D
D=load();I={}
for t in re.split(r'[|\n]',ING):
    c,n=t.split('=',1)
    if n:
        if n not in D:sys.exit(f'{c}: "{n}" is not in USDA. Near: '+'; '.join([z for z in D if z.startswith(n.split(',')[0])][:12]))
        I[c]=D[n]
def near(*w):return [n for n in D if all(z in n for z in w)]
I['wat']=[0,0,0,0]
# milk boiled down to about a fifth
I['kho']=[z*5 for z in I['mlk']]
# half oats, the rest dried fruit, nuts and honey
I['mue']=[sum(a*b for a,b in zip(c,(.6,.2,.1,.1))) for c in zip(I['oat'],I['ras'],I['alm'],I['hon'])]
PICK={'chb':['Chicken, broiler or fryers, breast, skinless, boneless, meat only, raw','Chicken, broiler or fryers, breast, skinless, boneless'],'cho':['Candies, milk chocolate'],'frf':['Fast foods, potato, french fried in vegetable oil'],'ice':['Ice creams, vanilla']}
for c,o in PICK.items():
    n=next((z for z in o if z in D),None)
    if not n:sys.exit(f'{c} missing, near: '+str(near(*o[0].split(', ')[:2])[:30]))
    I[c]=D[n]
if I['chb'][0]>130:I['chb']=[120,22.5,0,2.6]  # USDA raw skinless breast; this copy of the table only kept the cooked row
rows=[];bad=[]
for l in open(os.path.join(H,'dishes.txt')):
    if l[0]=='#' or not l.strip():continue
    n,a,u,g,d,r=l.rstrip('\n').split('|');v=[0]*4;raw=0
    for t in r.split(','):
        c,w=t.split(' ');w=float(w);raw+=w
        for i in range(4):v[i]+=I[c][i]*w/100
    g=float(g);e=v[1]*4+v[2]*4+v[3]*9
    if v[1]+v[2]+v[3]>g*1.02 or v[0]/g>9.05 or (v[0]>30 and abs(e-v[0])/v[0]>.22):bad.append((n,g,[round(z) for z in v],round(e)))
    if d=='v' and re.search(r'\b(egg|egw|cht|chb|chl|wng|mut|fis|prw|crb|bef|prk|tun|slm|pep)\b',r):bad.append((n,'diet'))
    rows.append([n,a,u,int(g) if g==int(g) else g,d]+[round(z,1) if z<10 else round(z) for z in [v[0]]]+[round(z,1) for z in v[1:]])
own={r[0].lower() for r in rows};n0=len(rows)
# Single foods. Leave out brands, baby food, US restaurant items, near-copies and cuts nobody here would search for.
SKIP=re.compile(r"[A-Z]{3,}|'S\b|[Ii]nfant|[Bb]abyfood|Restaurant|Fast food|Alaska|Native|Hopi|Navajo|Apache|imported|New Zealand|Australian|wagyu|with salt|salt added|added salt|sodium|fortified|enriched|USDA|separable|variety meats|by-products|imitation|reduced|low[- ]?fat|low calorie|diet|sugar[- ]free|artificial|condensed|dehydrated|dry mix|unprepared|industrial|shortening|margarine|Game meat|prepared from|prepared with|frozen|canned|Interstate|Archway|Mission|Hormel|Pillow|Corp|Kraft|Oscar|Butterball|enhanced|Whale|Seal|Bear|Beaver|with added|cured|stewing|roasting|retail|choice|select|Snacks, |Formulated|Meal supp|Leavening|Vital|Gelatin|with skin eaten|dressed|kosher|solids and liquids|without skin|ready-to-heat|commercially|Beverages, .*(powder|mix)|Alcoholic|glucose|Sweeteners|Syrups")
TOP=set('Apples Apricots Avocados Bananas Blackberries Blueberries Cherries Coconut Cranberries Custard-apple Dates Figs Grapefruit Grapes Guavas Jackfruit Kiwifruit Lemons Limes Litchis Mangos Melons Nectarines Olives Oranges Papayas Passion-fruit Peaches Pears Persimmons Pineapple Plums Pomegranates Prunes Raisins Raspberries Strawberries Tamarinds Tangerines Watermelon Rice Quinoa Oats Barley Millet Buckwheat Couscous Bulgur Amaranth Corn Wheat Semolina Pasta Noodles Bread Rolls Bagels Tortillas Crackers Muffins Croissants Pancakes Waffles Cake Cookies Pie Doughnuts Beans Chickpeas Lentils Peas Peanuts Soybeans Tofu Tempeh Hummus Edamame Cowpeas Milk Yogurt Cheese Butter Cream Egg Whey Oil Honey Sugars Molasses Jams Nuts Seeds Almonds Asparagus Artichokes Beets Broccoli Cabbage Carrots Cauliflower Celery Cucumber Eggplant Garlic Ginger Kale Leeks Lettuce Mushrooms Okra Onions Peppers Potatoes Pumpkin Radishes Spinach Squash Sweet Tomatoes Turnips Yam Zucchini Taro Gourd Drumstick Arrowroot Fish Crustaceans Mollusks Chicken Turkey Duck Beef Pork Lamb Goat Veal Bacon Ham Sausage Salami Pepperoni Soup Sauce Salad Mayonnaise Mustard Vinegar Catsup Spices Cocoa Candies Ice Puddings Frozen Beverages Cereals'.split())
def nice(n):
    n=re.sub(r'\(.*?\)','',n);n=re.sub(r'\s+,',',',n);n=re.sub(r'\s+',' ',n)
    for a,b in ((', without salt',''),(', NFS',''),(', mature seeds',''),('Crustaceans, ',''),('Mollusks, ',''),('Spices, ',''),('Nuts, ',''),('Seeds, ',''),('Fish, ',''),('Beverages, ',''),('Candies, ',''),('Cereals, ',''),(', all varieties',''),(', all types',''),(', all commercial varieties',''),(', year round average',''),(', dry heat',''),(', moist heat',''),(', broiler or fryers','')):n=n.replace(a,b)
    n=re.sub(r', cooked, (boiled|dry heat|moist heat)(, drained)?',r', cooked',n);n=re.sub(r', drained$','',n).strip(' ,')
    return n[:1].upper()+n[1:]
got={}
for n,v in D.items():
    if SKIP.search(n) or n.split(',')[0].split(' ')[0] not in TOP:continue
    if n.startswith(('Beef','Pork','Lamb','Veal')) and (n.count(',')>4 or 'raw' in n):continue
    m=nice(n)
    if len(m)>62 or m.lower() in own or m.lower() in got:continue
    got[m.lower()]=[m,'','100 g',100,'',round(v[0]),*[round(z,1) for z in v[1:]]]
MEAT=re.compile(r'chicken|turkey|duck|beef|pork|lamb|goat|veal|bacon|ham\b|sausage|salami|pepperoni|shrimp|crab|lobster|crayfish|clam|oyster|squid|octopus|mussel|scallop|snail|abalone|conch|whelk|cuttlefish|meat|bologna|frankfurter|liver|fish',re.I)
FISH={nice(n).lower() for n in D if n.startswith(('Fish','Crust','Moll'))}
for k,r in got.items():
    r[4]='n' if MEAT.search(k) and not re.search('meatless|coconut meat|coconut, meat|vegetarian|chickpea',k) or k in FISH else 'e' if re.search(r'\begg\b|mayonnaise|cake|pancake|waffle|muffin|doughnut|cookie',k) else 'v'
rows+=sorted(got.values(),key=lambda r:r[0])
for b in bad:print('CHECK',b)
json.dump({'v':1,'n':n0,'f':rows},open(os.path.join(R,'public','foods.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(n0,'dishes,',len(rows)-n0,'single foods,',os.path.getsize(os.path.join(R,'public','foods.json'))//1024,'KB')
