'use strict';
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cite=(...nums)=>nums.map(n=>'<sup><a href="#source'+n+'" aria-label="Источник '+n+'">'+n+'</a></sup>').join('');
const vehicles=[
{id:'walk',title:'ПЕШКОМ',detailTitle:'Обувь и дороги',tags:['Крестьяне','Ремесленники','Паломники','Мелкие торговцы'],main:'Для большинства жителей Средневековой Руси путешествие начиналось с пешей дороги. Так добирались до соседних поселений, городских рынков и монастырей. Более дальние путешествия могли занимать недели и даже месяцы.'+cite(5,9,12),details:['Мобильность человека зависела даже от такой, казалось бы, незначительной детали, как обувь. Археологические находки в Новгороде свидетельствуют о развитом сапожном ремесле: горожане носили кожаные башмаки, поршни и сапоги.'+cite(9),'До строительства мостовых движение зависело от состояния грунта. Деревянные настилы и мосты облегчали путь к рынку и переправам, но пешая перевозка по-прежнему ограничивалась выносливостью человека и весом груза.'+cite(8,9)],alt:'И. М. Прянишников — Калики перехожие, 1870'},
{id:'horse',title:'ВЕРХОМ',detailTitle:'Седло и стремена',tags:['Князья','Дружинники','Гонцы','Послы'],main:'Пока обычный путешественник преодолевал расстояния пешком, всадник мог быстрее добраться до места назначения. Особенно важным это было для тех, от кого зависела передача распоряжений и управление княжескими землями.'+cite(3,7),details:['Возможности верховой езды расширялись благодаря совершенствованию конского снаряжения. В сравнении с ездой без опоры седло и стремена делали посадку устойчивее, а удила помогали управлять лошадью. Детали седла XI века обнаружены в Новгороде.'+cite(3),'Более устойчивая посадка и управление лошадью расширяли возможности гонцов и всадников. Но содержание коня требовало средств, корма и ухода, поэтому скорость оставалась привилегией.'+cite(3)],alt:'В. М. Васнецов — Витязь на распутье, 1882'},
{id:'cart',title:'ПОВОЗКИ',detailTitle:'Колесо и упряжь',tags:['Купцы','Крестьяне','Ремесленники'],main:'Если верховая езда решала проблему скорости, то колёсная повозка — проблему перевозки грузов. На ней можно было доставить в город продукты, древесину и ремесленные изделия в количествах, недоступных обычному пешеходу.'+cite(3),details:['Колесо было известно задолго до возникновения Руси, но его конструкция продолжала совершенствоваться. Новгородское колесо XI века диаметром около 85 сантиметров имело деревянную ступицу и спицы.'+cite(3),'Жёсткий хомут эффективнее передавал тяговое усилие лошади, расширяя возможности перевозки товаров. Однако в распутицу и на болотистых дорогах преимущества колеса уменьшались.'+cite(3,5)],alt:'В. А. Серов — Баба в телеге, 1896'},
{id:'sleigh',title:'САНИ',detailTitle:'Скольжение вместо качения',tags:['Купцы','Крестьяне','Князья','Гонцы'],main:'Сегодня снегопад способен остановить движение, но в Средневековой Руси зима могла, напротив, облегчить путешествие. Замёрзшие реки превращались в новые дороги, а снег создавал условия для движения на санях.'+cite(3,5),details:['Деревянные полозья заменяли качение скольжением. Там, где колёса застревали в снегу, сани сохраняли проходимость. На северных заболоченных дорогах их иногда использовали даже летом.'+cite(3),'На санях перевозили людей и тяжёлые грузы. В «Повести временных лет» под 947 годом упоминаются сани княгини Ольги, сохранившиеся в Пскове после поездки по северным землям.'+cite(1,3)],alt:'Н. Е. Сверчков — Охотники на медведя в метель, 1886'},
{id:'skis',title:'ЛЫЖИ',detailTitle:'Движение по снегу',tags:['Охотники','Промысловики','Жители северных земель'],main:'Глубокий снег мог сделать непроходимой даже знакомую лесную тропу. Для жителей северных земель решением этой проблемы стали лыжи — простой способ передвижения без подготовленной дороги.'+cite(3),details:['Широкая деревянная основа распределяла вес человека по большей площади. Загнутый носок и крепление для ноги позволяли скользить по снегу, открывая лесные пути, труднодоступные для обычного пешехода.'+cite(3),'Одна из лыж XIII века, обнаруженных в Новгороде, достигала 192 сантиметров в длину. Такие приспособления расширяли возможности охоты и зимних поездок, хотя не предназначались для перевозки больших грузов.'+cite(3)],alt:'С. А. Виноградов — Охотник с лыжами, около 1912'},
{id:'boat',title:'ЛОДКИ И ЛАДЬИ',detailTitle:'Устройство судна',tags:['Купцы','Рыбаки','Дружинники','Путешественники'],main:'Реки были одним из важнейших путей сообщения. Пока сухопутное путешествие осложняли леса, болота и отсутствие хороших дорог, водные маршруты позволяли перевозить большие объёмы товаров на значительные расстояния.'+cite(2,4),details:['Простые лодки выдалбливали из цельного ствола. Наращённые борта увеличивали вместимость судна, а парус позволял использовать силу ветра наряду с вёслами. В X веке Константин Багрянородный описал подготовку судов в Киеве и их путь в Константинополь.'+cite(2,3),'Водный транспорт обеспечивал торговые связи с Византией, Скандинавией и Востоком. Вместе с товарами по рекам распространялись знания и культурные традиции.'+cite(4,6)],alt:'Н. К. Рерих — Заморские гости, 1901'}
];
$('#transport').innerHTML=vehicles.map((v,i)=>'<article id="'+v.id+'" class="chapter" style="z-index:'+(i+1)+'"><div class="left"><div class="left-top"><span class="eyebrow">( '+String(i+1).padStart(2,'0')+' )</span><h2'+(v.id==='boat'?' class="long"':'')+'>'+v.title+'</h2><div class="tags" aria-label="Кто пользовался">'+v.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div></div><p class="summary">'+v.main+'</p></div><figure class="painting"><div class="painting-frame"><img class="art" src="assets/'+v.id+'-painting.webp" alt="'+v.alt+'" '+(i===0?'fetchpriority="high"':'loading="lazy"')+'></div></figure><div class="right"><span class="eyebrow">( '+v.detailTitle+' )</span><div class="detail-text">'+v.details.map(p=>'<p>'+p+'</p>').join('')+'</div></div></article>').join('');
// Each leaf pins only once its bottom can be read, so tall cards remain accessible on mobile.
function pinCards(){const height=window.innerHeight;$$('.chapter').forEach(c=>{c.style.setProperty('--pin-top', Math.min(0,height-c.offsetHeight)+'px')})}
const resizeCards=new ResizeObserver(pinCards);$$('.chapter').forEach(c=>resizeCards.observe(c));addEventListener('resize',pinCards);document.fonts.ready.then(pinCards);pinCards();
const sources=[
{group:'Исторические источники',text:'Повесть временных лет / подготовка текста, перевод и комментарии О. В. Творогова. Электронная библиотека Пушкинского Дома РАН.',url:'https://lib2.pushkinskijdom.ru/tabid-4869'},
{group:'Исторические источники',text:'Константин Багрянородный. Об управлении империей / под ред. Г. Г. Литаврина, А. П. Новосельцева. М.: Наука, 1991. Гл. 9.',url:'https://inslav.ru/node/3476'},
{group:'Научные исследования',text:'Колчин Б. А. Новгородские древности. Деревянные изделия. М.: Наука, 1968. Гл. IV: колесный, санный и водный транспорт, упряжь и лыжи.',url:'https://archaeolog.ru/el-bib/el-cat/el-series/svod-arch/sai-e1-55_1968'},
{group:'Научные исследования',text:'Коновалова И. Г., Мельникова Е. А. Древняя Русь в системе евразийских коммуникаций (IX–X вв.). М.: Весь Мир, 2018. 280 с.',url:'https://igh.ru/news/drevnyaya-rus-v-sisteme-evraziiskih-kommunikatsii-ix-x-vv?locale=ru'},
{group:'Научные исследования',text:'Моргунов Ю. Ю. Историческая география Переяславской земли (Святослав Игоревич — Ярополк Владимирович). Вологда: Древности Севера, 2019.',url:'https://archaeolog.ru/media/books_2019/Pages%20from%20%D0%9C%D0%BE%D1%80%D0%B3%D1%83%D0%BD%D0%BE%D0%B2.pdf'},
{group:'Научные исследования',text:'Мартынов В. Л. и др. К вопросу о существовании «пути из варяг в греки» // Балтийский регион. 2022. № 3.',url:'https://doi.org/10.5922/2079-8555-2022-3-1'},
{group:'Научные исследования',text:'Беляков А. В. Посольская служба в русских землях в XIII–XVI вв. // Эхо веков.',url:'https://www.echovek.ru/ru/article/v-belyakov-posolskaya-sluzhba-v-russkih-zemlyah-v-xiii-xvi-vv'},
{group:'Музейные материалы',text:'Новгородский музей-заповедник. Средневековый Новгород: как был устроен город тысячу лет назад.',url:'https://novgorodmuseum.ru/o-muzee-zapovednike/novosti/srednevekovyj-novgorod-kak-byl-ustroen-gorod-tysyachu-let-nazad'},
{group:'Научные исследования',text:'Изюмова С. А. К истории кожевенного и сапожного ремесел Новгорода Великого // Материалы и исследования по археологии СССР. 1959. № 65.',url:'https://archaeolog.ru/media/series/mia/MIA_65.pdf'},
{group:'Научные исследования',text:'Менделеев Н. Д. Историческая география Новоторжской земли периода Средневековья и раннего Нового времени в отечественной историографии // Вестник ТвГУ. Серия «История». 2023. № 1 (65). С. 116–123.',url:'https://doi.org/10.26456/vthistory/2023.1.116-123'},
{group:'Музейные материалы',text:'Виртуальный музей Тверской ОУНБ им. А. М. Горького. Ямщицкое дело. Почтовые тракты.',url:'https://museum.tverlib.ru/yamschickoe-delo-pochtovye-trakty'},
{group:'Исторические источники',text:'Даниил, игумен. Хождение игумена Даниила. Памятник начала XII века. Рукопись конца XVI — начала XVII в. Российская государственная библиотека, НЭБ.',url:'https://rusneb.ru/catalog/000199_000009_008946713/'}
];
$('#sourcesList').innerHTML=sources.map((s,i)=>'<article class="source" id="source'+(i+1)+'"><span class="source-index">('+String(i+1).padStart(2,'0')+')</span><div><p>'+s.text+'</p><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">Открыть источник</a></div></article>').join('');
const artSources=[
 ['И. М. Прянишников. Калики перехожие, 1870.','https://my.tretyakov.ru/app/masterpiece/142761'],
 ['В. М. Васнецов. Витязь на распутье, 1882.','https://commons.wikimedia.org/wiki/File:Victor_Vasnetsov_-_Knight_at_the_Crossroads_-_Google_Art_Project.jpg'],
 ['В. А. Серов. Баба в телеге, 1896.','https://commons.wikimedia.org/wiki/File:Peasant_Woman_in_a_Cart.jpg'],
 ['Н. Е. Сверчков. Охотники на медведя в метель, 1886.','https://commons.wikimedia.org/wiki/File:Nikolai_Sverchkov_-_Bear_Hunters_in_the_Blizzard.jpg'],
 ['С. А. Виноградов. Охотник с лыжами, около 1912.','https://commons.wikimedia.org/wiki/File:Sergey_Vinogradov_-_Hunter_with_Skis.jpg'],
 ['Н. К. Рерих. Заморские гости, 1901.','https://commons.wikimedia.org/wiki/File:Nicholas_Roerich,_Guests_from_Overseas_(corrected_colour).jpg']
];
$('#artSources').innerHTML=artSources.map(s=>'<div class="art-source"><a href="'+s[1]+'" target="_blank" rel="noopener noreferrer">'+s[0]+'</a></div>').join('');

// Historical routes are intentionally schematic; sections are not a claim of one exact route.
const routes=[
{title:'ИЗ ВАРЯГ В ГРЕКИ',period:'IX–XI века',copy:'Из Новгорода через Ильмень, Ловать и волоки попадали в бассейн Днепра. В Киеве собирались суда и грузы для плавания к Константинополю: здесь сходились торговые потоки северных и южных земель. Точная конфигурация сквозного маршрута остаётся предметом научной дискуссии.'+cite(1,2,4,6),cities:'Ладога · Новгород · Смоленск · Киев · Константинополь'},
{title:'ВОЛЖСКИЙ ПУТЬ',period:'VIII–X века и позднее',copy:'Из Балтики через речные бассейны торговцы попадали к Волге и Волжской Булгарии, а затем к Каспию и странам Востока. По этому направлению обменивали меха и другие товары на восточные изделия и серебро. Речные связи способствовали росту торговых поселений.'+cite(4),cities:'Ладога · Верхняя Волга · Болгар · Каспий'},
{title:'НОВГОРОД — МОСКВА',period:'XIII–XV века',copy:'С усилением Северо-Восточной Руси дороги между Новгородом и Москвой приобрели особое значение. Через Торжок и Тверь везли товары и передавали распоряжения. В XV веке ямское сообщение позволило организованнее обеспечивать официальные поездки лошадьми.'+cite(7,10,11),cities:'Новгород · Торжок · Тверь · Москва'}
];
const map=$('#mapCanvas'),ctx=map.getContext('2d');
let mw=0,mh=0,dpr=1,activeRoute=0,routeProgress=1,frame=0;
const nodes={ladoga:[.315,.11,'Ладога'],nov:[.273,.225,'Новгород'],smol:[.36,.47,'Смоленск'],kiev:[.33,.685,'Киев'],const:[.425,.89,'Константинополь'],upper:[.51,.255,'Верхняя Волга'],bolgar:[.754,.466,'Болгар'],casp:[.845,.785,'Каспий'],torzh:[.41,.312,'Торжок'],tver:[.465,.396,'Тверь'],mos:[.555,.5,'Москва']};
const paths=[
{color:'#7b765e',stops:['ladoga','nov','smol','kiev','const'],points:[[.315,.11],[.305,.16],[.273,.225],[.286,.29],[.315,.345],[.327,.375],[.36,.47],[.337,.53],[.327,.61],[.33,.685],[.37,.75],[.375,.82],[.425,.89]]},
{color:'#938365',stops:['ladoga','upper','bolgar','casp'],points:[[.315,.11],[.397,.133],[.432,.18],[.51,.255],[.59,.28],[.66,.33],[.706,.4],[.754,.466],[.788,.56],[.80,.65],[.845,.785]]},
{color:'#98775b',stops:['nov','torzh','tver','mos'],points:[[.273,.225],[.33,.25],[.374,.28],[.41,.312],[.438,.34],[.465,.396],[.51,.445],[.555,.5]]}
];
function seeded(i){let n=Math.sin(i*934.37+42.2)*43758.5453;return n-Math.floor(n)}
function drawMap(){
 if(!mw||!mh)return;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,mw,mh);ctx.textAlign='left';const X=v=>v*mw,Y=v=>v*mh;
 ctx.save();ctx.strokeStyle='#d4cbb5';ctx.lineWidth=.65;
 // Fine engraving-like stippling and small contour marks, suggesting the drawn landscape without inventing boundaries.
 for(let i=0;i<540;i++){const u=seeded(i*3),v=seeded(i*3+1),s=seeded(i*3+2);if(v<.07||v>.95)continue;ctx.globalAlpha=.28+s*.4;let x=X(u),y=Y(v);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+2+s*4,y-1-s*2);ctx.stroke()}
 ctx.globalAlpha=1;ctx.restore();
 ctx.fillStyle='#e1dac8';ctx.strokeStyle='#b2a791';ctx.lineWidth=1;
 const sea=(fn)=>{ctx.beginPath();fn();ctx.closePath();ctx.fill();ctx.stroke()};
 sea(()=>{ctx.moveTo(0,0);ctx.lineTo(X(.285),0);ctx.bezierCurveTo(X(.258),Y(.08),X(.22),Y(.125),X(.225),Y(.185));ctx.bezierCurveTo(X(.18),Y(.205),X(.14),Y(.15),X(.088),Y(.29));ctx.lineTo(0,Y(.34))});
 sea(()=>{ctx.moveTo(X(.08),mh);ctx.bezierCurveTo(X(.15),Y(.85),X(.28),Y(.83),X(.36),Y(.89));ctx.bezierCurveTo(X(.48),Y(.83),X(.57),Y(.92),X(.6),mh)});
 sea(()=>{ctx.ellipse(X(.851),Y(.88),X(.047),Y(.13),-.33,0,Math.PI*2)});
 ctx.strokeStyle='#bbb09a';ctx.lineWidth=.7;for(let i=0;i<11;i++){let y=Y(.025+i*.019),len=X(.08+seeded(i)*.11);ctx.beginPath();ctx.moveTo(X(.025),y);ctx.quadraticCurveTo(X(.045),y-2,len,y);ctx.stroke()}
 // Minimal repeated wave cuts at the two sea edges.
 for(let i=0;i<10;i++){let y=Y(.91+seeded(i+80)*.08),x=X(.15+seeded(i+81)*.32);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+9,y-1);ctx.stroke()}
 ctx.fillStyle='#928874';ctx.font='italic '+(mw<500?11:14)+'px "PT Sans",serif';ctx.fillText('Балтийское море',X(.027),Y(.078));ctx.fillText('Чёрное море',X(.17),Y(.96));
 const plot=(p,upto,selected,index)=>{let points=p.points.map(a=>[X(a[0]),Y(a[1])]);let count=points.length-1;ctx.strokeStyle=selected?p.color:'#c1b6a1';ctx.lineWidth=selected?2.7:1.1;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(index===2?[6,5]:[]);ctx.beginPath();ctx.moveTo(...points[0]);let progress=upto*count;
 for(let j=0;j<count;j++){let a=points[j],b=points[j+1],t=Math.min(1,Math.max(0,progress-j));if(t>0)ctx.lineTo(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)}
 ctx.stroke();ctx.setLineDash([])};
 paths.forEach((p,i)=>{if(i!==activeRoute)plot(p,1,false,i)});plot(paths[activeRoute],routeProgress,true,activeRoute);
 if(activeRoute===0&&routeProgress>.3){ctx.lineWidth=2;ctx.strokeStyle='#a59982';ctx.setLineDash([2,4]);ctx.beginPath();ctx.moveTo(X(.315),Y(.345));ctx.lineTo(X(.327),Y(.375));ctx.lineTo(X(.36),Y(.47));ctx.stroke();ctx.setLineDash([])}
 Object.entries(nodes).forEach(([id,p])=>{let selected=paths[activeRoute].stops.includes(id),x=X(p[0]),y=Y(p[1]);ctx.fillStyle=selected?'#6f685b':'#bdb29e';ctx.beginPath();ctx.arc(x,y,selected?4:2.8,0,Math.PI*2);ctx.fill();ctx.font=(selected?'700 ':'')+(mw<500?'11':'13')+'px "PT Sans",Arial';ctx.textAlign=['bolgar','casp'].includes(id)?'right':'left';let dx=['bolgar','casp'].includes(id)?-8:7,dy=id==='upper'?-10:(id==='torzh'?-7:4);ctx.fillText(p[2],x+dx,y+dy)});
 ctx.textAlign='center';ctx.fillStyle='#8e826c';ctx.strokeStyle='#8e826c';const cx=mw-33,cy=32;ctx.beginPath();ctx.moveTo(cx,cy-11);ctx.lineTo(cx-5,cy+7);ctx.lineTo(cx,cy+3);ctx.lineTo(cx+5,cy+7);ctx.closePath();ctx.fill();ctx.font='12px "PT Sans"';ctx.fillText('С',cx,cy-15);
}
function animateRoute(){cancelAnimationFrame(frame);if(reduced){routeProgress=1;drawMap();return}const start=performance.now();function tick(t){routeProgress=Math.min(1,(t-start)/1350);drawMap();if(routeProgress<1)frame=requestAnimationFrame(tick)}frame=requestAnimationFrame(tick)}
function setRoute(i,animate=true){activeRoute=i;let r=routes[i];$$('.route-option').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j))});$('#routeInfo').innerHTML='<p class="route-period">( '+r.period+' )</p><h3>'+r.title+'</h3><p>'+r.copy+'</p>';routeProgress=animate?0:1;drawMap();applyTypography($('#routeInfo'));if(animate){animateRoute();animateUpdated($('#routeInfo'))}}
function sizeMap(){let rect=map.getBoundingClientRect();mw=rect.width;mh=rect.height;dpr=Math.min(2,devicePixelRatio||1);map.width=Math.round(mw*dpr);map.height=Math.round(mh*dpr);drawMap()}
new ResizeObserver(sizeMap).observe(map);document.fonts.ready.then(drawMap);$$('.route-option').forEach(b=>b.addEventListener('click',()=>setRoute(Number(b.dataset.route))));setRoute(0,false);
let mapSeen=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!mapSeen){mapSeen=true;routeProgress=0;animateRoute()}},{threshold:.25}).observe(map);

