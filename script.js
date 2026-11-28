"use strict";
/* ===== Utilidades ===== */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],D=Math.PI/180,Y=new Date().getFullYear(),mem={};
const st={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}}};
const J=(k,d)=>{try{return JSON.parse(st.get(k))||d}catch(e){return d}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const say=t=>{const l=$('#lv');l.textContent='';setTimeout(()=>l.textContent=t,60)};
const msg=(el,t,ok)=>{el.textContent=t;el.classList.toggle('ok',!!ok)};
const rg=(a,o)=>o<-30?(a>12?'NA':'SA'):o<60?(a>36?'EU':o>34&&a>12?'AS':'AF'):a<-10&&o>110?'OC':'AS';
const yl=r=>r.lb||(r.y<0?'± '+(Math.round((Y-r.y)/1e3)*1e3).toLocaleString('pt-BR')+' anos atrás':r.y);
// Fotografias reais de referência. Imagens enviadas pelos usuários têm prioridade.
const PHOTO={
 space:'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=640&h=360&fit=crop',
 sky:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=640&h=360&fit=crop',
 landscape:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=640&h=360&fit=crop'
};
const photo=r=>r.img|| (r.tg.includes('Arte')?PHOTO.landscape:(r.tg.includes('Fenômeno')||r.tg.includes('Aéreo')?PHOTO.sky:PHOTO.space));

/* ===== Dados: relatos de notícias, arquivos públicos e arte antiga (com fonte) =====
   [título, local, país, lat, lng, ano, região, tags, resumo, fonte, destaque, rótulo de idade] */
const R=[
["Pinturas rupestres de Tassili n’Ajjer","Tassili n’Ajjer","Argélia",25.5,9,-6000,"AF","Arte,Histórico","Figuras de cabeça arredondada, uma apelidada de “Grande Deus Marciano” nos anos 1950. Arqueólogos veem seres rituais; a leitura alienígena é popular.","UNESCO (datação do sítio)",1],
["Pictografias de Sego Canyon","Sego Canyon, Utah","EUA",38.99,-109.71,-3000,"NA","Arte,Histórico","Figuras alongadas de olhos grandes, no estilo Barrier Canyon, citadas por ufólogos. Para a arqueologia, são seres espirituais.","Literatura arqueológica e ufológica",1,"milhares de anos atrás"],
["Fenômeno celeste sobre Nuremberg","Nuremberg","Alemanha",49.45,11.08,1561,"EU","Fenômeno,Histórico","Um folheto de 14 de abril descreve esferas, cilindros e cruzes no céu como uma “batalha aérea”. Hoje se discute se eram halos solares.","Folheto de Hans Glaser (1561)",1],
["Roswell","Roswell, Novo México","EUA",33.39,-104.52,1947,"NA","UFO,Histórico","Destroços achados em um rancho. A Força Aérea dos EUA atribuiu o caso a balões do projeto Mogul.","Força Aérea dos EUA"],
["Caso Barra da Tijuca","Rio de Janeiro","Brasil",-23,-43.37,1954,"SA","UFO,Arquivo","Primeiro avistamento registrado oficialmente no país; está no acervo do Arquivo Nacional, com mais de 800 registros.","SBT News (06/03/2026)"],
["Operação Prato","Colares, Pará","Brasil",-0.94,-48.28,1977,"SA","UFO,Histórico","Relatos de luzes em Colares levaram a Aeronáutica a abrir a investigação chamada Operação Prato.","Metrópoles (11/06/2026)",1],
["Caso do Morenão","Campo Grande, MS","Brasil",-20.46,-54.6,1982,"SA","UFO,Aéreo","Milhares de pessoas disseram ver uma forte luz parada sobre o estádio durante uma partida de futebol.","Metrópoles (11/06/2026)"],
["Noite Oficial dos OVNIs","SP, RJ, GO e PR","Brasil",-23.22,-45.9,1986,"SA","UFO,Aéreo","Em 19 de maio, radares da FAB registraram vários objetos não identificados em quatro estados.","Metrópoles (11/06/2026)"],
["Caso Varginha","Varginha, MG","Brasil",-21.55,-45.43,1996,"SA","UFO,Fenômeno","Em janeiro, moradores relataram seres estranhos e movimento militar. O Congresso dos EUA retomou o tema em 2026.","Cybernews (2026)"],
["Luzes de Phoenix","Phoenix, Arizona","EUA",33.45,-112.07,1997,"NA","UFO,Aéreo","Milhares viram luzes em formação sobre o Arizona em 13 de março. Parte do fenômeno foi atribuída a sinalizadores militares.","Imprensa e Força Aérea dos EUA"],
["Onda belga de OVNIs","Eupen","Bélgica",50.63,6.03,1989,"EU","UFO,Aéreo","Entre 1989 e 1990, muitas testemunhas, inclusive policiais, descreveram triângulos silenciosos. Caças F-16 foram acionados em março de 1990.","Força Aérea Belga"],
["Encontro do ‘Tic Tac’ (USS Nimitz)","Costa da Califórnia","EUA",32,-118.5,2004,"NA","UFO,Aéreo","Pilotos da Marinha filmaram um objeto oval. O Pentágono liberou o vídeo em 2020 e o caso ainda é debatido.","Pentágono (2020)"],
["Disco sobre aeroporto do Zimbábue","Harare (local aproximado)","Zimbábue",-17.93,31.09,2008,"AF","UFO,Arquivo","Relatório da CIA liberado em 2026 descreve disco de centro vazado, com luzes giratórias e “feixes” sobre o principal aeroporto.","AP (13/06/2026)",1],
["Objeto em forma de batata","Cheyenne Mountain, Colorado","EUA",38.74,-104.85,2022,"NA","UFO,Arquivo","Cinco militares viram um objeto opalescente parado por cerca de dois minutos. O caso segue sem solução.","AP (13/06/2026)"],
["OVNI em Conde (BA)","Conde, Bahia","Brasil",-11.81,-37.61,1963,"SA","UFO,Arquivo","Arquivos liberados pelos EUA em agosto de 2026 incluem a apuração de um suposto OVNI visto em Conde.","Portal AZ (07/08/2026)"],
["Luzes sobre Londrina","Londrina, PR","Brasil",-23.31,-51.16,2025,"SA","UFO,Aéreo","Pilotos relataram luzes perto do aeroporto em 2025. Em julho de 2026, a FAB disse que analisaria o caso.","Bonde (16/07/2026)"],
["Objeto luminoso em Campo Largo","Campo Largo, PR","Brasil",-25.46,-49.53,2026,"SA","UFO,Aéreo","Em 31 de maio, um influenciador filmou uma luz sobre a mata. A FAB disse que seus radares não detectaram objetos desconhecidos.","Metrópoles (02/06/2026)",1],
["Luzes coloridas em Goiânia","Goiânia, GO","Brasil",-16.69,-49.26,2026,"SA","UFO,Fenômeno","Uma cantora de 23 anos relatou luzes piscando em várias cores e disse ter visto três luzes na semana anterior.","Mais Goiás (22/07/2026)"],
["Luzes no Sertão Central","Sertão Central, CE (aprox.)","Brasil",-5.2,-39.29,2026,"SA","Fenômeno,Aéreo","Moradores descreveram luzes intensas, visíveis por longos períodos, em cidades do Sertão Central.","O Povo (05/06/2026)"],
["Luzes laranja sobre Okinawa","Nanjo, Okinawa","Japão",26.16,127.77,2026,"AS","Fenômeno,Aéreo","Testemunhas viram por cerca de 20 minutos luzes laranja sobre o mar que pareceram se dividir. A Guarda Costeira não tinha operações aéreas ali.","Okinawa Times via Cybernews"],
["Bola de fogo verde","Reino Unido","Reino Unido",52.5,-1.9,2026,"EU","Fenômeno,Aéreo","Em abril, câmeras de carros e de campainhas registraram uma bola de fogo verde em várias partes do país; tratada como possível meteoro.","IBTimes UK (2026)"],
["Orbes vermelhos no Nordeste dos EUA","Nordeste dos EUA (local não divulgado)","EUA",42.4,-74,2026,"NA","UFO,Arquivo","Relatório do FBI de fevereiro descreve duas esferas vermelhas silenciosas. A Casa Branca divulgou o vídeo feito por celular.","AP (13/06/2026)"],
["Objeto triangular visto por agentes do FBI","Oeste dos EUA (local não divulgado)","EUA",39.5,-111.5,2026,"NA","UFO,Arquivo","Agentes relataram um objeto preto triangular, sem motores visíveis, que subiu sobre uma serra e acelerou. A origem não foi identificada.","Fox News (25/10/2026)"],
["1.052 relatos em um ano","Canadá (dado nacional)","Canadá",45.42,-75.7,2025,"NA","Arquivo","Canadenses fizeram 1.052 relatos de OVNIs em 2025; mais da metade era de luzes no céu.","CP24 (10/03/2026)"]];
const K=['t','pl','c','lat','lng','y','rg','tg','tx','src','f','lb'],U=J('ct_rep',[]),ms=[];
const all=R.map((a,i)=>Object.assign({id:i},...K.map((k,j)=>({[k]:a[j]})))).concat(U.map((r,i)=>({...r,id:100+i})));
const H={UFO:260,Aéreo:200,Fenômeno:300,Histórico:28,Arte:48,Arquivo:140,Relato:165};
const tags=r=>r.tg.split(',').map(g=>`<span class="t" style="--h:${H[g]||260}">${g}</span>`).join('');
/* Ilustrações em SVG (conceituais, não são fotos dos casos) */
const art=r=>r.tg.includes('Arte')
?`<svg class="art" viewBox="0 0 160 80" role="img" aria-label="Ilustração conceitual de arte rupestre"><rect width="160" height="80" fill="#9a6238"/><rect width="160" height="80" filter="url(#rk)"/>${[18,60,98,130].map((x,i)=>`<use href="#fg" x="${x}" y="${12+i%2*8}" width="${i%2?11:15}" height="${i%2?24:33}" style="color:#3a1708"/>`).join('')}</svg>`
:`<svg class="art" viewBox="0 0 160 80" role="img" aria-label="Ilustração conceitual de luzes no céu noturno"><rect width="160" height="80" fill="url(#sk)"/><circle cx="20" cy="12" r=".8" fill="#fff"/><circle cx="120" cy="9" r=".8" fill="#fff"/><circle cx="90" cy="22" r=".6" fill="#fff"/><use href="#ufo" x="${30+r.id*17%80}" y="${10+r.id*7%22}" width="40" height="22"/><path d="M0 80V66C40 56 90 72 160 60V80z" fill="#05030f"/></svg>`;

/* ===== Acessibilidade e tema claro/escuro ===== */
const P=Object.assign({th:'dark',fs:100,hc:0,rm:+matchMedia('(prefers-reduced-motion: reduce)').matches,ax:0,ls:0},J('ct_pref',{}));
function pref(){const h=document.documentElement;h.dataset.theme=P.th;h.style.setProperty('--fs',P.fs+'%');['hc','rm','ax','ls'].forEach(k=>P[k]?h.setAttribute('data-'+k,''):h.removeAttribute('data-'+k));$('#th').setAttribute('aria-checked',P.th=='dark');$('#fo').textContent=P.fs+'%';$$('#ac [data-k]').forEach(i=>i.checked=!!P[i.dataset.k]);st.set('ct_pref',JSON.stringify(P))}
$('#th').onclick=()=>{P.th=P.th=='dark'?'light':'dark';pref()};
$$('#ac [data-th]').forEach(b=>b.onclick=()=>{P.th=b.dataset.th;pref()});
$$('#ac [data-fs]').forEach(b=>b.onclick=()=>{P.fs=Math.min(160,Math.max(80,P.fs+ +b.dataset.fs));pref()});
$$('#ac [data-k]').forEach(i=>i.onchange=()=>{P[i.dataset.k]=+i.checked;pref()});
$('#rs').onclick=()=>{Object.assign(P,{th:'dark',fs:100,hc:0,rm:0,ax:0,ls:0});pref()};
$$('[data-ac]').forEach(b=>b.onclick=e=>{e.preventDefault();$('#ac').showModal()});
$$('[data-info]').forEach(a=>a.onclick=e=>{e.preventDefault();const t={t:['Termos de Uso','Projeto acadêmico. Os relatos são informativos e não comprovam origem extraterrestre. Não envie dados pessoais de terceiros nem conteúdo ofensivo.'],p:['Privacidade','Contas e relatos ficam apenas no seu navegador (localStorage). Só saem daqui as buscas de endereço (Nominatim/OpenStreetMap) e o carregamento dos mapas (CARTO/OpenStreetMap).']}[a.dataset.info];$('#it').textContent=t[0];$('#ip').textContent=t[1];$('#info').showModal()});
$$('nav a').forEach(a=>a.addEventListener('click',()=>{$$('nav a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page')}));

/* ===== Login, cadastro e “esqueci a senha” (simulado com localStorage) ===== */
const hash=async s=>crypto.subtle?[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join(''):btoa(unescape(encodeURIComponent(s)));
const US=()=>J('ct_users',{});
function tab(n){$$('#auth form').forEach(f=>f.hidden=f.id!=='f-'+n);$$('#auth .tb button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===n));$$('#auth .er').forEach(p=>msg(p,''))}
function login(m){st.set('ct_s',m);$('#un').textContent=US()[m].n;$('#auth').close()}
$$('#auth [data-t]').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('#f-up').onsubmit=async e=>{e.preventDefault();const f=e.target,m=f.mail.value.trim().toLowerCase(),u=US(),er=$('.er',f);
 if(u[m])return msg(er,'Este e-mail já está cadastrado. Use “Entrar”.');
 if(f.pw.value!==f.pw2.value)return msg(er,'As senhas não coincidem.');
 u[m]={n:f.nm.value.trim(),h:await hash(f.pw.value)};st.set('ct_users',JSON.stringify(u));login(m)};
$('#f-in').onsubmit=async e=>{e.preventDefault();const f=e.target,m=f.mail.value.trim().toLowerCase(),u=US()[m];
 if(!u||u.h!==await hash(f.pw.value))return msg($('.er',f),'E-mail ou senha incorretos.');login(m)};
$('#f-fg').onsubmit=async e=>{e.preventDefault();const f=e.target,m=f.mail.value.trim().toLowerCase(),u=US();
 if(!u[m])return msg($('.er',f),'Nenhuma conta com esse e-mail neste navegador.');
 u[m].h=await hash(f.pw.value);st.set('ct_users',JSON.stringify(u));tab('in');msg($('#f-in .er'),'Senha redefinida. Agora é só entrar.',1)};
$('#auth').addEventListener('cancel',e=>e.preventDefault());
$('#out').onclick=()=>{st.set('ct_s','');location.reload()};

/* ===== Estatísticas, carrossel e cartões ===== */
function stats(){$('#n1').textContent=all.length.toLocaleString('pt-BR');$('#n2').textContent=new Set(all.map(r=>r.c)).size;$('#n3').textContent='+'+(Math.floor((Y-Math.min(...all.map(r=>r.y)))/1e3)*1e3).toLocaleString('pt-BR')}
let ci=0,cz=false;const F=()=>all.filter(r=>r.f);
function slide(d=0){const f=F();ci=(ci+d+f.length)%f.length;const r=f[ci];$('#cs').innerHTML=`<img class="art" src="${esc(photo(r))}" alt="Fotografia ilustrativa relacionada a ${esc(r.t)}" loading="lazy"><p><strong>${esc(r.t)}</strong></p><p class="m">📍 ${esc(r.pl)} • ${yl(r)}</p>`;$('#cs').setAttribute('aria-label',`${r.t}. Relato ${ci+1} de ${f.length}. Abrir no mapa`);$('#dots').innerHTML=f.map((_,i)=>`<i class="${i==ci?'on':''}"></i>`).join('')}
$('#cv').onclick=()=>{cz=true;slide(-1)};$('#cn').onclick=()=>{cz=true;slide(1)};$('#cs').onclick=()=>show(F()[ci]);
$('#cp').onclick=e=>{cz=!cz;e.target.textContent=cz?'▶':'⏸';e.target.setAttribute('aria-label',cz?'Retomar carrossel':'Pausar carrossel')};
setInterval(()=>{if(!cz&&!P.rm&&!document.hidden&&!$('.cr:hover,.cr:focus-within'))slide(1)},6000);
let showAll=false,cf='';
function cards(){const v=all.filter(r=>r.on).sort((a,b)=>b.y-a.y||b.id-a.id);
 $('#cd').innerHTML=(showAll?v:v.slice(0,5)).map(r=>`<button class="c" data-i="${r.id}"><img class="art" src="${esc(photo(r))}" alt="${r.img?'Imagem anexada ao relato':'Fotografia ilustrativa do tema do relato'}" loading="lazy"><h3>${esc(r.t)}</h3><p>📍 ${esc(r.pl)} • ${yl(r)}</p><div class="tg">${tags(r)}</div></button>`).join('')||'<p>Nenhum relato encontrado para esses filtros.</p>';
 $$('#cd .c').forEach(b=>b.onclick=()=>show(all.find(r=>r.id==b.dataset.i)))}
$('#va').onclick=e=>{showAll=!showAll;e.target.textContent=showAll?'Ver só os mais recentes ←':'Ver todos os registros →';cards()};
$('#clr').onclick=()=>{cf='';apply(true)};

/* ===== Filtros (ano, região, palavra-chave) ===== */
const YF={'':()=>1,[Y]:y=>y==Y,[Y-1]:y=>y==Y-1,r:y=>y>=Y-6&&y<Y-1,a:y=>y>=2000&&y<Y-6,s:y=>y>=1900&&y<2000,o:y=>y>=0&&y<1900,p:y=>y<0};
$('#fy').innerHTML=[['','Todos os anos'],[Y,Y],[Y-1,Y-1],['r',`${Y-6}–${Y-2}`],['a',`2000–${Y-7}`],['s','Século XX'],['o','Antes de 1900'],['p','Pré-história / arte rupestre']].map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
function apply(fit){const y=$('#fy').value,g=$('#fr').value,q=$('#fq').value.trim().toLowerCase();
 all.forEach(r=>r.on=YF[y](r.y)&&(!g||r.rg==g)&&(!cf||r.c==cf)&&(!q||(r.t+r.pl+r.c+r.tx).toLowerCase().includes(q)));
 const v=all.filter(r=>r.on);if(map&&map.loaded())hot();occl();cards();$('#cfn').hidden=!cf;$('#cfn b').textContent=cf;
 if(fit){say(v.length+' relatos encontrados');if(map&&v.length){pop.remove();const b=new maplibregl.LngLatBounds();v.forEach(r=>b.extend([r.lng,r.lat]));v.length>1?map.fitBounds(b,{padding:70,maxZoom:5}):map.flyTo({center:[v[0].lng,v[0].lat],zoom:4})}}}
$('#ff').onsubmit=e=>{e.preventDefault();cf='';apply(true)};
$$('#ff select').forEach(s=>s.onchange=()=>{cf='';apply(true)});

/* ===== Globo (MapLibre GL, projeção “globe”, mapa real OpenStreetMap/CARTO) ===== */
let map,pop,picking=false,pt=null,tm,z0=1.6,hm=[];
function occl(){
 if(!map)return;
 const c=map.getCenter(),a=c.lat*D,o=c.lng*D;
 ms.forEach(m=>{
  const visible=m.on!==false && !m.clustered && Math.sin(a)*Math.sin(m.lat*D)+Math.cos(a)*Math.cos(m.lat*D)*Math.cos(o-m.lng*D)>.015;
  m.el.style.display=visible?'':'none';
 });
}
function addM(r){
 const d=document.createElement('div'),b=document.createElement('button'),im=document.createElement('img');
 b.className='u';b.type='button';b.setAttribute('aria-label',`${r.t}, ${r.pl}, ${yl(r)}`);
 im.src=photo(r);im.alt='';im.loading='lazy';im.decoding='async';b.append(im);
 b.onclick=e=>{e.stopPropagation();show(r)};d.append(b);r.el=d;
 r.mk=new maplibregl.Marker({element:d,anchor:'center'}).setLngLat([r.lng,r.lat]).addTo(map);
 ms.push(r);
}
function hot(){
 hm.forEach(h=>{h.mk.remove();const i=ms.indexOf(h);if(i>=0)ms.splice(i,1)});hm=[];
 all.forEach(r=>r.clustered=false);
 const groups={};
 all.filter(r=>r.on).forEach(r=>(groups[r.c]=groups[r.c]||[]).push(r));
 Object.entries(groups).filter(([country,items])=>items.length>=3).forEach(([country,items])=>{
  items.forEach(r=>r.clustered=true);
  const h={c:country,n:items.length,on:true,lat:items.reduce((sum,r)=>sum+r.lat,0)/items.length,lng:items.reduce((sum,r)=>sum+r.lng,0)/items.length};
  const d=document.createElement('div'),b=document.createElement('button');
  b.className='hot';b.type='button';b.textContent=items.length;
  b.setAttribute('aria-label',`${country}: ${items.length} relatos. Abrir resumo`);
  b.onclick=e=>{e.stopPropagation();hp(h)};d.append(b);h.el=d;
  h.mk=new maplibregl.Marker({element:d,anchor:'center'}).setLngLat([h.lng,h.lat]).addTo(map);
  ms.push(h);hm.push(h);
 });
}
function hp(h){const d=document.createElement('div');d.innerHTML=`<h3>${esc(h.c)}</h3><p>${h.n} relatos</p><button class="bt">Ver relatos →</button>`;$('button',d).onclick=()=>{cf=h.c;pop.remove();apply(true);$('#registros').scrollIntoView()};pop.setLngLat([h.lng,h.lat]).setDOMContent(d).addTo(map)}
function show(r){if(!map)return say(r.t+'. '+r.tx);const d=document.createElement('div');d.innerHTML=`<img src="${esc(photo(r))}" alt="${r.img?'Imagem anexada ao relato':'Fotografia ilustrativa relacionada ao tema'}" style="display:block;width:100%;max-height:150px;object-fit:cover;border-radius:8px;margin-bottom:9px"><h3>${esc(r.t)}</h3><p class="m">📍 ${esc(r.pl)} • ${yl(r)}</p><p>${esc(r.tx)}</p><p class="m">Fonte: ${esc(r.src)}</p>`;pop.setLngLat([r.lng,r.lat]).setDOMContent(d).addTo(map);map.flyTo({center:[r.lng,r.lat],zoom:Math.max(map.getZoom(),3.4)});$('#mapa').scrollIntoView({block:'nearest'})}
function initMap(){const el=$('#map');
 if(!window.maplibregl){el.innerHTML='<p class="er" role="alert" style="padding:2rem">Não foi possível carregar o mapa. Conecte-se à internet e recarregue a página.</p>';return}
 z0=Math.log2(Math.min(el.clientWidth,el.clientHeight)*.46*2*Math.PI/512);
 map=new maplibregl.Map({container:el,center:[-55,-5],zoom:z0,minZoom:Math.max(z0-.5,0),attributionControl:{compact:true},
  style:{
   version:8,
   sources:{
    osm:{
     type:'raster',
     tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
     tileSize:256,
     maxzoom:19,
     attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
    }
   },
   layers:[{id:'osm-base',type:'raster',source:'osm'}]
  }});
 map.on('style.load',()=>{try{map.setProjection({type:'globe'})}catch(e){}});
 pop=new maplibregl.Popup({offset:14,maxWidth:'270px'});
 map.on('load',()=>{all.forEach(addM);hot();occl();const b=hm.find(h=>h.c=='Brasil');b&&hp(b)});
 map.on('error',e=>{
  // Erros isolados de tiles podem ocorrer durante a navegação; o mapa continua utilizável.
  if(e && e.error) console.warn('Cosmic Trace — falha ao carregar um bloco do mapa:',e.error);
 });
 map.on('move',occl);map.on('zoom',()=>$('#mapa').classList.toggle('zm',map.getZoom()>z0+.4));
  window.addEventListener('resize',()=>map&&map.resize(),{passive:true});
 map.on('click',e=>{if(picking)setPt(e.lngLat.lat,e.lngLat.lng,1)})}
$('#zi').onclick=()=>map&&map.zoomIn();$('#zo').onclick=()=>map&&map.zoomOut();
$('#zl').onclick=()=>navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>map&&map.flyTo({center:[p.coords.longitude,p.coords.latitude],zoom:6}),()=>say('Não foi possível obter sua localização.'));

/* ===== Registrar um relato ===== */
function setPt(lat,lng,rev,name){picking=false;map.getCanvas().style.cursor='';pt={lat,lng,c:'—'};tm=tm||new maplibregl.Marker({color:'#e879f9'});tm.setLngLat([lng,lat]).addTo(map);const i=$('#lc');i.value=name||lat.toFixed(3)+', '+lng.toFixed(3);
 if(rev)fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=pt-BR&lat=${lat}&lon=${lng}`).then(r=>r.json()).then(j=>{const a=j.address||{};pt.c=a.country||'—';i.value=[a.city||a.town||a.village||a.municipality||a.state,a.country].filter(Boolean).join(', ')||i.value;pt.name=i.value}).catch(()=>0)}
$('#pk').onclick=()=>{if(!map)return;picking=true;map.getCanvas().style.cursor='crosshair';say('Clique no globo para marcar o local do avistamento.');$('#mapa').scrollIntoView({block:'center'})};
$('#lc').onchange=async e=>{const v=e.target.value.trim(),m=v.match(/^(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)$/);if(!map||!v)return;if(m)return setPt(+m[1],+m[2],1);
 try{const j=(await(await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&accept-language=pt-BR&q='+encodeURIComponent(v))).json())[0];
  if(!j)return msg($('#rm'),'Local não encontrado. Tente outra grafia.');
  setPt(+j.lat,+j.lon,0,j.display_name.split(',').slice(0,2).join(','));pt.c=(j.address||{}).country||'—';map.flyTo({center:[+j.lon,+j.lat],zoom:6})}catch(x){msg($('#rm'),'Não foi possível buscar o local agora.')}};
let img='';
function pic(f){if(!f||!f.type.startsWith('image/'))return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,480/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);img=c.toDataURL('image/jpeg',.7);$('#pv').src=img;$('#pv').hidden=false;$('#dt').hidden=true};i.src=r.result};r.readAsDataURL(f)}
$('#im').onchange=e=>pic(e.target.files[0]);
const dz=$('.dz');['dragover','dragenter'].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.add('on')}));['dragleave','drop'].forEach(v=>dz.addEventListener(v,e=>{e.preventDefault();dz.classList.remove('on');if(v=='drop')pic(e.dataTransfer.files[0])}));
$('#fr2').onsubmit=e=>{e.preventDefault();const m=$('#rm'),d=$('#ds').value.trim();
 if(!pt)return msg(m,'Escolha o local no globo (ou digite uma cidade) antes de enviar.');
 if(d.length<20)return msg(m,'Descreva o relato com pelo menos 20 caracteres.');
 const u={t:d.split(/[.!?\n]/)[0].slice(0,60),pl:pt.name||$('#lc').value,c:pt.c,lat:pt.lat,lng:pt.lng,y:Y,rg:rg(pt.lat,pt.lng),tg:'UFO,Relato',tx:d.slice(0,220),src:'Relato de '+$('#un').textContent,img};
 U.push(u);st.set('ct_rep',JSON.stringify(U));const r={...u,id:100+U.length-1};all.push(r);addM(r);hot();stats();apply();show(r);
 e.target.reset();pt=null;tm&&tm.remove();img='';$('#pv').hidden=true;$('#dt').hidden=false;msg(m,'Relato enviado! Ele já aparece no mapa e na lista.',1)};

/* ===== Contato ===== */
$('#fc').onsubmit=e=>{e.preventDefault();const f=e.target,M=J('ct_msg',[]);M.push({n:f.nm.value,m:f.mail.value,a:f.as.value,t:f.tx.value,d:Date.now()});st.set('ct_msg',JSON.stringify(M));f.reset();msg($('#cm'),'Mensagem enviada! Responderemos pelo e-mail informado.',1)};

/* ===== Easter egg: E.T. (Konami code ou 5 cliques no alienígena azul) ===== */
let ks=[],hc=0;
function egg(){$('#et').classList.add('on');$('#ec').focus();say('E.T. telefone, minha casa!');clearTimeout(egg.t);egg.t=setTimeout(()=>$('#et').classList.remove('on'),6500)}
addEventListener('keydown',e=>{ks=[...ks,e.key].slice(-10);if(ks.join()=='ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a')egg()});
$('#ho').onclick=()=>{if(++hc>=5){hc=0;egg()}};$('#ec').onclick=()=>$('#et').classList.remove('on');

/* ===== Início ===== */
pref();stats();slide();apply();initMap();
const cur=st.get('ct_s');if(cur&&US()[cur])$('#un').textContent=US()[cur].n;else{tab('in');$('#auth').showModal()}
window.VLibras&&new window.VLibras.Widget('https://vlibras.gov.br/app');
