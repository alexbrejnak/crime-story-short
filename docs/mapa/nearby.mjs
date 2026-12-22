const R=6371.0088,rad=Math.PI/180;
const distance=(a,b,c,d)=>2*R*Math.asin(Math.sqrt(Math.sin((a-c)*rad/2)**2+Math.cos(a*rad)*Math.cos(c*rad)*Math.sin((b-d)*rad/2)**2));
const quantity=(n,one,few,many)=>n+' '+(n===1?one:n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?few:many);
const total=n=>quantity(n,'sprawa','sprawy','spraw');

function node(tag,cls,text){
  const el=document.createElement(tag);
  if(cls)el.className=cls;
  if(text!==undefined)el.textContent=text;
  if(tag==='button')el.type='button';
  return el;
}

// Korzystamy z tych samych nazw i granic krajów co główny atlas.
const files=new Map();
function readMap(name,version=1){
  if(!files.has(name)){
    const data=fetch('./'+name+'.json?v='+version)
      .then(r=>{if(!r.ok)throw Error(r.status);return r.json()})
      .catch(error=>{files.delete(name);console.warn('Mapa okolicy:',name,error);return null});
    files.set(name,data);
  }
  return files.get(name);
}

// Encoded Polyline, z dokładnością oryginalnej warstwy (0,001 stopnia).
function decodeRing(line,scale){
  const ring=[];
  let i=0,x=0,y=0;
  function delta(){
    let value=0,shift=0,n;
    do {
      n=line.charCodeAt(i++)-63;
      value|=(n&31)<<shift;
      shift+=5;
    } while(n>=32);
    return value&1 ? ~(value>>1) : value>>1;
  }
  while(i<line.length){
    y+=delta();x+=delta();
    ring.push([x/scale,y/scale]);
  }
  return ring;
}

async function background(lat,lon,poland,paint,includeWorld=false){
  const atlasRequest=readMap('atlas',10);
  let counties=[],local=[],cities=[];
  const geo=[];
  const show=()=>paint([...geo,...counties],[...cities,...local]);
  if(poland){
    readMap('near-counties').then(borders=>{
      if(!borders)return;
      counties=borders.polylines.map(line=>decodeRing(line,10**borders.precision));
      show();
    });
    readMap('towns-pl').then(labels=>{
      local=Object.values(labels||{}).flat().sort((a,b)=>a[0]-b[0]);
      show();
    });
  }
  const atlas=await atlasRequest;
  cities=(atlas?.[1]||[]).filter(row=>!row[5]).map(row=>[row[6],row[0],row[1],row[2]]);
  const dx=Math.min(180,Math.ceil(5/Math.cos(lat*rad)));
  for(const shape of atlas?.[0]||[]){
    const polygons=shape.type==='Polygon'?[shape.coordinates]:shape.coordinates;
    for(const [ring] of polygons){
      if(ring.some(([x,y])=>Math.abs(y-lat)<5&&Math.abs(x-lon)<dx+3))geo.push(ring);
    }
  }
  // Najpierw rysuj kraje, następnie dokładniejsze granice polskich powiatów.
  if(!show())return;
  if(poland&&!includeWorld)return;
  const index=await readMap('world-towns-index');
  const cells=new Map();
  for(let y=Math.floor(lat)-2;y<=Math.floor(lat)+2;y++){
    for(let x=Math.floor(lon)-dx;x<=Math.floor(lon)+dx;x++){
      const key=y+','+((x+540)%360-180),id=index?.[key];
      if(id===undefined)continue;
      if(!cells.has(id))cells.set(id,[]);
      cells.get(id).push(key);
    }
  }
  for(const [id,keys] of cells){
    const chunk=await readMap('world-towns-'+id);
    for(const key of keys)if(chunk?.[key])cities.push(...chunk[key]);
    cities.sort((a,b)=>a[0]-b[0]);
    if(!show())return;
  }
}