// Five successive questions, answers kept when stepping back.
const questions=[
{title:'Зачем вы отправляетесь?',hint:'Выберите основную цель путешествия.',options:[['trade','Торговать и перевозить товары'],['message','Доставить срочное сообщение'],['visit','Добраться до соседнего поселения'],['hunt','Отправиться на охоту или промысел'],['pilgrim','Посетить монастырь или дальний город']]},
{title:'Какой у вас груз?',hint:'Учтите, что всё необходимое придётся взять с собой.',options:[['none','Ничего, только я'],['small','Небольшая котомка или сумка'],['heavy','Несколько мешков, ящиков или иной тяжёлый груз']]},
{title:'Где пройдёт дорога?',hint:'Природные условия нередко определяли транспорт.',options:[['river','Вдоль большой реки'],['road','По проходимой сухопутной дороге'],['forest','Через леса и труднопроходимую местность']]},
{title:'Когда вы отправляетесь?',hint:'Путешествие зимой и летом — разные задачи.',options:[['summer','Летом, когда реки открыты'],['winter','Зимой, когда лежит снег'],['mud','Весной или осенью, в распутицу']]},
{title:'Как далеко нужно ехать?',hint:'Расстояние определяет, выгодно ли искать транспорт.',options:[['near','В соседнее поселение'],['far','В другой город или дальние земли']]}
];
const answers=Array(questions.length).fill(null);let step=0,finished=false;
const resultInfo={
walk:{heading:'ПЕШКОМ',copy:'Для короткого пути с небольшим грузом пешее передвижение было самым доступным решением. Оно не требовало содержания животного, а сапоги и деревянные мостовые облегчали дорогу.',limit:'Но большие расстояния и тяжёлый груз делали такой способ менее удобным.',refs:[8,9]},
horse:{heading:'ВЕРХОМ',copy:'Для дальней или срочной поездки по проходимой дороге лошадь даёт преимущество в скорости. Седло, стремена и удила повышают устойчивость и управляемость.',limit:'Лошадь требует корма, ухода и средств; тяжёлый груз лучше перевозить отдельно.',refs:[3,7]},
cart:{heading:'НА ПОВОЗКЕ',copy:'Когда нужно доставить значительное количество товаров по проходимой сухой дороге, колёсная повозка помогает увеличить объём перевозок. Развитие колёс и упряжи делает её эффективнее.',limit:'В болотистой местности и распутицу движение может оказаться невозможным: потребуется подходящая дорога или перевалка.',refs:[3,5]},
sleigh:{heading:'НА САНЯХ',copy:'Зимний грузовой путь хорошо подходит для саней: полозья позволяют скользить по снегу. По безопасно замёрзшим водоёмам могут открываться новые направления.',limit:'Состояние льда и снега важнее самой конструкции. На ненадёжный лёд выходить нельзя.',refs:[3,5]},
skis:{heading:'НА ЛЫЖАХ',copy:'В заснеженном лесу с лёгким грузом лыжи помогают преодолевать глубокий снег вне подготовленной дороги. Широкая опора распределяет вес путешественника.',limit:'Это индивидуальный способ передвижения, не предназначенный для перевозки тяжёлых грузов.',refs:[3]},
boat:{heading:'НА ЛОДКЕ ИЛИ ЛАДЬЕ',copy:'На незамёрзшей судоходной реке водный транспорт особенно выгоден для дальних поездок и перевозки товаров. Вместительные суда, вёсла и паруса расширяли возможности торговли.',limit:'Течение, пороги, мелководье, неблагоприятная погода и волоки могли менять маршрут и время в пути.',refs:[2,3,4]}
};
function recommend(){let [purpose,cargo,terrain,season,distance]=answers;const heavy=cargo==='heavy';if(season==='winter'){if(heavy)return 'sleigh';if(terrain==='forest'||purpose==='hunt')return 'skis';if(purpose==='message'&&terrain==='road')return 'horse';if(distance==='far'||terrain==='river')return 'sleigh';return 'walk'}if(terrain==='river'&&(heavy||distance==='far'||purpose==='trade'))return 'boat';if(heavy)return purpose==='trade'&&terrain==='river'?'boat':'cart';if(purpose==='message'&&terrain==='road')return 'horse';if(distance==='far'&&terrain==='road'&&season!=='mud')return 'horse';if(terrain==='river'&&purpose==='message')return 'boat';return 'walk'}
function renderQuiz(focus=false){
 const q=questions[step],qContent=$('#quizContent'),controls=$('#quizControls'),art=$('#quizArt'),artWrap=$('.quiz-art');
 $('#quizProgress').innerHTML=questions.map((_,i)=>'<span class="'+((finished||i<=step)?'done':'')+'"></span>').join('')+'<strong>'+(finished?questions.length+' / '+questions.length:(step+1)+' / '+questions.length)+'</strong>';
 if(finished){let key=recommend(),info=resultInfo[key];let note=answers[1]==='heavy'&&answers[2]==='forest'&&answers[3]!=='winter'?' При отсутствии проходимой дороги придётся изменить маршрут или разделить груз.':'';artWrap.classList.add('result');artWrap.dataset.vehicle=key;art.src='assets/'+key+'-painting.webp';art.alt=vehicles.find(v=>v.id===key).alt;qContent.innerHTML='<div class="quiz-result"><h3 tabindex="-1">'+info.heading+'</h3><p>'+info.copy+cite(...info.refs)+'</p><p class="result-limit">'+info.limit+note+'</p></div>';controls.innerHTML='<button class="quiz-btn primary" id="quizReset">Пройти заново</button>';$('#quizReset').onclick=()=>{answers.fill(null);step=0;finished=false;renderQuiz(true)}}
 else{artWrap.classList.remove('result');delete artWrap.dataset.vehicle;art.src='assets/sign.svg';art.alt='';qContent.innerHTML='<h3 tabindex="-1" class="quiz-question">'+q.title+'</h3><div class="quiz-choices" role="group" aria-label="'+q.title+'">'+q.options.map(a=>'<button class="quiz-option '+(answers[step]===a[0]?'active':'')+'" aria-pressed="'+String(answers[step]===a[0])+'" data-value="'+a[0]+'">'+a[1]+'</button>').join('')+'</div>';controls.innerHTML='<button class="quiz-btn" id="quizPrev" '+(step===0?'disabled':'')+'>Назад</button><button class="quiz-btn primary" id="quizNext" '+(answers[step]===null?'disabled':'')+'>'+(step===questions.length-1?'Узнать результат':'Далее')+'</button>';$$('.quiz-option').forEach(b=>b.onclick=()=>{answers[step]=b.dataset.value;$$('.quiz-option').forEach(x=>{let on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});$('#quizNext').disabled=false});$('#quizPrev').onclick=()=>{if(step>0){step--;renderQuiz(true)}};$('#quizNext').onclick=()=>{if(answers[step]===null)return;if(step===questions.length-1)finished=true;else step++;renderQuiz(true)}}
 applyTypography(qContent);applyTypography(controls);if(focus){qContent.querySelector('h3').focus({preventScroll:true});animateUpdated(qContent)}
}
renderQuiz();

