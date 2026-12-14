// 단어 데이터. 새 단어는 WORDS 배열 끝에 같은 모양으로 추가한다.
// forms: 동사의 변화형(찾기에서 took off 도 take 로 잡히게).
const A=(x,y,r=20,d)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${d?'none':'var(--gray)'}" stroke="var(--ink)" stroke-width="2" ${d?'stroke-dasharray="5 5"':''}/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="22"${d?' opacity=".55"':''}>A</text>`;
const B=(x,y,r=20)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="22">B</text>`;
const arr=(d,w=4)=>`<path d="${d}" fill="none" stroke="var(--red)" stroke-width="${w}" stroke-linecap="round" marker-end="url(#h)"/>`;
const lab=(x,y,t,s=20)=>`<text class="lab" x="${x}" y="${y}" text-anchor="middle" font-size="${s}">${t}</text>`;
const svg=b=>`<svg class="pic" viewBox="0 0 340 190" role="img"><defs><marker id="h" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="var(--red)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>${b}</svg>`;
const bar=(x,y,w,t='B')=>`<rect x="${x}" y="${y}" width="${w}" height="30" rx="5" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="${x+w/2}" y="${y+22}" text-anchor="middle" font-size="22">${t}</text>`;

const WORDS=[
{id:'off',kind:'전치사',core:'붙어 있던 것이 <b>떨어져 나간다</b>',note:'그냥 떨어져 있는 게 아니라 "원래 붙어 있었다"가 핵심. 떨어져 나간 자리가 B.',
pic:bar(30,140,170)+A(100,118,20,1)+A(285,55,24)+arr('M124 104 Q190 30 255 52')+lab(190,40,'off'),
ex:[['take off your shoes','신발이 발에서 떨어져 나감','벗다'],['The plane took off.','비행기가 땅에서 떨어져 나감','이륙하다'],['turn off the light','전기가 전등에서 떨어져 나감','끄다'],['call off the game','경기가 일정에서 떨어져 나감','취소하다'],['put off the meeting','회의를 오늘 일정에서 떼어 놓음','미루다'],['30% off','30%가 가격에서 떨어져 나감','할인']],
quiz:[['The company laid off 200 workers.','직원이 회사에서 떨어져 나감 → 해고하다'],['He dozed off in class.','정신이 깨어 있는 상태에서 떨어져 나감 → 꾸벅 잠들다'],['The milk went off.','우유가 신선한 상태에서 떨어져 나감 → 상하다']]},

{id:'up',kind:'전치사',core:'아래에서 <b>위로</b> 올라가고, 올라가서 <b>끝까지 꽉 찬다</b>',note:'위로 → 눈에 띄게 드러남, 꼭대기까지 → 완전히·다 끝냄.',
pic:`<line x1="20" y1="170" x2="150" y2="170" stroke="var(--ink)" stroke-width="2"/>`+A(80,148,18,1)+A(80,42,20)+arr('M80 126 L80 70')+lab(115,100,'up')+`<path d="M205 50 L215 170 L275 170 L285 50" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M207 58 L283 58 L275 168 L215 168 Z" fill="var(--red)" opacity=".25"/>`+lab(245,40,'끝까지 꽉',18),
ex:[['stand up','몸이 위로 올라감','일어서다'],['Prices went up.','가격이 위로 올라감','오르다'],['show up','시야 위로 올라와 드러남','나타나다'],['eat it up','접시가 빌 때까지 끝까지','다 먹어치우다'],['fill up the tank','탱크가 꼭대기까지 꽉','가득 채우다'],['clean up the room','방을 끝까지 다','싹 치우다']],
quiz:[['We used up all the paper.','종이를 끝까지 다 씀 → 다 써버리다'],['Cheer up!','기분이 위로 올라감 → 기운 내'],['She brought up the topic.','화제를 위로 올려 모두에게 보이게 함 → 꺼내다']]},

{id:'out',kind:'전치사',core:'<b>안에서 밖으로</b> 나온다',note:'밖으로 나와 → 드러남·알게 됨, 전부 나가서 → 바닥남, 머릿속에서 현실로 → 실행.',
pic:`<circle cx="110" cy="100" r="66" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="60" y="52" font-size="20">B</text>`+A(110,100,18,1)+A(285,100,22)+arr('M130 100 L255 100')+lab(215,86,'out'),
ex:[['go out','몸이 집 안에서 밖으로','나가다'],['find out the truth','숨어 있던 사실이 밖으로 드러남','알아내다'],['point out a mistake','실수를 손가락으로 밖에 꺼내 보임','지적하다'],['We ran out of milk.','우유가 다 밖으로 나가 바닥남','다 떨어지다'],['carry out a plan','계획을 머릿속에서 현실로 꺼냄','실행하다']],
quiz:[['I can\'t figure it out.','답을 머릿속 밖으로 꺼내 모양을 잡음 → 이해하다·알아내다'],['Her red coat stands out.','무리 밖으로 튀어나와 서 있음 → 눈에 띄다'],['My shoes wore out.','닳고 닳아 다 빠져나감 → 닳아 못 쓰게 되다']]},

{id:'on',kind:'전치사',core:'B에 <b>딱 붙어서</b>, 붙은 채로 <b>계속 이어진다</b>',note:'"위에"가 아니라 "접촉". 벽에 붙어도, 천장에 붙어도 on. 붙어 있는 동안은 계속 → 진행·작동.',
pic:bar(30,120,260)+A(110,98,20)+`<line x1="92" y1="118" x2="128" y2="118" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/>`+lab(110,170,'붙음',18)+arr('M150 92 L270 92',3)+lab(212,78,'계속 on'),
ex:[['put on a jacket','재킷이 몸에 붙음','입다'],['turn on the TV','전기가 TV에 붙음','켜다'],['It depends on you.','매달려 붙어 있음','~에 달려 있다'],['Go on.','하던 일에 붙은 채 계속','계속해'],['on Monday','그 날짜에 붙어서 일어남','월요일에']],
quiz:[['Carry on working.','일에 붙은 채 계속 나름 → 계속하다'],['Hold on a second.','전화에 붙잡고 붙어 있음 → 잠깐 기다려'],['Can I try this on?','몸에 붙여 봄 → 입어 보다']]},

{id:'down',kind:'전치사',core:'위에서 <b>아래로</b> 내려간다',note:'아래로 → 줄어듦·약해짐, 바닥에 닿아 → 고정됨(적어 둠), 무너져 → 멈춤.',
pic:A(70,38,18,1)+A(70,140,20)+`<line x1="20" y1="162" x2="130" y2="162" stroke="var(--ink)" stroke-width="2"/>`+arr('M70 58 L70 110')+lab(100,92,'down')+[0,1,2].map(i=>`<rect x="${180+i*48}" y="${60+i*32}" width="34" height="${100-i*32}" rx="4" fill="var(--red)" opacity="${.5-i*.12}"/>`).join('')+`<line x1="170" y1="162" x2="320" y2="162" stroke="var(--ink)" stroke-width="2"/>`+lab(250,40,'줄어듦',18),
ex:[['sit down','몸이 아래로','앉다'],['slow down','속도가 아래로','속도를 줄이다'],['write it down','말을 종이 위에 내려 고정','적어 두다'],['turn down the offer','제안을 아래로 꺾음','거절하다'],['My car broke down.','부서져 주저앉음','고장 나다']],
quiz:[['Calm down.','흥분이 아래로 가라앉음 → 진정해'],['I\'m cutting down on sugar.','설탕 양을 잘라 아래로 → 줄이다'],['Don\'t let me down.','내 기대를 아래로 떨어뜨림 → 실망시키다']]},

{id:'over',kind:'전치사',core:'B 위로 <b>호를 그리며 넘어간다</b>',note:'넘어감 → 극복·끝남, 위를 덮음 → 전체를 훑음·장악함. 덮고만 있는 상태도 over.',
pic:B(170,140,28)+A(50,150,18,1)+A(295,150,20)+arr('M62 128 Q170 0 280 126')+lab(170,40,'over')+`<line x1="10" y1="170" x2="330" y2="170" stroke="var(--ink)" stroke-width="2"/>`,
ex:[['jump over the fence','울타리 위로 넘어감','뛰어넘다'],['get over a cold','감기를 넘어감','극복하다·낫다'],['The game is over.','경기의 끝을 넘어감','끝나다'],['look over the report','보고서 위를 덮듯 훑음','훑어보다'],['take over the company','회사를 위에서 덮어 차지','인수하다']],
quiz:[['Let me think it over.','문제 위를 처음부터 끝까지 넘어가며 생각 → 곰곰이 생각하다'],['He was run over by a car.','차가 사람 위를 넘어 지나감 → 치이다'],['all over the world','세계 위를 다 덮음 → 전 세계 곳곳에']]},

{id:'in',kind:'전치사',core:'B라는 <b>테두리 안에</b> 들어 있다',note:'공간만이 아니라 시간(5월 안), 언어(영어라는 틀 안), 상태(곤경 안)도 테두리로 본다.',
pic:`<circle cx="170" cy="100" r="72" fill="none" stroke="var(--red)" stroke-width="3"/><text x="104" y="52" font-size="22">B</text>`+A(170,104,24)+lab(275,40,'in'),
ex:[['in the box','상자 테두리 안','상자 안에'],['in May','5월이라는 기간 안','5월에'],['Say it in English.','영어라는 틀 안에 담아','영어로 말해'],['in trouble','곤경이라는 상태 안','곤경에 처한'],['in red','빨간색 안에 감싸인','빨간 옷을 입은']],
quiz:[['Fill in the form.','빈칸 안을 채움 → 작성하다'],['I\'ll be back in an hour.','한 시간이라는 테두리가 다 찬 뒤 → 한 시간 뒤에'],['The news finally sank in.','소식이 머릿속 안으로 가라앉음 → 실감 나다']]},

{id:'into',kind:'전치사',core:'밖에서 B 안으로 <b>들어가는 움직임</b>',note:'in은 "안에 있음", into는 "안으로 들어감". 들어가서 다른 모습이 되면 변화(turn into).',
pic:`<circle cx="235" cy="100" r="62" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="268" y="62" font-size="22">B</text>`+A(50,100,18,1)+A(232,108,22)+arr('M72 100 L204 106')+lab(125,85,'into'),
ex:[['walk into the room','몸이 방 안으로 들어감','방에 들어가다'],['The frog turned into a prince.','개구리가 왕자라는 모습 안으로','~로 변하다'],['run into an old friend','달리다 친구 안으로 쑥','우연히 마주치다'],['look into the problem','문제 안을 들여다봄','조사하다'],['translate it into Korean','한국어라는 틀 안으로 옮김','한국어로 번역하다']],
quiz:[['He\'s really into music.','음악 안으로 푹 들어가 있음 → 푹 빠져 있다'],['The car crashed into a tree.','차가 나무 안으로 박혀 들어감 → 들이받다'],['Someone broke into my house.','부수고 집 안으로 → 침입하다']]},

{id:'at',kind:'전치사',core:'B라는 <b>한 점</b>을 콕 찍는다',note:'넓이를 따지지 않고 점 하나로 본다. 지도 위 한 지점, 시계 위 한 시각, 겨누는 목표.',
pic:`<line x1="20" y1="135" x2="320" y2="135" stroke="var(--ink)" stroke-width="2"/>`+[60,110,160,260,310].map(x=>`<line x1="${x}" y1="128" x2="${x}" y2="142" stroke="var(--soft)" stroke-width="2"/>`).join('')+`<circle cx="210" cy="80" r="18" fill="var(--red)"/><circle cx="210" cy="80" r="7" fill="var(--card)"/><path d="M196 92 L210 133 L224 92 Z" fill="var(--red)"/>`+lab(210,172,'B 한 점',18)+lab(110,80,'at'),
ex:[['wait at the door','문이라는 지점에서','문 앞에서 기다리다'],['at 3 o\'clock','3시라는 한 점에','3시에'],['Look at me.','시선이 나라는 점에 꽂힘','나를 봐'],['They laughed at him.','웃음이 그 사람을 겨냥','비웃다'],['drive at 100 km/h','속도계의 한 점','시속 100으로']],
quiz:[['She is good at math.','수학이라는 점에서 잘함 → 수학을 잘한다'],['Aim at the target.','과녁이라는 점을 겨눔 → 겨냥하다'],['At first, I hated it.','처음이라는 시점에 → 처음에는']]},

{id:'by',kind:'전치사',core:'B <b>바로 옆</b>에 있거나, B 옆을 <b>거쳐 지나간다</b>',note:'옆을 거쳐 감 → 수단(버스를 거쳐), 만든 사람(그 손을 거쳐), 기한(금요일 옆에 닿기 전에).',
pic:B(170,80,26)+A(60,150,18,1)+A(290,150,20)+arr('M80 150 L266 150')+lab(170,180,'by'),
ex:[['sit by the window','창문 바로 옆','창가에 앉다'],['go by bus','버스를 거쳐서','버스로 가다'],['A car went by.','내 옆을 거쳐 지나감','지나가다'],['Finish it by Friday.','금요일 옆에 닿기 전까지','금요일까지'],['a song written by her','그녀의 손을 거쳐','그녀가 쓴']],
quiz:[['Time goes by so fast.','시간이 옆을 지나감 → 흐르다'],['Drop by my office.','사무실 옆에 잠깐 떨어짐 → 들르다'],['Check them one by one.','하나 옆에 또 하나 → 하나씩']]},

{id:'for',kind:'전치사',core:'B를 <b>향해</b> 간다 (B가 목적지)',note:'아직 닿지 않고 향하고 있는 그림. 향하는 곳 → 목적·대상·이유, 그만큼을 향해 쭉 → 기간, 맞바꿈 → 값.',
pic:A(60,100,22)+B(282,100,24)+`<path d="M86 100 L248 100" fill="none" stroke="var(--red)" stroke-width="4" stroke-dasharray="12 9" stroke-linecap="round" marker-end="url(#h)"/>`+lab(165,85,'for')+lab(282,148,'목적지',18),
ex:[['leave for Seoul','서울을 향해','서울로 떠나다'],['a gift for you','선물이 너를 향함','너를 위한 선물'],['wait for the bus','버스를 향해 기다림','버스를 기다리다'],['Thanks for your help.','고마움이 도움을 향함','도와줘서 고마워'],['for 3 years','3년이라는 길이를 향해 쭉','3년 동안']],
quiz:[['I paid $5 for it.','5달러가 그 물건을 향해 맞바뀜 → 그 값으로 주다'],['I\'m looking for my key.','눈이 열쇠를 향함 → 찾다'],['"UN" stands for "United Nations".','그것을 향해 대신 서 있음 → 나타내다·뜻하다']]},

{id:'through',kind:'전치사',core:'B의 한쪽으로 들어가 <b>뚫고 반대쪽으로 나온다</b>',note:'관통 → 처음부터 끝까지, 힘든 일을 끝까지 겪어 냄, 통과.',
pic:`<rect x="120" y="60" width="100" height="80" rx="8" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="170" y="48" text-anchor="middle" font-size="22">B</text>`+A(50,100,18,1)+A(292,100,20)+arr('M70 100 L268 100')+lab(170,172,'through'),
ex:[['walk through the park','공원 한쪽에서 반대쪽으로','공원을 지나가다'],['look through the window','창을 뚫고 봄','창문으로 보다'],['read through the book','책을 처음부터 끝까지','끝까지 읽다'],['go through hard times','힘든 시기를 뚫고 감','힘든 일을 겪다'],['Monday through Friday','월요일부터 금요일 끝까지','월~금요일']],
quiz:[['I got through the exam.','시험을 뚫고 나옴 → 통과하다·해내다'],['The deal fell through.','거래가 구멍을 뚫고 빠져 떨어짐 → 무산되다'],['I\'m through with him.','그 사람과의 일을 끝까지 지나옴 → 끝났다']]},

{id:'across',kind:'전치사',core:'B의 표면을 <b>가로질러 건너편으로</b>',note:'through는 안을 뚫고, across는 평평한 면을 가로지른다. 건너편 → 마주침, 상대에게 전달됨.',
pic:`<rect x="120" y="20" width="100" height="150" fill="var(--redbg)"/><line x1="120" y1="20" x2="120" y2="170" stroke="var(--ink)" stroke-width="2"/><line x1="220" y1="20" x2="220" y2="170" stroke="var(--ink)" stroke-width="2"/><text x="170" y="48" text-anchor="middle" font-size="22">B</text>`+A(60,110,18,1)+A(285,110,20)+arr('M80 110 L262 110')+lab(170,160,'across'),
ex:[['swim across the river','강을 가로질러','헤엄쳐 건너다'],['the shop across the street','길 건너편','길 건너 가게'],['across the country','나라 전체를 가로질러','전국에'],['come across an old photo','가다가 가로질러 마주침','우연히 발견하다'],['get the message across','메시지가 상대편으로 건너감','이해시키다']],
quiz:[['I ran across her at the mall.','달리다 가로질러 마주침 → 우연히 만나다'],['He sat across from me.','내 건너편 → 마주 보고 앉다'],['Her idea came across clearly.','생각이 듣는 쪽으로 건너감 → 잘 전달되다']]},

{id:'away',kind:'전치사',core:'B에서 <b>점점 멀어져 간다</b>',note:'off는 붙어 있다가 떨어지는 순간, away는 거리가 계속 벌어지는 것. 멀어져 → 사라짐, 없어짐.',
pic:B(50,110,22)+A(120,110,17,1)+A(190,110,17,1)+A(290,110,20)+arr('M80 62 L305 62')+lab(190,45,'away'),
ex:[['Go away!','멀어져 가','저리 가'],['throw away trash','멀리 던짐','버리다'],['put away the dishes','멀리 제자리로','치우다'],['The pain went away.','통증이 멀어짐','사라지다'],['It\'s 2 km away.','2km 멀어져 있음','2km 떨어진 곳']],
quiz:[['They gave away free samples.','멀리 내줌 → 나눠 주다·공짜로 주다'],['My grandfather passed away.','멀리 지나감 → 돌아가시다'],['The boy ran away from home.','집에서 멀어지게 달림 → 도망가다·가출하다']]},

{id:'back',kind:'전치사',core:'원래 있던 곳으로 <b>되돌아온다</b> (또는 뒤쪽으로)',note:'되돌아옴 → 다시, 받은 만큼 돌려줌, 뒤로 물러섬·억누름.',
pic:A(65,120,22)+A(275,120,20,1)+arr('M275 96 Q170 -5 80 94')+lab(170,40,'back')+lab(65,172,'원래 자리',16),
ex:[['come back','원래 자리로','돌아오다'],['Call me back.','전화가 되돌아옴','다시 전화해 줘'],['pay back the money','받은 만큼 되돌려 줌','갚다'],['look back on my life','뒤를 봄','돌아보다'],['Step back!','뒤로','물러서']],
quiz:[['She held back her tears.','눈물을 뒤에 붙잡아 둠 → 참다'],['Let\'s get back to work.','일로 되돌아감 → 다시 일하자'],['He fought back.','되받아 싸움 → 반격하다']]},

{id:'about',kind:'전치사',core:'B <b>주변을 이리저리</b> 맴돈다',note:'B 둘레 여기저기 → ~에 관해(주제 주변을 다룸), 대략(그 숫자 근처), 막 ~하려는 참(그 일 바로 근처).',
pic:B(170,100,24)+`<path d="M105 58 Q170 18 245 62 Q300 108 250 145 Q170 190 108 146 Q55 100 105 58" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 7"/>`+arr('M92 52 L114 70',3)+arr('M262 54 L240 72',3)+arr('M88 150 L112 134',3)+arr('M268 150 L244 134',3)+lab(305,30,'about')+lab(170,182,'B 주변 이리저리',16),
ex:[['talk about music','음악 주변을 이야기','음악에 관해 이야기하다'],['about 10 people','10 근처','약 10명'],['walk about town','동네 여기저기','돌아다니다'],['What is the book about?','책이 무엇을 둘러싸고','무슨 내용이야'],['I was about to leave.','떠나기 바로 근처','막 떠나려던 참']],
quiz:[['It brought about big changes.','변화를 주변으로 불러옴 → 일으키다'],['How about pizza?','피자 쪽은 → 피자 어때?'],['Don\'t worry about me.','내 주변을 맴돌며 걱정 → 걱정하다']]},

{id:'around',kind:'전치사',core:'B를 <b>빙 둘러싸며</b> 돈다',note:'about보다 "빙 도는 원"이 또렷하다. 빙 돎 → 뒤돎, 둘러봄, 피해 돌아감, 대략(그 근처 둘레).',
pic:B(170,100,26)+`<circle cx="170" cy="100" r="62" fill="none" stroke="var(--red)" stroke-width="3"/>`+arr('M228 78 Q236 104 226 128',3)+arr('M112 122 Q104 96 114 72',3)+lab(290,40,'around'),
ex:[['walk around the lake','호수를 빙 돌아','호수를 한 바퀴 돌다'],['Turn around.','몸을 빙 돌림','뒤돌아'],['look around the shop','주위를 빙','둘러보다'],['around 5 o\'clock','5시 둘레','5시쯤'],['get around the rule','규칙을 빙 둘러 피해 감','규칙을 피하다']],
quiz:[['Let me show you around.','주변을 빙 보여 줌 → 구경시켜 주다'],['The news went around fast.','소식이 빙 돎 → 퍼지다'],['She came around to see me.','빙 돌아 내게 옴 → 들르다']]},

{id:'with',kind:'전치사',core:'A가 B를 <b>곁에 데리고 함께</b> 있다',note:'함께 → 손에 든 도구, 몸에 지닌 특징, 함께 맞붙는 상대.',
pic:`<rect x="78" y="58" width="184" height="84" rx="42" fill="none" stroke="var(--red)" stroke-width="3"/>`+A(122,100,24)+B(218,100,24)+lab(170,172,'with'),
ex:[['Come with me.','나와 함께','같이 가자'],['cut it with a knife','칼을 손에 함께 들고','칼로 자르다'],['a girl with long hair','긴 머리를 함께 지닌','머리가 긴 소녀'],['I agree with you.','너와 함께 서 있음','네 말에 동의해'],['fight with him','그와 함께 맞붙어','그와 싸우다']],
quiz:[['How do we deal with this problem?','문제를 끼고 함께 다룸 → 처리하다'],['What\'s wrong with you?','너와 함께 있는 잘못 → 너 왜 그래?'],['I\'m with you on that.','그 일에 너와 함께 → 동의해']]},

{id:'under',kind:'전치사',core:'B <b>아래에 덮여</b> 있다',note:'over의 반대. 덮개 아래 → 영향·통제·압박을 받는 중, 기준선 아래 → 미만, 어떤 일 아래 → 그 일이 진행 중.',
pic:`<path d="M90 80 Q170 20 250 80" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/>`+B(170,40,20)+A(170,115,24)+`<line x1="40" y1="145" x2="300" y2="145" stroke="var(--ink)" stroke-width="2"/>`+lab(285,85,'under'),
ex:[['under the table','책상 아래','책상 밑에'],['children under 18','18이라는 선 아래','18세 미만'],['Everything is under control.','통제 아래 덮여 있음','다 통제되고 있어'],['The bridge is under construction.','공사라는 덮개 아래','공사 중이다'],['work under pressure','압박 아래에서','압박을 받으며 일하다']],
quiz:[['The road is under repair.','수리 아래 덮여 있음 → 수리 중이다'],['She is under a lot of stress.','많은 스트레스 아래 → 스트레스를 많이 받는다'],['Under the new law, smoking is banned.','새 법 아래에서 → 새 법에 따라']]},

{id:'against',kind:'전치사',core:'B에 <b>맞서서 부딪친다</b>',note:'서로 반대 방향으로 밀어붙이는 그림. 맞섬 → 반대·대결, 맞댐 → 기대다, 미리 맞섬 → 대비.',
pic:A(60,100,24)+B(280,100,24)+arr('M90 100 L160 100',6)+arr('M250 100 L180 100',6)+lab(170,60,'against'),
ex:[['fight against the enemy','적에 맞서','적과 싸우다'],['I\'m against the plan.','계획에 맞서 있음','그 계획에 반대야'],['lean against the wall','벽에 몸을 맞댐','벽에 기대다'],['walk against the wind','바람에 맞서','바람을 거슬러 걷다'],['protect your skin against the sun','햇빛에 맞서 막음','햇빛으로부터 지키다']],
quiz:[['It\'s against the law.','법에 맞섬 → 불법이다'],['Save money against a rainy day.','궂은 날에 미리 맞섬 → 만일에 대비해 저축해'],['Korea against Brazil','한국이 브라질에 맞섬 → 한국 대 브라질']]},

{id:'to',kind:'전치사',core:'B라는 <b>도착점까지</b> 가서 닿는다',note:'for는 향하기만 하고, to는 도착한다. 도착점 → 받는 사람, 결과, 범위의 끝(~까지).',
pic:A(55,100,22)+`<line x1="290" y1="45" x2="290" y2="160" stroke="var(--ink)" stroke-width="2"/><path d="M290 45 L325 58 L290 71 Z" fill="var(--red)"/>`+arr('M80 100 L282 100')+lab(180,85,'to')+lab(290,182,'도착점 B',16),
ex:[['go to school','학교까지','학교에 가다'],['Give it to me.','나에게 도착','나한테 줘'],['from 9 to 5','5시까지','9시부터 5시까지'],['listen to music','귀가 음악에 닿음','음악을 듣다'],['To my surprise, he won.','놀람이라는 결과에 도착','놀랍게도']],
quiz:[['The glass was broken to pieces.','조각이라는 결과까지 → 산산조각 났다'],['It\'s up to you.','너에게까지 올라가 닿음 → 너에게 달렸어'],['What happened to him?','그에게 도착한 일 → 그에게 무슨 일 있었어?']]},

{id:'from',kind:'전치사',core:'B라는 <b>출발점에서</b> 나온다',note:'to의 반대. 출발점 → 출신, 시작 시각, 재료, 원인, 그리고 거기서 떼어 놓음(막다).',
pic:`<line x1="50" y1="45" x2="50" y2="160" stroke="var(--ink)" stroke-width="2"/><path d="M50 45 L85 58 L50 71 Z" fill="var(--red)"/>`+lab(50,182,'출발점 B',16)+A(85,110,16,1)+A(285,110,22)+arr('M104 110 L258 110')+lab(180,95,'from'),
ex:[['I\'m from Korea.','한국에서 출발','한국 출신이야'],['from 9 to 5','9시에서 출발','9시부터'],['Cheese is made from milk.','우유에서 나옴','우유로 만든다'],['He suffers from headaches.','두통에서 나온 고통','두통을 앓다'],['It\'s different from mine.','출발점이 다름','내 것과 달라']],
quiz:[['The rain kept us from going out.','나가는 것에서 떼어 둠 → 못 나가게 막았다'],['He died from overwork.','과로에서 나온 죽음 → 과로로 죽었다'],['It\'s far from perfect.','완벽에서 멀리 떨어짐 → 전혀 완벽하지 않다']]},

{id:'along',kind:'전치사',core:'길쭉한 B를 <b>따라 나란히</b> 쭉 간다',note:'선을 따라감 → 함께 따라감, 일이 진행되어 감.',
pic:`<rect x="20" y="120" width="300" height="34" rx="6" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="170" y="144" text-anchor="middle" font-size="22">B</text>`+A(55,92,18,1)+A(275,92,20)+arr('M78 92 L250 92')+lab(165,76,'along'),
ex:[['walk along the river','강을 따라','강을 따라 걷다'],['along the way','가는 길을 따라','가는 도중에'],['Come along!','나를 따라와','같이 가자'],['get along with friends','친구와 나란히 잘 감','사이좋게 지내다'],['sing along','노래를 따라','따라 부르다']],
quiz:[['How is the work coming along?','일이 길을 따라 어떻게 오고 있나 → 잘 되어 가?'],['Bring an umbrella along.','우산을 데리고 따라감 → 챙겨 가'],['I just played along.','상대 장단을 따라감 → 그냥 맞춰 줬어']]},

{id:'behind',kind:'전치사',core:'B의 <b>뒤에 (가려져)</b> 있다',note:'뒤에 가려짐 → 숨은 원인·배후, 뒤처짐, 이미 지나간 것.',
pic:A(195,85,24)+`<circle cx="160" cy="105" r="46" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="160" y="113" text-anchor="middle" font-size="22">B</text>`+lab(280,60,'behind')+lab(270,82,'A는 뒤에 숨음',14),
ex:[['behind the door','문 뒤에','문 뒤에'],['Who is behind this?','이 일 뒤에 숨은 사람','누가 꾸민 거야'],['fall behind in class','뒤로 처짐','수업에 뒤처지다'],['We\'re behind schedule.','일정 뒤에','예정보다 늦었다'],['I left my bag behind.','뒤에 두고 옴','가방을 두고 왔다']],
quiz:[['The worst is behind us.','최악은 우리 뒤에 → 최악은 지나갔다'],['Don\'t worry, I\'m behind you.','네 뒤에서 받쳐 줌 → 응원할게'],['the reason behind his choice','선택 뒤에 가려진 이유 → 숨은 이유']]},

{id:'beyond',kind:'전치사',core:'B라는 선을 넘어 <b>그 너머에</b>',note:'over는 넘어가는 동작, beyond는 넘어간 그 너머 자리. 한계선 너머 → 능력·이해·통제를 넘어섬.',
pic:`<line x1="160" y1="30" x2="160" y2="170" stroke="var(--ink)" stroke-width="4"/>`+lab(140,30,'B 선',16)+`<rect x="168" y="30" width="160" height="140" fill="var(--redbg)"/>`+A(70,110,18,1)+A(255,110,22)+lab(255,62,'beyond'),
ex:[['beyond the mountains','산 너머','산 너머에'],['It\'s beyond my control.','내 통제선 너머','어쩔 수 없어'],['rich beyond belief','믿음의 선 너머','믿기 힘들 만큼 부자'],['beyond doubt','의심의 선 너머','의심의 여지 없이'],['The car is beyond repair.','고칠 수 있는 선 너머','고칠 수 없다']],
quiz:[['Math is beyond me.','내 이해의 선 너머 → 수학은 이해가 안 돼'],['It went beyond my expectations.','기대의 선 너머 → 기대 이상이었다'],['beautiful beyond words','말의 선 너머 → 말로 다 못 할 만큼 아름다운']]},

{id:'between',kind:'전치사',core:'<b>둘 사이</b>에 끼어 있다',note:'딱 둘(또는 하나하나 구분되는 것들) 사이. 셋 이상 무리 속에 섞여 있으면 among.',
pic:B(70,100,24)+`<circle cx="270" cy="100" r="24" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="270" y="107" text-anchor="middle" font-size="22">C</text>`+A(170,100,22)+`<path d="M104 72 L104 128 M236 72 L236 128" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`+lab(170,55,'between'),
ex:[['between you and me','너와 나 사이','우리끼리 얘긴데'],['between 2 and 3 o\'clock','2시와 3시 사이','2시에서 3시 사이'],['choose between two jobs','둘 사이에서','둘 중에 고르다'],['the difference between them','둘 사이에 있는 것','둘의 차이'],['Let\'s split it between us.','우리 둘 사이에서 나눔','둘이 나누자']],
quiz:[['Read between the lines.','줄과 줄 사이를 읽음 → 숨은 뜻을 읽어'],['There\'s nothing between us.','우리 사이엔 아무것도 → 우린 아무 사이 아니야'],['I eat snacks in between meals.','끼니 사이에 → 중간중간']]},

{id:'after',kind:'전치사',core:'B의 <b>뒤를 따라</b> 온다',note:'순서상 뒤 → ~ 후에, 뒤를 쫓음 → 찾다·노리다, 뒤를 따라 봐줌 → 돌보다.',
pic:B(270,100,24)+A(90,100,22)+A(35,100,14,1)+arr('M116 100 L240 100')+lab(180,85,'after')+lab(270,150,'앞서 가는 B',14),
ex:[['after lunch','점심 뒤에','점심 먹고'],['Repeat after me.','내 뒤를 따라','따라 해'],['The police are after him.','그의 뒤를 쫓음','경찰이 그를 쫓고 있다'],['look after my dog','뒤를 따라 봐줌','개를 돌보다'],['named after his grandfather','할아버지 뒤를 따라','할아버지 이름을 딴']],
quiz:[['What are you after?','무엇의 뒤를 쫓나 → 원하는 게 뭐야?'],['day after day','하루 뒤에 또 하루 → 매일매일'],['She takes after her mother.','엄마 뒤를 따라 가져옴 → 엄마를 닮았다']]},

{id:'put',forms:['puts', 'putting'],kind:'동사',core:'무언가를 움직여 <b>어떤 자리에 놓는다</b>',note:'어디에 놓느냐(뒤에 오는 전치사)가 뜻을 정한다. 생각을 말 속에 놓으면 "말하다".',
pic:`<circle cx="70" cy="60" r="20" fill="var(--card)" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/><text x="70" y="67" text-anchor="middle" font-size="22" opacity=".55">B</text>`+`<rect x="200" y="125" width="110" height="40" rx="6" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5"/>`+B(255,112,20)+arr('M92 66 Q190 40 232 100')+lab(255,182,'자리',18)+lab(150,40,'put'),
ex:[['put the cup on the table','컵을 탁자 자리에 놓음','놓다'],['put on a hat','모자를 머리에 붙여 놓음','쓰다·입다'],['put off the trip','여행을 오늘 일정에서 떼어 놓음','미루다'],['put away the toys','장난감을 멀리 제자리에 놓음','치우다'],['To put it simply, …','생각을 쉬운 말 속에 놓음','쉽게 말하면']],
quiz:[['Put your phone down.','폰을 아래에 놓음 → 내려놓다'],['She put forward a new idea.','생각을 앞에 내놓음 → 제안하다'],['I put aside $10 a week.','돈을 옆에 따로 놓음 → 따로 모아 두다']]},

{id:'take',forms:['takes', 'took', 'taken', 'taking'],kind:'동사',core:'손을 뻗어 <b>잡아서 내 쪽으로 가져온다</b>',note:'내 것으로 잡는 것이 핵심. 버스를 "잡고"(타다), 시간을 "가져가고"(걸리다), 약을 "몸에 들이고"(먹다).',
pic:`<circle cx="245" cy="100" r="70" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 6"/>`+lab(245,24,'A의 영역',16)+A(255,100,26)+B(55,100,20)+arr('M78 100 L212 100')+lab(140,86,'take'),
ex:[['take a bus','버스를 내 탈것으로 잡음','타다'],['It takes 2 hours.','일이 내 시간 2시간을 가져감','걸리다'],['take medicine','약을 몸 안으로 가져옴','먹다·복용하다'],['take a photo','장면을 잡아 가져옴','찍다'],['take after his father','아빠의 모습을 뒤따라 가져옴','닮다']],
quiz:[['The meeting took place in Seoul.','회의가 서울이라는 자리를 차지 → 열리다·일어나다'],['It\'s a lot to take in.','정보를 머릿속 안으로 들임 → 받아들이다·이해하다'],['Can you take over my shift?','내 근무를 넘겨받아 가져감 → 대신 맡다']]},
{id:'get',forms:['gets','got','gotten','getting'],kind:'동사',core:'없던 상태에서 <b>어떤 것·상태에 도달해 갖게 된다</b>',note:'물건에 도달 → 받다·사다, 장소에 도달 → 도착, 상태에 도달 → ~하게 되다, 뜻에 도달 → 알아듣다.',
pic:`<rect x="200" y="40" width="120" height="110" rx="14" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 6"/><text x="260" y="70" text-anchor="middle" font-size="20">B 상태</text>`+A(60,105,18,1)+A(260,112,20)+arr('M82 105 L236 110')+lab(150,90,'get'),
ex:[['I got a letter.','편지에 도달해 갖게 됨','받다'],['get home','집에 도달','집에 도착하다'],['Don\'t get angry.','화난 상태에 도달','화내지 마'],['I get it.','뜻이 내게 도달','알겠어'],['get on the bus','버스에 붙는 상태에 도달','버스를 타다']],
quiz:[['You\'ll get over it.','그 일 위를 넘어 도달 → 극복하다'],['Do you get along with him?','그와 나란히 가는 상태에 도달 → 잘 지내다'],['Get rid of that junk.','잡동사니가 없는 상태에 도달 → 없애다']]},

{id:'give',forms:['gives','gave','given','giving'],kind:'동사',core:'내 것을 <b>상대 쪽으로 내보낸다</b>',note:'take의 반대 방향. 물건만이 아니라 말·소리·냄새·힘도 내보낸다. 다 내보내고 물러서면 포기·굴복.',
pic:`<circle cx="85" cy="100" r="64" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 6"/>`+lab(85,24,'A의 영역',16)+A(80,100,26)+B(290,100,20)+arr('M110 100 L266 100')+lab(200,85,'give'),
ex:[['Give me a call.','전화를 내게 내보냄','전화해 줘'],['give a speech','말을 청중에게 내보냄','연설하다'],['Don\'t give up.','위로 다 내줘 버림','포기하지 마'],['He finally gave in.','상대 영역 안으로 나를 내줌','굴복하다'],['Give it back.','되돌려 내보냄','돌려줘']],
quiz:[['The flowers give off a sweet smell.','냄새를 몸에서 떼어 내보냄 → 풍기다'],['Don\'t give away the ending.','결말을 멀리 내보냄 → 누설하다'],['They gave out flyers.','밖으로 여기저기 내보냄 → 나눠 주다']]},

{id:'turn',forms:['turns','turned','turning'],kind:'동사',core:'축을 중심으로 <b>방향을 돌린다</b>',note:'방향이 바뀜 → 상태가 바뀜(빨개지다), 스위치를 돌림 → 켜고 끔, 돌아가며 오는 것 → 차례.',
pic:`<circle cx="110" cy="100" r="6" fill="var(--ink)"/>`+lab(110,128,'축',16)+`<path d="M110 50 A50 50 0 1 1 60 100" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round" marker-end="url(#h)"/>`+arr('M215 160 L215 70 L305 70')+lab(262,110,'방향 바뀜',16)+lab(110,182,'turn'),
ex:[['Turn left.','방향을 왼쪽으로 돌림','좌회전해'],['turn on the light','스위치를 돌려 붙임','불을 켜다'],['The leaves turned red.','색이 빨강 쪽으로 돌아감','빨개지다'],['It\'s your turn.','돌아가다 너에게 온 순서','네 차례야'],['turn down the offer','아래로 돌려 꺾음','거절하다']],
quiz:[['The story turned out to be true.','결국 밖으로 돌아 드러남 → ~로 밝혀지다'],['He didn\'t turn up.','위로 돌아 나타나지 않음 → 안 나타났다'],['She turned to her friend for help.','친구 쪽으로 몸을 돌림 → 의지하다']]},

{id:'come',forms:['comes','came','coming'],kind:'동사',core:'<b>기준점(말하는 나) 쪽으로 다가온다</b>',note:'go의 반대. 다가옴 → 도착, 생겨남, 어떤 상태에 이름(꿈이 이루어지다).',
pic:`<line x1="295" y1="45" x2="295" y2="160" stroke="var(--ink)" stroke-width="2"/>`+lab(295,32,'여기 (나)',16)+A(50,105,18,1)+A(255,105,20)+arr('M72 105 L230 105')+lab(150,90,'come'),
ex:[['Come here.','이쪽으로 다가와','이리 와'],['Spring has come.','봄이 여기로 다가옴','봄이 왔다'],['My dream came true.','참인 상태로 다가옴','꿈이 이루어졌다'],['come up with an idea','생각이 위로 다가옴','생각해 내다'],['Where do you come from?','어디에서 여기로','어디 출신이야']],
quiz:[['I came across this book.','가로질러 다가옴 → 우연히 발견하다'],['How come you\'re late?','어떻게 이렇게 됐나 → 왜?'],['He came down with a cold.','감기가 아래로 덮쳐 옴 → 감기에 걸렸다']]},

{id:'go',forms:['goes','went','gone','going'],kind:'동사',core:'기준점에서 <b>멀어져 떠나간다</b>',note:'come의 반대. 떠나감 → 일이 흘러감(진행), 원래 상태에서 멀어짐 → 나쁘게 변함(상하다, 잘못되다).',
pic:`<line x1="45" y1="45" x2="45" y2="160" stroke="var(--ink)" stroke-width="2"/>`+lab(45,32,'여기 (나)',16)+A(85,105,18,1)+A(290,105,20)+arr('M108 105 L266 105')+lab(185,90,'go'),
ex:[['go to school','학교로 떠나감','학교에 가다'],['The meat went bad.','신선한 상태에서 멀어짐','상하다'],['How did it go?','일이 어떻게 흘러갔나','어떻게 됐어'],['Go on.','붙은 채로 계속 감','계속해'],['The lights went out.','불이 밖으로 떠나감','꺼지다']],
quiz:[['Everything went wrong.','옳은 상태에서 멀어짐 → 다 틀어졌다'],['She went through a lot.','많은 일을 뚫고 감 → 많은 일을 겪었다'],['The alarm went off.','붙어 있던 자리에서 떨어져 나가 터짐 → 울렸다']]},

{id:'keep',forms:['keeps','kept','keeping'],kind:'동사',core:'<b>계속 붙잡아</b> 그 상태 그대로 둔다',note:'놓지 않고 유지 → 가지고 있다, 계속 ~하다, 약속을 지키다.',
pic:A(120,85,24)+B(185,85,16)+`<path d="M138 112 Q170 135 200 104" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`+arr('M50 160 L300 160',3)+lab(175,148,'계속 그대로',16)+lab(270,50,'keep'),
ex:[['Keep the change.','거스름돈을 계속 갖고 있음','잔돈은 가지세요'],['Keep going.','가는 상태를 유지','계속 가'],['keep a promise','약속을 붙잡아 둠','약속을 지키다'],['keep a diary','일기를 계속 붙잡고','일기를 쓰다'],['Keep quiet.','조용한 상태 유지','조용히 해']],
quiz:[['I can\'t keep up with the class.','수업과 같은 높이를 유지 → 따라가다'],['Keep away from the fire.','멀리 떨어진 상태 유지 → 불 가까이 가지 마'],['Let\'s keep in touch.','연락이 닿은 상태 유지 → 연락하고 지내자']]},

{id:'bring',forms:['brings','brought','bringing'],kind:'동사',core:'B를 <b>지니고 이쪽(기준점)으로 온다</b>',note:'come + 가지고. take는 가지고 저쪽으로 간다. 데려옴 → 어떤 결과를 가져옴(일으키다).',
pic:`<line x1="305" y1="45" x2="305" y2="165" stroke="var(--ink)" stroke-width="2"/>`+lab(305,32,'여기',16)+A(50,120,16,1)+A(150,125,22)+B(150,80,16)+arr('M178 125 L288 125')+lab(232,110,'bring'),
ex:[['Bring your book.','책을 지니고 이리로','책 가져와'],['bring a friend','친구를 데리고 이리로','친구를 데려오다'],['It brings back memories.','기억을 되가져옴','추억을 떠올리게 해'],['bring up a topic','화제를 위로 가져옴','꺼내다'],['bring up a child','아이를 위로 키워 올림','기르다']],
quiz:[['It brought about big changes.','변화를 주변으로 가져옴 → 일으키다'],['What brings you here?','무엇이 너를 여기로 가져왔나 → 여긴 웬일이야?'],['They brought down prices.','값을 아래로 가져옴 → 낮추다']]},

{id:'make',forms:['makes','made','making'],kind:'동사',core:'힘을 들여 <b>없던 것을 만들어 낸다</b>',note:'물건을 만듦 → 결과·상태를 만듦(~하게 시키다), 돈을 만듦(벌다), 일을 해냄(make it).',
pic:[0,1,2].map(i=>`<rect x="${30+i*26}" y="${80+(i%2)*26}" width="20" height="20" rx="3" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 4"/>`).join('')+`<rect x="215" y="60" width="84" height="84" rx="12" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><text x="257" y="110" text-anchor="middle" font-size="22">B</text>`+arr('M115 100 L200 100')+lab(155,85,'make')+lab(60,160,'재료',16),
ex:[['make a cake','케이크를 만들어 냄','만들다'],['make money','돈을 만들어 냄','돈을 벌다'],['You make me laugh.','웃는 결과를 만들어 냄','너 때문에 웃겨'],['make a mistake','실수를 만들어 냄','실수하다'],['You made it!','결과를 만들어 냄','해냈구나']],
quiz:[['He made up the whole story.','이야기를 끝까지 지어 만듦 → 꾸며 내다'],['I\'ll make up for lost time.','잃은 만큼 채워 만듦 → 만회하다'],['Make sure the door is locked.','확실한 상태를 만듦 → 꼭 확인해']]},

{id:'run',forms:['runs','ran','running'],kind:'동사',core:'<b>쉬지 않고 빠르게 계속 움직인다</b>',note:'달림 → 기계가 돌아감(작동), 가게를 돌림(운영), 물·코가 흐름, 쭉 이어짐(상영·계속).',
pic:`<circle cx="80" cy="100" r="32" fill="none" stroke="var(--ink)" stroke-width="2"/>`+[0,60,120].map(a=>`<line x1="${80+32*Math.cos(a*Math.PI/180)}" y1="${100+32*Math.sin(a*Math.PI/180)}" x2="${80-32*Math.cos(a*Math.PI/180)}" y2="${100-32*Math.sin(a*Math.PI/180)}" stroke="var(--soft)" stroke-width="2"/>`).join('')+`<path d="M80 54 A46 46 0 0 1 126 100" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round" marker-end="url(#h)"/>`+arr('M140 100 L315 100',5)+lab(228,85,'쉬지 않고 계속',18)+lab(80,165,'run'),
ex:[['run fast','빠르게 계속 움직임','빨리 달리다'],['run a shop','가게를 쉬지 않고 돌림','가게를 운영하다'],['The engine is running.','엔진이 계속 돌고 있음','작동 중이다'],['My nose is running.','콧물이 계속 흐름','콧물이 난다'],['The show runs for 2 hours.','공연이 쭉 이어짐','두 시간 동안 한다']],
quiz:[['We ran out of time.','시간이 다 밖으로 달려 나감 → 시간이 다 떨어졌다'],['I ran into my teacher.','달리다 안으로 쑥 → 우연히 마주쳤다'],['She is running for president.','대통령 자리를 향해 달림 → 출마하다']]},

{id:'carry',forms:['carries','carried','carrying'],kind:'동사',core:'B를 <b>몸에 지닌 채 옮겨 간다</b>',note:'지니고 이동 → 들고 가다, 실어 나르다, 늘 가지고 다니다, 하던 걸 끌고 계속 가다.',
pic:`<line x1="20" y1="148" x2="320" y2="148" stroke="var(--ink)" stroke-width="2"/>`+A(50,126,18,1)+A(150,124,22)+B(150,80,18)+arr('M180 124 L305 124')+lab(242,108,'carry'),
ex:[['carry a heavy bag','가방을 지니고 옮김','들고 가다'],['This bus carries 40 people.','40명을 싣고 옮김','40명이 탄다'],['I always carry cash.','현금을 늘 지니고 다님','가지고 다니다'],['Carry on.','붙인 채 계속 끌고 감','계속해'],['carry out a plan','계획을 밖으로 옮겨 냄','실행하다']],
quiz:[['Don\'t get carried away.','멀리 실려 가 버림 → 너무 들뜨지 마'],['Does this store carry shoes?','가게가 신발을 지니고 있음 → 신발을 파나요?'],['His words carry weight.','말이 무게를 지님 → 영향력이 있다']]},
{id:'break',forms:['breaks','broke','broken','breaking'],kind:'동사',core:'하나로 이어진 것을 <b>깨뜨려 조각낸다</b>',note:'깨짐 → 고장, 이어지던 흐름을 끊음 → 쉬다·규칙을 어기다·기록을 깨다, 껍질을 깨고 튀어나옴 → 터지다.',
pic:`<path d="M40 80 L150 80 L162 100 L150 120 L40 120 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M190 80 L300 80 L300 120 L190 120 L178 100 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M170 50 L160 72 L178 92 L162 112 L176 132 L166 150" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`+lab(170,182,'break'),
ex:[['break a glass','유리를 깨뜨림','깨다'],['break the rules','규칙을 깨뜨림','규칙을 어기다'],['Let\'s take a break.','일의 흐름을 끊음','좀 쉬자'],['break a world record','기록을 깨뜨림','세계 기록을 깨다'],['break the news','소식을 깨서 꺼냄','소식을 알리다']],
quiz:[['A fire broke out.','불이 껍질을 깨고 밖으로 → 불이 났다'],['They broke up last year.','관계가 깨져 끝까지 → 헤어졌다'],['My computer broke down.','깨져 주저앉음 → 고장 났다']]},

{id:'hold',forms:['holds','held','holding'],kind:'동사',core:'손으로 <b>꽉 쥐고 그대로 버틴다</b>',note:'keep은 오래 갖고 있음, hold는 지금 꽉 쥐고 있음. 쥠 → 붙잡다, 품다(수용), 행사를 붙잡아 열다, 기다리다.',
pic:B(170,100,26)+`<path d="M120 55 Q100 100 120 145" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/><path d="M220 55 Q240 100 220 145" fill="none" stroke="var(--red)" stroke-width="6" stroke-linecap="round"/>`+arr('M70 100 L102 100',3)+arr('M270 100 L238 100',3)+lab(170,182,'hold'),
ex:[['Hold my hand.','손을 꽉 쥠','손 잡아'],['The hall holds 500 people.','500명을 품고 있음','500명을 수용한다'],['hold a meeting','회의를 붙잡아 둠','회의를 열다'],['Hold on a minute.','붙잡고 기다림','잠깐만'],['Hold your breath.','숨을 쥐고 있음','숨 참아']],
quiz:[['I couldn\'t hold back my tears.','눈물을 뒤에 붙잡아 둠 → 눈물을 참다'],['Please hold the line.','전화선을 쥐고 기다림 → 끊지 말고 기다려 주세요'],['That rule still holds.','규칙이 버팀 → 여전히 유효하다']]},

{id:'look',forms:['looks','looked','looking'],kind:'동사',core:'<b>눈을 어떤 쪽으로 향한다</b>',note:'see는 저절로 눈에 들어옴, look은 일부러 눈을 돌림. 남이 나를 볼 때의 모습 → ~해 보이다.',
pic:`<path d="M30 100 Q70 62 110 100 Q70 138 30 100 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><circle cx="70" cy="100" r="12" fill="var(--ink)"/>`+B(285,100,24)+`<path d="M118 100 L250 100" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="8 7" marker-end="url(#h)"/>`+lab(185,85,'look'),
ex:[['Look at the sky.','눈을 하늘로 향함','하늘을 봐'],['You look tired.','남의 눈에 비친 모습','피곤해 보여'],['look for a job','눈을 일자리 쪽으로','일자리를 찾다'],['look up a word','단어를 사전에서 끌어올려 봄','단어를 찾아보다'],['I\'m looking forward to it.','눈을 앞으로 향함','그게 기대돼']],
quiz:[['Don\'t look down on others.','아래로 내려다봄 → 남을 깔보지 마'],['I look up to my dad.','위로 올려다봄 → 아빠를 존경해'],['Look out!','밖을 봐 → 조심해!']]},

{id:'set',forms:['sets','setting'],kind:'동사',core:'B를 <b>정해진 자리에 딱 맞춰 둔다</b>',note:'put은 그냥 놓음, set은 제자리에 맞춰 고정. 맞춰 둠 → 정하다·맞추다, 해가 자리로 내려앉음 → 지다, 출발 자세로 맞춤 → 출발하다.',
pic:`<path d="M200 150 L200 110 L230 110 L230 150 Z M200 150 L290 150 L290 110 L260 110 L260 150" fill="none" stroke="var(--ink)" stroke-width="2"/>`+`<rect x="40" y="40" width="30" height="40" rx="3" fill="var(--card)" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/><rect x="230" y="110" width="30" height="40" rx="3" fill="var(--red)" opacity=".6"/>`+arr('M78 58 Q200 30 243 100')+lab(150,40,'set')+lab(245,180,'딱 맞는 자리',14),
ex:[['set the table','그릇을 제자리에 맞춰 둠','상을 차리다'],['set an alarm','알람을 시각에 맞춤','알람을 맞추다'],['set a date','날짜를 고정','날짜를 정하다'],['The sun sets in the west.','해가 자리로 내려앉음','해가 진다'],['set a goal','목표를 박아 둠','목표를 세우다']],
quiz:[['He set up a company.','회사를 세워 고정 → 회사를 차렸다'],['We set off at dawn.','붙은 자리에서 떼며 출발 → 새벽에 출발했다'],['Set aside some money.','돈을 옆자리에 맞춰 둠 → 돈을 따로 떼어 둬']]},

{id:'let',forms:['lets','letting'],kind:'동사',core:'막지 않고 <b>하고 싶은 대로 놔둔다</b>',note:'make는 억지로 시킴, let은 문을 열어 두고 놔둠. 허락하다, 들여보내다, 내보내다.',
pic:`<line x1="160" y1="40" x2="160" y2="80" stroke="var(--ink)" stroke-width="4"/><line x1="160" y1="150" x2="160" y2="170" stroke="var(--ink)" stroke-width="4"/><line x1="160" y1="80" x2="225" y2="52" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>`+lab(240,40,'열린 문',14)+A(60,115,18,1)+A(280,115,22)+arr('M82 115 L254 115')+lab(110,100,'let'),
ex:[['Let me go.','내가 가게 놔둬','놔줘·보내 줘'],['Let\'s go.','우리가 가게 놔두자','가자'],['Let him in.','안으로 놔둠','들여보내'],['Let it go.','가게 놔둠','그냥 잊어'],['Let me know.','내가 알게 놔둠','알려 줘']],
quiz:[['Don\'t let me down.','나를 아래로 놔 버림 → 실망시키지 마'],['She let out a scream.','비명을 밖으로 놔둠 → 비명을 질렀다'],['Exercise lets off stress.','스트레스를 떼어 내보냄 → 스트레스를 풀어 준다']]},

{id:'pull',forms:['pulls','pulled','pulling'],kind:'동사',core:'B를 <b>내 쪽으로 끌어당긴다</b>',note:'push(밀다)의 반대. 당김 → 뽑다, 차를 길가로 당겨 대다, 끌고 버텨 나오다.',
pic:A(60,100,24)+`<path d="M86 100 L245 100" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 4"/>`+B(270,100,24)+arr('M240 70 L100 70')+lab(170,55,'pull'),
ex:[['Pull the door.','문을 내 쪽으로','문을 당겨'],['pull a tooth','이를 당겨 뽑음','이를 뽑다'],['Pull over here.','차를 길가로 당김','여기 세워 주세요'],['pull out a plug','플러그를 밖으로 당김','플러그를 뽑다'],['Pull up a chair.','의자를 끌어당김','의자 끌어다 앉아']],
quiz:[['He pulled through the surgery.','수술을 끌고 뚫고 나옴 → 수술을 이겨 냈다'],['Pull yourself together.','흩어진 나를 끌어모음 → 정신 차려'],['Are you pulling my leg?','다리를 잡아당김 → 나 놀리는 거지?']]},

{id:'fall',forms:['falls','fell','fallen','falling'],kind:'동사',core:'버티던 곳에서 <b>아래로 떨어진다</b>',note:'떨어짐 → 줄어듦, 어떤 상태 속으로 빠짐(잠, 사랑), 날짜가 그날에 떨어짐(그날이다).',
pic:`<rect x="20" y="40" width="120" height="20" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`+A(110,26,14,1)+A(200,150,22)+arr('M130 40 Q190 50 198 120')+`<line x1="150" y1="175" x2="320" y2="175" stroke="var(--ink)" stroke-width="2"/>`+lab(255,90,'fall'),
ex:[['fall down','몸이 아래로','넘어지다'],['Prices fell.','값이 아래로','값이 떨어졌다'],['fall asleep','잠 속으로 떨어짐','잠들다'],['fall in love','사랑 속으로 떨어짐','사랑에 빠지다'],['Christmas falls on a Sunday.','크리스마스가 일요일에 떨어짐','일요일이다']],
quiz:[['Don\'t fall behind.','뒤로 떨어짐 → 뒤처지지 마'],['The plan fell apart.','떨어져 조각남 → 계획이 무너졌다'],['I fell for his lie.','거짓말 쪽으로 떨어짐 → 거짓말에 속았다']]},

{id:'stand',forms:['stands','stood','standing'],kind:'동사',core:'<b>똑바로 선 채</b> 버티고 있다',note:'서 있음 → 버티다·참다, 어디에 서 있나 → 입장·위치.',
pic:`<line x1="20" y1="160" x2="320" y2="160" stroke="var(--ink)" stroke-width="2"/><line x1="170" y1="80" x2="170" y2="158" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>`+A(170,58,22)+arr('M90 110 L150 110',3)+arr('M250 110 L190 110',3)+lab(170,184,'stand')+lab(270,80,'버팀',16),
ex:[['Stand up.','몸을 세움','일어서'],['I can\'t stand the noise.','소음 속에 버티고 서 있지 못함','소음을 못 참겠어'],['Where do you stand on this?','이 일에서 어디에 서 있나','네 입장은?'],['The house stands on a hill.','언덕 위에 서 있음','언덕 위에 있다'],['stand in line','줄에 서다','줄 서다']],
quiz:[['Her red dress stands out.','무리 밖으로 튀어나와 섬 → 눈에 띈다'],['Stand by me.','내 옆에 서 → 내 편이 돼 줘'],['What does "UN" stand for?','무엇을 향해 서 있나 → 무슨 뜻이야?']]},

{id:'call',forms:['calls','called','calling'],kind:'동사',core:'<b>소리를 내어 B를 부른다</b>',note:'부름 → 전화하다, 이름으로 부르다, 불러서 요구하다·취소하다.',
pic:A(60,100,24)+[0,1,2].map(i=>`<path d="M${100+i*28} ${72-i*8} Q${118+i*28} 100 ${100+i*28} ${128+i*8}" fill="none" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`).join('')+B(285,100,24)+lab(190,50,'call'),
ex:[['Call me tonight.','나를 소리로 부름','오늘 밤 전화해'],['We call him Bob.','밥이라는 소리로 부름','밥이라고 불러'],['Call a doctor!','의사를 부름','의사 불러'],['They called off the game.','불러서 경기를 떼어 냄','경기를 취소했다'],['call for help','도움을 향해 부름','도움을 요청하다']],
quiz:[['I\'ll call you back.','다시 되돌려 부름 → 다시 전화할게'],['This calls for a party!','파티를 향해 부름 → 이건 파티할 일이야'],['The teacher called on me.','나에게 붙어 부름 → 나를 지목했다']]},

{id:'pass',forms:['passes','passed','passing'],kind:'동사',core:'B를 <b>지나쳐 넘어간다</b>',note:'지나감 → 통과·합격, 손에서 손으로 지나가게 → 건네다, 시간이 지나감, 삶을 지나감 → 돌아가시다.',
pic:`<line x1="170" y1="40" x2="170" y2="100" stroke="var(--ink)" stroke-width="4"/><line x1="170" y1="130" x2="170" y2="170" stroke="var(--ink)" stroke-width="4"/>`+lab(195,40,'B',22)+A(55,115,18,1)+A(285,115,22)+arr('M78 115 L258 115')+lab(110,100,'pass'),
ex:[['pass the exam','시험을 지나쳐 넘어감','시험에 합격하다'],['Pass me the salt.','소금이 손을 지나가게','소금 좀 건네줘'],['Time passed quickly.','시간이 지나감','시간이 빨리 갔다'],['pass a truck','트럭을 지나쳐','트럭을 추월하다'],['pass the ball','공을 넘겨 지나가게','패스하다']],
quiz:[['My grandma passed away.','멀리 지나가 버림 → 할머니가 돌아가셨다'],['He passed out from the heat.','의식 밖으로 넘어감 → 더위에 기절했다'],['Please pass on the message.','이어서 넘겨줌 → 말 좀 전해 줘']]},

{id:'cut',forms:['cuts','cutting'],kind:'동사',core:'날을 넣어 <b>잘라서 끊는다</b>',note:'자름 → 줄이다(값·양), 끊다(전기·연락), 순서 사이를 잘라 끼어들다.',
pic:`<rect x="30" y="85" width="120" height="30" rx="4" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><rect x="190" y="85" width="120" height="30" rx="4" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>`+`<line x1="170" y1="40" x2="170" y2="160" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`+arr('M170 30 L170 66',4)+lab(230,60,'cut'),
ex:[['cut paper','종이를 잘라 끊음','자르다'],['cut prices','값을 잘라 냄','값을 깎다'],['Don\'t cut in line.','줄 사이를 잘라 들어감','새치기하지 마'],['They cut off the power.','전기를 잘라 떼어 냄','전기를 끊었다'],['cut class','수업을 잘라 냄','수업을 빼먹다']],
quiz:[['I\'m cutting down on coffee.','커피를 잘라 아래로 → 커피를 줄이는 중이야'],['Cut it out!','그 행동을 잘라 밖으로 → 그만해!'],['Sorry to cut in.','말 사이를 잘라 들어감 → 끼어들어서 미안']]},

{id:'hang',forms:['hangs','hung','hanging'],kind:'동사',core:'위에 걸린 채 <b>아래로 매달려</b> 있다',note:'매달림 → 걸다, 꽉 매달려 버팀(hang on), 밖에 걸쳐져 빈둥댐(hang out), 수화기를 걸어 둠(전화 끊기).',
pic:`<line x1="40" y1="40" x2="300" y2="40" stroke="var(--ink)" stroke-width="4"/><path d="M170 40 L170 80" stroke="var(--red)" stroke-width="3"/>`+A(170,104,24)+arr('M240 70 L240 140',3)+lab(270,110,'hang')+lab(100,30,'B',20),
ex:[['hang a picture','그림을 걸어 매닮','그림을 걸다'],['Hang on!','꽉 매달려 버팀','잠깐만·버텨'],['hang out with friends','밖에 걸쳐져 있음','친구들과 놀다'],['hang up the phone','수화기를 걸어 둠','전화를 끊다'],['Coats hang in the closet.','옷장에 매달려 있음','걸려 있다']],
quiz:[['You\'ll get the hang of it.','걸리는 감을 잡음 → 금방 요령이 생길 거야'],['Don\'t hang up!','수화기를 걸지 마 → 끊지 마!'],['Teenagers hang around the mall.','근처에 걸쳐 빙빙 → 쇼핑몰을 어슬렁거린다']]}


];

