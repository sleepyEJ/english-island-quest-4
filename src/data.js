/* 단원 자료. 교과서와 지도서(초등 영어 4, 함순애)에 나오는 낱말과 문장만 씁니다. 우리말 뜻은 단원별 듣기 대본을 따르고,
   뜻이 모두 ‘안녕.’인 인사말만 (아침 인사)처럼 때를 덧붙여 구별합니다.
   words: 낱말=뜻=교과서 예시=예시 뜻=철자 묶음(없으면 생략, 복습 힌트에 씀)
   sents: 문장=뜻=끊어 읽기(영어|뜻, 핵심 부분은 *)=도움말 번호(tips의 순서, 1부터)
   words가 없는 단원은 지도에 ‘준비 중’으로 나옵니다. */
const UNITS = [
{ t:"My Name Is Amy", k:"이름 묻고 답하기, 때에 알맞게 인사하기",
tips:["이름을 물을 때는 What's your name?이라고 해요.","내 이름을 말할 때는 My name is 뒤에 이름을 써요.","처음 만나면 Nice to meet you.라고 해요. 대답할 때는 끝에 too를 붙여요.","인사는 Good 뒤에 때를 나타내는 낱말을 써요. morning은 아침, afternoon은 오후, evening은 저녁, night은 밤이에요.","누가(We, I)를 먼저 말하고, 그다음에 have나 like를 말해요."],
/* 신출 어휘 12개 중 to는 혼자 쓰일 때 뜻이 분명하지 않아 뺐고, Phonics 낱말 hat, sit을 더했습니다. */
words:`morning=아침=Good morning.=안녕. (아침 인사)=morn·ing
afternoon=오후=Good afternoon.=안녕. (오후 인사)=af·ter·noon
evening=저녁=Good evening.=안녕. (저녁 인사)=eve·ning
night=밤=Good night.=잘 자.
name=이름=What's your name?=네 이름은 뭐니?
meet=만나다=Nice to meet you.=만나서 반가워.
friend=친구=We have a new friend.=새 친구가 있어요.
new=새로운=We have a new friend.=새 친구가 있어요.
we=우리=We have a new friend.=새 친구가 있어요. (우리에게 새 친구가 있어요.)
everyone=모두, 여러분=Good morning, everyone.=안녕하세요, 여러분. (아침 인사)=every·one
bag=가방=I like your bag.=나는 네 가방이 마음에 들어.
hat=모자=meet, hat, sit=t로 끝나는 낱말이에요.
sit=앉다=meet, hat, sit=t로 끝나는 낱말이에요.`,
sents:`What's your name?=네 이름은 뭐니?=*What's|무엇이니/your name?|네 이름은=1
My name is Amy.=내 이름은 Amy야.=*My name|내 이름은/is Amy.|Amy야=2
Nice to meet you.=만나서 반가워.=*Nice|반가워/to meet you.|너를 만나서=3
Nice to meet you, too.=나도 만나서 반가워.=Nice|반가워/to meet you,|너를 만나서/*too.|나도=3
Good morning.=안녕. (아침 인사)=Good|좋은/*morning.|아침=4
Good afternoon.=안녕. (오후 인사)=Good|좋은/*afternoon.|오후=4
Good evening.=안녕. (저녁 인사)=Good|좋은/*evening.|저녁=4
Good night.=잘 자.=Good|좋은/*night.|밤=4
Good morning, everyone.=안녕하세요, 여러분. (아침 인사)=Good morning,|안녕하세요(아침 인사)/*everyone.|여러분, 모두=4
Good afternoon, everyone.=안녕하세요, 여러분. (오후 인사)=Good afternoon,|안녕하세요(오후 인사)/*everyone.|여러분, 모두=4
Good night, Dad.=안녕히 주무세요, 아빠.=*Good night,|안녕히 주무세요/Dad.|아빠=4
Nice to meet you, Sam.=만나서 반갑구나, Sam.=Nice|반가워/*to meet you,|너를 만나서/Sam.|Sam=3
Hello, my name is Lily.=안녕, 내 이름은 Lily야.=*Hello,|안녕/my name|내 이름은/is Lily.|Lily야=2
Hi, I'm Hana. What's your name?=안녕, 나는 하나야. 네 이름은 뭐니?=Hi,|안녕/*I'm Hana.|나는 하나야/What's your name?|네 이름은 뭐니=1
We have a new friend.=새 친구가 있어요.=We have|우리에게 있어요/*a new friend.|새 친구가=5
I like your bag.=나는 네 가방이 마음에 들어.=I like|나는 마음에 들어/*your bag.|네 가방이=5` },
{ t:"I'm Happy", k:"기분이나 상태를 묻고 답하기",
tips:["Are you 뒤에 기분을 나타내는 낱말을 쓰면 ‘너는 ~하니?’라는 뜻이에요.","맞으면 Yes, I am.이라고 하고, 아니면 No, I'm not.이라고 해요.","내 기분을 말할 때는 I'm 뒤에 기분을 나타내는 낱말을 써요. not을 넣으면 ‘그렇지 않다’는 뜻이에요.","can은 ‘할 수 있다’는 뜻이에요.","have는 ‘가지고 있다’는 뜻이에요. 물을 때는 Do you have로 시작해요."],
words:`happy=기쁜=Are you happy?=기쁘니?
sad=슬픈=Are you sad?=슬프니?
angry=화난=I'm angry.=나는 화났어.
sleepy=졸린=I'm sleepy.=나는 졸려.
thirsty=목마른=I'm thirsty.=나는 목말라.
tired=피곤한=I'm tired.=나는 피곤해.
again=다시=Can you try again, Kate?=다시 해 볼 수 있니, Kate?
try=해 보다=Can you try again, Kate?=다시 해 볼 수 있니, Kate?
some=조금=I have some water.=나 물 있어. (물이 조금 있다는 말이에요.)
water=물=I have some water.=나 물 있어.
monkey=원숭이=happy, monkey=y로 끝나는 낱말이에요.`,
sents:`Are you happy?=기쁘니?=Are you|너는 ~하니/*happy?|기쁜=1
Are you sad?=슬프니?=Are you|너는 ~하니/*sad?|슬픈=1
Are you angry?=화났니?=Are you|너는 ~하니/*angry?|화난=1
Are you sleepy?=졸리니?=Are you|너는 ~하니/*sleepy?|졸린=1
Are you thirsty?=목마르니?=Are you|너는 ~하니/*thirsty?|목마른=1
Are you tired?=피곤하니?=Are you|너는 ~하니/*tired?|피곤한=1
Yes, I am.=응, 그래.=*Yes,|응/I am.|나는 그래=2
No, I'm not.=아니, 그렇지 않아.=*No,|아니/I'm not.|나는 그렇지 않아=2
I'm happy.=나는 기뻐.=I'm|나는 ~해/*happy.|기쁜=3
I'm thirsty.=나는 목말라.=I'm|나는 ~해/*thirsty.|목마른=3
I'm sleepy.=나는 졸려.=I'm|나는 ~해/*sleepy.|졸린=3
I'm not tired.=나는 피곤하지 않아.=*I'm not|나는 ~하지 않아/tired.|피곤한=3
We can do it!=우리는 할 수 있어!=*We can|우리는 할 수 있어/do it!|그것을 하다=4
Can you try again, Kate?=다시 해 볼 수 있니, Kate?=Can you|너는 할 수 있니/*try again,|다시 해 보다/Kate?|Kate=4
Do you have some water?=너 물 좀 있니?=*Do you have|너는 가지고 있니/some water?|물 조금=5
I have some water.=나 물 있어.=*I have|나는 가지고 있어/some water.|물 조금=5` },
{ t:"Don't Sit Here", k:"하지 말라고 말하기, 조심하라고 말하기",
tips:["Don't 뒤에 동작을 쓰면 ‘~하지 마’라는 뜻이에요.","here는 ‘여기에서’라는 뜻이고 문장 끝에 와요.","please를 붙이면 공손하게 부탁하는 말이 돼요.","Be careful.은 ‘조심해.’라는 뜻이에요.","love는 ‘정말 좋아하다’, look at은 ‘~을 보다’라는 뜻이에요."],
words:`drink=마시다=Don't drink here.=여기에서 마시지 마.
eat=먹다=Don't eat here.=여기에서 먹지 마.
enter=들어가다=Don't enter.=들어가지 마.
push=밀다=Don't push.=밀지 마.
talk=이야기하다=Don't talk here.=여기에서 이야기하지 마.
touch=만지다=Don't touch.=만지지 마.
kick=차다=Don't kick.=차지 마.
careful=조심하는=Be careful.=조심해.
house=집=I love this house.=나는 이 집이 정말 좋아.
love=정말 좋아하다=I love this house.=나는 이 집이 정말 좋아.
line=줄을 서다=Line up here, please.=여기에 줄을 서 주세요.
welcome=환영하다=Welcome, everyone.=모두 환영합니다.=wel·come
book=책=drink, talk, book=k로 끝나는 낱말이에요.`,
sents:`Don't sit here.=여기에 앉지 마.=*Don't sit|앉지 마/here.|여기에=1
Don't eat here.=여기에서 먹지 마.=*Don't eat|먹지 마/here.|여기에서=2
Don't drink here.=여기에서 마시지 마.=*Don't drink|마시지 마/here.|여기에서=2
Don't talk here.=여기에서 이야기하지 마.=*Don't talk|이야기하지 마/here.|여기에서=2
Don't push here.=여기에서 밀지 마.=*Don't push|밀지 마/here.|여기에서=2
Don't swim here.=여기에서 수영하지 마.=*Don't swim|수영하지 마/here.|여기에서=2
Don't enter.=들어가지 마.=Don't|~하지 마/*enter.|들어가다=1
Don't touch.=만지지 마.=Don't|~하지 마/*touch.|만지다=1
Don't kick.=차지 마.=Don't|~하지 마/*kick.|차다=1
Don't touch, please.=만지지 말아 줘.=*Don't touch,|만지지 마/please.|부탁해=3
Be careful.=조심해.=Be|~해/*careful.|조심하는=4
Sit over there, please.=저쪽에 앉아 주세요.=Sit|앉다/*over there,|저쪽에/please.|부탁해요=3
Line up here, please.=여기에 줄을 서 주세요.=*Line up|줄을 서다/here,|여기에/please.|부탁해요=3
Look at the robot.=로봇을 봐.=*Look at|~을 봐/the robot.|로봇=5
I love this house.=나는 이 집이 정말 좋아.=*I love|나는 정말 좋아해/this house.|이 집=5` },
{ t:"Let's Play Basketball", k:"함께 하자고 말하고 답하기",
tips:["함께 하자고 할 때는 Let's로 시작해요. 운동은 play 뒤에 써요.","좋으면 Sounds good.이라고 하고, 못 하면 Sorry, I can't.라고 해요.","좋아하는지 물을 때는 Do you like로 시작해요. 대답은 Yes, I do.라고 해요.","상대가 아프거나 못 한다고 하면 That's too bad.라고 해요.","can은 ‘할 수 있다’는 뜻이에요."],
words:`badminton=배드민턴=Let's play badminton.=배드민턴 치자.=bad·min·ton
baseball=야구=Let's play baseball.=야구하자.=base·ball
basketball=농구=Let's play basketball.=농구하자.=bas·ket·ball
soccer=축구=Let's play soccer.=축구하자.=soc·cer
tennis=테니스=Let's play tennis.=테니스 치자.=ten·nis
play=(운동을) 하다=Let's play soccer.=축구하자.
pass=패스하다=Pass, Eric! Pass!=패스해, Eric! 패스해!
busy=바쁜=I'm busy.=난 바빠.
sick=아픈=I'm sick.=난 아파.
bad=나쁜, 안된=That's too bad.=안됐구나.
sound=들리다=Sounds good.=좋은 생각이야. (좋게 들린다는 말이에요.)
four=넷=soccer, four, door=r로 끝나는 낱말이에요.
door=문=soccer, four, door=r로 끝나는 낱말이에요.`,
sents:`Let's play badminton.=배드민턴 치자.=Let's play|~을 하자/*badminton.|배드민턴=1
Let's play baseball.=야구하자.=Let's play|~을 하자/*baseball.|야구=1
Let's play basketball.=농구하자.=Let's play|~을 하자/*basketball.|농구=1
Let's play soccer.=축구하자.=Let's play|~을 하자/*soccer.|축구=1
Let's play tennis.=테니스 치자.=Let's play|~을 하자/*tennis.|테니스=1
Sounds good.=좋은 생각이야.=Sounds|들리다/*good.|좋은=2
Sorry, I can't.=미안하지만, 안 되겠어.=Sorry,|미안해/*I can't.|나는 할 수 없어=2
That's too bad.=안됐구나.=That's|그것은 ~하다/*too bad.|너무 안된=4
I'm sick.=난 아파.=I'm|나는 ~해/*sick.|아픈=4
I'm busy.=난 바빠.=I'm|나는 ~해/*busy.|바쁜=2
Do you like badminton?=너는 배드민턴을 좋아하니?=Do you like|너는 좋아하니/*badminton?|배드민턴=3
Do you like tennis?=너는 테니스를 좋아하니?=Do you like|너는 좋아하니/*tennis?|테니스=3
Yes, I do.=응, 좋아해.=*Yes,|응/I do.|나는 그래=3
I love basketball!=나는 농구를 사랑해!=*I love|나는 사랑해/basketball!|농구=3
You can do it!=너는 할 수 있어!=*You can|너는 할 수 있어/do it!|그것을 하다=5` },
{ t:"I Want Chicken", k:"원하는 음식을 묻고 답하기",
tips:["무엇을 원하는지 물을 때는 What do you want?라고 해요.","원하는 것을 말할 때는 I want 뒤에 음식을 써요.","음식을 권할 때는 Help yourself.라고 해요. 물건을 건넬 때는 Here you are.라고 해요.","I like는 ‘나는 좋아해’, I have는 ‘나는 가지고 있어’라는 뜻이에요."],
words:`bread=빵=I want bread.=나는 빵을 원해.
chicken=치킨=I want chicken.=나는 치킨을 원해.=chick·en
milk=우유=I want milk.=나는 우유를 원해.
noodles=국수=I want noodles.=나는 국수를 원해.=noo·dles
pizza=피자=I want pizza.=나는 피자를 원해.=piz·za
salad=샐러드=I want salad.=나는 샐러드를 원해.=sal·ad
soup=수프=It's soup.=그것은 수프예요.
ice=얼음=I want ice cream.=나는 아이스크림을 원해.
cream=크림=I want ice cream.=나는 아이스크림을 원해.
want=원하다=What do you want?=너는 무엇을 원하니?
hot=매운=It's hot.=그것은 매워!
much=많이=Thank you very much.=정말 고마워. (아주 많이 고맙다는 말이에요.)
help=돕다=Help yourself.=많이 먹어. (마음껏 먹으라는 말이에요.)
dad=아빠=bread, salad, dad=d로 끝나는 낱말이에요.`,
sents:`What do you want?=너는 무엇을 원하니?=*What|무엇을/do you want?|너는 원하니=1
What do you want, Paul?=무엇을 원하니, Paul?=What|무엇을/*do you want,|너는 원하니/Paul?|Paul=1
I want bread.=나는 빵을 원해.=I want|나는 원해/*bread.|빵=2
I want chicken.=나는 치킨을 원해.=I want|나는 원해/*chicken.|치킨=2
I want milk.=나는 우유를 원해.=I want|나는 원해/*milk.|우유=2
I want noodles.=나는 국수를 원해.=I want|나는 원해/*noodles.|국수=2
I want pizza.=나는 피자를 원해.=I want|나는 원해/*pizza.|피자=2
I want salad.=나는 샐러드를 원해.=I want|나는 원해/*salad.|샐러드=2
I want ice cream.=나는 아이스크림을 원해.=I want|나는 원해/*ice cream.|아이스크림=2
I like salad!=나는 샐러드를 좋아해!=*I like|나는 좋아해/salad!|샐러드=4
I have carrots.=저는 당근이 있어요.=*I have|나는 가지고 있어/carrots.|당근=4
Help yourself.=많이 먹어.=*Help|돕다/yourself.|너 자신을=3
Here you are.=여기 있어.=*Here|여기/you are.|네가 원하는 것이 있어=3
Me, too.=나도 그래.=Me,|나/*too.|~도=4
Thank you very much.=정말 고마워.=Thank you|고마워/*very much.|아주 많이=3` },
{ t:"Where's My Cap?", k:"물건이 어디에 있는지 묻고 답하기",
tips:["물건이 어디에 있는지 물을 때는 Where's my 뒤에 물건을 써요.","on은 ‘위에’, under는 ‘아래에’, in은 ‘안에’라는 뜻이에요.","모를 때는 I don't know.라고 해요.","ready는 ‘준비된’이라는 뜻이에요.","too를 문장 끝에 쓰면 ‘~도’라는 뜻이에요."],
words:`bed=침대=It's on the bed.=침대 위에 있어.
box=상자=It's in the box.=상자 안에 있어.
chair=의자=It's under the chair.=의자 아래에 있어.
desk=책상=It's on the desk.=책상 위에 있어.
table=탁자=It's on the table.=탁자 위에 있어.=ta·ble
under=아래에=It's under the chair.=의자 아래에 있어.=un·der
where=어디에=Where's my cap?=내 모자가 어디에 있지?
know=알다=I don't know.=모르겠어.
fan=부채=Where's my fan?=내 부채가 어디에 있지?
bus=버스=The bus is ready.=버스가 준비되었어.
cap=모자=Where's my cap?=내 모자가 어디에 있지?
cup=컵=cap, cup, jump=p로 끝나는 낱말이에요.
jump=점프하다=cap, cup, jump=p로 끝나는 낱말이에요.`,
sents:`Where's my cap?=내 모자가 어디에 있지?=Where's|어디에 있지/*my cap?|내 모자=1
Where's my bag?=내 가방이 어디에 있지?=Where's|어디에 있지/*my bag?|내 가방=1
Where's my book?=내 책이 어디에 있지?=Where's|어디에 있지/*my book?|내 책=1
Where's my fan?=내 부채가 어디에 있지?=Where's|어디에 있지/*my fan?|내 부채=1
Where's my pen?=내 펜이 어디에 있지?=Where's|어디에 있지/*my pen?|내 펜=1
It's on the table.=탁자 위에 있어.=It's|그것은 있어/*on the table.|탁자 위에=2
It's on the desk.=책상 위에 있어.=It's|그것은 있어/*on the desk.|책상 위에=2
It's on the bed.=침대 위에 있어.=It's|그것은 있어/*on the bed.|침대 위에=2
It's under the chair.=의자 아래에 있어.=It's|그것은 있어/*under the chair.|의자 아래에=2
It's under the table.=탁자 아래에 있어.=It's|그것은 있어/*under the table.|탁자 아래에=2
It's in the box.=상자 안에 있어.=It's|그것은 있어/*in the box.|상자 안에=2
I don't know.=모르겠어.=I|나는/*don't know.|모르다=3
The bus is ready.=버스가 준비되었어.=The bus|버스가/*is ready.|준비되었다=4
I like it, too.=나도 마음에 들어.=I like it,|나는 그것이 마음에 들어/*too.|~도=5` },
{ t:"It's Wednesday", k:"요일을 묻고 답하기",
tips:["요일을 물을 때는 What day is it today?라고 해요.","요일을 말할 때는 It's 뒤에 요일을 써요. 요일의 첫 글자는 대문자예요.","수업이 있다고 할 때는 I have a 뒤에 수업 이름과 class를 써요. art 앞에는 an을 써요.","생일을 축하할 때는 Happy birthday!라고 해요.","함께 하자고 할 때는 Let's로 시작해요. love는 ‘정말 좋아하다’라는 뜻이에요."],
words:`Monday=월요일=It's Monday.=월요일이야.=Mon·day
Tuesday=화요일=It's Tuesday.=화요일이야.=Tues·day
Wednesday=수요일=It's Wednesday.=수요일이야.=Wednes·day
Thursday=목요일=It's Thursday.=목요일이야.=Thurs·day
Friday=금요일=It's Friday.=금요일이야.=Fri·day
Saturday=토요일=It's Saturday.=토요일이야.=Satur·day
Sunday=일요일=It's Sunday.=일요일이야.=Sun·day
day=요일=What day is it today?=오늘은 무슨 요일이니?
today=오늘=What day is it today?=오늘은 무슨 요일이니?=to·day
class=수업=I have a robot class.=나는 로봇 수업이 있어.
art=미술=I have an art class.=나는 미술 수업이 있어.
computer=컴퓨터=I have a computer class.=나는 컴퓨터 수업이 있어.=com·pu·ter
cook=요리하다=I have a cooking class.=나는 요리 수업이 있어.
hiking=하이킹=I love hiking.=나는 하이킹을 정말 좋아해.=hik·ing
birthday=생일=Today is Sam's birthday.=오늘은 Sam의 생일이야.=birth·day
party=파티=Let's have a party.=파티를 하자.=par·ty
lunch=점심 식사=It's your lunch.=네 점심이야.
wait=기다리다=Wait. What day is it today?=기다려. 오늘은 무슨 요일이니?`,
sents:`What day is it today?=오늘은 무슨 요일이니?=*What day|무슨 요일/is it|~이니/today?|오늘=1
It's Monday.=월요일이야.=It's|~이야/*Monday.|월요일=2
It's Wednesday.=수요일이야.=It's|~이야/*Wednesday.|수요일=2
It's Friday.=금요일이야.=It's|~이야/*Friday.|금요일=2
I have a cooking class.=나는 요리 수업이 있어.=I have|나는 있어/*a cooking class.|요리 수업=3
I have a robot class.=나는 로봇 수업이 있어.=I have|나는 있어/*a robot class.|로봇 수업=3
I have a computer class.=나는 컴퓨터 수업이 있어.=I have|나는 있어/*a computer class.|컴퓨터 수업=3
I have a dance class.=나는 춤 수업이 있어.=I have|나는 있어/*a dance class.|춤 수업=3
I have an art class.=나는 미술 수업이 있어.=I have|나는 있어/*an art class.|미술 수업=3
I have a violin class.=나는 바이올린 수업이 있어.=I have|나는 있어/*a violin class.|바이올린 수업=3
Today is Sam's birthday.=오늘은 Sam의 생일이야.=Today is|오늘은 ~이야/*Sam's birthday.|Sam의 생일=4
Happy birthday, Sam!=생일 축하해, Sam!=*Happy birthday,|생일 축하해/Sam!|Sam=4
Let's have a party.=파티를 하자.=Let's have|~을 하자/*a party.|파티=5
I love hiking.=나는 하이킹을 정말 좋아해.=I love|나는 정말 좋아해/*hiking.|하이킹=5` },
{ t:"How Much Is It?", k:"가격을 묻고 답하기",
tips:["가격을 물을 때는 How much is it?이라고 해요.","가격은 숫자 뒤에 hundred(백)나 thousand(천)를 쓰고 끝에 won(원)을 써요.","마음에 드는 물건은 I like this 뒤에 써요.","물건을 살 때는 I'll take it.이라고 해요.","I have는 ‘나는 가지고 있어’, I want는 ‘나는 원해’라는 뜻이에요."],
words:`hundred=백, 100=It's five hundred won.=오백 원이에요.=hun·dred
thousand=천, 1000=It's two thousand won.=이천 원이에요.=thou·sand
car=자동차=I like this toy car.=이 장난감 자동차가 마음에 들어요.
toy=장난감=I like this toy car.=이 장난감 자동차가 마음에 들어요.
comic=만화의=I like this comic book.=이 만화책이 마음에 들어요.=com·ic
case=통=I like this pencil case.=이 필통이 마음에 들어요.
pencil=연필=I like this pencil.=이 연필이 마음에 들어.=pen·cil
skirt=치마=I like this skirt.=이 치마가 마음에 들어.
doll=인형=I want the doll.=나는 그 인형을 원해.
idea=생각=Oh, I have an idea.=오, 나 생각이 있어.
take=사다, 가져가다=I'll take it.=살게요.
run=달리다=hundred, run, sun=가운데 소리가 같은 낱말이에요.
sun=해=hundred, run, sun=가운데 소리가 같은 낱말이에요.`,
sents:`How much is it?=얼마예요?=*How much|얼마/is it?|그것은 ~이니=1
It's five hundred won.=오백 원이에요.=It's|~이에요/*five hundred|오백/won.|원=2
It's seven hundred won.=칠백 원이에요.=It's|~이에요/*seven hundred|칠백/won.|원=2
It's two thousand won.=이천 원이에요.=It's|~이에요/*two thousand|이천/won.|원=2
It's four thousand won.=사천 원이에요.=It's|~이에요/*four thousand|사천/won.|원=2
I'll take it.=살게요.=I'll|내가 ~할게요/*take it.|그것을 사다=4
I like this toy car.=이 장난감 자동차가 마음에 들어요.=I like|나는 마음에 들어/*this toy car.|이 장난감 자동차=3
I like this pencil case.=이 필통이 마음에 들어요.=I like|나는 마음에 들어/*this pencil case.|이 필통=3
I like this soccer ball.=이 축구공이 마음에 들어요.=I like|나는 마음에 들어/*this soccer ball.|이 축구공=3
I like this comic book.=이 만화책이 마음에 들어요.=I like|나는 마음에 들어/*this comic book.|이 만화책=3
The toy car is two thousand won.=장난감 자동차는 이천 원이에요.=*The toy car|장난감 자동차/is|~은/two thousand won.|이천 원=2
The comic book is seven hundred won.=만화책은 칠백 원이에요.=*The comic book|만화책/is|~은/seven hundred won.|칠백 원=2
The pencil case is nine hundred won.=필통은 구백 원이에요.=*The pencil case|필통/is|~은/nine hundred won.|구백 원=2
Oh, I have an idea.=오, 나 생각이 있어.=Oh,|오/I have|나는 가지고 있어/*an idea.|생각=5
I want the doll.=나는 그 인형을 원해.=I want|나는 원해/*the doll.|그 인형=5` },
{ t:"Is This Your Bag?", k:"누구의 물건인지 묻고 답하기",
tips:["상대의 물건인지 물을 때는 Is this your 뒤에 물건을 써요.","맞으면 Yes, it is.라고 하고, 아니면 No, it isn't.라고 해요.","내 물건의 색깔은 My 뒤에 물건, is 뒤에 색깔을 써서 말해요.","함께 하자고 할 때는 Let's로 시작해요.","can't는 ‘할 수 없다’는 뜻이에요. so much는 ‘아주 많이’라는 뜻이에요."],
words:`bag=가방=Is this your bag?=이것이 네 가방이니?
notebook=공책=Is this your notebook?=이것이 네 공책이니?=note·book
umbrella=우산=Is this your umbrella?=이것이 네 우산이니?=um·brel·la
watch=시계=Is this your watch?=이것이 네 시계니?
shoe=신발=Is this your shoe?=이것이 네 신발이니?
hat=모자=Is this your hat?=이것이 네 모자니?
brown=갈색=My umbrella is brown.=내 우산은 갈색이야.
gray=회색=My cap is gray.=내 모자는 회색이야.
bottle=병=Put the bottles here.=병들을 여기에 넣어.=bot·tle
clean=청소하다=Let's clean the park!=공원을 청소하자!
park=공원=Let's clean the park!=공원을 청소하자!
find=찾다=I can't find it.=못 찾겠어.
so=정말=Thank you so much!=정말 고마워!
cat=고양이=bag, cat, hat=가운데 소리가 같은 낱말이에요.`,
sents:`Is this your bag?=이것이 네 가방이니?=Is this|이것이 ~이니/*your bag?|네 가방=1
Is this your watch?=이것이 네 시계니?=Is this|이것이 ~이니/*your watch?|네 시계=1
Is this your umbrella?=이것이 네 우산이니?=Is this|이것이 ~이니/*your umbrella?|네 우산=1
Is this your notebook?=이것이 네 공책이니?=Is this|이것이 ~이니/*your notebook?|네 공책=1
Is this your cap?=이것이 네 모자니?=Is this|이것이 ~이니/*your cap?|네 모자=1
Is this your shoe?=이것이 네 신발이니?=Is this|이것이 ~이니/*your shoe?|네 신발=1
Yes, it is.=응, 맞아.=*Yes,|응/it is.|그것은 맞아=2
No, it isn't.=아니, 그렇지 않아.=*No,|아니/it isn't.|그것은 그렇지 않아=2
My cap is gray.=내 모자는 회색이야.=My cap|내 모자는/*is gray.|회색이야=3
My umbrella is brown.=내 우산은 갈색이야.=My umbrella|내 우산은/*is brown.|갈색이야=3
My watch is black.=내 시계는 검은색이야.=My watch|내 시계는/*is black.|검은색이야=3
My bag is red.=내 가방은 빨간색이야.=My bag|내 가방은/*is red.|빨간색이야=3
My notebook is gray.=내 공책은 회색이야.=My notebook|내 공책은/*is gray.|회색이야=3
Let's clean the park!=공원을 청소하자!=*Let's clean|청소하자/the park!|공원=4
I can't find it.=못 찾겠어.=*I can't|나는 할 수 없어/find it.|그것을 찾다=5
Thank you so much!=정말 고마워!=Thank you|고마워/*so much!|아주 많이=5` },
{ t:"What Time Is It?", k:"시각을 묻고 답하기",
tips:["시각을 물을 때는 What time is it?이라고 해요.","시각은 It's 뒤에 시와 분을 차례로 써요.","무엇을 할 시간인지 말할 때는 It's time for 뒤에 할 일을 써요.","함께 하자고 할 때는 Let's로 시작해요.","can은 ‘할 수 있다’는 뜻이에요."],
words:`time=시간=It's time for school.=학교 갈 시간이야.
eleven=열하나, 11=It's eleven ten.=11시 10분이야.=e·lev·en
twelve=열둘, 12=It's twelve forty.=12시 40분이야.
twenty=스물, 20=It's eleven twenty.=11시 20분이야.=twen·ty
thirty=서른, 30=It's ten thirty.=10시 30분이야.=thir·ty
breakfast=아침 식사=It's time for breakfast.=아침 먹을 시간이야.=break·fast
lunch=점심 식사=It's time for lunch.=점심 먹을 시간이야.
dinner=저녁 식사=It's time for dinner.=저녁 먹을 시간이야.=din·ner
school=학교=It's time for school.=학교 갈 시간이야.
movie=영화=Let's watch this movie.=이 영화를 보자.=mov·ie
music=음악=I can play music.=나는 음악을 연주할 수 있어.=mu·sic
fun=재미있는=It's fun.=재미있어.
kick=차다=dinner, kick, sing=i가 들어 있는 낱말이에요.
sing=노래하다=dinner, kick, sing=i가 들어 있는 낱말이에요.`,
sents:`What time is it?=몇 시니?=*What time|몇 시/is it?|~이니=1
It's ten thirty.=10시 30분이야.=It's|~이야/*ten thirty.|10시 30분=2
It's eleven twenty.=11시 20분이야.=It's|~이야/*eleven twenty.|11시 20분=2
It's twelve forty.=12시 40분이야.=It's|~이야/*twelve forty.|12시 40분=2
It's eight fifty.=8시 50분이야.=It's|~이야/*eight fifty.|8시 50분=2
It's time for breakfast.=아침 먹을 시간이야.=It's time|~할 시간이야/*for breakfast.|아침 식사를 위한=3
It's time for school.=학교 갈 시간이야.=It's time|~할 시간이야/*for school.|학교를 위한=3
It's time for class.=수업 시간이야.=It's time|~할 시간이야/*for class.|수업을 위한=3
It's time for lunch.=점심 먹을 시간이야.=It's time|~할 시간이야/*for lunch.|점심 식사를 위한=3
It's time for dinner.=저녁 먹을 시간이야.=It's time|~할 시간이야/*for dinner.|저녁 식사를 위한=3
It's time for bed.=잘 시간이야.=It's time|~할 시간이야/*for bed.|잠자리를 위한=3
Let's watch this movie.=이 영화를 보자.=Let's watch|~을 보자/*this movie.|이 영화=4
I can play music.=나는 음악을 연주할 수 있어.=I can|나는 할 수 있어/*play music.|음악을 연주하다=5` },
{ t:"I'm Drawing a Picture", k:"지금 하고 있는 일을 묻고 답하기",
tips:["무엇을 하고 있는지 물을 때는 What are you doing?이라고 해요.","지금 하고 있는 일은 I'm 뒤에 ing가 붙은 동작을 써요.","도와주겠다고 할 때는 Can I help you?라고 해요. 좋으면 Sure.라고 답해요.","함께 하자고 할 때는 Let's로 시작해요.","smell은 ‘냄새가 나다’, clean은 ‘청소하다’라는 뜻이에요. Can you는 ‘너는 할 수 있니?’라는 뜻이에요."],
words:`homework=숙제=I'm doing homework.=나는 숙제를 하고 있어.=home·work
draw=그리다=I'm drawing a picture.=나는 그림을 그리고 있어.
picture=그림=I'm drawing a picture.=나는 그림을 그리고 있어.=pic·ture
read=읽다=I'm reading a book.=나는 책을 읽고 있어.
book=책=I'm reading a book.=나는 책을 읽고 있어.
make=만들다=Make cookies.=쿠키를 만들어라.
cookie=쿠키=I'm making cookies.=나는 쿠키를 만들고 있어.=cook·ie
game=게임=I'm playing a game.=나는 게임을 하고 있어.
smell=냄새가 나다=It smells good.=좋은 냄새가 나요.
sure=그래, 물론=Can I help you? Sure.=내가 도와줄까? 그래.
help=돕다=Can I help you?=내가 도와줄까?
bed=침대=help, bed, desk=가운데 소리가 같은 낱말이에요.
desk=책상=help, bed, desk=가운데 소리가 같은 낱말이에요.`,
sents:`What are you doing?=뭐 하고 있니?=*What|무엇을/are you doing?|너는 하고 있니=1
I'm doing homework.=나는 숙제를 하고 있어.=I'm doing|나는 하고 있어/*homework.|숙제=2
I'm drawing a picture.=나는 그림을 그리고 있어.=I'm drawing|나는 그리고 있어/*a picture.|그림=2
I'm reading a book.=나는 책을 읽고 있어.=I'm reading|나는 읽고 있어/*a book.|책=2
I'm playing a game.=나는 게임을 하고 있어.=I'm playing|나는 (놀이를) 하고 있어/*a game.|게임=2
I'm making cookies.=나는 쿠키를 만들고 있어.=I'm making|나는 만들고 있어/*cookies.|쿠키=2
I'm cleaning the table.=나는 식탁을 청소하고 있어.=I'm cleaning|나는 청소하고 있어/*the table.|식탁=2
Can I help you?=내가 도와줄까?=Can I|내가 ~해도 될까/*help you?|너를 돕다=3
Can you play a game?=게임 할 수 있니?=*Can you|너는 할 수 있니/play a game?|게임을 하다=5
Let's play this game.=이 게임을 하자.=Let's play|~을 하자/*this game.|이 게임=4
Let's eat cookies.=쿠키 먹자.=*Let's eat|먹자/cookies.|쿠키=4
It smells good.=좋은 냄새가 나요.=*It smells|냄새가 나요/good.|좋은=5
Please clean the table.=식탁을 청소해 주렴.=Please|부탁해/*clean|청소하다/the table.|식탁=5` },
{ t:"What Do You Do?", k:"직업을 묻고 답하기",
tips:["상대의 직업을 물을 때는 What do you do?라고 해요.","내 직업은 I'm a 뒤에 직업을 써서 말해요.","다른 사람의 직업을 물을 때는 What does he do?나 What does she do?라고 해요. he는 ‘그’, she는 ‘그녀’예요.","다른 사람의 직업은 He's a나 She's a 뒤에 직업을 써서 말해요. He's는 He is를 줄인 말이에요.","직업이 맞는지 물을 때는 Are you a 뒤에 직업을 써요."],
words:`doctor=의사=I'm a doctor.=나는 의사야.=doc·tor
teacher=선생님=I'm a teacher.=나는 선생님이야.=teach·er
nurse=간호사=I'm a nurse.=나는 간호사야.
painter=화가=I'm a painter.=나는 화가야.=paint·er
pilot=조종사=I'm a pilot.=나는 조종사야.=pi·lot
writer=작가=I'm a writer.=나는 작가야.=writ·er
model=모델=He's a model.=그는 모델이셔.=mod·el
dancer=무용수=I'm a dancer.=나는 무용수야.=danc·er
cook=요리사=I'm a cook.=나는 요리사야.
uncle=삼촌=He's my uncle.=그는 나의 삼촌이셔.=un·cle
cool=멋진=She's cool.=그녀는 멋져.
mom=엄마=She's my mom.=우리 엄마셔.`,
sents:`What do you do?=무슨 일을 하세요?=What|무엇을/*do you do?|당신은 하나요=1
What does he do?=그는 무슨 일을 하시니?=What|무엇을/*does he do?|그는 하시니=3
What does she do?=그녀는 무슨 일을 하시니?=What|무엇을/*does she do?|그녀는 하시니=3
I'm a doctor.=나는 의사야.=I'm|나는 ~이야/*a doctor.|의사=2
I'm a teacher.=나는 선생님이야.=I'm|나는 ~이야/*a teacher.|선생님=2
I'm a painter.=나는 화가야.=I'm|나는 ~이야/*a painter.|화가=2
I'm a dancer.=나는 무용수야.=I'm|나는 ~이야/*a dancer.|무용수=2
He's a model.=그는 모델이셔.=He's|그는 ~이셔/*a model.|모델=4
She's a writer.=그녀는 작가셔.=She's|그녀는 ~이셔/*a writer.|작가=4
He is a pilot.=그는 조종사야.=He is|그는 ~이야/*a pilot.|조종사=4
He is a nurse.=그는 간호사야.=He is|그는 ~이야/*a nurse.|간호사=4
She is a doctor.=그녀는 의사야.=She is|그녀는 ~이야/*a doctor.|의사=4
He's my uncle.=그는 나의 삼촌이셔.=He's|그는 ~이셔/*my uncle.|나의 삼촌=4
Are you a painter?=화가이신가요?=*Are you|당신은 ~인가요/a painter?|화가=5` }
];
for (const U of UNITS) { U.ready = !!U.words;
  U.words = (U.words || '').split('\n').filter(Boolean).map(l => { const [en, ko, ex, exko, sp] = l.split('='); return {en, ko, ex, exko, sp}; });
  U.sents = (U.sents || '').split('\n').filter(Boolean).map(l => { const [en, ko, ch, tip] = l.split('='); return {en, ko, tip:tip - 1, ch:ch.split('/').map(c => { const [e, k] = c.replace('*', '').split('|'); return {en:e, ko:k, key:c[0] === '*'}; })}; }); }