// Typesetting: bind short Russian prepositions, conjunctions, particles and initials
// to the following word without interfering with markup or source links.
function applyTypography(root=document.body){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement&& !n.parentElement.closest('script,style,canvas,svg')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
 const re=/(?<![\p{L}\p{N}])((?:в|во|на|с|со|к|ко|у|о|об|обо|по|за|из|от|до|над|под|при|без|для|про|через|между|перед|после|вдоль|около|вместо|ради|через|около|посреди|среди|помимо|вследствие|вопреки|накануне|благодаря|ибо|либо|или|как|что|чем|чтобы|и|а|но|не|ни|же|ли|бы)) +(?=\S)/giu;
 let n;while(n=walker.nextNode()){n.nodeValue=n.nodeValue.replace(re,'$1\u00a0').replace(/([А-ЯЁ]\.) +(?=[А-ЯЁ])/g,'$1\u00a0').replace(/(\d|[IVX]) +(?=век(?:а|ов)?(?![\p{L}])|год(?:а|ов)?(?![\p{L}])|см(?![\p{L}]))/gu,'$1\u00a0')}
}
// Reveal each paragraph when it comes into view, instead of revealing an entire card
// before the reader reaches its copy. The mask preserves the typesetting and links.
let copyObserver;
const copySelector='.summary,.detail-text p,.map-notes p,#routeInfo p:not(.route-period),.quiz-result p,.source p,.art-source';
function startCopy(el,delay=0){
 el.classList.add('copy-appear');
 el.style.setProperty('--copy-delay',delay+'ms');
 // Estimate line count to give long paragraphs slightly more time to emerge.
 const lineHeight=parseFloat(getComputedStyle(el).lineHeight)||24;
 const lines=Math.max(1,Math.round(el.getBoundingClientRect().height/lineHeight));
 el.style.setProperty('--copy-duration',Math.min(1500,Math.max(650,420+lines*125))+'ms');
 el.classList.add('copy-shown');
}
function animateUpdated(root){
 if(reduced||!root)return;
 root.classList.remove('updated');
 const paragraphs=$$(copySelector,root);
 paragraphs.forEach(p=>{p.classList.add('copy-appear');p.classList.remove('copy-shown')});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  root.classList.add('updated');
  paragraphs.forEach((p,i)=>startCopy(p,80+i*125));
 }));
}
applyTypography();
if(!reduced){
 // Headings and images dissolve on card entry; body text has its own viewport trigger.
 const targets=[...$$('.chapter'),$('.map-section'),$('.quiz-section'),$('.sources-section')];
 targets.forEach(el=>{el.classList.add('ink-ready');let heading=el.querySelector('h2');if(heading)heading.classList.add('ink-title')});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ink-visible');observer.unobserve(e.target)}}),{threshold:.17,rootMargin:'0px 0px -6% 0px'});
 targets.forEach(el=>observer.observe(el));
 copyObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(e.isIntersecting){
    startCopy(e.target);
    copyObserver.unobserve(e.target);
   }
  });
 },{threshold:.1,rootMargin:'0px 0px -7% 0px'});
 $$(copySelector).forEach(p=>{
  p.classList.add('copy-appear');
  copyObserver.observe(p);
 });
 // Links must always be readable on keyboard focus, even during a reveal.
 document.addEventListener('focusin',e=>{
  const p=e.target.closest('.copy-appear');
  if(p){copyObserver.unobserve(p);p.classList.add('copy-immediate','copy-shown')}
 });
 document.querySelector('.hero').classList.add('intro-ink');
}

