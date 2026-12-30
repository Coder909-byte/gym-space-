/* The free courses. Every lesson is open to everyone, with no lock and no timer.
   Lesson: [title, text, one thing to do today, [question, [answers], number of the right one, why], question for the community, sources in know.js, [link text, page]] */
(function(root){
const C=[
{id:'first',name:'Your first two weeks in the gym',who:'For anyone who has just joined, or is about to.',img:'first',end:['Join the next group of 30','programs'],l:[
['Walk in with a plan',`Day one has one job: find out where things are. You’re not there to prove anything.
At the desk, ask four things. Which hours are quietest? Is there someone who can show you two machines? Where are the lockers and water? What’s the full monthly cost, with tax and joining fee?
Then walk around once. Find the dumbbells, the cable machine, the leg press and the place where people warm up.
Do ten minutes of easy walking and one or two machines at a light weight. Leave while you still feel good. That’s a full first day.
Nearly everybody felt out of place on their first visit. Most people around you are thinking about their own next set.`,'Pick three fixed days and one hour for the next two weeks. Put them in your phone’s calendar.',['What’s the job of day one?',['Lift as heavy as you can','Find out where things are and leave feeling good','Do every machine once'],1,'If day one feels fine, day two happens.'],'What did nobody tell you before your first day?',[],['Your first day, step by step','start']],
['Warm up in eight minutes',`A warm-up has two parts, and neither needs a video.
First, five minutes of easy movement: a brisk walk, a bike or a rower. You want to feel warm, not tired.
Then do lighter sets of the lift you’re about to do. If you’ll press 30 kg, do 10 reps with an empty bar, then 6 with 20 kg, then start.
Skip long stretches before lifting. Holding a stretch for more than a minute per muscle can take a few percent off your strength for that session. Short stretches are fine, and longer ones fit well afterwards.`,'Before your next session, do five minutes of walking and two light sets of the first exercise.',['Which warm-up fits a heavy leg press?',['Ten minutes of holding stretches','Easy cycling, then two lighter sets of leg press','Nothing, just start'],1,'Practising the same movement with less weight gets the right muscles ready.'],'What’s your warm-up, and how long does it take?',['stretch'],['Exercise guides','exercises']],
['Five machines that cover your body',`You don’t need fifteen exercises. Five cover nearly everything.
- Leg press: the front of your legs and your glutes.
- Chest press: chest, shoulders and the back of your arms.
- Lat pulldown: the wide muscles of your back, and your biceps.
- Seated row: the middle of your back.
- Leg curl: the back of your legs.
Do two sets of 10 to 12 on each, with a minute or two between sets. It takes about 40 minutes.
Machines are a good place to start, not a lesser one. Across 13 studies people built as much muscle on machines as with free weights. You can learn the barbell later, or never.`,'Do two sets on each of the five. Note the seat position and the weight.',['Do machines build less muscle than free weights?',['Yes, much less','No, about the same','Only for women'],1,'Strength goes to the lift you practise, but muscle grows on both.'],'Which machine confused you most, and what made it click?',['free'],['See how each one is done','exercises']],
['How heavy is right',`Use this test. At the end of a set, ask: how many more could I have done with the same form?
- Five or more: too light. Go up a little next time.
- Two or three: right.
- None, or your form fell apart: too heavy.
You don’t have to reach the point where you can’t move the weight. Studies that compared stopping short with going all the way found almost the same growth.
Every machine feels different, so 40 kg on one isn’t 40 kg on another. Compare yourself with your own last session, and nobody else.`,'On every set today, say to yourself how many reps you had left. Write it down.',['You finish 12 reps and could have done 6 more. What next?',['Stay on this weight for a month','Add a little weight next time','Do 30 reps'],1,'Two or three reps left is the target.'],'How do you decide when to go up in weight?',['fail','load'],['Log a workout','training']],
['Gym manners in two minutes',`Knowing the unwritten rules makes you feel at home faster than anything else.
- Put weights back where they came from.
- Wipe the bench or seat after you.
- Rest away from the machine if someone’s waiting, or let them do a set while you rest. That’s called working in. “Can I work in?” is a normal thing to ask.
- Don’t walk close past someone who’s mid-lift.
- Don’t film other people without asking.
- Need help? “Could you spot me for one set?” People like being asked.
You don’t need to accept training advice you didn’t ask for. “Thanks, I’m following a plan” ends it politely.`,'Ask one person one small question today, even if it’s just “Are you using this?”',['Someone is resting on the machine you need. What do you say?',['Nothing, and wait angrily','“Can I work in?”','“Are you done yet?”'],1,'It means you’ll take turns, and most people say yes.'],'What’s one gym rule you wish everybody knew?',[],['Community rules here','rules']],
['Write it down, then come back',`The most useful thing you can own in a gym is a record of last time. It tells you what to lift today, and it shows progress before the mirror does.
Write the exercise, the weight and the reps. Nothing more.
Next session, try for one more rep on one exercise. When all your sets reach 12, add the smallest weight and start again at 8 to 10.
In a study of 111 new members, those who came about four times a week for six weeks were the ones who kept it up. If four is too many, choose the number you can keep. Simple and pleasant beats perfect.
Miss a day? Start from this week. You don’t have to make up for anything.`,'Log one full session here: exercise, weight and reps.',['You did 3 sets of 12 last time. Today you…',['Change all your exercises','Add the smallest weight and aim for 8 to 10','Do the same forever'],1,'More reps first, then more weight. That’s the whole method.'],'Post your first logged session. What will you beat next week?',['habit'],['Log your session','training']]]},
{id:'gym',name:'Pick a gym without overpaying',who:'For anyone moving to a new city or choosing a first gym.',img:'gym2',end:['Compare gyms near you, then add the fee you pay','gyms'],l:[
['The true monthly cost',`The number on the poster is rarely what you pay. Add up everything you’ll hand over in the months you’ll stay, then divide by those months.
An example. A gym says ₹1,200 a month. There’s a ₹1,500 joining fee, a ₹200 locker each month, and you’ll stay six months. That’s 7,200 + 1,500 + 1,200 = ₹9,900, or ₹1,650 a month.
The gym next door charges ₹1,500 a month with nothing on top. It’s cheaper, though its poster looks dearer.
Ask whether tax is included. Ask what happens to the price after the first offer ends.`,'Work out the true monthly cost of one gym you’re thinking about.',['₹1,000 a month plus ₹1,200 to join, for four months. What’s the true monthly cost?',['₹1,000','₹1,300','₹2,200'],1,'4,000 + 1,200 = 5,200. Divided by four, that’s ₹1,300.'],'What do you really pay each month, with everything added?',[],['See true costs near you','gyms']],
['The joining fee is a question',`Joining fees often come down when you ask, above all at the end of a month or outside January.
Try these lines.
- “What’s the total for three months, with everything?”
- “I’d like to start today if you can drop the joining fee.”
- “Is there a student price? A price for mornings only?”
Then stop talking and wait. Being polite and ready to walk away is most of the skill.
A personal trainer is usually sold in the same chat. You can say, “Let me train for two weeks first.”
Get the final price, dates and what’s included in writing. A WhatsApp message will do.`,'Ask one gym for its total price for three months, in writing.',['What’s the best question to ask at the desk?',['“What’s your best price?”','“What’s the total for three months, with everything?”','“Is it good?”'],1,'It brings out the extras before you pay.'],'Did you get a fee dropped? What did you say?',[],['Read what members say about gyms','gyms']],
['What to check on a trial day',`Go at the hour you’ll train. A gym at 11 in the morning tells you nothing about 7 in the evening.
Take five minutes and look for these.
- Are there enough racks, benches and dumbbells for the number of people?
- Do the cables run smoothly? Are the bench pads whole?
- Are the toilets and changing rooms clean, and do they lock?
- Is there air? A fan that works counts.
- Does the staff help people, or only sell to them?
- Would you feel safe leaving at closing time?
Then train for half an hour. If you wait more than five minutes for everything, you’ll wait every day.`,'Book or ask for a trial at the exact hour you plan to train.',['When should you visit?',['When it’s empty, to look around','At the hour you’ll train','On Sunday'],1,'You want to see the queue you’ll be standing in.'],'What’s the one thing you check first in a new gym?',[],['Find my gym','finder']],
['Before you sign for a year',`A yearly plan looks cheap because many people stop coming. If you stop in month three, you’ve paid for twelve.
Start with one to three months. If you’re still coming, the yearly offer will be there.
Before any long plan, ask these and get the answers in writing.
- Can I pause it if I travel, move or get ill? For how long?
- Can I hand it to someone else?
- What do I get back if the gym closes or moves?
- Does it renew by itself?
- Are the hours, classes and trainer in this price fixed?
“The owner will manage it” isn’t an answer. If they won’t write it down, take the short plan.`,'Look at your contract, or ask for one, and find the line about pausing.',['Why is a yearly plan risky for a beginner?',['You pay up front for months you may not use','Gyms are closed in summer','Prices always fall'],0,'Prove the habit first, then buy the discount.'],'Have you lost money on a gym contract? What happened?',[],['Compare gyms','gyms']],
['Near beats fancy',`The best gym is the one you’ll go to on a wet Tuesday.
A good gym five minutes away usually beats a great one that takes forty. Count the trip both ways, at the hour you’ll travel, three times a week.
Put your choices side by side: minutes away, true monthly cost, how busy at your hour, and whether you liked it there.
If two are close, take the nearer one.
Once you’ve joined, do the next person a favour. Add what you pay and an honest review here. It takes a minute, and it’s how somebody new to your city avoids a bad year.`,'Add the fee you pay, or were told, to your gym’s page.',['Two gyms cost the same. One is 5 minutes away, one 35 but newer. Which?',['The newer one','The nearer one','Join both'],1,'An hour of travel per visit is what makes people stop.'],'What would you tell someone moving to your city about its gyms?',[],['Add your gym’s price','gyms']]]},
{id:'food',name:'Eat for your goal on Indian food',who:'For veg and non-veg eaters who want to know what to change.',img:'tile-eat',end:['Build your food plan','eat'],l:[
['Two numbers that matter',`You can ignore most food advice if you get two things about right: calories and protein.
Calories decide your weight. Eat a little less than you burn and you lose. Eat a little more and you gain. A rough guess for someone who trains a few days a week is body weight in kilos times 30 to 33.
Protein decides how much of the change is muscle. About 1.6 grams for each kilo of body weight a day covers most people. At 60 kg, that’s 96 grams.
If you carry a lot of extra weight, use your goal weight for the protein sum.
Both are starting points. Your scale over two weeks will tell you if the guess was right.
If you have kidney disease or diabetes, ask your doctor before changing how you eat.`,'Work out your two numbers. The Eat page does it for you.',['You weigh 70 kg. What’s a good protein target?',['About 40 g','About 110 g','About 300 g'],1,'70 × 1.6 is 112.'],'How much protein did you eat yesterday? Were you surprised?',['prot','issnp','diets'],['Get my numbers','eat']],
['Where the protein is',`Here’s roughly what one usual serving gives you.
- Soya chunks, 50 g dry: 26 g
- Chicken breast, 100 g cooked: 31 g
- Whey, one scoop: 24 g
- Paneer, 100 g: 18 g
- Rajma, one cup: 13 g
- Dal, one cup: 10 g
- Milk, one glass: 8 g
- Curd, one cup: 7 g
- One egg: about 6 g
Notice dal. It’s good food, but a cup is only about a tenth of what many people need. That’s why “I eat dal every day” often isn’t enough by itself.
Paneer also brings a lot of fat, about 290 calories in 100 g. Soya chunks give more protein for fewer calories and less money.`,'Add one item from this list to a meal that had none.',['Which gives the most protein for the fewest calories?',['Paneer','Soya chunks','Dal'],1,'26 g of protein for about 170 calories.'],'What’s your favourite way to make soya chunks taste good?',['prot'],['See foods and plans','eat']],
['Build one good plate',`You don’t need new food. Rearrange the plate you have.
- A quarter: protein. Chicken, fish, eggs, paneer, soya, or a thick dal with curd.
- A quarter: rice or roti.
- Half: sabzi, salad or fruit.
To lose fat, keep the protein, and take a little less rice, roti and oil. To gain, add another roti or half a cup of rice, and a glass of milk.
Oil is the quiet one. A tablespoon is about 120 calories, and a home curry can hold three. Measure it once and you’ll cook differently.
Rice at night isn’t a problem. The day’s total is what counts.`,'Take a photo of your next plate. Is a quarter of it protein?',['You want to lose fat. What do you change first?',['Stop eating rice for ever','Keep the protein, take a bit less oil, rice or roti','Skip dinner'],1,'Protein keeps muscle, and small cuts are easier to keep up.'],'Show us your plate. What would you change?',['diets'],['Log a meal','eat']],
['Hostel mess and eating out',`In a mess you can’t choose the menu, but you can choose the amounts.
Take double dal, take the curd, and go easy on the fried item. Then fix the protein gap from your room: roasted chana, peanuts, milk, boiled eggs if you eat them, or whey if you can afford it.
When you eat out, choose the protein first. Tandoori chicken, paneer tikka, egg bhurji, rajma or grilled fish. Roti in place of naan. Gravy on the side.
At a wedding, walk past everything once, choose, fill one plate and sit down.
One big meal doesn’t undo a week. Don’t starve the next day to pay for it. Eat your normal breakfast.`,'Buy one thing with protein that keeps in your room or bag for a week.',['You overate at a wedding. What now?',['Skip food tomorrow','Do two hours of cardio','Eat normally at the next meal'],2,'Starving after a feast usually ends in another feast.'],'What’s your best cheap protein in a hostel?',[],['Healthy places to eat','eat']],
['Read a label in ten seconds',`The front of a packet is an advert. Turn it over.
First, look at protein and calories per 100 g. A food is high in protein if it has at least 10 g of protein for every 100 calories. A “protein” biscuit with 8 g and 480 calories is a biscuit.
Second, look at the serving size. The number may be for half the packet.
Third, look at the first three ingredients. That’s most of what you’re eating.
With protein powder, be more careful. When researchers tested 34 powders sold in India, several held much less protein than the label said. Buy from the brand or its own listed seller, check the seal, and prefer brands that show an outside lab test.`,'Find one “healthy” packet at home and work out its protein per 100 calories.',['A bar has 20 g of protein and 200 calories. Is it high in protein?',['Yes, 10 g per 100 calories','No','You can’t tell'],0,'It meets the 10 for 100 rule.'],'Which “healthy” snack fooled you?',['whey'],['Ask about a product','advice']],
['Log for two weeks, not for life',`A food log is a torch, not a leash. Two weeks is enough to see where your calories and protein come from.
Be roughly right. A cup, a roti, a spoon of oil. A guess is better than a blank.
Look at the week, not the day. Then change one thing: more protein at breakfast, or less oil at dinner.
After that you can stop, and log for a few days when your weight stalls.
If logging makes you anxious, if you hide what you eat, or if you feel you must earn your food, close the log. That matters more than any target. Talk to someone you trust or a doctor. In India, Tele MANAS on 14416 is free, day and night.`,'Log one normal day, without changing anything.',['What’s the point of logging?',['To punish bad days','To see patterns, then change one thing','To do it for ever'],1,'Two weeks usually shows you what to fix.'],'What did your first week of logging teach you?',['ed','manas'],['Start my food log','eat']]]},
{id:'lifts',name:'Learn the main lifts',who:'For people who can use the machines and want more.',img:'squat',end:['Post one lift for a form check','advice'],l:[
['Squat',`A squat is sitting down and standing up with weight.
Start with a goblet squat: hold one dumbbell against your chest. It teaches balance by itself.
- Feet about shoulder width, toes slightly out.
- Take a breath and tighten your belly as if someone will poke it.
- Sit down between your hips. Knees go the same way as your toes, and may pass them.
- Go as low as your heels and lower back allow. Then push the floor away.
If your heels lift, put a small plate under them. When 12 clean reps with a heavy dumbbell feel easy, you’re ready for the bar.
Try 3 sets of 8 to 12.`,'Do 3 sets of 10 goblet squats and film the last one from the side.',['Your heels come up at the bottom. What helps?',['Lean further forward','A small plate under your heels, or a little less depth','More weight'],1,'Stiff ankles are common, and a small lift fixes the angle.'],'Post your squat from the side. What do you want people to look at?',['rom'],['Squat guide','exercise:Squat']],
['Hinge',`A hinge is bending at the hips with a steady back. You use it to pick up anything heavy.
Practise first without weight. Stand a foot from a wall, facing away, and push your hips back until they touch it. Knees soft, back long. That’s the move.
Then take two dumbbells for a Romanian deadlift.
- Slide them down the front of your legs as your hips go back.
- Stop when you feel a strong stretch behind your thighs, usually just below the knee.
- Stand up by pushing your hips forward.
You should feel it in the back of your legs, not your lower back. If your back rounds, stop higher or go lighter.
Try 3 sets of 8 to 12.`,'Do ten wall hinges, then 3 light sets of dumbbell Romanian deadlifts.',['Where should you feel a Romanian deadlift?',['Lower back','Back of the thighs and glutes','Knees'],1,'If it’s all in your back, the weight is too far from your legs or too heavy.'],'What cue made the hinge click for you?',['back'],['Romanian deadlift guide','exercise:Romanian deadlift']],
['Push',`Pushing means chest, shoulders and triceps: push-ups, bench press, overhead press.
The rules are the same for all of them.
- Pull your shoulder blades back and down before you start.
- Keep your wrists straight, over your elbows.
- Let your elbows sit about halfway between your ribs and straight out.
- Lower under control, then press.
Start with push-ups on a bench or a wall and lower the height as you get stronger. Then dumbbells, then the bar.
On a barbell bench, use a rack with safety pins or ask for a spot. If you’re alone without pins, leave the collars off so you can tip the plates.
Try 3 sets of 8 to 12.`,'Find the push-up height where you can do 8 to 10 clean reps. Do three sets.',['You’re benching alone in a rack. What do you do first?',['Put collars on tight','Set the pins just below your chest','Go for a max'],1,'If you miss a rep, the pins catch the bar.'],'What’s your push-up number today?',[],['Bench press guide','exercise:Bench press']],
['Pull',`For every push, do a pull. It builds your back and keeps your shoulders happy.
There are two kinds: pulling down (lat pulldown, pull-up) and pulling in (rows).
- Think of moving your elbows, not your hands.
- Start each rep by drawing your shoulder blades down or back.
- Pause for a moment at the end, then return slowly until you feel a stretch.
- Don’t swing. If you must, it’s too heavy.
Want your first pull-up? Three times a week, step up to the top and lower yourself for five seconds. Do 3 sets of 3 to 5, and row as well.
Try 3 sets of 8 to 12 of one pulldown and one row.`,'Do one pulldown and one row, with a one-second pause on every rep.',['You feel pulldowns only in your arms. What helps?',['More weight','Go lighter and pull with your elbows','Lean far back'],1,'Lighter and slower lets your back do its share.'],'How long did your first pull-up take?',[],['Lat pulldown guide','exercise:Lat pulldown']],
['Carry and brace',`The simplest strong thing you can do: pick up two heavy dumbbells and walk.
Carries train your grip, your trunk and your posture, and they teach you to brace, which every other lift needs.
To brace, breathe in low, then tighten your belly all the way round, as if you’re about to be bumped. Keep that while you breathe in small sips.
- Stand tall, shoulders down.
- Take short steps for 30 to 40 metres.
- Put them down the way you picked them up, with a hinge.
If you have high blood pressure, don’t hold your breath and strain. Go lighter, keep breathing, and ask your doctor first.
Try 3 walks at the end of a session.`,'Finish today with three carries of 30 metres.',['What does bracing mean?',['Sucking your stomach in','Tightening your belly all round, with air in','Bending your knees'],1,'It keeps your back steady under the load.'],'What’s the heaviest thing you carry in daily life?',[],['Farmer’s carry guide','exercise:Farmer’s carry']],
['When to add weight',`Choose a range, such as 8 to 12 reps, and stay on one weight until every set reaches the top. Then add the smallest jump the gym has and start again near the bottom.
Week one: 20 kg for 10, 9, 8. Week three: 12, 12, 12. Week four: 22.5 kg for 9, 8, 8. That’s how strength looks on paper.
Four weeks with nothing extra is normal once you’re past the beginning. The last course here covers it.
Heavier isn’t the only way to progress. One more rep, a deeper rep, or the same set feeling easier all count.
Never trade form for a number. A rep only counts if it looks like your first one.`,'Look at your log. Find one lift where every set reached the top, and add weight.',['All three sets reached 12. What next?',['Add the smallest weight, back to about 8 or 9 reps','Add 20 kg','Do 25 reps'],0,'Small jumps last much longer.'],'Which lift moved up for you this month?',['load'],['Open my log','training']]]},
{id:'fat',name:'Lose fat, keep muscle',who:'For people who lift and want to be leaner.',img:'prog-fat',end:['Join a fat-loss group','programs'],l:[
['A steady rate',`Aim to lose about 0.5 to 1 percent of your weight each week. At 80 kg, that’s 400 to 800 grams.
Why not faster? When athletes lost weight at a slower pace, they held on to more muscle than those who went twice as fast.
To get there, eat about 300 to 500 calories less than you burn. That’s often one spoon of oil, one sweet drink and a smaller portion of rice.
No diet has a trick. Keto, fasting and low fat give about the same fat loss when calories and protein are equal. Pick the one you’d still eat in June.
This course isn’t for you if you’re pregnant, under 18, already lean and tired, or have had an eating disorder. Please talk to a doctor or dietitian first.`,'Work out 0.5 and 1 percent of your weight. That’s your weekly range.',['You weigh 70 kg. What’s a good weekly loss?',['350 to 700 g','2 to 3 kg','It doesn’t matter'],0,'That’s 0.5 to 1 percent.'],'What’s the smallest change you could keep for a year?',['diets','slow'],['Set my target','eat']],
['Protein first',`When you eat less, protein tells your body what to keep.
Aim for about 1.6 grams per kilo of body weight, and up to 2.2 if you’re already fairly lean. Use your goal weight if you have a lot to lose.
Split it over three or four meals with 20 to 40 grams in each. It also keeps you full, which makes the rest easier.
A veg day for about 100 g: curd and roasted chana at breakfast, soya chunks with lunch, a glass of milk, paneer and dal at dinner. A non-veg day: three eggs, chicken at lunch, curd, then dal and fish.
Plan the protein in each meal first. Let everything else fit around it.`,'Write tomorrow’s meals with the protein source first.',['Why eat more protein when dieting?',['It burns belly fat','It helps keep muscle and keeps you full','It replaces training'],1,'Fat loss comes from the deficit, and protein protects the muscle.'],'What does a high-protein day look like for you?',['prot','diets'],['See food plans','eat']],
['Keep lifting heavy',`A common mistake is switching to light weights and endless reps “to tone”. Your muscle stays because you keep giving it a reason to.
Keep the same lifts and try to hold your weights. Some people still get stronger while losing fat, above all beginners. If you’re tired, drop a set or two. Don’t drop the weight.
Two or three full-body sessions a week is enough.
Cardio is a helper, and it doesn’t undo your lifting. Walking is the easiest kind, because it doesn’t tire you for the next session. Add about 2,000 steps to your normal day before you add anything harder.`,'Keep today’s weights the same as last week, even if you feel lighter.',['You’re cutting and feel tired in the gym. What do you change?',['Use tiny weights','Do a set or two less with the same weight','Stop lifting'],1,'Heavy sets keep the muscle, and fewer of them saves energy.'],'What happened to your strength the last time you dieted?',['deficit','cardio'],['Open my plan','training']],
['Why the scale jumps',`You did everything right and you’re up 1.2 kg. That’s not fat.
A kilo of fat takes about 7,700 extra calories. You didn’t eat that by accident. What changed is water: a salty dinner, more rice, sore muscles, a hot day, or your period.
So don’t read single days. Weigh in the morning after the toilet, a few times a week, and compare this week’s average with last week’s.
Use a second measure too: a tape around your waist every two weeks, or the same photo in the same light each month.
If seeing the number spoils your day, weigh less often or not at all. Your waist and your lifts tell the same story.`,'Log your weight three mornings this week. Look only at the average.',['You’re up 1 kg after a salty meal. What is it?',['Fat','Mostly water','Muscle'],1,'It’ll be gone in a few days.'],'What’s the biggest overnight jump you’ve seen?',[],['Log my weight','training']],
['When it stalls',`Three weeks with a flat average means you’re now eating what you burn. That happens to everyone, because a smaller body needs less.
Check in this order.
- Are you logging oil, drinks and bites? Weigh them for one week.
- Has your walking dropped? It often does when you eat less.
- How are you sleeping? In a small study, people on a diet who slept 5.5 hours lost less fat and more muscle than when they had 8.5.
Then change one thing: about 150 calories less, or 2,000 more steps.
If you’ve been dieting for three months or more, take one or two weeks at maintenance. You’ll train better and find it easier to go on.
Stop and see a doctor if your periods stop, you’re always cold and tired, or food fills your thoughts.`,'Pick the one check above that you’ve been avoiding, and do it for a week.',['Your weight is flat for 5 days. What do you do?',['Cut 500 calories','Wait, and look at the three-week average','Give up rice'],1,'Five days is noise. Three weeks is a signal.'],'What got your fat loss moving again?',['sleep','diets','reds'],['See my weight graph','training']]]},
{id:'stuck',name:'Stuck? Get past a plateau',who:'For people whose lifts or weight have stopped moving.',img:'deadlift',end:['Ask lifters who have been there','advice'],l:[
['Is it really a plateau?',`One bad week isn’t a plateau. Neither is two.
Call it one when a lift shows no extra rep and no extra weight for four weeks, and you’ve trained it every week.
Look at your log, not your memory. You may find that the bench is flat while everything else is going up, or that you missed four sessions.
Remember that progress slows with time. A beginner can add weight weekly. After a year or two, 2.5 kg in two months is good going.
Is your form better at the same weight? Are you deeper, slower, steadier? That’s progress a number doesn’t show.`,'Open the graph for one lift and count the weeks since your last best.',['Your squat is the same as two weeks ago. Is that a plateau?',['Yes','Not yet'],1,'Give it four weeks of regular training.'],'Which lift has been stuck longest, and for how many weeks?',[],['See my lift graphs','training']],
['Sleep and food first',`Most plateaus are fixed outside the gym.
Sleep: aim for seven to nine hours. Losing sleep night after night makes your big lifts weaker.
Food: if you’re losing weight, holding your strength is a win, so don’t expect records. If you’re trying to grow, your weekly average weight should creep up by about 0.25 to 0.5 percent.
Protein: about 1.6 grams per kilo a day.
Life: exams, night shifts and stress all use the same energy as training.
Be honest about the last month. If two of these were off, fix them for three weeks before you touch your plan.`,'Write down last week’s sleep hours and your average weight.',['You’re dieting and your bench is steady. What does it mean?',['The plan is bad','You’re keeping your strength, which is the goal'],1,'Records can wait until you’re eating more.'],'What fixed a plateau for you: food, sleep or training?',['sleep2','surplus','prot'],['Check my food log','eat']],
['Change the sets or the reps',`Sleep and food are fine? Now change one thing in training.
More sets: count your hard sets for that muscle this week. Under 10? Add two. More weekly sets bring more growth, with less from each extra one.
Different reps: if you always do 10s, spend a month on sets of 5 or 6 with more weight. If you always go heavy, do 8 to 12.
More practice: train the lift twice a week in place of once. That helps strength above all.
More rest: take two to three minutes before heavy sets. Many plateaus are just short rests.
Change one of these and keep it for four weeks. If you change four things, you won’t know what worked.`,'Choose one change and write it at the top of your next session.',['You do 6 hard sets a week for chest and it’s stuck. What’s first?',['Add two sets','Add twelve sets','A new supplement'],0,'Small steps leave you room for the next one.'],'What one change got a lift moving again?',['vol','load','rest3'],['Open my plan','training']],
['Take an easier week',`If everything feels heavy, your sleep is poor and you don’t want to go, you may be carrying weeks of tiredness. An easier week lets it drain.
Keep the same days and the same lifts. Do about half the sets. Stop each one with four or more reps left.
Coaches often plan one every four to eight weeks. You can also wait until you need it.
You won’t shrink. In one study, people who took a whole week off in the middle of nine weeks of training grew just as much, though their strength rose a little less.
The week after, go back to your last good weights. Many people find they move better.`,'If you’ve trained hard for eight weeks without a break, make next week an easy one.',['What does an easier week look like?',['No movement at all','Same lifts, about half the sets, far from failure','Double the cardio'],1,'You keep the skill and lose the tiredness.'],'Do you plan easy weeks or wait until you need one?',['deload','week'],['Ask the community','advice']],
['Swap the lift',`After a few months on one exercise, a close cousin can start things moving, and it’s good for sore joints and boredom.
- Bench press: incline, dumbbells, or a pause on the chest.
- Squat: front squat, leg press or split squat.
- Deadlift: Romanian deadlift.
- Overhead press: seated dumbbell press.
Keep the same kind of movement, so what you build carries over. Stay with the new one for six to eight weeks, then come back and test the old one.
If a lift hurts, that isn’t a plateau. Stop doing the version that hurts, and get it looked at if it doesn’t settle in a couple of weeks.`,'Pick a cousin for your stuck lift and do it next session.',['Your bench is stuck after trying more sets. What’s a good swap?',['Leg curl','Incline dumbbell press for six weeks','Stop pressing'],1,'It trains the same muscles from a slightly different angle.'],'What swap surprised you?',['free'],['Find swaps in the guides','exercises']]]}
];
root.Courses=C.map(c=>({...c,l:c.l.map(([t,x,todo,q,ask,src,go])=>({t,x,todo,q:{q:q[0],a:q[1],ok:q[2],why:q[3]},ask,src,go}))}));
})(globalThis);
