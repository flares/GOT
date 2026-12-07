// Positions use the same geographic projection and bounds as terrain.svg.
const places={"Beyond the Wall":[18.4583,15.8146],"The Wall":[20.4934,19.8727],"Winterfell":[15.8263,31.5336],"King's Landing":[20.7372,63.4456],"Pentos":[33.8348,62.4889]};
const people=[
["Will","Night's Watch","Beyond the Wall",0,["A ranger of the Night’s Watch investigates a deserted wildling camp.","He escapes south after encountering the White Walkers.","Ned Stark executes him for desertion."]],
["Waymar Royce","Night's Watch","Beyond the Wall",0,["A young ranger leads the ranging beyond the Wall.","He confronts a White Walker and is killed."]],
["Gared","Night's Watch","Beyond the Wall",0,["A ranger accompanies Will and Ser Waymar beyond the Wall.","He is killed during the ranging."]],
["Eddard Stark","House Stark","Winterfell",1,["Lord of Winterfell and Warden of the North.","He executes a deserter and teaches Bran about duty.","King Robert asks Ned to become Hand of the King."]],
["Bran Stark","House Stark","Winterfell",1,["Ned and Catelyn's young son practices archery.","He finds a direwolf pup and later climbs Winterfell's tower.","He witnesses Jaime and Cersei together; Jaime pushes him from the tower."]],
["Robb Stark","House Stark","Winterfell",1,["Ned and Catelyn's eldest son helps teach Bran archery.","He accompanies his father when the direwolf pups are found."]],
["Jon Snow","House Stark","Winterfell",1,["Ned Stark's acknowledged bastard son.","He finds the direwolf pups and is given the white one.","He speaks to Benjen about joining the Night's Watch."]],
["Theon Greyjoy","House Greyjoy","Winterfell",1,["A ward of Ned Stark living at Winterfell.","He accompanies the Stark party that finds the direwolf pups."]],
["Catelyn Stark","House Tully · House Stark","Winterfell",2,["Lady of Winterfell and wife of Ned Stark.","She receives news of Jon Arryn's death and a message from her sister Lysa."]],
["Sansa Stark","House Stark","Winterfell",2,["Ned and Catelyn's elder daughter.","She looks forward to meeting the royal family."]],
["Arya Stark","House Stark","Winterfell",2,["Ned and Catelyn's younger daughter prefers archery to needlework.","She greets the royal party at Winterfell."]],
["Rickon Stark","House Stark","Winterfell",2,["The youngest Stark child lives at Winterfell."]],
["Benjen Stark","House Stark · Night's Watch","Winterfell",2,["Ned's brother is a ranger of the Night's Watch.","He visits Winterfell with the royal party and speaks with Jon."]],
["Robert Baratheon","House Baratheon","Winterfell",3,["King of the Seven Kingdoms and an old friend of Ned Stark.","He travels north and asks Ned to be his Hand."]],
["Cersei Lannister","House Lannister","Winterfell",3,["Queen of the Seven Kingdoms and Robert's wife.","She arrives at Winterfell with the royal party.","Bran discovers her with Jaime in a tower."]],
["Jaime Lannister","House Lannister","Winterfell",3,["Cersei's twin brother and a knight of the Kingsguard.","At Winterfell, he pushes Bran from a tower after being discovered with Cersei."]],
["Tyrion Lannister","House Lannister","Winterfell",3,["Cersei and Jaime's younger brother travels north with the royal party.","He meets Jon Snow at Winterfell."]],
["Joffrey Baratheon","House Baratheon","Winterfell",3,["The crown prince arrives at Winterfell with his family."]],
["Myrcella Baratheon","House Baratheon","Winterfell",3,["Princess Myrcella travels to Winterfell with the royal party."]],
["Tommen Baratheon","House Baratheon","Winterfell",3,["Prince Tommen travels to Winterfell with the royal party."]],
["Sandor Clegane","House Clegane","Winterfell",3,["Known as the Hound, he accompanies the royal party."]],
["Daenerys Targaryen","House Targaryen","Pentos",4,["An exiled princess living across the Narrow Sea.","Her brother presents her to Khal Drogo as a prospective bride.","She marries Drogo and receives gifts including three dragon eggs."]],
["Viserys Targaryen","House Targaryen","Pentos",4,["Daenerys's exiled brother seeks an army to reclaim the Iron Throne.","He arranges her marriage to Khal Drogo."]],
["Illyrio Mopatis","Pentos","Pentos",4,["A wealthy magister hosts the Targaryen siblings.","He presents Daenerys with three petrified dragon eggs."]],
["Khal Drogo","Dothraki","Pentos",4,["A powerful Dothraki khal is introduced to Daenerys.","He marries her outside Pentos."]],
["Jorah Mormont","House Mormont","Pentos",5,["An exiled knight meets Daenerys at her wedding and offers her books."]],
["Jon Arryn","House Arryn","King's Landing",2,["The Hand of the King has died before the episode's main events.","His death prompts Robert to seek Ned as his successor."]],
["Lysa Arryn","House Tully · House Arryn","King's Landing",6,["Catelyn's sister sends a letter alleging that the Lannisters murdered Jon Arryn."]]
];
const scenes=[
["Beyond the Wall","Three rangers discover a wildling camp and encounter a terrifying threat.",["Will","Waymar Royce","Gared"]],
["The king's justice","A deserter is captured; Ned carries out the sentence. The Starks find direwolf pups.",["Will","Eddard Stark","Bran Stark","Jon Snow","Robb Stark","Theon Greyjoy"]],
["News from the south","Word reaches Winterfell that Jon Arryn, the King's Hand, has died.",["Catelyn Stark","Sansa Stark","Arya Stark","Rickon Stark","Benjen Stark"]],
["The royal arrival","King Robert and his party arrive at Winterfell. Robert asks Ned to serve as Hand.",["Robert Baratheon","Cersei Lannister","Jaime Lannister","Tyrion Lannister","Joffrey Baratheon"]],
["Across the Narrow Sea","In Pentos, Viserys presents Daenerys to Khal Drogo.",["Daenerys Targaryen","Viserys Targaryen","Khal Drogo","Illyrio Mopatis"]],
["A Dothraki wedding","Daenerys marries Drogo and receives three dragon eggs.",["Daenerys Targaryen","Khal Drogo","Jorah Mormont"]],
["A secret message","Catelyn receives a letter from Lysa blaming the Lannisters for Jon Arryn's death.",["Catelyn Stark","Eddard Stark"]],
["The things I do for love","Bran climbs a tower and discovers Jaime and Cersei. Jaime pushes him from the window.",["Bran Stark","Jaime Lannister","Cersei Lannister"]]
];
let scene=0,timer=null,scale=1,x=0,y=0;
const $=id=>document.getElementById(id), initials=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');