// Pointer-driven registered painting window on the supplied vectors.
// The colour layer uses the same spatial composition as the original engravings.
const hero=$('.hero'),lens=$('#heroReveal');let maskPixels=null,maskW=0,maskH=0,mask=new Image();
mask.onload=()=>{let c=document.createElement('canvas');c.width=mask.naturalWidth;c.height=mask.naturalHeight;let k=c.getContext('2d',{willReadFrequently:true});k.drawImage(mask,0,0);maskPixels=k.getImageData(0,0,c.width,c.height).data;maskW=c.width;maskH=c.height};
mask.src='assets/hero-hit.png';
function hideLens(){lens.classList.remove('active')}
function revealAt(e){
 if(reduced||innerWidth<=700||e.pointerType==='touch'){hideLens();return}
 if(e.target.closest('.hero-next')){hideLens();return}
 const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 let mx=Math.round(x/r.width*(maskW-1)),my=Math.round(y/r.height*(maskH-1));
 if(!maskPixels||mx<0||my<0||mx>=maskW||my>=maskH||maskPixels[(my*maskW+mx)*4]<120){hideLens();return}
 const size=Math.max(150,Math.min(235,r.width*.145));const left=x-size/2,top=y-size/2;
 lens.style.setProperty('--lens-size',size+'px');lens.style.setProperty('--lens-left',left+'px');lens.style.setProperty('--lens-top',top+'px');
 lens.style.setProperty('--image-w',r.width+'px');lens.style.setProperty('--image-h',r.height+'px');
 lens.classList.add('active')
}
hero.addEventListener('pointermove',revealAt,{passive:true});hero.addEventListener('pointerleave',hideLens);addEventListener('scroll',hideLens,{passive:true});

