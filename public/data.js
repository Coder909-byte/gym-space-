/* Brand: put the name and logo here. Everything on the site reads them from this one place. */
const BRAND={name:'',logo:'',contact:''}; /* contact: the email address people can write to */
/* Words used for the features that are visible but locked. */
const NEED={women:'Women’s hours',day:'Day pass',trainer:'Trainer included',ac:'Air conditioned',park:'Parking',rack:'Squat rack',plat:'Deadlift platform'};
/* name|muscles|part|equipment|cues|mistakes|swaps|why */
const EX=`Bench press|Chest, front shoulders, triceps|Chest|Barbell|Pull your shoulder blades back and down;Touch the bar to your lower chest;Push your feet into the floor|Elbows flared straight out;Bouncing the bar|Dumbbell press;Push-up|Tucking the elbows a little loads the chest in a long stretch while the shoulder stays strong.
Incline bench press|Upper chest, front shoulders|Chest|Barbell|Set the bench near 30 degrees;Lower to just below the collarbone;Keep your wrists over your elbows|Bench set too steep;Hips lifting off|Incline dumbbell press;Machine chest press|The upper chest fibres pull the arm up and in, which an incline asks for.
Dumbbell press|Chest, front shoulders, triceps|Chest|Dumbbell|Start with the bells over your shoulders;Lower until you feel a stretch;Press up and slightly in|Knocking the bells together;Rushing the way down|Bench press;Machine chest press|Each arm works alone, so the stronger side can’t help the weaker one.
Incline dumbbell press|Upper chest, front shoulders|Chest|Dumbbell|Bench near 30 degrees;Forearms stay upright;Pause at the bottom|Arching until it’s a flat press;Half reps|Incline bench press;Push-up|Dumbbells let you go deeper than a bar, where the chest is stretched.
Dumbbell floor press|Chest, triceps|Chest|Dumbbell|Lie with your knees bent;Let your upper arms touch the floor softly;Press without shrugging|Slamming the elbows down;Wrists bent back|Push-up;Dumbbell press|The floor stops the elbow early, which is easier on sore shoulders.
Machine chest press|Chest, triceps|Chest|Machine|Set the handles level with mid-chest;Keep your back on the pad;Return slowly|Seat too low;Letting the stack crash|Bench press;Dumbbell press|The fixed path lets a beginner push hard without balancing.
Cable fly|Chest|Chest|Cable|Keep a soft bend in the elbow;Bring your hands together in front;Open until the chest stretches|Turning it into a press;Too much weight|Dumbbell fly;Machine chest press|Cables keep pulling through the whole arc, even when your hands meet.
Dumbbell fly|Chest|Chest|Dumbbell|Soft elbows throughout;Lower in a wide arc;Stop when the chest stretches|Straight arms;Dropping too deep|Cable fly;Push-up|It takes the triceps out, so the chest does the work.
Push-up|Chest, triceps, core|Chest|Body weight|Hands just outside your shoulders;Body in one line;Chest close to the floor|Sagging hips;Head reaching first|Dumbbell floor press;Machine chest press|The shoulder blades move freely, which a bench doesn’t allow.
Dips|Lower chest, triceps|Chest|Body weight|Lean forward a little;Lower until the upper arm is level;Press down, not back|Dropping too deep;Shrugged shoulders|Push-up;Triceps pushdown|Leaning forward puts more of the load on the chest.
Deadlift|Glutes, hamstrings, back|Back|Barbell|Bar over the middle of your foot;Pull the slack out first;Push the floor away|Rounding under load;Jerking the bar|Romanian deadlift;Dumbbell deadlift|Keeping the bar close shortens the lever on your lower back.
Dumbbell deadlift|Glutes, hamstrings, back|Back|Dumbbell|Bells beside your feet;Chest up, hips back;Stand tall|Squatting it down;Rounding|Deadlift;Hip thrust|It teaches the hinge with less load to manage.
Barbell row|Lats, mid back, rear shoulders|Back|Barbell|Hinge until your chest faces the floor;Pull to your belly button;Lower with control|Standing up each rep;Yanking|Dumbbell row;Seated cable row|Holding the hinge also trains the lower back.
Dumbbell row|Lats, mid back|Back|Dumbbell|One hand on a bench;Pull the elbow to your hip;Let the shoulder reach at the bottom|Twisting the torso;Pulling to the armpit|Barbell row;Seated cable row|Pulling to the hip lines up with the lat fibres.
Lat pulldown|Lats, biceps|Back|Cable|Lean back slightly;Pull to your upper chest;Let your arms go long|Pulling behind the neck;Swinging|Pull-up;Dumbbell pullover|A full stretch overhead is where the lats have the most to do.
Pull-up|Lats, biceps, core|Back|Body weight|Start from a dead hang;Drive your elbows down;Chin clears the bar|Kicking;Half reps|Lat pulldown;Assisted pull-up|You move your body around the bar, so the trunk works too.
Assisted pull-up|Lats, biceps|Back|Machine|Kneel tall;Pull the elbows down;Reduce help over time|Too much help;Dropping|Lat pulldown;Pull-up|Less help each month builds towards a full pull-up.
Seated cable row|Mid back, lats|Back|Cable|Sit tall;Pull to your stomach;Reach forward without rounding|Rocking;Shrugging|Dumbbell row;Barbell row|Your lower back rests, so the mid back can work harder.
T-bar row|Mid back, lats|Back|Barbell|Chest up;Pull to your lower chest;Pause at the top|Upright torso;Short reps|Barbell row;Seated cable row|A close grip brings the elbows past the body for the mid back.
Dumbbell pullover|Lats, chest|Back|Dumbbell|Lie along a bench;Lower behind your head;Keep the elbows soft|Flaring ribs;Bending the elbows|Lat pulldown;Cable fly|It trains the lats without tiring the biceps.
Back extension|Lower back, glutes|Back|Body weight|Pad below the hip bones;Hinge, don’t curl;Stop in line with your legs|Over-arching;Swinging|Romanian deadlift;Hip thrust|It strengthens the muscles that hold a deadlift in place.
Face pull|Rear shoulders, upper back|Shoulders|Cable|Set the rope at eye level;Pull to your forehead;Turn your thumbs back|Too heavy;Leaning back|Rear delt fly;Seated cable row|It works the small muscles that turn the shoulder outward.
Squat|Quads, glutes, inner thighs|Legs|Barbell|Brace before you go down;Sit between your hips;Keep your whole foot down|Heels lifting;Cutting the depth|Goblet squat;Leg press|Going deeper asks more of the glutes and inner thighs.
Front squat|Quads, upper back|Legs|Barbell|Elbows high;Sit straight down;Drive up through mid foot|Dropping the elbows;Leaning|Goblet squat;Leg press|The bar in front keeps you upright and loads the quads.
Goblet squat|Quads, glutes|Legs|Dumbbell|Hold the bell at your chest;Elbows inside your knees;Stand tall|Rounding;Heels lifting|Squat;Leg press|The front weight balances you, so depth comes easily.
Leg press|Quads, glutes|Legs|Machine|Feet mid-platform;Lower until your hips stay down;Don’t lock hard|Hips curling up;Hands on knees|Squat;Goblet squat|Your back is supported, so your legs set the limit.
Hack squat|Quads|Legs|Machine|Back flat on the pad;Go as deep as you can control;Push through mid foot|Heels lifting;Bouncing|Leg press;Front squat|The angle keeps tension on the quads at the bottom.
Split squat|Quads, glutes|Legs|Dumbbell|Long stance;Drop the back knee;Push through the front heel|Pushing off the back leg;Wobbling fast|Lunge;Dumbbell step-up|One leg at a time shows up side-to-side gaps.
Lunge|Quads, glutes|Legs|Dumbbell|Step out, not across;Lower straight down;Push the floor back|Knee caving in;Short steps|Split squat;Dumbbell step-up|A longer step moves work from the quads to the glutes.
Dumbbell step-up|Quads, glutes|Legs|Dumbbell|Whole foot on the box;Lean slightly forward;Lower slowly|Jumping off the floor leg;Box too high|Split squat;Lunge|The slow way down is where the front leg learns control.
Romanian deadlift|Hamstrings, glutes|Legs|Barbell|Push your hips back;Bar stays on your thighs;Stop when the hamstrings stop you|Bending the knees more;Reaching for the floor|Dumbbell Romanian deadlift;Leg curl|The hamstrings work hardest while they lengthen.
Dumbbell Romanian deadlift|Hamstrings, glutes|Legs|Dumbbell|Bells close to your legs;Hips back;Flat back|Squatting;Rounding|Romanian deadlift;Dumbbell leg curl|Same hinge, easier to learn at home.
Leg curl|Hamstrings|Legs|Machine|Pad just above the heel;Curl all the way;Return slowly|Hips lifting;Dropping|Dumbbell leg curl;Romanian deadlift|It trains knee bending, which hinges miss.
Dumbbell leg curl|Hamstrings|Legs|Dumbbell|Lie face down;Hold the bell between your feet;Curl slowly|Loose grip with the feet;Swinging|Leg curl;Dumbbell Romanian deadlift|It covers knee bending when there’s no machine.
Leg extension|Quads|Legs|Machine|Knee in line with the hinge;Squeeze at the top;Lower for three counts|Kicking;Hips lifting|Split squat;Goblet squat|It reaches the long quad muscle that squats train less.
Hip thrust|Glutes|Legs|Barbell|Shoulder blades on the bench;Chin tucked;Finish with ribs down|Arching the back;Feet too far|Dumbbell deadlift;Back extension|The glutes are loaded hardest at full extension.
Calf raise|Calves|Legs|Machine|Drop the heel fully;Pause at the bottom;Rise onto the big toe|Bouncing;Half range|Single-leg calf raise;Leg press|The stretch at the bottom does most of the good.
Single-leg calf raise|Calves|Legs|Body weight|Stand on a step;Drop the heel;Rise slowly|Leaning hard on the wall;Rushing|Calf raise;Dumbbell step-up|One leg at a time makes body weight enough.
Hip abduction|Side glutes|Legs|Machine|Sit tall;Push the knees out;Return slowly|Leaning back;Bouncing|Split squat;Hip thrust|The side glutes keep your knees from caving in.
Overhead press|Shoulders, triceps|Shoulders|Barbell|Squeeze your glutes;Bar travels in a straight line;Head through at the top|Leaning back;Pressing around your face|Dumbbell shoulder press;Machine shoulder press|Standing makes your trunk hold you steady.
Dumbbell shoulder press|Shoulders, triceps|Shoulders|Dumbbell|Bells at ear height;Elbows slightly forward;Press up and in|Flaring straight out;Arching|Overhead press;Machine shoulder press|Elbows slightly forward follow the angle of the shoulder blade.
Machine shoulder press|Shoulders, triceps|Shoulders|Machine|Handles at ear height;Back on the pad;Slow return|Seat too low;Shrugging|Dumbbell shoulder press;Overhead press|It’s steady enough to push close to your limit.
Lateral raise|Side shoulders|Shoulders|Dumbbell|Lift out, not up;Lead with your elbows;Lower slowly|Swinging;Shrugging|Cable lateral raise;Dumbbell shoulder press|Pressing barely trains the side of the shoulder.
Cable lateral raise|Side shoulders|Shoulders|Cable|Cable behind you;Raise to shoulder height;Control the way down|Leaning away hard;Too heavy|Lateral raise;Machine shoulder press|The cable loads the bottom, where dumbbells feel light.
Rear delt fly|Rear shoulders|Shoulders|Dumbbell|Hinge forward;Lift out wide;Keep the neck long|Pulling with the back;Swinging|Face pull;Seated cable row|It balances all the pressing you do.
Shrug|Upper traps|Shoulders|Dumbbell|Arms long;Lift straight up;Hold for one count|Rolling the shoulders;Bent elbows|Face pull;Deadlift|Straight up is the direction the upper traps pull.
Curl|Biceps|Arms|Dumbbell|Elbows by your sides;Turn the palm up;Lower fully|Swinging;Half reps|Hammer curl;Cable curl|Turning the palm up is half of the biceps’ job.
Barbell curl|Biceps|Arms|Barbell|Stand tall;Elbows still;Lower for three counts|Leaning back;Elbows drifting|Curl;Cable curl|Two hands on one bar lets you load more.
Hammer curl|Biceps, forearms|Arms|Dumbbell|Thumbs up;Elbows still;Slow down|Swinging;Rushing|Curl;Cable curl|A thumbs-up grip brings in the muscle under the biceps.
Cable curl|Biceps|Arms|Cable|Step back a little;Elbows still;Full stretch|Leaning;Short reps|Curl;Barbell curl|Tension stays on at the top, where dumbbells go light.
Triceps pushdown|Triceps|Arms|Cable|Elbows pinned;Straighten fully;Return to a right angle|Leaning in;Elbows moving|Overhead triceps extension;Dips|Full lockout works all three heads.
Overhead triceps extension|Triceps|Arms|Dumbbell|Elbows by your ears;Lower behind your head;Straighten fully|Elbows flaring;Arching|Triceps pushdown;Skull crusher|Arms overhead stretch the long head of the triceps.
Skull crusher|Triceps|Arms|Barbell|Upper arms tilted back;Lower past your forehead;Extend smoothly|Elbows flaring;Going heavy too soon|Overhead triceps extension;Triceps pushdown|Tilting the arms back keeps tension at the top.
Close-grip bench press|Triceps, chest|Arms|Barbell|Hands shoulder width;Elbows close;Touch low on the chest|Hands too narrow;Bouncing|Dips;Triceps pushdown|A narrower grip bends the elbow more, so the triceps do more.
Wrist curl|Forearms|Arms|Dumbbell|Forearm on your thigh;Let the bell roll down;Curl up|Too heavy;Lifting the arm|Hammer curl;Farmer’s carry|Grip often gives out first in heavy pulls.
Farmer’s carry|Grip, core, traps|Core|Dumbbell|Stand tall;Short steps;Breathe|Leaning;Shrugging|Plank;Shrug|Walking under load trains your trunk to resist sway.
Plank|Core|Core|Body weight|Elbows under shoulders;Squeeze your glutes;Breathe out slowly|Sagging;Hips high|Dead bug;Farmer’s carry|Your abs’ main job is to stop the back from arching.
Dead bug|Core|Core|Body weight|Lower back on the floor;Opposite arm and leg;Exhale as you reach|Back lifting;Rushing|Plank;Hanging knee raise|It teaches bracing while your limbs move.
Hanging knee raise|Lower abs, grip|Core|Body weight|Start still;Curl your hips up;Lower slowly|Swinging;Only lifting the legs|Dead bug;Cable crunch|Curling the hips is what brings the abs in.
Cable crunch|Abs|Core|Cable|Kneel and hold the rope;Curl ribs to hips;Hips stay still|Hinging at the hips;Pulling with the arms|Hanging knee raise;Plank|You can add weight over time, like any other muscle.`.split('\n').map(l=>{const[n,m,part,eq,c,b,s,why]=l.split('|');return{id:n.toLowerCase().replace(/[^a-z]+/g,'-'),n,m,part,eq,cues:c.split(';'),bad:b.split(';'),swap:s.split(';'),why}});
const SPLIT={3:[['Full body A',['Squat','Bench press','Barbell row','Plank']],['Full body B',['Deadlift','Overhead press','Lat pulldown','Curl']],['Full body C',['Split squat','Bench press','Lat pulldown','Lateral raise']]],
4:[['Upper A',['Bench press','Barbell row','Lateral raise','Triceps pushdown']],['Lower A',['Squat','Romanian deadlift','Calf raise','Plank']],['Upper B',['Overhead press','Lat pulldown','Dumbbell press','Curl']],['Lower B',['Deadlift','Split squat','Leg curl','Calf raise']]],
5:[['Push',['Bench press','Overhead press','Lateral raise','Triceps pushdown']],['Pull',['Deadlift','Lat pulldown','Barbell row','Curl']],['Legs',['Squat','Romanian deadlift','Leg extension','Calf raise']],['Upper',['Incline dumbbell press','Seated cable row','Lateral raise','Hammer curl']],['Lower',['Split squat','Leg curl','Hip thrust','Hanging knee raise']]]};
const EXTRA={'Full body A':['Curl','Calf raise'],'Full body B':['Leg curl','Face pull'],'Full body C':['Triceps pushdown','Hanging knee raise'],'Upper A':['Curl','Face pull'],'Lower A':['Leg curl','Hanging knee raise'],'Upper B':['Cable fly','Hammer curl'],'Lower B':['Leg extension','Dead bug'],Push:['Cable fly','Dips'],Pull:['Face pull','Hammer curl'],Legs:['Leg curl','Plank'],Upper:['Cable fly','Triceps pushdown'],Lower:['Leg press','Calf raise']};
const DB={'Bench press':'Dumbbell floor press','Incline dumbbell press':'Push-up','Barbell row':'Dumbbell row','Squat':'Goblet squat','Overhead press':'Dumbbell shoulder press','Lat pulldown':'Dumbbell pullover','Dumbbell press':'Push-up','Deadlift':'Dumbbell deadlift','Romanian deadlift':'Dumbbell Romanian deadlift','Triceps pushdown':'Overhead triceps extension','Leg curl':'Dumbbell leg curl','Leg press':'Dumbbell step-up','Leg extension':'Lunge','Calf raise':'Single-leg calf raise','Hip thrust':'Dumbbell deadlift','Seated cable row':'Dumbbell row','Hanging knee raise':'Dead bug','Face pull':'Rear delt fly','Cable fly':'Dumbbell fly','Dips':'Push-up'};
/* Rough values per serving, for estimates only: name|serving|kcal|protein g|diet (v,e,n)|tags */
const DISH=`Roti|1|110|3|v|gluten
Rice|1 cup|195|4|v|
Dal|1 cup|180|10|v|onion
Rajma|1 cup|210|13|v|onion
Chole|1 cup|240|12|v|onion
Paneer|100 g|290|18|v|dairy
Paneer bhurji|1 cup|320|20|v|dairy,onion
Curd|1 cup|120|7|v|dairy
Milk|1 glass|150|8|v|dairy
Soya chunks|50 g dry|170|26|v|soy
Tofu|100 g|140|15|v|soy
Moong sprouts|1 cup|100|8|v|
Roasted chana|50 g|180|10|v|
Peanuts|30 g|170|8|v|nuts
Banana|1|105|1|v|
Poha|1 plate|270|6|v|nuts,onion
Upma|1 plate|250|6|v|gluten,onion
Oats with milk|1 bowl|300|13|v|gluten,dairy
Moong chilla|2|220|13|v|
Idli|2|120|4|v|
Sambar|1 cup|130|6|v|onion
Plain dosa|1|170|4|v|
Aloo paratha|1|290|6|v|gluten,root
Mixed sabzi|1 cup|120|3|v|onion
Lauki sabzi|1 cup|90|2|v|
Khichdi|1 plate|320|12|v|
Whey|1 scoop|120|24|v|dairy
Chai with sugar|1 cup|70|2|v|dairy
Samosa|1|260|4|v|gluten,root
Boiled egg|1|75|6|e|egg
Egg bhurji|3 eggs|280|19|e|egg,onion
Chicken breast|100 g cooked|165|31|n|
Chicken curry|1 cup|280|25|n|onion
Tandoori chicken|2 pieces|260|30|n|dairy
Fish curry|1 cup|240|24|n|onion
Chicken biryani|1 plate|500|25|n|onion`.split('\n').map(l=>{const[n,q,k,p,d,t]=l.split('|');return{n,q,k:+k,p:+p,d,t:t?t.split(','):[]}});
/* Four meals per kind of eater. Portions grow or shrink to fit the person. */
const MEALS={
home:{Veg:[['Breakfast',['Moong chilla','Curd','Banana']],['Lunch',['Roti','Roti','Dal','Mixed sabzi','Curd']],['Before training',['Roasted chana','Banana']],['Dinner',['Rice','Paneer','Lauki sabzi']]],
Jain:[['Breakfast',['Moong chilla','Milk']],['Lunch',['Roti','Roti','Moong sprouts','Lauki sabzi','Curd']],['Before training',['Roasted chana','Banana']],['Dinner (before sunset)',['Khichdi','Paneer']]],
Egg:[['Breakfast',['Boiled egg','Boiled egg','Oats with milk']],['Lunch',['Roti','Roti','Dal','Mixed sabzi','Curd']],['Before training',['Banana','Peanuts']],['Dinner',['Roti','Roti','Egg bhurji','Lauki sabzi']]],
'Non-veg':[['Breakfast',['Boiled egg','Boiled egg','Oats with milk']],['Lunch',['Rice','Chicken curry','Curd']],['Before training',['Banana','Roasted chana']],['Dinner',['Roti','Roti','Chicken breast','Mixed sabzi']]]},
mess:{Veg:[['Breakfast at the mess',['Poha','Milk']],['Lunch at the mess',['Roti','Roti','Dal','Mixed sabzi','Curd']],['In your room',['Roasted chana','Banana']],['Dinner at the mess',['Rice','Rajma','Curd']]],
Jain:[['Breakfast at the mess',['Idli','Milk']],['Lunch at the mess',['Roti','Roti','Lauki sabzi','Curd']],['In your room',['Roasted chana','Moong sprouts']],['Dinner (before sunset)',['Khichdi','Curd']]],
Egg:[['Breakfast at the mess',['Boiled egg','Boiled egg','Poha']],['Lunch at the mess',['Roti','Roti','Dal','Curd']],['In your room',['Roasted chana','Banana']],['Dinner at the mess',['Rice','Egg bhurji','Dal']]],
'Non-veg':[['Breakfast at the mess',['Boiled egg','Boiled egg','Poha']],['Lunch at the mess',['Roti','Roti','Dal','Curd']],['In your room',['Roasted chana','Banana']],['Dinner at the mess',['Rice','Chicken curry','Dal']]]}};
/* Suggestions only. People can type any city or town. */
const CITIES='Agra,Ahmedabad,Aligarh,Amravati,Amritsar,Aurangabad,Bareilly,Bathinda,Belagavi,Bengaluru,Bhopal,Bhubaneswar,Bikaner,Chandigarh,Chennai,Coimbatore,Cuttack,Dehradun,Delhi,Dhanbad,Durgapur,Faridabad,Ghaziabad,Goa,Gorakhpur,Guntur,Gurugram,Guwahati,Gwalior,Hisar,Hubballi,Hyderabad,Imphal,Indore,Jabalpur,Jaipur,Jalandhar,Jammu,Jamshedpur,Jhansi,Jodhpur,Kanpur,Karnal,Kochi,Kolhapur,Kolkata,Kota,Kozhikode,Lucknow,Ludhiana,Madurai,Mangaluru,Meerut,Mohali,Mumbai,Mysuru,Nagpur,Nashik,Navi Mumbai,Noida,Panchkula,Panipat,Patiala,Patna,Phagwara,Prayagraj,Puducherry,Pune,Raipur,Rajkot,Ranchi,Rohtak,Salem,Shillong,Shimla,Siliguri,Srinagar,Surat,Thane,Thiruvananthapuram,Thrissur,Tiruchirappalli,Tirupati,Udaipur,Vadodara,Varanasi,Vijayawada,Visakhapatnam,Warangal'.split(',');