export function initNearby(places,entries,link){
 const panel=document.getElementById('crime-nearby');
 const $=q=>panel.querySelector(q);
 const cityBox=$('#crime-city-select'),segments=$('.segments'),canvas=$('canvas'),pins=$('.pins');
 const results=$('.results'),action=$('#crime-show-results'),counter=$('.maplabel');
 const normalize=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
 const seen=new Set();
 const cities=Object.entries(places)
   .filter(([,p])=>Array.isArray(p.center)&&p.name?.pl)
   .sort((a,b)=>a[1].name.pl.localeCompare(b[1].name.pl,'pl'));
 for(const [id,p] of cities){
   const key=normalize(p.name.pl)+'|'+p.country+'|'+p.center.join(',');
   if(seen.has(key))continue;
   seen.add(key);
   cityBox.add(new Option(p.name.pl+(p.country==='PL'?'':' · '+p.country),id));
 }
 const locate=$('#near-locate'),clear=$('#near-clear'),status=$('#near-status');
 const savedCityKey='css.mapa.nearby.city';
 let devicePlace=null,locationRequest=0,pending=false;
 let radius=50,selected=null,opened=false,points=[],groups=[],town=[],geo=[];
 let city,lat,lon,poland,revision=0,overview=null;
 const countryNames=new Intl.DisplayNames(['pl'],{type:'region'});
 const chart=$('.chart'),hint=$('#near-country-hint');
 function countryView(){
   const code=panel.dataset.country||'PL';
   const name=countryNames.of(code)||code;
   overview={code,name,bounds:code==='PL'?[[49,14.1],[54.85,24.15]]:JSON.parse(panel.dataset.bounds||'null')};
   if(!city)update();
 }
 function showCountry(){
   const {code,name,bounds}=overview;
   const request=++revision;
   geo=[];town=[];
   hint.hidden=false;
   hint.textContent=panel.dataset.country
     ? 'Kraj rozpoznany orientacyjnie na podstawie adresu IP.'
     : 'Widok domyślny: Polska. '+(panel.dataset.country===''?'Nie udało się rozpoznać kraju.':'');
   $('.base .sub').textContent='Wybierz pinezkę, aby zobaczyć sprawy z zaznaczonego obszaru.';
   $('#near-credits').hidden=true;
   points=entries.filter(c=>c.place.country===code).map(c=>({
     ...c,la:c.place.center[0],lo:c.place.center[1],name:c.place.name.pl||c.place.name.en
   })).sort((a,b)=>b.years[0]-a.years[0]);
   groupPlaces();
   counter.replaceChildren(node('b','',name),node('span','','· '+total(points.length)));
   canvas.setAttribute('aria-label','Mapa kraju · '+name+' · '+total(points.length));
   if(!points.length) $('.base .sub').textContent='W tym kraju nie mamy jeszcze spraw w archiwum.';
   list();
   // Fit the country's extent and all recorded towns, including outlying islands.
   const locations=points.map(p=>[p.la,p.lo]).concat(bounds||[]);
   function fit(){
     const ys=locations.map(p=>p[0]),xs=locations.map(p=>p[1]);
     if(!ys.length){lat=0;lon=0;overview.span=[165,360];return}
     const south=Math.min(...ys),north=Math.max(...ys);
     let west=Math.min(...xs),east=Math.max(...xs);
     // Countries that straddle the antimeridian.
     if(east-west>180){
       const shifted=xs.map(x=>x<0?x+360:x);
       if(Math.max(...shifted)-Math.min(...shifted)<east-west){
         west=Math.min(...shifted);east=Math.max(...shifted);
       }
     }
     lat=(south+north)/2;lon=(west+east)/2;
     overview.span=[Math.max(.5,north-south),Math.max(.5,east-west)];
   }
   fit();draw();
   readMap('atlas',10).then(atlas=>{
     if(request!==revision||!atlas)return;
     const [shapes,names]=atlas;
     if(!bounds){
       const label=names.find(r=>r[5]&&normalize(r[2])===normalize(name));
       if(label){
         locations.push([label[0]-1,label[1]-1],[label[0]+1,label[1]+1]);
         fit();
       }
     }
     geo=shapes.flatMap(s=>(s.type==='Polygon'?[s.coordinates]:s.coordinates).map(poly=>poly[0]));
     town=names.filter(r=>!r[5]&&r[6]<=7).map(r=>[r[6],r[0],r[1],r[2]]).sort((a,b)=>a[0]-b[0]);
     draw();
   });
 }
 function message(text,error=false){
   status.toggleAttribute('data-error',error);
   status.textContent=text;
 }
 function busy(value){
   pending=value;
   locate.setAttribute('aria-busy',String(value));
   locate.querySelector('span').textContent=value?'Anuluj ustalanie pozycji':devicePlace?'Odśwież lokalizację':'Użyj mojej lokalizacji';
 }
 function reset(){
   locationRequest++;
   revision++;
   devicePlace=city=lat=lon=null;
   selected=null;
   points=[];groups=[];town=[];geo=[];
   opened=false;
   cityBox.value='';
   try{localStorage.removeItem(savedCityKey)}catch{}
   busy(false);
   message('');
   pins.replaceChildren();
   counter.replaceChildren();
   canvas.removeAttribute('aria-label');
   canvas.width=0;
   list();
   update();
   locate.focus({preventScroll:true});
 }
 function update(){
   selected=null;
   for(const b of segments.children)b.setAttribute('aria-pressed',String(Number(b.dataset.radius)===radius));
   const place=devicePlace||places[cityBox.value];
   $('#near-welcome').hidden=Boolean(place);
   clear.hidden=!place;
   chart.dataset.view=place?'local':'country';
   if(!place){showCountry();return}
   hint.hidden=true;
   $('.base .sub').textContent=devicePlace
     ?'Odległości w linii prostej od Twojej pozycji do centrów miejscowości.'
     :'Odległości w linii prostej między centrami miejscowości.';
   if(city!==place){
     city=place;
     [lat,lon]=city.center;
     // Near borders, layer Polish counties over the international basemap.
     poland=devicePlace ? lat>=48 && lat<=56 && lon>=12 && lon<=26 : city.country==='PL';
     $('#near-credits').hidden=!poland;
     geo=[];town=[];
     const request=++revision;
     background(lat,lon,poland,(rings,labels)=>{
       if(revision!==request)return false;
       geo=rings;town=labels;
       draw();
       return true;
     },Boolean(devicePlace));
   }
   points=entries.map(c=>{
     const [la,lo]=c.place.center;
     return {...c,la,lo,name:c.place.name.pl||c.place.name.en,km:distance(lat,lon,la,lo)};
   }).filter(a=>a.km<=radius).sort((a,b)=>a.km-b.km||b.years[0]-a.years[0]);
   groupPlaces();
   counter.replaceChildren(node('b','',total(points.length)),node('span','','· '+quantity(groups.length,'miejscowość','miejscowości','miejscowości')));
   canvas.setAttribute('aria-label',city.name.pl+', '+radius+' km, '+total(points.length));
   draw();list();
 }
 function groupPlaces(){
   const byPlace=new Map();
   for(const item of points){
     const key=item.place.center.join(',');
     if(!byPlace.has(key))byPlace.set(key,[]);
     byPlace.get(key).push(item);
   }
   groups=[...byPlace.values()];
 }
 // Only a manually chosen catalogue ID can be persisted. GPS is used once
 // in memory; no reverse geocoding or coordinate-based service is needed.
 cityBox.addEventListener('change',()=>{
   if(!cityBox.value){reset();return}
   locationRequest++;
   devicePlace=null;
   busy(false);
   message('');
   try{localStorage.setItem(savedCityKey,cityBox.value)}catch{
     message('W tej przeglądarce wybór miasta będzie ważny tylko do odświeżenia strony.');
   }
   update();
 });
 clear.onclick=reset;
 locate.onclick=()=>{
   const request=++locationRequest;
   if(pending){busy(false);message('Anulowano ustalanie pozycji.');return}
   busy(true);
   message('Ustalamy Twoją pozycję. Jeśli przeglądarka zapyta o dostęp, wybierz „Zezwól”.');
   function attempt(retry){
     function failed(error){
       if(request!==locationRequest)return;
       if(!retry&&(error?.code===3||error?.code===2)){
         message('Pierwsza próba nie dała wyniku. Ponawiamy wyszukiwanie z większą dokładnością…');
         attempt(true);
         return;
       }
       busy(false);
       const reason=error?.code===1?'Brak zgody na lokalizację. Sprawdź uprawnienia witryny i przeglądarki w systemie.'
         :error?.code===3?'Upłynął czas oczekiwania na pozycję. Sprawdź usługi lokalizacji w systemie i dostęp przeglądarki.'
         :'Nie udało się ustalić pozycji. Sprawdź usługi lokalizacji na urządzeniu.';
       message(reason+' Możesz też wybrać miejscowość z listy.'+(city?' Mapa nadal pokazuje poprzedni wybór.':''),true);
     }
     try{
       if(!navigator.geolocation){failed();return}
       navigator.geolocation.getCurrentPosition(({coords,timestamp})=>{
         if(request!==locationRequest)return;
         const {latitude,longitude,accuracy}=coords;
         if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180){failed();return}
         devicePlace={name:{pl:'Twoja lokalizacja'},center:[latitude,longitude]};
         cityBox.value='';
         busy(false);
         const precision=accuracy>=1000?Math.ceil(accuracy/1000)+' km':Math.ceil(accuracy)+' m';
         const age=timestamp&&Date.now()-timestamp>30000?' · ostatnia znana pozycja z ostatnich 5 minut':'';
         message('Twoja lokalizacja'+(Number.isFinite(accuracy)&&accuracy>0?' · dokładność około '+precision:'')+age+'.');
         update();
       },failed,retry?{enableHighAccuracy:true,maximumAge:0,timeout:25000}
         :{enableHighAccuracy:false,maximumAge:devicePlace?0:300000,timeout:10000});
     }catch(error){failed(error)}
   }
   attempt(false);
 };
 for(const button of segments.children)button.addEventListener('click',()=>{
   radius=Number(button.dataset.radius);
   update();
 });