// Scroll choreography. Paintings drift a few pixels inside their windows.
// The full-screen interlude dissolves first into a sentence and then into «Куда?».
const journey=$('.journey'),journeyLead=$('.journey-lead'),journeyQuestion=$('.journey-question'),journeyBranch=$('.journey-branch'),journeyBoat=$('.journey-boat');
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
let scrollPending=false;
function scrollMotion(){
 scrollPending=false;
 if(reduced)return;
 let hr=hero.getBoundingClientRect();
 hero.style.setProperty('--hero-drift',clamp(-hr.top/Math.max(1,hr.height))*40+'px');
 $$('.chapter').forEach(ch=>{let r=ch.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight*1.1)return;let frame=ch.querySelector('.painting-frame'),image=ch.querySelector('.art'),artRect=frame.getBoundingClientRect(),f=clamp((artRect.top+artRect.height*.5-innerHeight*.5)/Math.max(1,innerHeight*.7),-1,1);image.style.setProperty('--art-y',f*-Math.min(46,artRect.height*.075)+'px')});
 const r=journey.getBoundingClientRect(),range=Math.max(1,r.height-innerHeight),p=clamp(-r.top/range);
 const enter=clamp((innerHeight*.88-r.top)/(innerHeight*.78));const leadOpacity=1-clamp((p-.25)/.33),q=clamp((p-.28)/.53);
 journeyLead.style.setProperty('--dissolve-position',(Math.round(enter*15)/15*100)+'%');
 journeyLead.style.opacity=leadOpacity;journeyLead.style.transform='translate3d(0,'+((1-enter)*55-p*150)+'px,0)';
 journeyQuestion.style.setProperty('--dissolve-position',(Math.round(q*15)/15*100)+'%');
 journeyQuestion.style.opacity=clamp(q*2.3);journeyQuestion.style.transform='translate3d(0,'+((1-q)*100-Math.max(0,p-.82)*75)+'px,0) scale('+(.91+q*.09)+')';
 const layer=clamp((innerHeight-r.top)/(r.height+innerHeight));
 journeyBranch.style.transform='translate3d('+((.5-layer)*110)+'px,'+((layer-.5)*160)+'px,0)';
 journeyBoat.style.transform='translate3d('+((.5-layer)*160)+'px,'+((.5-layer)*230)+'px,0)'
}
function scheduleMotion(){if(!scrollPending){scrollPending=true;requestAnimationFrame(scrollMotion)}}
addEventListener('scroll',scheduleMotion,{passive:true});addEventListener('resize',scheduleMotion);document.fonts.ready.then(scheduleMotion);scheduleMotion();

// An immersive painting window: the scene first opens on scroll, then gently
// shifts in the opposite direction of the pointer as if viewed through a loupe.
if(!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches){
 $$('.painting-frame').forEach(frame=>{
  const image=frame.querySelector('.art');
  let active=false, pending=false,x=0,y=0;
  const update=()=>{pending=false;if(!active)return;image.style.setProperty('--art-pointer-x',x+'px');image.style.setProperty('--art-pointer-y',y+'px')};
  frame.addEventListener('pointerenter',()=>{active=true;frame.classList.add('art-engaged')});
  frame.addEventListener('pointermove',e=>{
    if(!active)return;
    const r=frame.getBoundingClientRect();
    x=(.5-clamp((e.clientX-r.left)/r.width))*Math.min(58,r.width*.13);
    y=(.5-clamp((e.clientY-r.top)/r.height))*Math.min(48,r.height*.1);
    if(!pending){pending=true;requestAnimationFrame(update)}
  },{passive:true});
  frame.addEventListener('pointerleave',()=>{active=false;frame.classList.remove('art-engaged');image.style.setProperty('--art-pointer-x','0px');image.style.setProperty('--art-pointer-y','0px')});
 })
}