const fallbackPortrait = 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" fill="#425a53"/><circle cx="24" cy="17" r="9" fill="#b6c5b4"/><path d="M6 48c1-12 8-19 18-19s17 7 18 19" fill="#b6c5b4"/></svg>');
function photo(n){return portraits[n]||fallbackPortrait}
function photoTag(n,cls){return '<img class="'+cls+'" src="'+photo(n)+'" alt="" onerror="this.onerror=null;this.src=fallbackPortrait">'}
const messages=[
'Rangers venture beyond the Wall',
'Will flees south; Ned carries out the sentence',
'News of Jon Arryn reaches Winterfell',
'The royal entourage travels to Winterfell',
'Daenerys meets Khal Drogo in Pentos',
'Daenerys and Drogo are wed',
'Catelyn receives a secret message',
'Bran discovers Jaime and Cersei'
];
let sceneTimeout=null, animations=[], remaining=3000, started=0, finished=false;
function render(animate=false){
 let s=scenes[scene],m=$('markers');m.innerHTML='';animations=[];
 Object.entries(places).forEach(([n,p])=>{let b=document.createElement('button');b.className='marker';b.style.left=p[0]+'%';b.style.top=p[1]+'%';b.innerHTML='<span class="dot"></span>'+n;b.onclick=()=>showPlace(n);m.appendChild(b)});
 s[2].forEach((n,i)=>{let person=people.find(p=>p[0]===n);if(!person)return;let destination=(n==='Will'&&scene===1)?places.Winterfell:places[person[2]],b=document.createElement('button');
 b.className='marker person';let dx=(scene===0&&i===2?58:(i%2===0?-58:58)),dy=85+Math.floor(i/2)*62;
 const at=(point,off,axis)=>'calc('+point[axis]+'% + '+off+'px)';
 b.style.left=at(destination,dx,0);b.style.top=at(destination,dy,1);b.setAttribute('aria-label',n);
 b.innerHTML=photoTag(n,'face')+'<span>'+n+'</span>';b.onclick=()=>showPerson(n);m.appendChild(b);
 let from=(scene===0)?places['The Wall']:(scene===1&&n==='Will')?places['Beyond the Wall']:(scene===3&&['Robert Baratheon','Cersei Lannister','Jaime Lannister','Tyrion Lannister','Joffrey Baratheon'].includes(n))?places["King's Landing"]:null;
 if(animate&&from){let a=b.animate([{left:at(from,dx,0),top:at(from,dy,1)},{left:at(destination,dx,0),top:at(destination,dy,1)}],{duration:3000,easing:'linear'});animations.push(a)}
 });
}
function showToast(){ $('toast').textContent=messages[scene];$('toast').hidden=false }
function stop(resetClock=false){if(sceneTimeout){clearTimeout(sceneTimeout);sceneTimeout=null;remaining=Math.max(0,remaining-(Date.now()-started))}animations.forEach(a=>a.pause());timer=null;$('play').innerHTML='▶ <span>Resume</span>';$('play').setAttribute('aria-label','Resume episode');if(resetClock)remaining=3000}
function schedule(){started=Date.now();sceneTimeout=setTimeout(()=>{sceneTimeout=null;if(scene===scenes.length-1){stop(true);finished=true;$('play').innerHTML='↻ <span>Replay episode</span>';$('play').setAttribute('aria-label','Replay episode');$('toast').textContent='Episode journey complete';return}scene++;remaining=3000;render(true);showToast();schedule()},remaining)}
$('play').onclick=()=>{if(timer){stop();return}if(finished){finished=false;scene=0;remaining=3000;render(true)}else if(scene===0&&remaining===3000){render(true)}timer=true;animations.forEach(a=>a.play());$('play').innerHTML='Ⅱ <span>Pause</span>';$('play').setAttribute('aria-label','Pause episode');showToast();schedule()};
function sheet(html){$('sheetContent').innerHTML=html;$('backdrop').hidden=false}function showPerson(n){let p=people.find(p=>p[0]===n);let count=scene<p[3]?0:Math.min(p[4].length,1+Math.floor((scene-p[3])*p[4].length/(8-p[3])));sheet('<span class="tag">CHARACTER · S01E01</span>'+photoTag(n,'portrait')+'<h2 id="sheetTitle">'+n+'</h2><p>'+p[1]+'</p><div class="location"><span class="tag">LAST KNOWN LOCATION</span><strong>'+(scene<p[3]?'Not yet introduced':(n==='Will'&&scene>=1?'Winterfell':p[2]))+'</strong></div><span class="tag">STORY SO FAR</span><ul>'+(count?p[4].slice(0,count).map(a=>'<li>'+a+'</li>').join(''):'<li>Not yet introduced at this point in the story.</li>')+'</ul><p>Introduced in S01E01 · Winter Is Coming</p>')}
function showPlace(n){sheet('<span class="tag">PLACE · S01E01</span><h2 id="sheetTitle">'+n+'</h2><p>Explore the people connected to this place in the episode.</p>'+people.filter(p=>p[2]===n).map(p=>'<button class="listrow" data-person="'+p[0]+'"><span class="avatar">'+initials(p[0])+'</span><span><strong>'+p[0]+'</strong><small>'+p[1]+'</small></span><b>→</b></button>').join(''));bindPeople()}
function bindPeople(){document.querySelectorAll('[data-person]').forEach(b=>b.onclick=()=>showPerson(b.dataset.person))}
document.querySelectorAll('[data-list]').forEach(b=>b.onclick=()=>{let type=b.dataset.list;if(type==='people'){sheet('<span class="tag">EPISODE INDEX</span><h2 id="sheetTitle">People</h2><p>Characters appearing or discussed in this chapter. Tap a name to see their story so far.</p>'+people.map(p=>'<button class="listrow" data-person="'+p[0]+'"><span class="avatar">'+initials(p[0])+'</span><span><strong>'+p[0]+'</strong><small>'+p[1]+'</small></span><b>→</b></button>').join(''));bindPeople()}else if(type==='places'){sheet('<span class="tag">EPISODE INDEX</span><h2 id="sheetTitle">Places</h2><p>Key locations in the opening episode.</p>'+Object.keys(places).map(n=>'<button class="listrow" data-place="'+n+'"><span class="avatar">⌖</span><strong>'+n+'</strong><b>→</b></button>').join(''));document.querySelectorAll('[data-place]').forEach(e=>e.onclick=()=>showPlace(e.dataset.place))}else sheet('<span class="tag">EPISODE INDEX</span><h2 id="sheetTitle">Houses</h2><p>Families connected to the people in this chapter.</p>'+['Stark','Baratheon','Lannister','Targaryen','Arryn','Tully','Greyjoy','Mormont','Clegane'].map(n=>'<div class="listrow"><span class="avatar">⚑</span><strong>House '+n+'</strong></div>').join(''))});
$('episode').onclick=()=>sheet('<span class="tag">EPISODE SELECTOR</span><h2 id="sheetTitle">The story begins</h2><p>Season 01</p><div class="listrow"><span class="avatar">01</span><span><strong>Winter Is Coming</strong><small>Currently selected</small></span><b>✓</b></div><p style="margin-top:18px">More episodes can be added to the atlas later.</p>');$('info').onclick=()=>sheet('<span class="tag">ABOUT THE ATLAS</span><h2 id="sheetTitle">A guide to the realm</h2><p>This fan-made relief map uses the speculative world geography by cadaei, theMountainGoat and Tear; copyright George R. R. Martin. The geometry has been restyled and cropped. <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/">CC BY-NC-SA 3.0</a>. Some geography and routes are speculative. Character images are supplied by TVmaze and require an internet connection. The episode index is incomplete.</p><p style="margin-top:12px">Pins use the dataset’s coordinates; Beyond the Wall is placed near the Haunted Forest. Markers are offset for readability and journeys are illustrative, not exact routes. The episode journey is incomplete.</p>');$('close').onclick=()=>$('backdrop').hidden=true;$('backdrop').onclick=e=>{if(e.target===$('backdrop'))$('backdrop').hidden=true};document.onkeydown=e=>{if(e.key==='Escape')$('backdrop').hidden=true};