/*SAMPLE*/
const SC=['Bengaluru','Chandigarh','Chennai','Delhi','Hyderabad','Jaipur','Jalandhar','Kochi','Kolkata','Ludhiana','Mumbai','Phagwara','Pune'];
/* ------- Sample content. Loaded only in the preview. The live site starts empty. ------- */
const SAMPLE=(()=>{
const G=(id,name,area,city,fee,join,day,open,checked,has,busy,revs)=>({id,name,area,city,fee,join,day,open,checked,has:has.split(' '),busy,revs});
// reviews: [who, checked in?, ratings, best, worst, paid, when]
const GYMS=[
G('g1','Two Platforms','Indiranagar','Bengaluru',2200,2000,200,'5:30 am to 11 pm',12,'day trainer ac rack plat',[70,45,20,35,90,60],[
['Sneha R.',1,[5,4,3,4,4,5],'A trainer walked me through my first deadlift and didn’t rush.','Two racks for the whole evening crowd.','₹2,200 a month and ₹2,000 to join','2 weeks ago'],
['Vikram',1,[5,4,2,4,4,4],'Proper bars and calibrated plates.','Past 7 pm you wait fifteen minutes for a platform.','₹2,200 a month, joining fee waived in June','1 month ago'],
['Anonymous',0,[4,4,3,3,3,4],'Good music, clean floor.','Lockers are tiny.','₹2,200 a month','2 months ago']]),
G('g2','The Quiet Floor','Koramangala','Bengaluru',1800,0,150,'6 am to 10 pm',34,'women day ac park',[50,40,25,30,65,35],[
['Aditi',1,[3,5,4,3,5,5],'Women’s hours are kept, 10 to 12 every morning.','Dumbbells stop at 30 kg.','₹1,800, nothing to join','1 week ago'],
['Farhan',1,[3,5,4,3,4,4],'You can hear yourself think.','No platform, so no heavy pulls.','₹1,800','1 month ago'],
['Meera',1,[4,5,4,4,5,5],'Staff noticed I was new and helped without selling anything.','Closed on public holidays.','₹1,800','3 months ago']]),
G('g3','Late Shift Gym','Whitefield','Bengaluru',2600,3000,0,'6 am to midnight',118,'trainer ac park rack',[60,35,20,30,80,85],[
['Nikhil',1,[4,4,3,3,2,3],'Open when I finish work.','The website price and the desk price were different.','₹2,900 a month after “service charges”','3 weeks ago'],
['Priya S.',1,[4,4,2,3,2,3],'Plenty of machines.','They push personal training every visit.','₹2,600 and ₹3,000 to join','2 months ago'],
['Rahul',1,[4,3,2,3,3,3],'Parking is easy.','Full until 11 pm.','₹2,600','4 months ago']]),
G('g4','Metro Basement','Laxmi Nagar','Delhi',1200,1000,100,'5 am to 11 pm',8,'day rack trainer',[75,40,20,40,95,65],[
['Kabir',1,[4,3,2,4,5,4],'Two minutes from the station and the fee is honest.','Low ceiling, so no overhead press standing.','₹1,200 and ₹1,000 to join','5 days ago'],
['Zoya',1,[4,3,2,4,5,4],'Staff waited with me when my cab was late.','Needs better fans in May.','₹1,200','1 month ago'],
['Harsh',1,[3,3,2,3,5,4],'Cheapest rack near my coaching class.','Evenings are packed with students.','₹1,000 with a college ID','2 months ago']]),
G('g5','Park Side Fitness','Rohini','Delhi',1500,1500,150,'5:30 am to 10 pm',41,'women day park ac',[80,50,25,30,70,30],[
['Ritu',1,[3,4,4,4,4,5],'Older members and beginners are welcome.','Only one cable machine.','₹1,500 and ₹1,500 to join','2 weeks ago'],
['Dev',1,[3,4,4,3,4,4],'Morning group is friendly.','Not much for heavy lifting.','₹1,500','2 months ago'],
['Anonymous',1,[3,5,4,4,4,5],'Very clean washrooms.','Joining fee isn’t on the board outside.','₹1,500 and ₹1,500 to join','3 months ago']]),
G('g6','South Block Strength','Saket','Delhi',3500,5000,400,'5 am to 11 pm',20,'day trainer ac park rack plat women',[70,40,30,40,75,50],[
['Ishaan',1,[5,5,4,5,3,4],'Every machine works. Every single one.','You pay for it.','₹3,500 and ₹5,000 to join','1 week ago'],
['Tara',1,[5,5,4,5,3,5],'Coaches check your form without being asked.','Joining fee is steep for a short stay.','₹3,500 and ₹4,000 after asking','1 month ago'],
['Om',1,[5,5,4,4,2,4],'Space to train at 6 pm.','No student price.','₹3,500','2 months ago']]),
G('g7','Early Train Gym','Andheri East','Mumbai',2400,2500,250,'5 am to 11:30 pm',15,'day ac rack trainer',[90,50,30,40,95,75],[
['Omkar',1,[4,4,3,4,4,4],'45-minute rack slots, so everyone gets a turn.','You need to book the slot by noon.','₹2,400 and ₹2,500 to join','4 days ago'],
['Rhea',1,[4,4,3,4,3,4],'Trainers know your name.','Smallest changing room in Mumbai.','₹2,400','1 month ago'],
['Sameer',1,[4,4,2,3,4,3],'By the station gate.','Loud at 8 am.','₹2,200 on a six-month plan','2 months ago']]),
G('g8','Third Floor Barbell','Dadar','Mumbai',1600,500,120,'6 am to 10:30 pm',62,'day rack plat',[65,35,15,30,85,50],[
['Neha',1,[4,3,3,4,5,4],'Someone always offers to spot you.','Third floor, no lift.','₹1,600 and ₹500 to join','2 weeks ago'],
['Aakash',0,[4,3,3,3,4,3],'Old iron plates, real platform.','No air conditioning.','₹1,600','2 months ago']]),
G('g9','Hill Road Strength','Kothrud','Pune',1500,1000,150,'5:30 am to 10:30 pm',9,'day park rack plat trainer',[70,40,20,35,80,45],[
['Aditya',1,[5,4,4,4,5,4],'Racks free most mornings.','Gets dusty in summer.','₹1,500 and ₹1,000 to join','1 week ago'],
['Fatima',1,[5,4,4,4,4,5],'They have a proper beginner hour on Saturdays.','No women’s hours yet.','₹1,500','1 month ago'],
['Jay',1,[4,4,4,4,5,4],'Price on the wall is the price you pay.','Parking fills by 6 pm.','₹1,500 and ₹1,000 to join','2 months ago']]),
G('g10','Hostel Gate Gym','Law Gate','Phagwara',800,0,50,'5 am to 11 pm',5,'day rack',[40,30,25,50,98,85],[
['Ananya',1,[3,3,2,3,5,4],'Joined in ten minutes with a college ID.','Go at noon. 7 pm is chaos.','₹800','6 days ago'],
['Veer',1,[3,2,1,3,5,3],'₹800. That’s the review.','One rack for the whole hostel.','₹800','1 month ago'],
['Lobsang',1,[3,3,2,3,5,4],'Empty during exams.','Benches need new padding.','₹800','2 months ago']]),
G('g11','Tram Stop Gym','Gariahat','Kolkata',900,300,60,'6 am to 10 pm',27,'women day trainer',[60,35,15,30,80,40],[
['Mitali',1,[3,4,4,4,5,5],'The trainer fixed my squat for free.','No air conditioning.','₹900 and ₹300 to join','2 weeks ago'],
['Ritwik',1,[3,3,4,4,5,4],'High ceiling, good fans.','Machines are old but maintained.','₹900','1 month ago'],
['Sohini',1,[3,4,4,4,5,5],'Afternoon women’s batch is calm.','Cash only.','₹900','3 months ago']]),
G('g12','Backwater Barbell','Kakkanad','Kochi',1400,800,100,'5:30 am to 10 pm',96,'day ac park rack',[75,40,20,30,75,35],[
['Anu',1,[4,4,4,4,4,4],'Quiet between 10 and 4.','Fee went up in September.','₹1,400','3 weeks ago'],
['Jithin',1,[4,4,4,3,4,4],'Good racks for the price.','Only two squat racks.','₹1,300 last year','5 months ago'],
['Sara',1,[4,5,4,4,4,5],'I felt fine walking in alone on day one.','No day lockers.','₹1,400 and ₹800 to join','2 months ago']])];
const NEWS=[
{id:'rest',k:'Research',t:'Resting three minutes beat resting one',s:'Trained men who rested longer between sets gained more strength.',b:['In a 2016 study, 21 young men who already lifted did the same workouts for eight weeks. One group rested one minute between sets. The other rested three.','The three-minute group gained more on the squat and the bench press, and more muscle on the front of the thigh. It was a small study of young men only, so treat it as a strong hint.'],m:'Rest about three minutes before your next heavy squat or bench set. Save short rests for small exercises when you’re low on time.',src:['Schoenfeld and colleagues, 2016','https://pubmed.ncbi.nlm.nih.gov/26605807/']},
{id:'protein',k:'Nutrition',t:'How much protein a lifter needs in a day',s:'A sports nutrition society puts it at 1.4 to 2.0 g per kg of body weight for most people who train.',b:['The International Society of Sports Nutrition reviewed the evidence in 2017. It says 1.4 to 2.0 grams of protein per kilogram of body weight a day is enough for most people who exercise.','For a 70 kg person, that is 98 to 140 grams. The society also suggests 20 to 40 grams in one sitting.'],m:'Work out your own number, then count one ordinary day of eating before you buy a supplement. If you have kidney disease or another condition, ask your doctor first.',src:['Jäger and colleagues, 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153']},
{id:'sets',k:'Research',t:'More weekly sets went with more muscle growth',s:'A review of 15 studies found a small gain for each extra weekly set.',b:['Researchers combined 15 studies on how many sets people did for a muscle each week. Each extra set went with slightly more growth, about 0.37 percentage points.','The studies couldn’t say exactly where the benefit stops. When the sets were sorted into low, medium and high groups, the difference was only a trend.'],m:'If a muscle has stalled, add two or three weekly sets for it and hold that for a month. Adding ten at once mostly adds soreness.',src:['Schoenfeld and colleagues, 2017','https://pubmed.ncbi.nlm.nih.gov/27433992/']}];const LL={g1:[12.978,77.641],g2:[12.935,77.624],g3:[12.97,77.75],g4:[28.63,77.277],g5:[28.716,77.117],g6:[28.524,77.213],g7:[19.115,72.872],g8:[19.018,72.843],g9:[18.507,73.807],g10:[31.253,75.704],g11:[22.517,88.366],g12:[10.016,76.342]};
const H={g3:[6,24],g4:[5,23],g6:[5,23],g10:[5,23],g2:[6,22],g11:[6,22],g5:[5.5,22],g12:[5.5,22],g7:[5,23.5],g8:[6,22.5],g9:[5.5,22.5],g1:[5.5,23]};
const U=`aarav|Aarav|Bengaluru|g1|Men|mid
sneha|Sneha R.|Bengaluru|g1|Women|new
vikram|Vikram|Bengaluru|g1|Men|old|coach
aditi|Aditi|Bengaluru|g2|Women|mid
farhan|Farhan|Bengaluru|g2|Men|mid
fatima|Fatima|Pune|g9|Women|new
lobsang|Lobsang|Phagwara|g10|Men|new
mitali|Mitali|Kolkata|g11|Women|mid
tara|Tara|Delhi|g6|Women|old|coach
kabir|Kabir|Delhi|g4|Men|mid
neha|Neha|Mumbai|g8|Women|old
arjun|Arjun|Mumbai|g7|Men|old|coach
anu|Anu|Kochi|g12|Women|new
owner|Two Platforms desk|Bengaluru|g1||mid|owner
brand|Sample Lifting Co.|Mumbai|||mid|brand
team|Site team|Bengaluru|||old|admin`.split('\n').map(l=>{const[id,name,city,gym,sex,exp,role]=l.split('|');return{id,name,city,gym,sex:sex||'',exp,roles:role?[role]:[],email:id+'@example.com',show:{lifts:true,workouts:true,weight:false},unit:'kg',motivate:true,blocked:[],sample:1,adult:1}});
const h=n=>n*36e5,d=n=>n*864e5;
const POSTS=[
['aarav','Personal record','Bench finally moved. 72.5 kg for 5 after a month stuck at 70. Five sets of five did it.',h(2),24,'bench'],
['lobsang','Question','Mess food only. How are you all getting enough protein without buying powder?',h(5),31,'','Food','Dal, rice and two rotis most days. I can keep eggs in my room but not cook.'],
['vikram','Tip','If your deadlift stalls off the floor, pull the slack out before you push. You should hear the bar click against the plates.',h(9),52,'deadlift'],
['fatima','Personal record','First 60 kg squat today. The Saturday beginner hour got me here.',h(20),47,'squat'],
['neha','Workout','Paused squats, 5 by 3 at 80. Slow on purpose.',h(26),18,''],
['mitali','Form check','Is this deep enough? 40 kg, filmed from the side.',h(31),9,'form'],
['owner','Gym news','A third rack arrives on Monday. Evening queues should be shorter from then.',h(40),18,''],
['kabir','Question','Anyone near Laxmi Nagar training at 6 am? I need someone to push me out of bed.',h(52),12,'','Gym life',''],
['tara','Tip','Beginners: stop your sets with two good reps left for the first month. Learning comes first.',h(70),66,''],
['anu','Workout','Three weeks in. I walked straight to the free weights today without looking around first.',h(80),88,''],
['aarav','Question','Knee aches the day after squats, but not during. Should I stop squatting?',h(12),19,'','Aches and injuries','No swelling. It started when I went past 90 kg. I squat twice a week in running shoes.'],
['anu','Question','How do you ask someone if you can share a rack?',h(15),41,'','Starting out','I waited twenty minutes yesterday because I didn’t want to bother anyone.'],
['sneha','Question','Lower back rounds at the bottom of my deadlift. What fixed yours?',h(30),27,'','Form','It only happens above 80 kg.'],
['mitali','Question','Is a belt worth it if I squat 40 kg?',h(46),8,'','Gear','']];
const COM=[[0,'vikram','Good call on the volume. Hold it there for three weeks.'],[0,'sneha','I saw the last rep. Clean.'],[1,'tara','Curd at every meal, 50 g roasted chana, and ask the mess for extra dal. That gets you most of the way.'],[1,'aarav','Boiled eggs from the stall outside, if you eat them.'],[3,'neha','That’s a big one. Well done.'],[5,'arjun','Depth is good. Let your knees travel a little more and it will feel easier.'],[7,'lobsang','Wrong city, but you’ve got this.'],[9,'fatima','That was me in October.'],[10,'arjun','Drop to 70 kg for two weeks, slow the way down, and wear flat shoes. If it still aches after that, see a physio.',22],[10,'neha','Mine was the running shoes. The soft sole let my knees cave in.',14],[11,'tara','Say “Can I work in?” and swap between sets. Nearly everyone says yes.',38],[11,'kabir','Offer to change the plates. Works every time.',17],[12,'vikram','Pull the bar tight into your legs before it moves, then push the floor away. Stay at 70 kg until every rep looks the same.',25]];
const BEST={p10:'c8',p11:'c10'};
const LIFT=[['tara','Squat',110,1,63,1],['aditi','Squat',95,1,56,1],['neha','Squat',92.5,2,68,1],['fatima','Squat',60,1,62,0],['mitali','Squat',55,3,58,0],['sneha','Squat',50,3,60,0],['tara','Bench press',62.5,1,63,1],['neha','Bench press',60,1,68,1],['aditi','Bench press',52.5,1,56,1],['mitali','Bench press',37.5,2,58,0],['tara','Deadlift',140,1,63,1],['neha','Deadlift',127.5,1,68,1],['aditi','Deadlift',115,1,56,1],['anu','Deadlift',60,3,64,0],['tara','Pull-up',10,5,63,1],['aditi','Pull-up',0,9,56,1],['neha','Pull-up',0,8,68,1],
['arjun','Squat',205,1,92,1],['vikram','Squat',190,1,83,1],['kabir','Squat',150,1,78,1],['aarav','Squat',102.5,3,73,0],['farhan','Squat',95,5,76,0],['arjun','Bench press',145,1,92,1],['vikram','Bench press',130,1,83,1],['kabir','Bench press',105,1,78,1],['aarav','Bench press',72.5,5,73,0],['arjun','Deadlift',245,1,92,1],['vikram','Deadlift',230,1,83,1],['kabir','Deadlift',180,1,78,1],['aarav','Deadlift',115,5,73,0],['vikram','Pull-up',40,3,83,1],['arjun','Pull-up',35,3,92,1],['kabir','Pull-up',20,5,78,1],['aarav','Pull-up',0,11,73,0]];
const COACH=[['vikram','I help beginners learn the big three without getting hurt.','English, Hindi, Kannada',2500,400],['tara','Strength coaching for women, from the first session to the first meet.','English, Hindi, Punjabi',3000,500],['arjun','Powerlifting programmes for people with desk jobs.','English, Hindi, Marathi',3500,600]];
const CREV=[['vikram','sneha',5,'Explains the reason for every change. Replies the same evening.'],['vikram','aarav',5,'Fixed my bench in one video.'],['vikram','farhan',4,'Good plans. Check-ins could be more regular.'],['tara','neha',5,'She adjusts around my shifts.'],['tara','fatima',5,'I was scared of the rack. I’m not now.'],['tara','mitali',4,'Strict about form, and right to be.'],['arjun','kabir',4,'Numbers go up. Sessions run long.']];
const PART=[['sneha','Evening','Learning to squat. Happy to share a rack.',1],['aarav','Evening','Upper and lower split. I need a spot on bench days.',0],['farhan','Morning','Steady training before work, three days a week.',0],['kabir','Early morning','6 am, strength work. I need someone reliable.',0],['fatima','Morning','Beginner strength. Saturdays especially.',1],['lobsang','Evening','First year of training, hostel gym.',0],['neha','Evening','Heavy lower days, Tuesday and Friday.',0],['mitali','Afternoon','Form practice and pull-ups.',1],['anu','Morning','Full body, still learning names of things.',1]];
const PROD=[['belt','Lifting belt, 10 mm','Leather belt with a single prong and one width all round.',2499,['S','M','L','XL'],'Belts and support'],['shoes','Flat lifting shoes','Thin, hard sole for squats and deadlifts.',3299,['6','7','8','9','10','11'],'Shoes'],['bells','Rubber hex dumbbell pair, 5 kg','Flat sides, so they stay where you put them down.',1299,[],'Home gym'],['shaker','Shaker, 700 ml','Screw lid and a flip cap. Marked every 50 ml.',399,[],'Bottles and shakers'],['straps','Wrist wraps, pair','Support for heavy pressing days.',449,[],'Belts and support'],['band','Resistance band set','Loop bands in four strengths for warm-ups and assisted pull-ups.',899,[],'Home gym']];
const PREV=[['belt','aarav',5,'Stiff for two weeks, then perfect.'],['belt','neha',4,'Size up. The M runs small.'],['belt','arjun',5,'Prong is solid at heavy weights.'],['shaker','fatima',4,'Lid is tight. No leaks yet.'],['straps','kabir',5,'Do the job for the price.']];
const PLACE=[['Steel Plate Kitchen','Bengaluru','Veg','Paneer bhurji, 3 roti and dal',190,'Ask for less oil and extra paneer.',830,39,[31,12,33,34],36],['Corner Grill','Delhi','Non-veg','Tandoori chicken, 2 roti and salad',240,'Ask for the leg pieces without butter.',500,37,[22,4,25,21],26],['Morning Egg Cart','Pune','Egg','4-egg bhurji with 2 pav',110,'Swap pav for roti if they have it.',640,31,[18,13,17,20],21],['Millet Room','Bengaluru','Veg','Soya and vegetable millet bowl',220,'Ask for double soya.',420,24,[6,1,9,7],14],['Station Fish Curry','Kochi','Non-veg','Fish curry, rice and thoran',180,'Ask for half rice, extra fish.',560,33,[15,3,17,17],18],['Butter Lane','Delhi','Veg','Dal makhani and 2 butter naan',260,'Share it, or save it for a day off.',980,24,[20,19,5,12],22]];
return{NEWS,async fill(S,now){
 const put=(c,o,k)=>S.put(c,o.id,o,k);const T=now;
 for(const u of U){u.joined=T-d(200);u.about={aarav:'Desk job, four days a week, chasing a 100 kg bench.',tara:'Coach. Saturday beginner hour, always free.',vikram:'Coach at Two Platforms.'}[u.id]||'';u.handle={owner:'two_platforms',brand:'sample_lifting',team:'site_team'}[u.id]||u.id;await S.put('handles',u.handle,{h:u.handle,uid:u.id},u.id);await put('users',u,u.gym);await S.put('emails',u.email,{uid:u.id})}
 for(const g of GYMS){const{revs,open,checked,...x}=g;await put('gyms',{...x,open:H[g.id][0],close:H[g.id][1],lat:LL[g.id][0],lng:LL[g.id][1],checked:T-d(checked),status:'on',owner:g.id=='g1'?'owner':'',sample:1});
  let i=0;for(const r of revs){i++;const w=/(\d+|a) (day|week|month)/.exec(r[6])||[0,1,'week'],ago=(+w[1]||1)*({day:1,week:7,month:30})[w[2]];const uid='r_'+g.id+i;await put('users',{id:uid,name:r[0],city:g.city,gym:'',roles:[],sex:'',exp:'mid',show:{},blocked:[],sample:1,email:uid+'@example.com'});await put('reviews',{id:g.id+'_'+uid,rid:'v_'+g.id+i,gym:g.id,uid,here:r[1],r:r[2],best:r[3],worst:r[4],paid:r[5],anon:r[0]=='Anonymous',t:T-d(ago),reply:g.id=='g1'&&i==2?'Fair point. A third rack arrives on Monday.':''},g.id)}}
 for(let i=0;i<POSTS.length;i++){const[p,type,text,ago,base,img,topic,body]=POSTS[i],u=U.find(u=>u.id==p);await put('posts',{id:'p'+i,by:p,gym:u.gym,city:u.city,type,text,t:T-ago,base,img,photo:'',video:'',...(topic?{topic,body,best:BEST['p'+i]||''}:{})})}
 for(let i=0;i<COM.length;i++)await put('comments',{id:'c'+i,by:COM[i][1],text:COM[i][2],base:COM[i][3]||0,t:T-h(1)+i*1000},'p'+COM[i][0]);
 for(let i=0;i<LIFT.length;i++){const[u,l,kg,reps,bw,ok]=LIFT[i],x=U.find(x=>x.id==u);await put('lifts',{id:'l'+i,uid:u,lift:l,kg,reps,bw,video:'',sex:x.sex,exp:x.exp,gym:x.gym,city:x.city,status:ok?'checked':'new',t:T-d(10+i)},l)}
 /* nine weeks of training for the sample member, fewer for others */
 const wave=(b,e,w)=>Math.round((b+(e-b)*Math.min(1,w/6.5))/2.5)*2.5;const L={'Bench press':[60,72.5,6],'Barbell row':[50,60,8],'Lateral raise':[8,10,12],'Triceps pushdown':[25,32.5,12],Squat:[80,97.5,5],'Romanian deadlift':[60,75,8],'Calf raise':[60,80,12],Plank:[0,0,45],'Overhead press':[35,42.5,6],'Lat pulldown':[45,55,10],'Dumbbell press':[20,25,10],Curl:[10,14,10],Deadlift:[100,120,5],'Split squat':[14,20,10],'Leg curl':[30,40,12]};
 let n=0;for(let w=0;w<9;w++)for(let k=0;k<4;k++){n++;if([7,18,30].includes(n))continue;const[name,ex]=SPLIT[4][k],t=T-d((8-w)*7+[6,5,3,2][k])-h(3);await put('workouts',{id:'aarav_w'+n,uid:'aarav',name,note:'',t,sets:ex.flatMap(e=>[0,1,2].map(()=>({n:e,part:EX.find(x=>x.n==e).part,kg:wave(L[e][0],L[e][1],w),r:L[e][2],warm:false})))},'aarav')}
 for(let w=0;w<9;w++)await put('weights',{id:'aarav_'+w,kg:+(74.6-w*.24+(w%2)*.15).toFixed(1),t:T-d((8-w)*7+1)},'aarav');/* a week of eating: eight foods a day, weighed against the goal, and today so far */
 const FD=[[0,'Poha',1,'bowl',250,330,7,55,9],[0,'Boiled egg',3,'egg',50,78,6.3,.6,5.3],[1,'Rajma',1,'bowl',200,230,12,34,5],[1,'Rice',1,'bowl',150,195,4,42,.4],[1,'Curd',1,'bowl',150,92,5.3,7,4.7],[2,'Whey protein powder',1,'scoop',30,120,24,3,1.5],[2,'Banana',1,'banana',120,107,1.3,27,.4],[3,'Roti',3,'roti',40,102,4,21.6,.8],[3,'Paneer bhurji',1,'bowl',180,390,23,10,29]];
 for(let w=6;w>=0;w--){const t=T-d(w),k=new Date(t+198e5).toISOString().slice(0,10),L=FD.filter((_,i)=>w?(i+w)%7:i<7).map(([m,n,q,u,g,kcal,p,c,f],i)=>({id:'fd'+w+i,n,q:w&&n=='Roti'?2+w%3:q,u,g,kcal,p,c,f,m,t}));await S.put('food','aarav_'+k,{id:'aarav_'+k,d:k,i:L,w:w?7+w%3:5},'aarav')}
 await S.put('plans','aarav',{goal:'muscle',exp:'mid',days:4,eq:'gym',mins:60,w:74.6,tw:70,wk:20,t:T-d(62)});
 for(const[u,c]of[['sneha',11],['tara',19],['kabir',16],['vikram',18],['neha',15],['fatima',12],['lobsang',9],['aditi',14]])for(let i=0;i<c;i++)await put('workouts',{id:u+'_w'+i,uid:u,name:'Workout',note:'',t:T-d(i*1.5+.3),sets:[{n:'Squat',part:'Legs',kg:50,r:8},{n:'Push-up',part:'Chest',kg:0,r:12},{n:'Pull-up',part:'Back',kg:0,r:6}]},u);
 await put('challenges',{id:'ch1',name:'100 pull-ups in a week',text:'Any grip, any sets. Assisted ones count too. Log them as you go.',kind:'reps',match:['Pull-up','Assisted pull-up'],goal:100,t:T-d(3),end:T+d(4)});await put('challenges',{id:'ch2',name:'Twelve days in January',text:'Train on twelve different days this month. Short sessions count.',kind:'days',match:[],goal:12,t:T-d(20),end:T+d(12)});
 for(const u of['aarav','tara','kabir','neha','fatima','lobsang'])for(const c of['ch1','ch2'])await put('joins',{id:c+'_'+u,uid:u,t:T-d(3)},c);
 for(const[u,head,langs,p,r]of COACH)await put('coaches',{id:u,cert:'Sample certificate',proof:'',head,langs,packs:[{n:'Monthly coaching',p},{n:'One form review',p:r}],status:'on',t:T-d(90)});for(const[c,u,v,text]of CREV)await put('coachrev',{id:c+'_'+u,uid:u,v,text,t:T-d(20)},c);
 await S.put('coaches','farhan',{id:'farhan',cert:'Personal trainer certificate (sample)',proof:'https://example.com/certificate',head:'Simple strength plans for people over 40.',langs:'English, Hindi, Tamil',packs:[{n:'Monthly coaching',p:1800},{n:'One form review',p:300}],status:'wait',t:T-d(1)});
 for(const[u,time,want,w]of PART)await put('partners',{id:u,time,want,women:!!w,t:T-d(4)});
 for(const u of['aarav','sneha'])await put('links',{id:'coach_'+[u,'vikram'].sort().join('~'),kind:'coach',from:u,to:'vikram',status:'on',msg:'',pack:'Monthly coaching',t:T-d(40)},u);await put('links',{id:'partner_'+['aarav','sneha'].sort().join('~'),kind:'partner',from:'sneha',to:'aarav',status:'on',msg:'Bench days?',t:T-d(8)},'sneha');await put('links',{id:'partner_'+['aarav','farhan'].sort().join('~'),kind:'partner',from:'farhan',to:'aarav',status:'wait',msg:'I’m near Indiranagar on weekdays. Want to train mornings?',t:T-h(9)},'farhan');
 for(const[i,f,t2,x]of[[1,'vikram','aarav','Hold 72.5 kg for three weeks. Add a set, not weight.'],[2,'aarav','vikram','Done. Should I drop the push-downs?'],[3,'vikram','aarav','Keep them. Send me Friday’s bench from the side.'],[4,'sneha','aarav','Tuesday 7 pm? I’ll grab the rack.']])await put('messages',{id:'m'+i,from:f,to:t2,text:x,t:T-h(30-i*5)},[f,t2].sort().join('~'));
 for(const[id,name,text,price,sizes,cat]of PROD)await put('products',{id,name,text,price,sizes,cat,seller:'Sample seller',img:id,sample:1});for(const[p,u,v,text]of PREV)await put('prodrev',{id:p+'_'+u,uid:u,v,text,t:T-d(15)},p);
 /* group programs: one well under way, one full, the rest filling up */
 const FN='Aman Ananya Arnav Asha Bhavna Chirag Deepak Devika Divya Ekta Gaurav Gurleen Harpreet Ishaan Ishita Jasleen Karan Kavya Kunal Lakshmi Manav Meera Mohit Naina Naveen Nikhil Nisha Om Pallavi Parth Pooja Pranav Preeti Rahul Rakesh Ramya Ritika Rohan Sahil Sakshi Samar Sanya Shreya Simran Suresh Swati Tanvi Tejas Uma Varun Vidya Yash Zoya'.split(' ');let gi=0;const mon=Gym.monday(T)-d(7);const joinG=async(gid,u)=>S.put('gmem',gid+'_'+u,{id:gid+'_'+u,gid,uid:u,t:T-d(20)},gid);
 for(const[pr,no,n,start,days,named]of[['fatloss',7,30,mon-d(14),3,['aarav','sneha','fatima','lobsang','mitali','kabir']],['fatloss',8,22,mon+d(7),0,[]],['sbd',3,30,mon-d(7),4,['neha','aditi']],['sbd',4,9,mon+d(7),0,[]],['muscle',5,17,mon+d(7),0,[]],['strong',2,3,0,0,[]],['first30',6,12,mon+d(7),0,['anu']],['back',1,4,0,0,[]]]){const gid=pr+'.'+no;await S.put('groups',gid,{id:gid,prog:pr,no,start,t:T-d(20)},pr);
  for(const u of named){await joinG(gid,u);const m=await S.get('users',u);await S.put('users',u,{...m,group:gid},m.gym)}
  for(let j=named.length;j<n;j++){const id='q'+gi,nm=FN[gi%FN.length]+(gi>=FN.length?' '+'BCDGKMNPRSTV'[gi%12]+'.':'');gi++;await S.put('users',id,{id,name:nm,city:SC[gi%SC.length],gym:'',roles:[],sex:'',exp:'mid',show:{lifts:false,workouts:false},blocked:[],sample:1,group:gid,email:id+'@example.com'},'');await joinG(gid,id);
   if(days)for(let w=0;start+d(w*7)<T;w++)for(let k=0;k<days;k++){const t=start+d(w*7+k*2)+h(7+(j*5+k)%12);if(t<T&&(j*7+w*3+k*5)%4&&!(id=='q3'&&w==1)&&!(j%6==0&&start+d(w*7+7)>T))await put('workouts',{id:id+'_'+w+k,uid:id,name:'Workout',note:'',t,sets:[{n:'Push-up',part:'Chest',kg:0,r:10}]},id)}}}
 for(const[i,by,x,ago]of[[1,'q1','Day A done before work. The hall was empty at 6.',5],[2,'q3','Missed all of last week with a cold. Starting again from this week, not from the beginning.',22],[3,'kabir','Same here in week one, Asha. Nobody’s counting what you missed.',20],[4,'sneha','Swapped rice for extra dal at dinner and I’m not hungry at 11 any more.',31],[5,'q7','Anyone in Delhi training Friday morning?',47]])await put('gposts',{id:'gp'+i,by,text:x,t:T-h(ago)},'fatloss.7');
 let i=0;for(const[name,city,diet,dish,price,ask,kcal,pr,base,basen]of PLACE)await put('places',{id:'f'+i++,name,city,diet,dish,price,ask,url:'',kcal,p:pr,base,basen,sample:1});
 let k=0;for(const x of NEWS)await put('news',{id:x.id,topic:x.k,title:x.t,sum:x.s,body:x.b,means:x.m,src:x.src,t:T-d(3+k++*4)});
 const ad=(id,place,head,text,img,status)=>put('ads',{id,by:'brand',brand:'Sample Lifting Co.',head,text,url:'https://example.com',img,photo:'',place,city:'',budget:15000,cpm:Gym.ADS[place].cpm,seen:status=='on'?4210:0,clicks:status=='on'?96:0,status,paid:status=='on',sample:1,t:T-d(6)});await ad('ad1','feed','A belt that lasts ten years','Single-prong leather, made in Jalandhar.','belt','on');await ad('ad2','gyms','Train at home on travel days','Rubber hex dumbbells, delivered in two days.','bells','on');await ad('ad3','shop','Flat shoes for heavy days','A thin, hard sole for squats and pulls.','shoes','wait');
 await put('gyms',{id:'gp1',name:'Canal Road Gym',area:'Model Town',city:'Ludhiana',fee:1100,join:500,day:80,open:5,close:22,has:['day','rack'],busy:[50,40,20,30,80,50],checked:T-d(1),status:'pending',by:'kabir',t:T-d(1),sample:1});
 await S.put('reports','post:p7:neha',{id:'post:p7:neha',kind:'post',target:'p7',by:'neha',why:'Looks like it belongs in partner finder',t:T-h(6),status:'open'},'post:p7');
 for(const[i2,x,href]of[[1,'Farhan wants to train with you','inbox'],[2,'Vikram replied to your post','post-p0']])await put('notes',{id:'n'+i2,to:'aarav',text:x,href,t:T-h(i2*3),read:0},'aarav');
}}})();
/*END SAMPLE*/
globalThis.CREDITS=[["Weight plate on a barbell (home). Photo: Stefan Vibes, Unsplash","https://unsplash.com/photos/weight-plate-on-gym-barbell-7E4LOsL15Po"],["Hand and chalk dust (home). Photo: Herbert Goetsch, Unsplash","https://unsplash.com/photos/time-lapse-photography-of-persons-hand-with-powder-jybQOCm2jXo"],["Battle ropes. Photo: Dollar Gill, Unsplash","https://images.unsplash.com/photo-1583500178689-665d1f77e67d"],["Dumbbell press. Photo: Gyan Shahane, Unsplash","https://images.unsplash.com/photo-1630065612476-294f637f0248"],["Woman squatting with a crowd behind her (community). Photo: Aiden Craver, Unsplash", "https://unsplash.com/photos/kDfaxlnl5SI"], ["Man squatting with a spotter (home). Photo: Aiden Craver, Unsplash", "https://unsplash.com/photos/we3UBK0UasI"], ["Pull-ups, black and white. Photo: Edgar Chaparro, Unsplash", "https://unsplash.com/photos/sHfo3WOgGTU"], ["Man lifting a barbell in the dark (train). Photo: Anastase Maragos, Unsplash", "https://unsplash.com/photos/9dzWZQWZMdE"], ["Gym with tall windows (gyms). Photo: Unsplash contributor, Unsplash", "https://images.unsplash.com/photo-1728486145245-d4cb0c9c3470"], ["Spotted bench press (partners). Photo: Michael DeMoya, Unsplash", "https://unsplash.com/photos/i2GS_MtW9hM"], ["Curry in a copper bowl (food). Photo: Kalyani Akella, Unsplash", "https://unsplash.com/photos/vgTntT8PmIM"], ["Dumbbell (shop). Photo: Paweł Bulwan, Unsplash", "https://unsplash.com/photos/JWK2H-2qz1Y"], ["Trainer with a client (coaches). Photo: Vitaly Gariev, Unsplash", "https://images.unsplash.com/photo-1758875569256-f37c438cac65"], ["Hands on dumbbells (first 90 days). Photo: Anastase Maragos, Unsplash", "https://unsplash.com/photos/FP7cfYPPUKM"], ["Man holding a deadlift (join). Photo: Shan A. Rajpoot, Unsplash", "https://images.unsplash.com/photo-1744551472900-d23f4997e1cd"], ["Bench press. Photo: Shoham Avisrur, Unsplash", "https://unsplash.com/photos/Dueawl5Q75s"], ["About to lift. Photo: Victor Freitas, Unsplash", "https://unsplash.com/photos/WvDYdXDzkhs"], ["Squat, side view. Photo: Unsplash contributor", "https://images.unsplash.com/photo-1770664612843-b44e26070024"], ["Overhead press. Photo: John Arano, Unsplash", "https://unsplash.com/photos/h4i9G-de7Po"], ["Dumbbell curl. Photo: Kobe Kian Clata, Unsplash", "https://unsplash.com/photos/l1P_rhZkAl4"], ["Barbell on the back. Photo: Sven Mieke, Unsplash", "https://images.unsplash.com/photo-1574680096145-d05b474e2155"], ["Gym interior 1. Photo: Brett Jordan, Unsplash", "https://images.unsplash.com/photo-1590487988256-9ed24133863e"], ["Gym interior 2. Photo: Mohamed Fareed, Unsplash", "https://images.unsplash.com/photo-1637430308606-86576d8fef3c"], ["Gym interior 3. Photo: Frederick Shaw, Unsplash", "https://images.unsplash.com/photo-1693214674477-1159bddf1598"], ["Gym interiors 4 and 5. Photo: Palak Pitroda, Unsplash", "https://images.unsplash.com/photo-1775993167276-743bbcde77e1"], ["Gym interior 6. Photo: Salman Sidheek, Unsplash", "https://images.unsplash.com/photo-1778828494354-9b717d36dc99"], ["Arm on a barbell. Photo: Tyler Raye, Unsplash", "https://images.unsplash.com/photo-1722925541142-5db2668ca492"], ["Man with a bar, from behind. Photo: Richard R., Unsplash", "https://unsplash.com/photos/-jdfUP2N7Os"], ["Man at a pull-up bar, from behind. Photo: Gordon Cowie, Unsplash", "https://unsplash.com/photos/pZqiQ6uvokA"], ["Outdoor pull-ups. Photo: Lawrence Crayton, Unsplash", "https://unsplash.com/photos/ICwuKvw9QJk"], ["Lifting belt. Photo: Alora Griffiths, Unsplash", "https://unsplash.com/photos/eJCPaYMZLLA"], ["Wrist wraps. Photo: Alora Griffiths, Unsplash", "https://unsplash.com/photos/XW47yQNE0TQ"], ["Shoes and barbell. Photo: Victor Freitas, Unsplash", "https://unsplash.com/photos/vqDAUejnwKw"], ["Hex dumbbells. Photo: VD Photography, Unsplash", "https://unsplash.com/photos/H-qxKCedhcc"], ["Shaker. Photo: Eastman Childs, Unsplash", "https://unsplash.com/photos/aVuX_kXlJGo"], ["Resistance bands. Photo: Delaney Van, Unsplash", "https://unsplash.com/photos/Mzu7qcmP5tk"], ["Walking through a gym (news). Photo: Omar Ramadan, Unsplash", "https://unsplash.com/photos/PRDlrTmgTYE"], ["Green paneer (news). Photo: Shakti Rajpurohit, Unsplash", "https://unsplash.com/photos/FvOGEAL2GPE"], ["Dumbbell rack (news). Photo: Samuel Girven, Unsplash", "https://unsplash.com/photos/VJ2s0c20qCo"]];