function draw(){
 if(!city&&!overview?.span)return;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=w*ratio;canvas.height=h*ratio;
 const ctx=canvas.getContext('2d');ctx.scale(ratio,ratio);
 const x=w/2,y=city?h*(w<620 ? .56 : .515):h/2+14;
 const rr=Math.min(h*.388,w*.405,w<620 ? y-68 : h),scale=rr/radius;
 // Odwzorowanie azymutalne równoodległościowe względem wybranej miejscowości.
 const compress=Math.max(.15,Math.cos(lat*rad));
 const unit=city?0:Math.min((w-58)/(overview.span[1]*compress),(h-128)/overview.span[0]);
 const project=city?(([a,b])=>{
   const f=b*rad,o=lat*rad,l=(a-lon)*rad,c=Math.acos(Math.min(1,Math.sin(o)*Math.sin(f)+Math.cos(o)*Math.cos(f)*Math.cos(l))),m=R*scale*(c===0?1:c/Math.sin(c));
   return [x+m*Math.cos(f)*Math.sin(l),y-m*(Math.cos(o)*Math.sin(f)-Math.sin(o)*Math.cos(f)*Math.cos(l))]
 }):([a,b])=>[x+((a-lon+540)%360-180)*unit*compress,y+(lat-b)*unit];
 ctx.fillStyle='#19232e';ctx.fillRect(0,0,w,h);
 const colors=['#232e3b','#202c39','#23303d','#253240','#212e3b'];
 for(let i=0;i<geo.length;i++){
   const ring=geo[i];
  ctx.beginPath();
  let previous;
  for(const point of ring){
    const [u,v]=project(point);
    if(!city&&Math.abs(u-previous)>180*unit*compress)ctx.moveTo(u,v);
    else ctx.lineTo(u,v);
    previous=u;
  }
   ctx.closePath();ctx.fillStyle=colors[i%colors.length];ctx.fill();ctx.strokeStyle='#415062';ctx.lineWidth=.6;ctx.stroke()
 }
 if(city){
   ctx.beginPath();ctx.arc(x,y,rr,0,Math.PI*2);ctx.fillStyle='#517db337';ctx.fill();
   ctx.strokeStyle='#9ec7f6';ctx.lineWidth=1.45;ctx.setLineDash([5,4]);ctx.stroke();ctx.setLineDash([]);
 }
 const clusters=[];
 for(const group of groups){
  const [u,v]=project([group[0].lo,group[0].la]);
  const old=clusters.find(c=>Math.hypot(u-c.x,v-c.y)<42);
  if(old){old.items.push(...group);old.names.push(group[0].name)}
  else clusters.push({x:u,y:v,items:group.slice(),names:[group[0].name]})
 }
 const used=[[0,0,counter.clientWidth+18,55],[w-$('.geo').clientWidth-10,h-21,w,h],...clusters.map(a=>[a.x-19,a.y-19,a.x+19,a.y+19])];
 function label(name,u,v,mode,offset){
  let size=mode===2?13:mode===1?12:11;
  ctx.font=(mode===2?'700 ':mode?'600 ':'500 ')+size+'px "DM Sans",system-ui,sans-serif';
  const width=ctx.measureText(name).width;
  const opts=offset?[[u-width/2,v+22],[u-width/2,v-37],[u+21,v-7],[u-21-width,v-7]]:[[u-width/2,v-7]];
  for(const [left,top] of opts){
    const right=left+width,bottom=top+15;
    if(left<4||top<4||right>w-4||bottom>h-4||used.some(([a,b,c,d])=>left<c&&right>a&&top<d&&bottom>b))continue;
    used.push([left-6,top-5,right+6,bottom+5]);
    ctx.lineJoin='round';ctx.lineWidth=3.5;ctx.strokeStyle='#192531';ctx.strokeText(name,left,top+11);
    ctx.fillStyle=mode===2?'#ffffff':mode?'#d8e3f2':'#a0b0c1';ctx.fillText(name,left,top+11);return
  }
 }
 const center=city&&clusters.find(a=>a.items[0].km<.1);
 if(city&&!center){ctx.beginPath();ctx.arc(x,y,6,0,2*Math.PI);ctx.fillStyle='#ff7775';ctx.fill();ctx.strokeStyle='#fff';ctx.stroke();used.push([x-9,y-9,x+9,y+9])}
 if(city)label(city.name.pl,x,y,2,true);
 const focused=pins.contains(document.activeElement)?document.activeElement?.getAttribute('aria-label'):null;
 pins.replaceChildren();
 for(const c of clusters){
   if(c!==center)label(c.names[0],c.x,c.y,1,true);
   const b=node('button',(c===center?'origin':c.items.length>1?'group':''));
   b.style.left=c.x+'px';b.style.top=c.y+'px';b.setAttribute('aria-label',c.names.join(', ')+', '+total(c.items.length));
   b.setAttribute('aria-controls',results.id);b.setAttribute('aria-pressed',String(Boolean(selected?.includes(c.items[0]))));b.append(node('b','',String(c.items.length)));
   b.onclick=()=>{selected=c.items;opened=true;for(const z of pins.children)z.setAttribute('aria-pressed',String(z===b));list()};
   pins.append(b);if(focused===b.getAttribute('aria-label'))b.focus({preventScroll:true});
 }
 const shown=new Set([city?.name.pl,...groups.map(g=>g[0].name)]);
 for(const [zoom,la,lo,n] of town){
  if(shown.has(n))continue;
  if(city&&(zoom>(radius===100?9:radius===50?9:radius===25?10:11)||Math.abs(la-lat)>radius/65||Math.abs(((lo-lon+540)%360)-180)>radius/(20*Math.cos(lat*rad))))continue;
  if(!city&&zoom>Math.log2(360*unit/256)+1)continue;
  const [u,v]=project([lo,la]);if(u<0||u>w||v<0||v>h)continue;
  label(n,u,v,zoom<=7?1:0,false);shown.add(n)
 }
}

 function caseRow(p){
   const detail=node('details'),head=node('summary');
   const km=!city?'':p.km<.1?(devicePlace?'< 0,1 km':'centrum'):p.km.toLocaleString('pl-PL',{maximumFractionDigits:1})+' km';
   head.append(node('small','',[p.name,km,p.years.join(', ')].filter(Boolean).join(' · ')),node('strong','',p.title));
   const links=node('span','sub');
   const [label,url]=Array.isArray(p.source)?p.source:[];
   if(label&&/^https?:\/\//i.test(url)){
     const source=node('a','',label+' ↗');
     source.href=url;source.target='_blank';source.rel='noopener noreferrer';
     links.append('Źródło: ',source);
   }
   const mapLink=node('a','case-link','Zobacz sprawę na mapie →');
   mapLink.href=link(p);links.append(mapLink);
   detail.append(head,node('p','',p.summary),links);
   return detail;
 }
 function list(){
   results.hidden=!opened;
   results.replaceChildren();
   action.setAttribute('aria-expanded',String(opened));
   action.textContent=opened?'Zwiń listę ↑':'Pokaż sprawy ↓';
   if(!opened)return;
   const visible=selected||points;
   const header=node('div','bar');
   const location=selected?[...new Set(selected.map(p=>p.name))].join(', '):city?city.name.pl+' · '+radius+' km':overview.name;
   header.append(node('h3','',location+' · '+total(visible.length)));
   if(selected){
     const all=node('button','action',city?'Cała okolica':'Cały kraj');
     all.onclick=()=>{selected=null;draw();list();action.focus({preventScroll:true})};
     header.append(all);
   }
   results.append(header);
   if(!visible.length)results.append(node('p','sub',city?'W wybranym promieniu nie ma spraw na mapie. Zwiększ promień lub wybierz inne miasto.':'Brak spraw w tym kraju.'));
   const more=node('button','action more');
   let count=0;
   function appendBatch(size){
     more.remove();
     const rows=visible.slice(count,count+size).map(caseRow);
     results.append(...rows);
     if(count)rows[0].querySelector('summary').focus({preventScroll:true});
     count+=rows.length;
     if(count<visible.length){
       more.textContent='Pokaż kolejne ('+(visible.length-count)+') ↓';
       results.append(more);
     }
   }
   more.onclick=()=>appendBatch(5);
   appendBatch(4);
 }
 action.onclick=()=>{opened=!opened;selected=null;draw();list()};
 cityBox.value='';
 try{
   const saved=localStorage.getItem(savedCityKey);
   if(saved&&Object.hasOwn(places,saved))cityBox.value=saved;
 }catch{}
 cityBox.disabled=locate.disabled=false;
 panel.addEventListener('visitor-country',countryView);
 countryView();
 new ResizeObserver(draw).observe(canvas);
 document.fonts.ready.then(draw);
}