function transform(){const frame=$('mapframe');x=Math.min(0,Math.max(frame.clientWidth-$('map').offsetWidth*scale,x));y=Math.min(0,Math.max(frame.clientHeight-$('map').offsetHeight*scale,y));$('map').style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'}
function zoom(next,cx,cy){let old=scale;scale=Math.max(1,Math.min(4,next));x=cx-(cx-x)*scale/old;y=cy-(cy-y)*scale/old;transform()}
$('zoomIn').onclick=()=>zoom(scale+.35,$('mapframe').clientWidth/2,$('mapframe').clientHeight/2);
$('zoomOut').onclick=()=>zoom(scale-.35,$('mapframe').clientWidth/2,$('mapframe').clientHeight/2);
function resetMap(){scale=1;x=$('mapframe').clientWidth/2-$('map').offsetWidth*places.Winterfell[0]/100;y=0;transform()}
$('reset').onclick=resetMap;
let pointers=new Map(),gesture=null;
$('map').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});$('map').setPointerCapture(e.pointerId);if(pointers.size===1)gesture={x:e.clientX-x,y:e.clientY-y};else if(pointers.size===2){let a=[...pointers.values()];gesture={distance:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),scale}}});
$('map').addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1&&gesture&&'x' in gesture){x=e.clientX-gesture.x;y=e.clientY-gesture.y;transform()}else if(pointers.size===2&&gesture&&gesture.distance){let a=[...pointers.values()],rect=$('mapframe').getBoundingClientRect();zoom(gesture.scale*Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)/gesture.distance,(a[0].x+a[1].x)/2-rect.left,(a[0].y+a[1].y)/2-rect.top)}});
function endPointer(e){pointers.delete(e.pointerId);let a=[...pointers.values()];gesture=a.length===1?{x:a[0].x-x,y:a[0].y-y}:null}
$('map').addEventListener('pointerup',endPointer);$('map').addEventListener('pointercancel',endPointer);window.addEventListener('resize',transform);

render();resetMap();if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
