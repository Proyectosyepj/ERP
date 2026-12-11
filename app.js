/* ALPHA-BLOCK — imágenes y videos se cargan desde assets/imagenes y assets/videos (agrégalos después; si no existen, el espacio se oculta). */
const ASSETS={banner:'assets/imagenes/banner-cliente.jpg',planta:'assets/videos/planta.mp4',empresa:'assets/videos/empresa.mp4',bloques:['assets/imagenes/bloque1.jpeg','assets/imagenes/bloque2.jpeg','assets/imagenes/bloque3.jpeg','assets/imagenes/bloque4.jpeg']};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mxn=n=>'$'+n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
const LOGO_SVG='<svg viewBox="0 0 64 64"><path d="M32 4 6 58h10l5-11h22l5 11h10z" fill="none" stroke="#C84B59" stroke-width="5" stroke-linejoin="round"/><g transform="translate(32 38)"><path d="M0-12 11-6V6L0 12-11 6V-6z" fill="#10213A"/><path d="M0-12 11-6 0 0-11-6z" fill="#4a6590"/><path d="M0 0v12L-11 6V-6z" fill="#162B4D"/></g></svg>';
/* Logo: coloca tu imagen en assets/imagenes/logo.png (si no existe, se muestra el logo vectorial anterior) */
const LOGO='<img src="assets/imagenes/logo.png" alt="ALPHA-BLOCK" onerror="this.outerHTML=LOGO_SVG">';
$$('.logo').forEach(e=>e.innerHTML=LOGO);
$('#bgsq').innerHTML=Array.from({length:18},()=>{const s=20+Math.random()*60;return `<span class="sq" style="width:${s}px;height:${s}px;top:${Math.random()*95}%;animation-duration:${12+Math.random()*16}s;animation-delay:-${Math.random()*25}s"></span>`}).join('');

/* ---------- AUDIO (archivos de assets/musica y assets/sonidos) ---------- */
let muted=false,curTrack='';
const bgm=new Audio();bgm.loop=true;
const TRACK={login:'login',client:'client',inicio:'inicio',produccion:'modulos',contabilidad:'modulos',inventarios:'modulos',rh:'modulos',compras:'modulos',trans:'transporte',mp:'mp',p:'p',c:'c',lypd:'lypd',pt:'pt',a:'a',seg:'seguridad',trabajador:'trabajador'};
function music(k){const t=TRACK[k];if(!t)return;if(t!==curTrack){curTrack=t;bgm.src='assets/musica/'+t+'.mp3'}if(!muted)bgm.play().catch(()=>{})}
const sfx=f=>{if(muted)return;const a=new Audio('assets/sonidos/'+f);a.play().catch(()=>{})};
const sfxAlert=()=>sfx('alerta.mp3');
document.addEventListener('click',e=>{if(e.target.closest('button'))sfx('click.mp3')});
$('#snd').onclick=()=>{muted=!muted;$('#snd').textContent=muted?'Sonido: No':'Sonido: Sí';if(muted)bgm.pause();else if($('#intro').classList.contains('hide'))bgm.play().catch(()=>{})};
$('#fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
music('login');document.addEventListener('click',()=>{if(!muted&&bgm.paused&&$('#intro').classList.contains('hide'))bgm.play().catch(()=>{})},{once:true});

/* ---------- DATOS DE EJEMPLO ---------- */
const STG=['Nuevo','Procesando','En camino','Completado'];
const ORD=[{id:'ORD-001',c:'Constructora Tapachula',q:1200,s:3},{id:'ORD-002',c:'Distribuidora Sur',q:2500,s:1},{id:'ORD-003',c:'Materiales del Soconusco',q:800,s:2},{id:'ORD-004',c:'Ferretería La Unión',q:500,s:0},{id:'ORD-005',c:'Casa Habitat MX',q:1000,s:3}];
let PRICE=24.5,VAR=10.46,TURNO=420;
const LOTS=[{id:'L-1201',off:9,q:1800,mpa:10.2},{id:'L-1202',off:7,q:1800,mpa:9.6},{id:'L-1203',off:4,q:1800,mpa:null},{id:'L-1204',off:2,q:1800,mpa:null},{id:'L-1205',off:0,q:900,mpa:null}];
const ALERTS=[{l:'g',t:'Operación normal en banda de 13 m',d:'Flujo continuo de agregados hacia la mezcladora.',m:1},{l:'y',t:'Cuello de botella en mezcla',d:'La dosificación de agua retrasa el ciclo de mezclado ~8 min.',m:1},{l:'r',t:'Paro en vibro-compactadora QT4-16',d:'Se detuvo por falla hidráulica; se requiere mantenimiento urgente.',m:1},{l:'r',t:'Lote rechazado por laboratorio',d:'El lote L-1203 aún no cumple resistencia ≥ 9 MPa.',m:1}];
const MP=[['MP-01','Cemento Cruz Azul CPC 30R','sacos de 50 kg',420,180],['MP-02','Arena para concreto','m³',38,22],['MP-03','Gravilla 5–12 mm','m³',30,17],['MP-04','Agua en cisterna CI-01','L (cap. 16,500)',12400,4100]];
const STAFF=[['Administrativos',8,450],['Operarios de planta',20,315.04],['Técnicos de calidad',2,520],['Choferes (Isuzu ELF 600)',2,380],['Montacarguista',1,340],['Guardia',1,315.04]];
const EMP=['Ana Pérez','Luis Gómez','María Ruiz','Carlos Díaz','Rosa Méndez','Jorge Sánchez'].map(n=>({n,a:'Presente'}));
const S={role:null,tab:'inicio',mod:0,qty:0,date:null,inv:null};
const prof=()=>JSON.parse(localStorage.getItem('ab_prof')||'{}');
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const fdate=d=>d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'short'});
const img=(src,cls)=>`<img class="${cls}" src="${src}" alt="" onerror="this.remove()">`;
/* Galería: assets/imagenes/1.jpg, 2.jpg, 3.jpg… (también .png, .jpeg, .webp, imagen1.jpg o imagen-1.jpg) en orden numérico */
const GALN=20,GALX=['{i}.jpg','{i}.png','{i}.jpeg','{i}.webp','imagen{i}.jpg','imagen-{i}.jpg','imagen{i}.png','imagen-{i}.png'];
const galHTML=()=>Array.from({length:GALN},(_,i)=>`<img class="gi2" data-i="${i+1}" data-k="0" src="assets/imagenes/${GALX[0].replace('{i}',i+1)}" alt="" onerror="nextImg(this)">`).join('');
function nextImg(el){const k=+el.dataset.k+1;if(k<GALX.length){el.dataset.k=k;el.src='assets/imagenes/'+GALX[k].replace('{i}',el.dataset.i)}else{const g=el.parentNode;el.remove();if(g&&!g.querySelector('img'))g.closest('.card')?.remove()}}

/* ---------- LOGIN + INTRO ---------- */
const ACC={'area mp':'mp','area p':'p','area c':'c','area lypd':'lypd','area pt':'pt','area a':'a','seguridad':'seg','transporte':'trans'};
$('#adminForm').onsubmit=e=>{e.preventDefault();const u=$('#u').value,pw=$('#p').value;if(u==='Alpha b'&&pw==='Blocktap')intro('admin');else if(u==='Trabajador 1'&&pw==='12345')intro('worker');else if(ACC[u]&&pw==='12345'){S.area=ACC[u];intro('area')}else{$('#err').textContent='Usuario o contraseña incorrectos'}};
$('#cliForm').onsubmit=e=>{e.preventDefault();const n=$('#cn').value.trim();if(!n)return;const p=prof();p.name=n;localStorage.setItem('ab_prof',JSON.stringify(p));intro('client')};
const INTRO_TXT='ALPHA BLOCKS',introAudio=new Audio('assets/musica/alphablocks.mp3');
function intro(role){S.role=role;$('#login').classList.add('hide');bgm.pause();
 const L=[...INTRO_TXT].map((c,k)=>`<span style="--i:${k}">${c===' '?'&nbsp;':c}</span>`).join('');$('#introTxt').innerHTML=L;$('#introRef').innerHTML=L;
 if(!muted){introAudio.currentTime=0;introAudio.play().catch(()=>{})}
 const i=$('#intro');i.classList.remove('go');i.classList.remove('hide');void i.offsetWidth;i.classList.add('go');
 setTimeout(()=>{introAudio.pause();i.classList.add('hide');$('#menuBtn').classList.remove('hide');$('#'+role).classList.remove('hide');$('#bell').classList.remove('hide');if(role==='admin'){adminShell();admin(0)}else if(role==='area'){music(S.area);areaView()}else if(role==='worker'){music('trabajador');worker('estado')}else{music('client');client('inicio')}updBell();alarmCheck()},4000)}

/* ---------- MODAL ---------- */
const modal=h=>{$('#mbox').classList.remove('wide');$('#mbox').innerHTML=h;$('#modal').classList.remove('hide')},closeM=()=>$('#modal').classList.add('hide');
$('#modal').onclick=e=>{if(e.target.id==='modal')closeM()};

/* ---------- CLIENTE ---------- */
$$('#cNav button').forEach(b=>b.onclick=()=>client(b.dataset.t));
function client(t){S.tab=t;$$('#cNav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#cMain').innerHTML=CV[t]();}
const tot=()=>S.qty*PRICE;
const CV={
inicio(){return `<h2>Hola, ${prof().name||'Cliente'}</h2>${img(ASSETS.banner,'banner')}
 <div class="wallet"><small>DISPONIBILIDAD DIARIA</small><h1>1,800</h1><small>bloques BH-152040-2C disponibles todos los días</small></div>
 <div class="card"><h3>Sobre ALPHA-BLOCK</h3><p>Fabricamos y comercializamos bloques huecos de concreto para mampostería estructural en Tapachula, Chiapas. Cada lote se cura mínimo 7 días y pasa por laboratorio antes de liberarse para la venta.</p></div>
 <div class="card"><h3>Bloque hueco BH-152040-2C</h3><div class="gal2">${ASSETS.bloques.map(s=>img(s,'gi2')).join('')}</div><p style="margin-top:8px">Bloque hueco de concreto de 15 × 20 × 40 cm, fabricado bajo la norma NMX-C-404-ONNCCE-2012.</p></div>
 <div class="card"><h3>Propiedades</h3><table><tr><td>Dimensiones</td><td>15 × 20 × 40 cm</td></tr><tr><td>Norma</td><td>NMX-C-404-ONNCCE-2012</td></tr><tr><td>Resistencia mínima</td><td>9 MPa (verificada en laboratorio)</td></tr><tr><td>Peso aproximado</td><td>10.3 kg por pieza</td></tr><tr><td>Rendimiento</td><td>12.5 piezas por m² de muro</td></tr><tr><td>Curado</td><td>Mínimo 7 días</td></tr><tr><td>Presentación</td><td>Tarima de 100 piezas (1,030 kg netos)</td></tr><tr><td>Precio unitario</td><td>${mxn(PRICE)} MXN</td></tr></table></div>
 <div class="card"><h3>Aplicaciones</h3><ul style="padding-left:18px;line-height:1.7"><li>Muros de carga y mampostería estructural</li><li>Muros divisorios y de fachada</li><li>Bardas perimetrales</li><li>Vivienda, locales comerciales y bodegas</li></ul></div>
 <div class="card"><h3>Galería</h3><div class="gal2">${galHTML()}</div></div>`},
comprar(){return calCard()+`<div class="card"><small>Precio unitario</small><h2>${mxn(PRICE)} MXN</h2></div>
 <div class="packs">${[100,200,500,1000].map(q=>`<button class="${S.qty==q?'on':''}" onclick="setQ(${q})">${q} bloques</button>`).join('')}</div>
 <div class="wallet"><small>TOTAL</small><h1>${mxn(tot())}</h1><small>${S.qty} bloques</small></div>
 <button class="btn alt" onclick="buy()">Comprar</button>`},
perfil(){const p=prof();return `<div class="card"><h3>Editar perfil</h3><input id="pn" placeholder="Nombre" value="${p.name||''}"><input id="pt" placeholder="Teléfono" value="${p.tel||''}"><input id="pe" placeholder="Correo" value="${p.mail||''}"><h3 style="margin-top:10px">Dirección de entrega</h3><input id="ad_calle" placeholder="Calle" value="${esc(p.calle||'')}"><div class="row"><input id="ad_num" placeholder="Número" value="${esc(p.num||'')}"><input id="ad_col" placeholder="Colonia" value="${esc(p.col||'')}"></div><div class="row"><input id="ad_cp" placeholder="C.P." value="${esc(p.cp||'')}"><input id="ad_ciu" placeholder="Ciudad/Municipio" value="${esc(p.ciu||'')}"></div><input id="ad_ref" placeholder="Referencias" value="${esc(p.ref||'')}"><button class="btn" onclick="saveP()">Guardar</button></div>
 <video class="vid" src="${ASSETS.empresa}" controls playsinline onerror="this.remove()"></video>`},
empresa(){return `<div class="vbox"><video class="vid" src="${ASSETS.planta}" controls playsinline onerror="this.parentNode.remove()"></video><p class="vcap">Modelo creado por: Mauricio ABG</p></div><div class="card" style="text-align:center"><div class="logo big">${LOGO}</div><h3>ALPHA-BLOCK</h3><p>Fabricación y comercialización de bloques huecos de concreto de 15 × 20 × 40 cm bajo la norma NMX-C-404-ONNCCE-2012 para mampostería estructural en Tapachula, Chiapas.</p></div>
 <div class="card"><p>Teléfono: ${esc(co('tel'))}</p><p>Correo: ${esc(co('mail'))}</p><p>Sitio web: ${esc(co('web'))}</p><p style="margin-top:8px">Dirección: ${esc(co('dir'))}<br><small>14°51'29.96"N 92°17'50.14"W · 3,679 m²</small></p></div>
 <div class="card"><h3>Contactar a ALPHA-BLOCK</h3><input id="ccX" placeholder="Escribe tu mensaje o solicitud"><button class="btn" onclick="cliMsg()">Enviar mensaje</button><p id="ccM" class="errt"></p></div>`}};
function calCard(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),f=new Date(y,m,1).getDay(),dm=new Date(y,m+1,0).getDate();
 let c=['D','L','M','M','J','V','S'].map(x=>`<b>${x}</b>`).join('')+'<span style="visibility:hidden"></span>'.repeat(f);
 for(let d=1;d<=dm;d++){const w=(f+d-1)%7;c+=`<span class="${w==0?'no':''} ${d==n.getDate()?'td':''} ${S.date==d?'sel':''}" onclick="pickDay(${d},${w})">${d}</span>`}
 return `<div class="card"><h3>Elige tu fecha de entrega · ${n.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</h3><div class="cal">${c}</div><p id="calMsg" style="margin-top:10px;font-size:13px;color:#7A828E">Envíos de lunes a sábado. Los domingos no hay envíos.</p></div>`}
function pickDay(d,w){S.date=d;client('comprar');$('#calMsg').textContent=w==0?'Domingo: sin envíos. Elige otro día (lunes a sábado).':'Hay 1,800 bloques disponibles. Envío posible este día.'}
function setQ(q){S.qty=q;client('comprar')}
function saveP(){localStorage.setItem('ab_prof',JSON.stringify({...prof(),name:$('#pn').value,tel:$('#pt').value,mail:$('#pe').value,calle:$('#ad_calle').value,num:$('#ad_num').value,col:$('#ad_col').value,cp:$('#ad_cp').value,ciu:$('#ad_ciu').value,ref:$('#ad_ref').value}));alert('Perfil guardado')}
function buy(){if(!S.qty)return alert('Elige una cantidad');
 modal(`<h3>Entrega y pago · ${mxn(tot())}</h3><form id="bf"><input name="calle" placeholder="Calle" value="${esc(prof().calle||'')}" required><div class="row"><input name="num" placeholder="Número" value="${esc(prof().num||'')}" required><input name="col" placeholder="Colonia" value="${esc(prof().col||'')}" required></div><div class="row"><input name="cp" placeholder="C.P." value="${esc(prof().cp||'')}" required><input name="ciu" placeholder="Ciudad/Municipio" value="${esc(prof().ciu||'')}" required></div><input name="ref" placeholder="Referencias" value="${esc(prof().ref||'')}"><input name="tel" placeholder="Teléfono" value="${esc(prof().tel||'')}" required>
 <select id="pay" onchange="$('#cd').classList.toggle('hide',this.value!=='t');$('#pp').classList.toggle('hide',this.value!=='p')"><option value="t">Tarjeta (Crédito/Débito)</option><option value="p">PayPal</option></select>
 <div id="cd"><input name="num_t" placeholder="Número de tarjeta" maxlength="19"><input name="tit" placeholder="Titular"><div class="row"><input name="ven" placeholder="MM/AA"><input name="cvv" placeholder="CVV" maxlength="4"></div></div><div id="pp" class="hide"><input name="pm" type="email" placeholder="Correo de PayPal"></div>
 <button class="btn alt">Confirmar pedido</button><button type="button" class="btn out" onclick="closeM()">Cancelar</button></form>`);
 $('#bf').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),id='ORD-'+String(ORD.length+1).padStart(3,'0');
  ORD.unshift({id,c:prof().name||'Cliente',q:S.qty,s:0});{const d=AS();(d.notifs=d.notifs||[]).unshift({a:'cli',l:'g',x:`Nuevo pedido ${id} de ${prof().name||'Cliente'}: ${S.qty.toLocaleString()} bloques (${mxn(tot())})`,t:new Date().toLocaleString('es-MX')});saveAS(d)}updBell();
  {const q=S.qty,tt=tot(),pg=$('#pay')?.value==='p'?'PayPal':'Tarjeta •••• '+(f.num_t||'').slice(-4),nm=prof().name||'Cliente';
   DOCS.cmp={title:'COMPROBANTE DE PEDIDO',sub:'Confirmación de compra de producto terminado',folio:id,file:'Comprobante-'+id,meta:[['Cliente',nm],['Teléfono',f.tel||'—'],['Forma de pago',pg],['Fecha de entrega solicitada',S.date?S.date+' de '+new Date().toLocaleDateString('es-MX',{month:'long',year:'numeric'}):'Por confirmar']],
    blocks:[{h:'Detalle del pedido',table:{head:['Cant.','Unidad','Clave','Descripción','P. unitario','Importe'],rows:[[fx(q),'Pieza','BH-152040-2C','Bloque hueco de concreto 15 × 20 × 40 cm',mxn(PRICE),mxn(tt)]],num:[0,4,5]}},{h:'Domicilio de entrega',kv:[['Calle y número',f.calle+' '+f.num],['Colonia',f.col],['C.P. / Ciudad',f.cp+' · '+f.ciu],['Referencias',f.ref||'—']]}],
    totals:[['Total del pedido',mxn(tt),1]],words:numLetras(tt),note:'Entregas de lunes a sábado. Conserve este comprobante para cualquier aclaración.'};
   sendMsg('pt',`Nuevo pedido ${id}: ${fx(q)} bloques para ${nm}. Preparar tarimas.`,'g');sendMsg('trans',`Nuevo pedido ${id} por programar: ${fx(q)} bloques · ${f.col}, ${f.ciu}.`,'g')}
  modal(`<div class="inv"><h3>Comprobante ${id}</h3><p>Cliente: ${prof().name}</p><p>${S.qty} bloques × ${mxn(PRICE)}</p><p><b>Total: ${mxn(tot())} MXN</b></p><p>Entrega: ${f.calle} ${f.num}, ${f.col}, C.P. ${f.cp}, ${f.ciu}</p><p>Pago: ${$('#pay')?.value==='p'?'PayPal':'Tarjeta •••• '+(f.num_t||'').slice(-4)}</p><p><small>${new Date().toLocaleString('es-MX')}</small></p></div>${dbtn('cmp')}<button class="btn" onclick="closeM();S.qty=0;client('inicio')">Listo</button>`)}}

/* ---------- ADMIN ---------- */
const MODS=['Inicio','Producción y Suministro','Contabilidad y Facturación','Control de Inventarios','Recursos Humanos','Compras y Ventas','Coordinación general'],MK=['inicio','produccion','contabilidad','inventarios','rh','compras','coordinacion'];TRACK.coordinacion='modulos';
function adminShell(){$('#side').innerHTML=MODS.map((m,i)=>`<button class="nav-i" onclick="admin(${i})">${m}</button>`).join('');updBell()}
$('#menuBtn').onclick=()=>{const d=$('#menuDrop');d.innerHTML=(S.role==='admin'?'<button class="md-i mob-only" style="background:#C84B59;color:#fff;font-size:17px;padding:16px 12px;text-align:center" onclick="$(\'#side\').classList.toggle(\'open\');$(\'#menuDrop\').classList.add(\'hide\')">☰ Ver módulos</button>':'')+'<button class="md-i" style="'+(S.role==='admin'?'margin-top:28px;border-top:1px solid #c9c9c9':'')+'" onclick="if(confirm(\'¿Estás seguro?\'))logout()">Cerrar sesión (volver al inicio)</button>';d.classList.toggle('hide')};
document.addEventListener('click',e=>{if(!e.target.closest('#menuDrop,#menuBtn'))$('#menuDrop').classList.add('hide')});
function logout(){$('#menuDrop').classList.add('hide');alarmHide();clearInterval(clk);S.role=null;['client','worker','admin','area','alerts','modal'].forEach(id=>$('#'+id).classList.add('hide'));$('#bell').classList.add('hide');$('#menuBtn').classList.add('hide');$('#side').classList.remove('open');$('#u').value='';$('#p').value='';$('#cn').value='';$('#err').textContent='';$('#login').classList.remove('hide');music('login')}
function updBell(){$('#bellN').textContent=S.role==='admin'?NLIST().length:S.role?myMsgs().filter(m=>!m.leido.includes(myKey())).length:0}
const SEEDN=[
 {id:'c1',l:'g',t:'Cotización recibida: cemento CPC 30R',d:'El proveedor envió la cotización para 400 sacos de 50 kg.',m:5},
 {id:'c2',l:'y',t:'Orden de compra OC-014 por autorizar',d:'Compra de arena para concreto (20 m³) pendiente de visto bueno.',m:5},
 {id:'c3',l:'g',t:'Factura de proveedor registrada',d:'Se registró la factura del servicio de agua del mes.',m:5},
 {id:'v1',l:'g',t:'Nuevo pedido ORD-004',d:'Ferretería La Unión · 500 bloques.',m:0},
 {id:'i1',l:'y',t:'Cemento cerca del punto de reorden',d:'Se recomienda generar una orden de compra esta semana.',m:3},
 {id:'p1',l:'g',t:'Operación normal en banda de 13 m',d:'Flujo continuo de agregados hacia la mezcladora.',m:1},
 {id:'h1',l:'g',t:'Nómina quincenal lista para revisión',d:'Verifica días, bonos y deducciones antes del pago.',m:4}];
function NLIST(){const d=AS(),gone=d.gone||[],L=[];
 (d.notifs||[]).forEach((n,i)=>{if(!n.seen)L.push({k:'n',i,l:n.l,t:`${AREAS[n.a].n} · ${LVL[n.l]}`,d:`${esc(n.x)} · ${n.t}`,m:0})});
 (d.reps||[]).forEach((r,i)=>{if(!r.seen)L.push({k:'r',i,l:'n',t:`Reporte de ${AREAS[r.a].n} · ${r.p}%`,d:`${esc(r.x||'Sin datos adicionales')} · ${r.t}`,m:0})});
 SEEDN.forEach(s=>{if(!gone.includes(s.id))L.push({k:'s',i:s.id,l:s.l,t:s.t,d:s.d,m:s.m})});return L}
const bellHTML=()=>{const L=NLIST();return L.length?L.map(x=>`<div class="al ${x.l}" onclick="nTap('${x.k}','${x.i}',${x.m})"><b>${x.t}</b><br><small>${x.d}</small></div>`).join(''):'<small>No hay notificaciones nuevas.</small>'};
$('#bell').onclick=()=>{const a=$('#alerts');a.classList.toggle('hide');if(!a.classList.contains('hide')){sfxAlert();a.innerHTML=S.role==='admin'?bellHTML():myBellHTML()}};
function nTap(k,i,m){const d=AS();if(k==='s'){(d.gone=d.gone||[]).push(i)}else{const arr=k==='n'?d.notifs:d.reps;if(arr&&arr[+i])arr[+i].seen=true}saveAS(d);updBell();alertGo(m)}
window.addEventListener('storage',()=>{if(!S.role)return;updBell();const a=$('#alerts');if(!a.classList.contains('hide'))a.innerHTML=S.role==='admin'?bellHTML():myBellHTML();const mb=$('#msgBox');if(mb)mb.innerHTML=msgList();alarmCheck()});
function alertGo(m){$('#alerts').classList.add('hide');admin(m)}
let clk;
function admin(i){S.mod=i;music(MK[i]);clearInterval(clk);$$('.nav-i').forEach((b,j)=>b.classList.toggle('on',j===i));$('#side').classList.remove('open');$('#aMain').innerHTML=AV[i]();if(i==0){tick();clk=setInterval(tick,1000)}}
function tick(){const n=new Date(),e=$('#clk');if(!e)return clearInterval(clk);const mi=(n.getHours()-8)*60+n.getMinutes(),ok=mi>=0&&mi<TURNO,pr=Math.max(0,Math.min(1,mi/TURNO));
 e.textContent=n.toLocaleString('es-MX');$('#jor').textContent=mi<0?'Jornada por iniciar (08:00)':ok?`Jornada en curso · minuto ${mi} de ${TURNO}`:'Jornada concluida';$('#pr').textContent=Math.round((+co('meta')||1800)*pr).toLocaleString();$('#bp').style.width=pr*100+'%'}
const stock=()=>{const l=LOTS.filter(x=>x.off>=7&&x.mpa>=9).reduce((a,x)=>a+x.q,0);return l};
function setS(id,s){const o=ORD.find(o=>o.id===id);o.s=s;sendMsg('cli',`Tu pedido ${id} ahora está: ${STG[s]}.`,s==3?'g':'y',{nm:o.c});if(s==2)sendMsg('trans',`Pedido ${id} (${o.c}) marcado En camino.`,'g');updBell();admin(S.mod)}
const sem=(l)=>({g:'Normal',y:'Precaución',r:'Urgente'})[l];
const AV=[
()=>`<h1 class="t">Bienvenido, Administrador</h1><p id="clk" style="color:#7A828E"></p>${alarmBanner()}
<div class="grid"><div class="card kpi"><small>Estado de la jornada</small><h3 id="jor" style="margin-top:6px"></h3></div>
<div class="card kpi"><small>Producción estimada diaria</small><h2>${(+co('meta')||1800).toLocaleString('es-MX')}</h2><small>bloques</small></div>
<div class="card kpi"><small>Producto terminado en stock</small><h2>${stock().toLocaleString()}</h2></div>
<div class="card kpi"><small>Cumplimiento de meta</small><h2 id="pr">0</h2><div class="bar"><i id="bp"></i></div></div></div>

${areaReports()}
<div class="card"><h3>Órdenes recientes</h3><div class="tw"><table><tr><th>Clave</th><th>Cliente</th><th>Cantidad</th><th>Estado</th></tr>${ORD.map(o=>`<tr><td>${o.id}</td><td>${o.c}</td><td>${o.q.toLocaleString()}</td><td><select class="st s${o.s}" onchange="setS('${o.id}',+this.value)">${STG.map((s,k)=>`<option value="${k}" ${k==o.s?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</table></div></div>`,

()=>`<h1 class="t">Producción y cadena de suministro</h1>
<div class="grid"><div class="card"><h3>Recepción y dosificación ${edb('eq')}</h3>${EQ.filter(e=>e[3]!=='Moldeo').map(eqP).join('')}</div>
<div class="card"><h3>Moldeo · vibro-compactación</h3>${EQ.filter(e=>e[3]==='Moldeo').map(eqP).join('')}</div></div>
<div class="card"><h3>Área de curado (mínimo 7 días)</h3><div class="tw"><table><tr><th>Lote</th><th>Fabricado</th><th>Días</th><th>Estado</th><th>Libre el</th></tr>${LOTS.map(l=>{const f=day(l.off),r=new Date(f);r.setDate(r.getDate()+7);const ok=l.off>=7;return `<tr><td>${l.id}</td><td>${fdate(f)}</td><td>${Math.min(l.off,7)}/7</td><td>${ok?'<span class="pill g">Liberado</span>':'<span class="pill y">En curado</span>'}</td><td>${ok?'-':fdate(r)}</td></tr>`}).join('')}</table></div></div>
<div class="card"><h3>Visto bueno de laboratorio (≥ 9 MPa · NMX-C-404-ONNCCE-2012)</h3><div class="tw"><table><tr><th>Lote</th><th>Resistencia</th><th>Resultado</th></tr>${LOTS.map(l=>`<tr><td>${l.id}</td><td>${l.mpa?l.mpa+' MPa':'Pendiente'}</td><td>${l.mpa==null?'<span class="pill">En espera</span>':l.mpa>=9?'<span class="pill g">Liberado</span>':'<span class="pill r">Rechazado</span>'}</td></tr>`).join('')}</table></div></div>
<div class="card"><h3>Alertas de incidencias ${edb('alerts')}</h3>${ALERTS.map(a=>`<div class="al ${a.l}"><b>${a.t}</b> <span class="pill ${a.l}">${sem(a.l)}</span><br><small>${a.d}</small></div>`).join('')}</div>`,

()=>{const F=finData();
 return `<h1 class="t">Contabilidad y finanzas</h1>
 <div class="grid"><div class="wallet"><small>INGRESOS (${F.q.toLocaleString()} bloques × ${mxn(PRICE)})</small><h1>${mxn(F.ing)}</h1><small>${F.done.length} pedidos completados</small></div><div class="card kpi"><small>Gastos OPEX</small><h2>${mxn(F.g)}</h2></div></div>
 <div class="card"><h3>Ingresos por pedido</h3><div class="tw"><table><tr><th>Pedido</th><th>Cliente</th><th>Bloques</th><th>Importe</th></tr>${F.done.map(o=>`<tr><td>${o.id}</td><td>${o.c}</td><td>${o.q.toLocaleString()}</td><td>${mxn(o.q*PRICE)}</td></tr>`).join('')}<tr><th colspan="3">Total ingresos</th><th>${mxn(F.ing)}</th></tr></table></div></div>
 <div class="card"><h3>Cuentas de gastos ${edb('opx')}</h3><table>${F.op.map(x=>`<tr><td>${x[0]}</td><td>${mxn(x[1])}</td></tr>`).join('')}<tr><th>Total gastos</th><th>${mxn(F.g)}</th></tr></table></div>
 <div class="card"><h3>Facturación de pedidos completados</h3>${dbtn('inv')}<select id="fsel" onchange="invoice()"><option value="">Selecciona un pedido…</option>${F.done.map(o=>`<option>${o.id}</option>`).join('')}</select><div id="invoice"></div></div>
 <div class="card"><h3>Documentos Excel</h3><button class="btn" onclick="xlDown()">Descargar Excel con la información financiera</button><label style="display:block;margin-top:12px;font-weight:600">Subir documento Excel</label><input type="file" id="xlUp" accept=".xlsx,.xls,.csv" multiple onchange="xlUpload(this.files)"><div id="xlBox">${xlHTML()}</div></div>`},

()=>{const used=144*75,cur=LOTS.filter(l=>l.off<7).reduce((a,l)=>a+l.q,0),sh=Math.ceil(cur/75),tar=Math.floor(stock()/100);
 return `<h1 class="t">Control de inventarios</h1><div class="card"><h3>Insumos de materia prima ${edb('mp')}</h3><div class="tw"><table><tr><th>Código</th><th>Insumo</th><th>Existencia</th><th>Utilizado</th><th>Unidad</th></tr>${MP.map(m=>`<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[3].toLocaleString()}</td><td>${m[4].toLocaleString()}</td><td>${m[2]}</td></tr>`).join('')}</table></div></div>
 <div class="card"><h3>Área de curado</h3><p>Bloques en proceso: <b>${cur.toLocaleString()}</b></p><p>Estantes ocupados: <b>${sh} de 144</b> (75 bloques/estante)</p><div class="bar"><i style="width:${sh/144*100}%"></i></div><p style="margin-top:6px">Capacidad disponible: <b>${((144-sh)*75).toLocaleString()}</b> bloques de ${used.toLocaleString()}</p></div>
 <div class="card"><h3>Producto terminado · BH-152040-2C</h3><p>Tarimas de madera reforzada (100 bloques c/u · 1,030 kg netos)</p><p><b>${tar} tarimas</b> en stock = ${(tar*100).toLocaleString()} bloques</p><div class="bar"><i style="width:${tar/120*100}%"></i></div><small>Capacidad máxima: 120 tarimas = 12,000 bloques</small></div>`},

()=>{const n=STAFF.reduce((a,s)=>a+s[1],0);
 return `<h1 class="t">Recursos humanos</h1><div class="card"><h3>Plantilla de personal (${n} personas) ${edb('staff')}</h3><div class="tw"><table><tr><th>Área</th><th>Personas</th></tr>${STAFF.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}</table></div></div><div class="card"><h3>Encargados por área</h3><div class="tw"><table><tr><th>Área</th><th>Encargado</th></tr>${Object.keys(ENC).map(k=>`<tr><td>${AREAS[k].n}</td><td>${ENC[k]}</td></tr>`).join('')}</table></div></div>
 <div class="card"><h3>Nómina quincenal ${edb('staff')}</h3><div class="tw"><table><tr><th>Área</th><th>Salario/día</th><th>Días</th><th>Bono</th><th>Deducc.</th><th>Por persona</th><th>Total área</th></tr>${STAFF.map((s,i)=>`<tr><td>${s[0]}</td><td>${mxn(s[2])}</td><td><input type="number" id="d${i}" value="15" min="0" max="15" oninput="nom()" style="width:60px"></td><td><input type="number" id="b${i}" value="0" oninput="nom()" style="width:80px"></td><td><input type="number" id="x${i}" value="0" oninput="nom()" style="width:80px"></td><td id="p${i}"></td><td id="t${i}"></td></tr>`).join('')}<tr><th colspan="6">Total nómina quincenal</th><th id="tn"></th></tr></table></div></div>
 <div class="card"><h3>Asistencias e incidencias ${edb('emp')}</h3>${EMP.map((e,i)=>`<div class="row" style="align-items:center"><span>${e.n}</span><select onchange="EMP[${i}].a=this.value">${['Presente','Retardo','Falta'].map(o=>`<option ${o==e.a?'selected':''}>${o}</option>`).join('')}</select></div>`).join('')}</div>
 <div class="card"><h3>Comunicación con trabajadores ${edb('wav')}</h3><p>${wkLine()}</p><label style="display:block;margin-top:8px;font-weight:600">Aviso para los trabajadores</label><input id="rhAv" placeholder="Escribe un aviso o notificación"><button class="btn" onclick="sendAviso()">Enviar aviso</button><p id="rhMsg" class="errt"></p></div>`}];
function nom(){let T=0;STAFF.forEach((s,i)=>{const p=s[2]*(+$('#d'+i).value||0)+(+$('#b'+i).value||0)-(+$('#x'+i).value||0);$('#p'+i).textContent=mxn(p);$('#t'+i).textContent=mxn(p*s[1]);T+=p*s[1]});$('#tn').textContent=mxn(T)}
const _a=admin;admin=function(i){_a(i);if(i==4)nom()};
function invoice(){const o=ORD.find(x=>x.id===$('#fsel').value),b=$('#invoice');if(!o){b.innerHTML='';delete DOCS.inv;return}const s=o.q*PRICE,fd=new Date().toLocaleDateString('es-MX');
 DOCS.inv={title:'FACTURA',sub:'Venta de producto terminado',folio:'F-'+o.id.slice(4),file:'Factura-F-'+o.id.slice(4),meta:[['Pedido',o.id],['Fecha de emisión',fd],['Forma de pago','Transferencia electrónica / tarjeta'],['Método de pago','PUE · Pago en una sola exhibición'],['Uso de CFDI','G03 · Gastos en general'],['Moneda','MXN · Peso mexicano']],
  blocks:[{h:'Datos del emisor',kv:[['Razón social',co('nombre')],['RFC',co('rfc')],['Régimen fiscal',co('reg')],['Domicilio fiscal',co('dir')]]},{h:'Datos del cliente',kv:[['Cliente',o.c],['RFC','XAXX010101000 · Público en general'],['Referencia',o.id]]},
   {h:'Conceptos',table:{head:['Cant.','Unidad','Clave','Descripción','P. unitario','Importe'],rows:[[fx(o.q),'Pieza (H87)','BH-152040-2C','Bloque hueco de concreto 15 × 20 × 40 cm · NMX-C-404-ONNCCE-2012',mxn(PRICE),mxn(s)]],num:[0,4,5]}}],
  totals:[['Subtotal',mxn(s)],['IVA 16%',mxn(s*.16)],['Total',mxn(s*1.16),1]],words:numLetras(s*1.16),note:'Producto liberado por laboratorio con resistencia mínima de 9 MPa. Precios en moneda nacional.'};
 b.innerHTML=`<div class="inv" style="margin-top:10px"><h3>FACTURA F-${o.id.slice(4)}</h3><p>Emisor: ${esc(co('nombre'))} · ${esc(co('dir'))}</p><p>Cliente: ${o.c}</p><p>Pedido: ${o.id} · ${fd}</p><table><tr><td>${o.q.toLocaleString()} × Bloque hueco BH-152040-2C</td><td>${mxn(s)}</td></tr><tr><td>IVA 16%</td><td>${mxn(s*.16)}</td></tr><tr><th>Total</th><th>${mxn(s*1.16)}</th></tr></table></div>`}

/* ---------- DOCUMENTOS: imprimir, PDF, Word y Excel con formato formal ---------- */
const DOCS={};
const dbtn=k=>`<div class="row noprint docbtn"><button class="btn sm out" onclick="docAct('${k}','print')">Imprimir</button><button class="btn sm" onclick="docAct('${k}','pdf')">Descargar PDF</button><button class="btn sm out" onclick="docAct('${k}','word')">Word</button><button class="btn sm out" onclick="docAct('${k}','xl')">Excel</button></div>`;
const fLarga=(d=new Date())=>d.toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
const ymd=(d=new Date())=>d.getFullYear()+pad(d.getMonth()+1,2)+pad(d.getDate(),2);
function docN(d){d={...d};d.date=d.date||fLarga();d.folio=d.folio||('DOC-'+ymd());d.meta=d.meta||[];d.blocks=d.blocks||[];if(d.lines)d.blocks.push({p:d.lines.filter(Boolean)});d.file=(d.file||d.title||'documento').replace(/[^\wÁÉÍÓÚáéíóúÑñ.-]+/g,'-');return d}
function docAct(k,a){let d=DOCS[k];if(typeof d==='function')d=d();if(!d)return alert('Selecciona primero un documento.');d=docN(d);({print:printDoc,pdf:pdfDoc,word:wordDoc,xl:xlDoc})[a](d)}
let LOGO_DATA='';(()=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);LOGO_DATA=c.toDataURL('image/png')}catch(x){}};im.src='assets/imagenes/logo.png'})();
const isNum=v=>/^\s*-?\$?\s?-?[\d,]+(\.\d+)?\s*%?\s*$/.test(String(v));
function numLetras(n){const U=['','UN','DOS','TRES','CUATRO','CINCO','SEIS','SIETE','OCHO','NUEVE','DIEZ','ONCE','DOCE','TRECE','CATORCE','QUINCE','DIECISÉIS','DIECISIETE','DIECIOCHO','DIECINUEVE','VEINTE','VEINTIÚN','VEINTIDÓS','VEINTITRÉS','VEINTICUATRO','VEINTICINCO','VEINTISÉIS','VEINTISIETE','VEINTIOCHO','VEINTINUEVE'],D=['','','','TREINTA','CUARENTA','CINCUENTA','SESENTA','SETENTA','OCHENTA','NOVENTA'],C=['','CIENTO','DOSCIENTOS','TRESCIENTOS','CUATROCIENTOS','QUINIENTOS','SEISCIENTOS','SETECIENTOS','OCHOCIENTOS','NOVECIENTOS'];
 const c3=x=>{if(x==100)return 'CIEN';const c=Math.floor(x/100),r=x%100;let s=C[c];if(r)s+=(s?' ':'')+(r<30?U[r]:D[Math.floor(r/10)]+(r%10?' Y '+U[r%10]:''));return s};
 n=Math.round(n*100)/100;const e=Math.floor(n),ct=Math.round((n-e)*100),m=Math.floor(e/1e6),k=Math.floor(e%1e6/1000),u=e%1000;let s='';
 if(m)s+=m==1?'UN MILLÓN':c3(m)+' MILLONES';if(k)s+=(s?' ':'')+(k==1?'MIL':c3(k)+' MIL');if(u)s+=(s?' ':'')+c3(u);if(!s)s='CERO';if(m&&!k&&!u)s+=' DE';
 return `(${s} ${e==1?'PESO':'PESOS'} ${pad(ct,2)}/100 M.N.)`}

/* HTML formal (impresión y Word) */
function docHTML(d,word){const e=esc,logo=word?'':(LOGO_DATA?`<img src="${LOGO_DATA}" height="46">`:`<img src="${new URL('assets/imagenes/logo.png',location.href).href}" height="46" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span style="display:none;width:46px;margin:auto">${LOGO_SVG}</span>`);
 const meta=[];for(let i=0;i<d.meta.length;i+=2){const a=d.meta[i],b=d.meta[i+1];meta.push(`<tr><td class="k">${e(a[0])}</td><td>${e(a[1])}</td>${b?`<td class="k">${e(b[0])}</td><td>${e(b[1])}</td>`:'<td></td><td></td>'}</tr>`)}
 const blk=b=>{let h=b.h?`<h2 class="sec">${e(b.h)}</h2>`:'';
  if(b.kv)h+=`<table class="meta">${b.kv.map(x=>`<tr><td class="k">${e(x[0])}</td><td>${e(x[1])}</td></tr>`).join('')}</table>`;
  if(b.p)h+=b.p.map(x=>`<p class="tx">${e(x)}</p>`).join('');
  if(b.list)h+=`<ol class="ls">${b.list.map(x=>`<li>${e(x)}</li>`).join('')}</ol>`;
  if(b.table){const t=b.table,nm=j=>(t.num||[]).includes(j)?' class="n"':'';h+=`<table class="dt"><thead><tr>${t.head.map((x,j)=>`<th${nm(j)}>${e(x)}</th>`).join('')}</tr></thead><tbody>${t.rows.length?t.rows.map((r,i)=>`<tr${i%2?' class="z"':''}>${r.map((x,j)=>`<td${nm(j)}>${e(x)}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${t.head.length}">Sin registros.</td></tr>`}</tbody>${t.foot?`<tfoot>${t.foot.map(r=>`<tr>${r.map((x,j)=>`<td${nm(j)}>${e(x)}</td>`).join('')}</tr>`).join('')}</tfoot>`:''}</table>`}
  return h};
 return `<html${word?' xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"':''}><head><meta charset="utf-8"><title>${e(d.title)} ${e(d.folio)}</title><style>
@page{size:letter;margin:16mm 14mm}body{font-family:Arial,Helvetica,sans-serif;color:#10213A;font-size:10.5pt;margin:0}
.hd{width:100%;border-collapse:collapse;background:#10213A;color:#fff}.hd td{padding:10px 14px;vertical-align:middle;color:#fff}.hd td.lg{background:#fff;text-align:center;width:64px;padding:6px}
.co{font-size:15pt;font-weight:bold;letter-spacing:1px}.sub{font-size:8.5pt;color:#cfd6e4}.bar{height:4px;background:#C84B59;font-size:1pt}
.ti{width:100%;border-collapse:collapse;margin:14px 0 8px}.ti h1{font-size:16pt;margin:0;color:#10213A;letter-spacing:.5px}.ti .st{color:#7A828E;font-size:9.5pt}
.fo{border:1px solid #10213A;padding:6px 10px;font-size:9pt;text-align:right}
.meta{width:100%;border-collapse:collapse;margin-bottom:8px;background:#EEF1F5}.meta td{padding:5px 8px;font-size:9.5pt;border:1px solid #d5dae2}.meta td.k{color:#4a5568;font-weight:bold;width:20%}
h2.sec{background:#10213A;color:#fff;font-size:10pt;padding:5px 8px;margin:14px 0 6px;letter-spacing:.4px;text-transform:uppercase}
table.dt{width:100%;border-collapse:collapse;font-size:9.5pt}table.dt th{background:#162B4D;color:#fff;text-align:left;padding:6px;border:1px solid #162B4D}
table.dt td{padding:5px 6px;border:1px solid #d5dae2}table.dt tr.z td{background:#f4f6f9}table.dt .n{text-align:right}table.dt tfoot td{font-weight:bold;background:#EEF1F5}
p.tx{text-align:justify;line-height:1.5;margin:6px 0}ol.ls{margin:4px 0 4px 20px;line-height:1.5}ol.ls li{margin-bottom:4px;text-align:justify}
.tot{width:46%;margin-left:54%;border-collapse:collapse;margin-top:8px}.tot td{padding:5px 8px;border:1px solid #d5dae2}.tot td.v{text-align:right}.tot tr.b td{background:#10213A;color:#fff;font-weight:bold}
.wd{font-size:9pt;font-style:italic;margin-top:6px;text-align:right}.sg{width:100%;margin-top:50px;border-collapse:collapse}.sg td{text-align:center;padding:0 14px;font-size:9pt;vertical-align:top}.sg td.ln{border-top:1px solid #10213A;padding-top:4px}
.note{font-size:8.5pt;color:#4a5568;margin-top:12px;border-left:3px solid #C84B59;padding-left:8px}.ft{margin-top:22px;border-top:2px solid #C84B59;padding-top:6px;font-size:8pt;color:#7A828E;text-align:center}
</style></head><body>
<table class="hd"><tr>${word?'':`<td class="lg">${logo}</td>`}<td><div class="co">${e(co('nombre'))}</div><div class="sub">RFC ${e(co('rfc'))} · ${e(co('dir'))}</div><div class="sub">Tel. ${e(co('tel'))} · ${e(co('mail'))} · ${e(co('web'))}</div></td></tr></table><div class="bar">&nbsp;</div>
<table class="ti"><tr><td><h1>${e(d.title)}</h1>${d.sub?`<div class="st">${e(d.sub)}</div>`:''}</td><td width="34%"><div class="fo"><b>Folio:</b> ${e(d.folio)}<br><b>Fecha:</b> ${e(d.date)}</div></td></tr></table>
${meta.length?`<table class="meta">${meta.join('')}</table>`:''}${d.blocks.map(blk).join('')}
${d.totals?`<table class="tot">${d.totals.map(t=>`<tr${t[2]?' class="b"':''}><td>${e(t[0])}</td><td class="v">${e(t[1])}</td></tr>`).join('')}</table>`:''}${d.words?`<div class="wd">${e(d.words)}</div>`:''}
${d.note?`<div class="note">${e(d.note)}</div>`:''}
${d.signs&&d.signs.length?`<table class="sg"><tr>${d.signs.map(()=>'<td style="height:30px"></td>').join('')}</tr><tr>${d.signs.map(s=>`<td class="ln">${e(s)}</td>`).join('')}</tr></table>`:''}
<div class="ft">${e(co('nombre'))} · ${e(co('dir'))} · ${e(co('tel'))}</div></body></html>`}
function printDoc(d){const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);const w=f.contentWindow;
 w.document.open();w.document.write(docHTML(d));w.document.close();setTimeout(()=>{w.focus();w.print();setTimeout(()=>f.remove(),2000)},500)}
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
function wordDoc(d){dl(new Blob(['﻿'+docHTML(d,1)],{type:'application/msword'}),d.file+'.doc')}

/* PDF con membrete, tablas, totales, firmas y pie de página */
function pdfDoc(d){if(!window.jspdf){alert('No se pudo cargar el generador de PDF (requiere internet). Se abrirá la impresión: elige "Guardar como PDF".');return printDoc(d)}
 const T=s=>String(s==null?'':s).replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/→/g,'->').replace(/[✔✓]/g,'Sí').replace(/[⚠●]/g,'').replace(/ | /g,' ');
 const p=new window.jspdf.jsPDF({unit:'mm',format:'letter'}),W=215.9,H=279.4,M=14,CW=W-2*M,NV=[16,33,58],N2=[22,43,77],CR=[200,75,89],LG=[238,241,245],BR=[213,218,226],ST=[90,100,115];let y=0;
 const head=()=>{p.setFillColor(...NV);p.rect(0,0,W,26,'F');p.setFillColor(255,255,255);p.roundedRect(M,4,18,18,2,2,'F');
  if(LOGO_DATA){try{p.addImage(LOGO_DATA,'PNG',M+1,5,16,16)}catch(x){}}else{p.setDrawColor(...CR);p.setLineWidth(1.1);p.line(M+3,20,M+9,6);p.line(M+9,6,M+15,20);p.line(M+5.5,15,M+12.5,15);p.setFillColor(...NV);p.rect(M+7,15.5,4,3.5,'F')}
  p.setTextColor(255,255,255);p.setFont('helvetica','bold');p.setFontSize(13);p.text(T(co('nombre')),M+22,10.5);p.setFont('helvetica','normal');p.setFontSize(7.3);
  p.text(T('RFC '+co('rfc')+' · '+co('dir')),M+22,15.5,{maxWidth:CW-24});p.text(T('Tel. '+co('tel')+' · '+co('mail')+' · '+co('web')),M+22,20.5);p.setFillColor(...CR);p.rect(0,26,W,1.6,'F');y=36};
 const need=h=>{if(y+h>H-20){p.addPage();head()}};
 head();
 p.setTextColor(...NV);p.setFont('helvetica','bold');p.setFontSize(15);const tl=p.splitTextToSize(T(d.title),CW-70);p.text(tl,M,y+2);
 p.setDrawColor(...NV);p.setLineWidth(.3);p.rect(W-M-62,y-4,62,14);p.setFontSize(8.5);p.text('Folio:',W-M-59,y+1);p.text('Fecha:',W-M-59,y+7);p.setFont('helvetica','normal');p.text(T(d.folio),W-M-47,y+1);p.text(T(d.date),W-M-47,y+7);
 y+=tl.length*6;if(d.sub){p.setFontSize(9.5);p.setTextColor(...ST);p.text(T(d.sub),M,y+1);y+=5}y=Math.max(y,46)+2;
 const kvRows=(rows,cols)=>{const cw=CW/cols,lw=cols==2?30:45;for(let i=0;i<rows.length;i+=cols){const R=rows.slice(i,i+cols),L=R.map(r=>p.setFontSize(8.8)&&p.splitTextToSize(T(r[1]),cw-lw-4)),h=Math.max(...L.map(l=>l.length))*4.2+3;need(h);
  R.forEach((r,j)=>{const x=M+j*cw;p.setFillColor(...LG);p.setDrawColor(...BR);p.rect(x,y,lw,h,'FD');p.setFillColor(255,255,255);p.rect(x+lw,y,cw-lw,h,'FD');p.setFont('helvetica','bold');p.setFontSize(8);p.setTextColor(...ST);p.text(p.splitTextToSize(T(r[0]),lw-3),x+1.8,y+4.3);p.setFont('helvetica','normal');p.setFontSize(8.8);p.setTextColor(...NV);p.text(L[j],x+lw+2,y+4.3)});y+=h}y+=3};
 if(d.meta.length)kvRows(d.meta,2);
 const sec=h=>{need(16);p.setFillColor(...NV);p.rect(M,y,CW,6.5,'F');p.setTextColor(255,255,255);p.setFont('helvetica','bold');p.setFontSize(9.3);p.text(T(h).toUpperCase(),M+2.5,y+4.5);y+=9};
 const table=t=>{const n=t.head.length,all=[t.head,...t.rows,...(t.foot||[])],wt=[...Array(n)].map((_,j)=>Math.min(46,Math.max(7,...all.map(r=>String(r[j]==null?'':r[j]).length)))),sw=wt.reduce((a,b)=>a+b,0),cw=wt.map(w=>w/sw*CW),num=j=>(t.num||[]).includes(j);
  const row=(r,kind,i)=>{p.setFont('helvetica',kind=='b'?'normal':'bold');p.setFontSize(kind=='h'?8.3:8.5);const L=r.map((c,j)=>p.splitTextToSize(T(c),cw[j]-3)),h=Math.max(...L.map(l=>l.length))*3.9+3.2;
   if(y+h>H-20){p.addPage();head();if(kind!='h')row(t.head,'h')}let x=M;
   r.forEach((c,j)=>{if(kind=='h')p.setFillColor(...N2);else if(kind=='f')p.setFillColor(...LG);else p.setFillColor(...(i%2?[244,246,249]:[255,255,255]));p.setDrawColor(...(kind=='h'?N2:BR));p.rect(x,y,cw[j],h,'FD');
    p.setTextColor(...(kind=='h'?[255,255,255]:NV));if(num(j))p.text(L[j],x+cw[j]-1.6,y+4.2,{align:'right'});else p.text(L[j],x+1.6,y+4.2);x+=cw[j]});y+=h};
  row(t.head,'h');if(!t.rows.length)row([ 'Sin registros.',...Array(n-1).fill('')],'b',0);t.rows.forEach((r,i)=>row(r,'b',i));(t.foot||[]).forEach(r=>row(r,'f'));y+=4};
 const para=(s,ind)=>{p.setFont('helvetica','normal');p.setFontSize(9.5);p.setTextColor(...NV);const L=p.splitTextToSize(T(s),CW-(ind||0));L.forEach((l,i)=>{need(5);p.text(l,M+(ind||0),y+3.5);y+=4.7});y+=1.8};
 d.blocks.forEach(b=>{if(b.h)sec(b.h);if(b.kv)kvRows(b.kv,b.cols||1);if(b.p)b.p.forEach(x=>para(x));
  if(b.list)b.list.forEach((x,i)=>{const L=(p.setFontSize(9.5),p.splitTextToSize(T(x),CW-8));need(L.length*4.7);p.setFont('helvetica','bold');p.setTextColor(...CR);p.text((i+1)+'.',M+1,y+3.5);p.setFont('helvetica','normal');p.setTextColor(...NV);L.forEach(l=>{p.text(l,M+8,y+3.5);y+=4.7});y+=1.2});
  if(b.table)table(b.table)});
 if(d.totals){const tw=84,x=W-M-tw;d.totals.forEach(t=>{need(8);p.setDrawColor(...BR);p.setFillColor(...(t[2]?NV:[255,255,255]));p.rect(x,y,tw,7,'FD');p.setTextColor(...(t[2]?[255,255,255]:NV));p.setFont('helvetica',t[2]?'bold':'normal');p.setFontSize(9.3);p.text(T(t[0]),x+2.5,y+4.8);p.text(T(t[1]),x+tw-2.5,y+4.8,{align:'right'});y+=7});y+=2}
 if(d.words){p.setFont('helvetica','italic');p.setFontSize(8.5);p.setTextColor(...NV);const L=p.splitTextToSize(T(d.words),CW);need(L.length*4+2);p.text(L,W-M,y+3.5,{align:'right'});y+=L.length*4+3}
 if(d.note){p.setFont('helvetica','normal');p.setFontSize(8.3);const L=p.splitTextToSize(T(d.note),CW-6);need(L.length*4+4);p.setFillColor(...CR);p.rect(M,y+.5,1.2,L.length*4+1,'F');p.setTextColor(...ST);p.text(L,M+4,y+3.6);y+=L.length*4+5}
 if(d.signs&&d.signs.length){need(30);y+=17;const sw=CW/d.signs.length;d.signs.forEach((s,i)=>{const x=M+i*sw;p.setDrawColor(...NV);p.setLineWidth(.35);p.line(x+8,y,x+sw-8,y);p.setFont('helvetica','normal');p.setFontSize(8.5);p.setTextColor(...NV);p.text(p.splitTextToSize(T(s),sw-12),x+sw/2,y+4.5,{align:'center'})});y+=12}
 const np=p.getNumberOfPages();for(let i=1;i<=np;i++){p.setPage(i);p.setDrawColor(...CR);p.setLineWidth(.6);p.line(M,H-13,W-M,H-13);p.setFont('helvetica','normal');p.setFontSize(7.3);p.setTextColor(...ST);p.text(T(d.folio),M,H-8.5);p.text(T(co('nombre')+' · Tapachula, Chiapas'),W/2,H-8.5,{align:'center'});p.text(`Página ${i} de ${np}`,W-M,H-8.5,{align:'right'})}
 p.save(d.file+'.pdf')}

/* Excel con estilo (ExcelJS) · respaldo simple con SheetJS */
const xlNum=v=>{const s=String(v);if(!isNum(s)||s.trim()==='')return null;const n=parseFloat(s.replace(/[$,%\s]/g,''));return isNaN(n)?null:{n:s.includes('%')?n/100:n,f:s.includes('$')?'"$"#,##0.00':s.includes('%')?'0.0%':(s.includes('.')?'#,##0.00':'#,##0')}};
function xlSheet(wb,name,d){const ws=wb.addWorksheet(name.replace(/[\\\/\?\*\[\]:]/g,'').slice(0,31)||'Hoja',{pageSetup:{paperSize:1,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0},views:[{showGridLines:false}]});
 const tabs=d.blocks.filter(b=>b.table).map(b=>b.table.head.length),NC=Math.max(4,...tabs),wid=Array(NC).fill(12),NAV='FF10213A',NV2='FF162B4D',COR='FFC84B59',LGT='FFEEF1F5',bd={style:'thin',color:{argb:'FFD5DAE2'}},B={top:bd,left:bd,bottom:bd,right:bd};let r=1;
 const mrg=(txt,st,h)=>{ws.mergeCells(r,1,r,NC);const c=ws.getCell(r,1);c.value=txt;Object.assign(c,st);if(h)ws.getRow(r).height=h;r++};
 const put=(c,v,j)=>{const x=xlNum(v);if(x){c.value=x.n;c.numFmt=x.f;c.alignment={horizontal:'right',vertical:'middle'}}else{c.value=v==null?'':String(v);c.alignment={vertical:'middle',wrapText:true}}wid[j]=Math.min(60,Math.max(wid[j],String(v==null?'':v).length+2))};
 mrg(co('nombre'),{font:{bold:true,size:15,color:{argb:'FFFFFFFF'}},fill:{type:'pattern',pattern:'solid',fgColor:{argb:NAV}},alignment:{vertical:'middle',indent:1}},26);
 mrg('RFC '+co('rfc')+' · '+co('dir'),{font:{size:9,color:{argb:'FFCFD6E4'}},fill:{type:'pattern',pattern:'solid',fgColor:{argb:NAV}},alignment:{indent:1}});
 mrg('',{fill:{type:'pattern',pattern:'solid',fgColor:{argb:COR}}},4);r++;
 mrg(d.title,{font:{bold:true,size:14,color:{argb:NAV}}},22);if(d.sub)mrg(d.sub,{font:{italic:true,size:10,color:{argb:'FF5A6473'}}});
 mrg('Folio: '+d.folio+'     Fecha: '+d.date,{font:{size:10,bold:true,color:{argb:NAV}}});r++;
 const kv=rows=>rows.forEach(x=>{const a=ws.getCell(r,1),b=ws.getCell(r,2);a.value=x[0];a.font={bold:true,color:{argb:'FF4A5568'}};a.fill={type:'pattern',pattern:'solid',fgColor:{argb:LGT}};a.border=B;ws.mergeCells(r,2,r,NC);put(b,x[1],1);b.border=B;b.alignment={horizontal:'left',wrapText:true};wid[0]=Math.max(wid[0],String(x[0]).length+2);r++});
 kv(d.meta);
 d.blocks.forEach(b=>{r++;if(b.h)mrg(b.h.toUpperCase(),{font:{bold:true,color:{argb:'FFFFFFFF'}},fill:{type:'pattern',pattern:'solid',fgColor:{argb:NAV}},alignment:{indent:1}},18);
  if(b.kv)kv(b.kv);if(b.p)b.p.forEach(x=>{mrg(x,{alignment:{wrapText:true,vertical:'top'},font:{size:10}},Math.min(160,Math.ceil(String(x).length/95)*15+4))});
  if(b.list)b.list.forEach((x,i)=>mrg((i+1)+'. '+x,{alignment:{wrapText:true,vertical:'top'},font:{size:10}},Math.min(120,Math.ceil(String(x).length/95)*15+4)));
  if(b.table){const t=b.table;t.head.forEach((h,j)=>{const c=ws.getCell(r,j+1);c.value=h;c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:NV2}};c.border=B;c.alignment={vertical:'middle',wrapText:true};wid[j]=Math.max(wid[j],String(h).length+2)});ws.getRow(r).height=20;r++;
   t.rows.forEach((row,i)=>{row.forEach((v,j)=>{const c=ws.getCell(r,j+1);put(c,v,j);c.border=B;if(i%2)c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF4F6F9'}}});r++});
   (t.foot||[]).forEach(row=>{row.forEach((v,j)=>{const c=ws.getCell(r,j+1);put(c,v,j);c.border=B;c.font={bold:true};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:LGT}}});r++})}});
 if(d.totals){r++;d.totals.forEach(t=>{const a=ws.getCell(r,NC-1),b=ws.getCell(r,NC);a.value=t[0];put(b,t[1],NC-1);[a,b].forEach(c=>{c.border=B;c.font={bold:!!t[2],color:{argb:t[2]?'FFFFFFFF':NAV}};if(t[2])c.fill={type:'pattern',pattern:'solid',fgColor:{argb:NAV}}});r++})}
 if(d.words)mrg(d.words,{font:{italic:true,size:9},alignment:{horizontal:'right'}});
 if(d.note){r++;mrg(d.note,{font:{size:9,color:{argb:'FF4A5568'}},alignment:{wrapText:true}},Math.ceil(d.note.length/100)*14+4)}
 if(d.signs&&d.signs.length){r+=3;const per=Math.max(1,Math.floor(NC/d.signs.length));d.signs.forEach((s,i)=>{const c1=i*per+1,c2=Math.min(NC,c1+per-1);if(c2>c1)ws.mergeCells(r,c1,r,c2);const c=ws.getCell(r,c1);c.value=s;c.border={top:{style:'thin',color:{argb:NAV}}};c.alignment={horizontal:'center',wrapText:true};c.font={size:9}});r++}
 wid.forEach((w,j)=>ws.getColumn(j+1).width=w);return ws}
function xlBook(file,docs){if(window.ExcelJS){const wb=new ExcelJS.Workbook();wb.creator=co('nombre');docs.forEach(d=>xlSheet(wb,d.sheet||d.title,docN(d)));wb.xlsx.writeBuffer().then(b=>dl(new Blob([b],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),file+'.xlsx'));return}
 const aoa=d=>{d=docN(d);const A=[[co('nombre')],[d.title],['Folio',d.folio,'Fecha',d.date],[],...d.meta];d.blocks.forEach(b=>{A.push([]);if(b.h)A.push([b.h.toUpperCase()]);(b.kv||[]).forEach(x=>A.push(x));(b.p||[]).forEach(x=>A.push([x]));(b.list||[]).forEach((x,i)=>A.push([(i+1)+'. '+x]));if(b.table)A.push(b.table.head,...b.table.rows,...(b.table.foot||[]))});(d.totals||[]).forEach(t=>A.push(['',t[0],t[1]]));return A};
 if(window.XLSX){const wb=XLSX.utils.book_new();docs.forEach(d=>XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(aoa(d)),(d.sheet||d.title).slice(0,31)));XLSX.writeFile(wb,file+'.xlsx');return}
 const csv='﻿'+aoa(docs[0]).map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');dl(new Blob([csv],{type:'text/csv'}),file+'.csv')}
function xlDoc(d){xlBook(d.file,[d])}

/* ---------- FINANZAS: datos, Excel ---------- */
function finData(){const done=ORD.filter(o=>o.s==3),q=done.reduce((a,o)=>a+o.q,0),ing=q*PRICE,mp=q*VAR,op=[...OPX.map(x=>[x[0],+x[1]||0]),[`Materia prima (${mxn(VAR)}/bloque)`,mp]],g=op.reduce((a,x)=>a+x[1],0);return{done,q,ing,mp,op,g}}
function xlDown(){const F=finData(),nomT=STAFF.reduce((a,s)=>a+s[2]*15*s[1],0),hoy=fLarga(),base={meta:[['Empresa',co('nombre')],['Fecha de emisión',hoy],['Moneda','Pesos mexicanos (MXN)'],['Elaboró',co('cont')]]};
 xlBook('AlphaBlock_Finanzas_'+ymd(),[
  {...base,sheet:'Resumen',title:'RESUMEN FINANCIERO',folio:'FIN-'+ymd(),blocks:[{h:'Indicadores',table:{head:['Concepto','Importe (MXN)'],rows:[['Precio unitario por bloque',mxn(PRICE)],['Costo de materia prima por bloque',mxn(VAR)],['Bloques vendidos (pedidos completados)',fx(F.q)],['Ingresos',mxn(F.ing)],['Gastos operativos (OPEX)',mxn(F.g)]],foot:[['Balance',mxn(F.ing-F.g)]],num:[1]}}],signs:['Elaboró · '+co('cont'),'Autorizó · '+co('rep')]},
  {...base,sheet:'Ingresos',title:'INGRESOS POR PEDIDO',folio:'ING-'+ymd(),blocks:[{h:'Pedidos completados',table:{head:['Pedido','Cliente','Bloques','Precio unitario','Importe'],rows:F.done.map(o=>[o.id,o.c,fx(o.q),mxn(PRICE),mxn(o.q*PRICE)]),foot:[['Total','',fx(F.q),'',mxn(F.ing)]],num:[2,3,4]}}]},
  {...base,sheet:'Gastos',title:'CUENTAS DE GASTOS',folio:'GAS-'+ymd(),blocks:[{h:'Gastos operativos',table:{head:['Cuenta','Importe'],rows:F.op.map(x=>[x[0],mxn(x[1])]),foot:[['Total gastos',mxn(F.g)]],num:[1]}}]},
  {...base,sheet:'Facturación',title:'RELACIÓN DE FACTURACIÓN',folio:'FAC-'+ymd(),blocks:[{h:'Facturas emitidas',table:{head:['Factura','Cliente','Subtotal','IVA 16%','Total'],rows:F.done.map(o=>['F-'+o.id.slice(4),o.c,mxn(o.q*PRICE),mxn(o.q*PRICE*.16),mxn(o.q*PRICE*1.16)]),foot:[['Total','',mxn(F.ing),mxn(F.ing*.16),mxn(F.ing*1.16)]],num:[2,3,4]}}]},
  {...base,sheet:'Nómina',title:'NÓMINA QUINCENAL',folio:'NOM-'+ymd(),blocks:[{h:'Nómina por área',table:{head:['Área','Personas','Salario diario','Días','Pago por persona','Total área'],rows:STAFF.map(s=>[s[0],fx(s[1]),mxn(s[2]),'15',mxn(s[2]*15),mxn(s[2]*15*s[1])]),foot:[['Total nómina quincenal','','','','',mxn(nomT)]],num:[1,2,3,4,5]}}],signs:['Recursos Humanos','Autorizó · '+co('rep')]}])}
function xlUpload(files){if(!window.XLSX)return alert('No se pudo cargar el lector de Excel (requiere internet).');
 [...files].forEach(f=>{const r=new FileReader();r.onload=e=>{try{const wb=XLSX.read(e.target.result,{type:'array'}),rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''});(S.xl=S.xl||[]).push({name:f.name,rows,t:new Date().toLocaleString('es-MX')});S.xlv=S.xl.length-1;$('#xlBox').innerHTML=xlHTML()}catch(err){alert('No se pudo leer el archivo '+f.name)}};r.readAsArrayBuffer(f)})}
function xlHTML(){const L=S.xl||[];if(!L.length)return '<small>Aún no has subido documentos.</small>';
 let h=L.map((x,i)=>`<div class="row" style="align-items:center;margin-top:6px"><span>${esc(x.name)}<br><small>${x.rows.length} filas · ${x.t}</small></span><button class="btn sm out" onclick="S.xlv=${i};$('#xlBox').innerHTML=xlHTML()">Ver</button><button class="btn sm out" onclick="S.xl.splice(${i},1);S.xlv=0;$('#xlBox').innerHTML=xlHTML()">Quitar</button></div>`).join('');
 const v=L[S.xlv||0];if(v){const R=v.rows.slice(0,30);h+=`<h3 style="margin-top:12px">Vista previa: ${esc(v.name)}</h3><div class="tw"><table>${R.map((r,n)=>`<tr>${r.slice(0,12).map(c=>n?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>`+(v.rows.length>30?'<small>Se muestran las primeras 30 filas.</small>':'')}return h}

/* ---------- ÁREAS (mp, p, c, lypd, pt, a) Y SEGURIDAD ---------- */
const AS=()=>JSON.parse(localStorage.getItem('ab_area')||'{}'),saveAS=o=>localStorage.setItem('ab_area',JSON.stringify(o));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const LVL={g:'Informativa',y:'Precaución',r:'Importante'};
const EPP=[['Cascos',25],['Guantes (pares)',60],['Lentes de seguridad',30],['Botas (pares)',20],['Tapones auditivos',100],['Mascarillas',80]];
const tbl=(h,rows)=>`<div class="tw"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const AREAS={
mp:{n:'Materia prima',
 act:()=>tbl(['Código','Insumo','Existencia','Utilizado','Unidad'],MP.map(m=>[m[0],m[1],m[3].toLocaleString(),m[4].toLocaleString(),m[2]])),
 pre:['Retraso en la entrega de materia prima','Faltante de cemento','Faltante de arena o gravilla','Nivel bajo de agua en cisterna CI-01'],
 f:['Cemento recibido (sacos)','Arena recibida (m³)','Gravilla recibida (m³)','Agua disponible (L)']},
p:{n:'Producción',
 act:()=>EQ.map(eqP).join('')+`<p>Meta diaria: ${(+co('meta')||1800).toLocaleString('es-MX')} bloques</p>`,
 pre:['Paro en vibro-compactadora QT4-16','Cuello de botella en mezcla','Banda transportadora detenida','Falla en tolvas de dosificación'],
 f:['Bloques producidos','Ciclos completados','Minutos de paro','Banda o equipo con incidencia']},
c:{n:'Curado',
 act:()=>{const cur=LOTS.filter(l=>l.off<7).reduce((a,l)=>a+l.q,0),sh=Math.ceil(cur/75);return tbl(['Lote','Fabricado','Días','Estado'],LOTS.map(l=>[l.id,fdate(day(l.off)),Math.min(l.off,7)+'/7',l.off>=7?'<span class="pill g">Liberado</span>':'<span class="pill y">En curado</span>']))+`<p style="margin-top:8px">Estantes ocupados: <b>${sh} de 144</b> (75 bloques/estante)</p><div class="bar"><i style="width:${sh/144*100}%"></i></div>`},
 pre:['Estantes de curado llenos','Lote listo para laboratorio','Daño en estantes','Humedad de curado insuficiente'],
 f:['Lotes en curado','Estantes ocupados (de 144)','Lotes liberados hoy']},
lypd:{n:'Laboratorio y producto defectuoso',
 act:()=>`<p>Criterio: resistencia ≥ 9 MPa (NMX-C-404-ONNCCE-2012)</p>`+tbl(['Lote','Resistencia','Resultado'],LOTS.map(l=>[l.id,l.mpa?l.mpa+' MPa':'Pendiente',l.mpa==null?'<span class="pill">En espera</span>':l.mpa>=9?'<span class="pill g">Liberado</span>':'<span class="pill r">Rechazado</span>'])),
 pre:['Lote rechazado por resistencia menor a 9 MPa','Bloques defectuosos por encima de lo normal','Prueba de laboratorio pendiente','Equipo de laboratorio con falla'],
 f:['Lote evaluado','Resistencia (MPa)','Bloques defectuosos','Resultado (liberado/rechazado)']},
pt:{n:'Producto terminado',
 act:()=>{const tar=Math.floor(stock()/100);return `<p>Tarimas de madera reforzada (100 bloques c/u · 1,030 kg netos)</p><p><b>${tar} tarimas</b> en stock = ${(tar*100).toLocaleString()} bloques</p><div class="bar"><i style="width:${tar/120*100}%"></i></div><small>Capacidad máxima: 120 tarimas = 12,000 bloques</small>`},
 pre:['Capacidad de producto terminado casi llena','Tarimas dañadas','Pedido listo para envío','Faltan tarimas de madera'],
 f:['Tarimas en stock','Tarimas recibidas hoy','Tarimas enviadas hoy']},
a:{n:'Almacenes (EPP y montacargas)',
 act:()=>tbl(['Equipo de protección personal','Existencia'],EPP.map(x=>[x[0],x[1]]))+`<p style="margin-top:8px">Montacargas (1 unidad): <span class="pill g">Operativo</span></p>`,
 pre:['Faltante de EPP','Montacargas en mantenimiento','Falla en montacargas','EPP dañado o caducado'],
 f:['EPP entregado (piezas)','EPP faltante','Horas de uso del montacargas','Estado del montacargas']},
seg:{n:'Seguridad',
 pre:['Ronda perimetral sin novedades','Acceso no autorizado detectado','Falla en iluminación o cámaras','Vehículo sospechoso en el exterior'],
 f:['Rondas realizadas','Vehículos registrados','Visitantes registrados','Anomalías detectadas']}};
AREAS.cli={n:'Clientes'};AREAS.adm={n:'Administración'};
AREAS.w={n:'Trabajador 1',
 pre:['Necesito reposición de EPP','Falla en el equipo asignado','Incidente o accidente menor','Solicitud de permiso'],
 f:['Bloques acomodados','Horas trabajadas','Incidencias del turno']};

function areaView(){const k=S.area;if(k==='seg')return segView();const A=AREAS[k];
 $('#arMain').innerHTML=`<h1 class="t">${A.n}</h1>
 <div class="card"><h3>1. Elementos activos ${A.ed?edb(A.ed):''}</h3>${A.act()}</div>${commonCards(k)}`}
function commonCards(k){const A=AREAS[k],notes=((AS().notes||{})[k])||[];DOCS.rep=()=>areaDoc(k);
 return `<div class="card"><h3>2. Notificar ${edb('pre_'+k)}</h3><label>Destino</label><select id="nDest"><option value="adm">Administración</option><option value="all">Administración y áreas relacionadas</option>${(REL[k]||[]).map(r=>`<option value="${r}">${NMK(r)}</option>`).join('')}</select>
 <label>Gravedad</label><select id="nLvl"><option value="g">Informativa</option><option value="y">Precaución</option><option value="r">Importante</option></select>
 <label>Nota predeterminada</label><select id="nPre"><option value="">Escribir notificación propia…</option>${A.pre.map(x=>`<option>${esc(x)}</option>`).join('')}</select>
 <input id="nTxt" placeholder="Notificación propia (si no eliges una predeterminada)"><button class="btn alt" onclick="sendN()">Enviar notificación</button><p id="nMsg" class="errt"></p></div>
 <div class="card"><h3>3. Agregar nota</h3><input id="ntTxt" placeholder="Escribe una nota"><button class="btn" onclick="addNote()">Guardar nota</button><div style="margin-top:10px">${notes.map(n=>`<div class="al n"><small>${n.t}</small><br>${esc(n.x)}</div>`).join('')||'<small>Sin notas.</small>'}</div></div>
 <div class="card"><h3>4. Reportar avance y datos</h3><label>Porcentaje de avance: <b id="pctV">0</b>%</label><input type="range" id="pct" min="0" max="100" value="0" oninput="$('#pctV').textContent=this.value">${A.f.map((f,i)=>`<input id="f${i}" placeholder="${esc(f)}">`).join('')}<button class="btn" onclick="sendR()">Enviar reporte</button><p id="rMsg" class="errt"></p><label>Reporte diario de actividades</label>${dbtn('rep')}</div>
 <div class="card"><h3>5. Notificaciones recibidas</h3><div id="msgBox">${msgList()}</div></div>`}
function sendN(){const x=$('#nPre').value||$('#nTxt').value.trim(),m=$('#nMsg'),k=myKey(),dst=$('#nDest')?$('#nDest').value:'adm',l=$('#nLvl').value;if(!x){m.style.color='';m.textContent='Elige una nota predeterminada o escribe una notificación.';return}
 if(dst==='adm'||dst==='all')notifyAdm(k,l,x);if(dst==='all')(REL[k]||[]).forEach(r=>sendMsg(r,x,l));else if(dst!=='adm')sendMsg(dst,x,l);
 $('#nTxt').value='';$('#nPre').value='';m.style.color='#28A745';m.textContent=dst==='adm'?'Notificación enviada a administración.':dst==='all'?'Notificación enviada a administración y áreas relacionadas.':'Notificación enviada a '+NMK(dst)+'.'}
function addNote(){const x=$('#ntTxt').value.trim();if(!x)return;const k=myKey(),d=AS();d.notes=d.notes||{};(d.notes[k]=d.notes[k]||[]).unshift({x,t:new Date().toLocaleString('es-MX')});saveAS(d);refresh()}
function sendR(){const k=myKey(),A=AREAS[k],data=A.f.map((f,i)=>{const v=$('#f'+i).value.trim();return v?`${f}: ${v}`:''}).filter(Boolean).join(' · '),d=AS();
 (d.reps=d.reps||[]).unshift({a:k,p:+$('#pct').value,x:data,t:new Date().toLocaleString('es-MX')});saveAS(d);refresh();const m=$('#rMsg');m.style.color='#28A745';m.textContent='Reporte enviado a administración.'}

const SEGTIPOS=['Entrada de camión','Salida de camión','Entrada de visitante','Salida de visitante','Anomalía'];
const ZST=['Normal','Precaución','Riesgo','Cerrada / evacuada'],ZSC={'Normal':'g','Precaución':'y','Riesgo':'r','Cerrada / evacuada':'r'};
const ALMOT=['Incendio','Sismo','Fuga de gas o sustancia peligrosa','Intrusión o robo','Accidente con lesionados','Falla eléctrica','Inundación','Evacuación general','Otro'];
function segView(){const d=AS(),dom=new Date().getDay()===0,log=d.seg||[],zon=d.zon||{};DOCS.seg=segDoc;
 $('#arMain').innerHTML=`<h1 class="t">Seguridad</h1>${alarmBanner()}
 ${dom?'<div class="al r"><b>Domingo: prioridad especial</b><br><small>La planta no opera y no hay envíos. Todo movimiento debe verificarse; los registros de hoy quedan marcados y se notifican a administración.</small></div>':''}
 <div class="card alc"><h3>Notificar alarma</h3><label>Área</label><select id="alZ">${ZONAS.map(z=>`<option>${esc(z[0])}</option>`).join('')}</select><label>Motivo</label><select id="alM">${ALMOT.map(x=>`<option>${x}</option>`).join('')}</select><input id="alX" placeholder="Detalle (opcional)"><button class="btn alt" onclick="segAlarm()">Activar alarma</button></div>
 <div class="card"><h3>Estado de las áreas ${edb('zonas')}</h3>${ZONAS.map((z,i)=>{const s=zon[z[0]]||{};return `<div class="zr"><div class="zn"><b>${esc(z[0])}</b><br><small>${s.t?`${pillE(s.st,ZSC[s.st])} ${s.x?esc(s.x)+' · ':''}${s.t}`:'Sin reporte'}</small></div><select id="zs${i}">${ZST.map(o=>`<option ${o==(s.st||'Normal')?'selected':''}>${o}</option>`).join('')}</select><input id="zx${i}" placeholder="Observación"><button class="btn sm" onclick="zonN(${i})">Notificar</button></div>`}).join('')}<button class="btn" onclick="zonAll()">Notificar estado de todas las áreas</button><p id="zMsg" class="errt"></p></div>
 <div class="card"><h3>Registrar movimiento</h3><select id="sTipo">${SEGTIPOS.map(x=>`<option>${x}</option>`).join('')}</select><input id="sDesc" placeholder="Placas, nombre, empresa o descripción"><button class="btn alt" onclick="addSeg()">Registrar</button><p id="sMsg" class="errt"></p></div>
 <div class="card"><h3>Bitácora de entradas, salidas y anomalías</h3>${log.length?tbl(['Fecha y hora','Tipo','Detalle','Marca'],log.map(r=>[r.t,r.tipo=='Anomalía'?'<span class="pill r">Anomalía</span>':r.tipo,esc(r.x),r.dom?'<span class="pill r">Domingo</span>':''])):'<small>Sin registros.</small>'}${dbtn('seg')}</div>
 <div class="card"><h3>Teléfonos de emergencia · Tapachula ${edb('tels')}</h3><div class="tels">${TELS.map(t=>`<div class="tel"><div><b>${esc(t[0])}</b>${t[2]?`<br><small>${esc(t[2])}</small>`:''}</div><div class="tn">${String(t[1]).split('/').map(n=>`<a href="tel:${n.replace(/\D/g,'')}">${esc(n.trim())}</a>`).join('')}</div></div>`).join('')}</div></div>
 ${commonCards('seg')}`}
function addSeg(){const tipo=$('#sTipo').value,x=$('#sDesc').value.trim(),m=$('#sMsg');if(!x){m.style.color='';m.textContent='Escribe el detalle del movimiento.';return}
 const d=AS(),dom=new Date().getDay()===0,t=new Date().toLocaleString('es-MX');(d.seg=d.seg||[]).unshift({tipo,x,t,dom});
 if(tipo==='Anomalía'||dom)(d.notifs=d.notifs||[]).unshift({a:'seg',l:tipo==='Anomalía'?'r':'y',x:`${tipo}${dom?' (domingo)':''}: ${x}`,t});saveAS(d);if(/camión/.test(tipo))sendMsg('trans',`${tipo}: ${x}`,'g');areaView()}
function zonN(i){const z=ZONAS[i][0],st=$('#zs'+i).value,x=$('#zx'+i).value.trim(),d=AS();d.zon=d.zon||{};d.zon[z]={st,x,t:nowT()};
 (d.notifs=d.notifs||[]).unshift({a:'seg',l:ZSC[st],x:`Estado de ${z}: ${st}${x?' · '+x:''}`,t:nowT()});saveAS(d);areaView()}
function zonAll(){const d=AS(),t=nowT();d.zon=d.zon||{};const L=ZONAS.map((z,i)=>{const st=$('#zs'+i).value,x=$('#zx'+i).value.trim();d.zon[z[0]]={st,x:x||(d.zon[z[0]]||{}).x||'',t};return [z[0],st,x]}),bad=L.filter(l=>l[1]!=='Normal');
 (d.notifs=d.notifs||[]).unshift({a:'seg',l:bad.some(b=>ZSC[b[1]]=='r')?'r':bad.length?'y':'g',x:bad.length?`Estado de áreas: ${L.length-bad.length} normales · ${bad.map(b=>b[0]+': '+b[1]+(b[2]?' ('+b[2]+')':'')).join('; ')}`:`Estado de áreas: las ${L.length} áreas reportan operación normal.`,t});saveAS(d);areaView()}
function segAlarm(){const zona=$('#alZ').value,mot=$('#alM').value,x=$('#alX').value.trim(),t=nowT(),d=AS(),al={id:'AL'+Date.now(),zona,mot,x,t,act:true,by:'seg'};
 d.alarm=al;(d.alh=d.alh||[]).unshift(al);d.alh=d.alh.slice(0,30);(d.notifs=d.notifs||[]).unshift({a:'seg',l:'r',x:`ALARMA: ${mot} en ${zona}${x?' · '+x:''}`,t});
 (d.msgs=d.msgs||[]).unshift({id:'m'+Date.now(),de:'seg',a:'todos',l:'r',x:`ALARMA: ${mot} en ${zona}. Sigue las indicaciones de seguridad.`,t,leido:[]});saveAS(d);updBell();areaView();alarmShow(al)}
function segDoc(){const d=AS(),log=d.seg||[],zon=d.zon||{},AH=d.alh||[];
 return {title:'BITÁCORA DE SEGURIDAD',sub:'Control de accesos, estado de áreas y alarmas',folio:'SEG-'+ymd(),file:'Bitacora-Seguridad-'+ymd(),meta:[['Área','Seguridad patrimonial'],['Turno','08:00 – 15:00'],['Registros en bitácora',fx(log.length)],['Alarmas registradas',fx(AH.length)]],
  blocks:[{h:'Movimientos registrados',table:{head:['Fecha y hora','Tipo','Detalle','Observación'],rows:log.slice(0,60).map(r=>[r.t,r.tipo,r.x,r.dom?'Domingo':''])}},
   {h:'Estado de las áreas',table:{head:['Área','Estado','Observación','Último reporte'],rows:ZONAS.map(z=>{const s=zon[z[0]]||{};return [z[0],s.st||'Sin reporte',s.x||'',s.t||'']})}},
   {h:'Historial de alarmas',table:{head:['Activación','Área','Motivo','Detalle','Estado'],rows:AH.map(a=>[a.t,a.zona,a.mot,a.x||'',a.act?'Activa':'Desactivada '+(a.fin||'')])}}],
  signs:['Guardia en turno','Jefatura de seguridad','Vo. Bo. Administración']}}

function bellAreas(){const d=AS();return (d.notifs||[]).map(n=>`<div class="al ${n.l}" onclick="alertGo(0)"><b>${AREAS[n.a].n} · ${LVL[n.l]}</b><br><small>${esc(n.x)} · ${n.t}</small></div>`).join('')+(d.reps||[]).map(r=>`<div class="al n" onclick="alertGo(0)"><b>Reporte de ${AREAS[r.a].n} · ${r.p}%</b><br><small>${esc(r.x||'Sin datos adicionales')} · ${r.t}</small></div>`).join('')}
function areaReports(){const d=AS(),N=d.notifs||[],Rp=d.reps||[];
 return `<div class="card"><h3>Reportes de las áreas</h3>${!N.length&&!Rp.length?'<small>Aún no hay notificaciones ni reportes de las áreas.</small>':''}
 ${N.map(n=>`<div class="al ${n.l}"><b>${AREAS[n.a].n}</b> <span class="pill ${n.l}">${LVL[n.l]}</span><br>${esc(n.x)}<br><small>${n.t}</small></div>`).join('')}
 ${Rp.map(r=>`<div class="al n"><b>${AREAS[r.a].n}</b> · avance ${r.p}%<div class="bar" style="margin:6px 0"><i style="width:${r.p}%"></i></div><small>${esc(r.x||'Sin datos adicionales')} · ${r.t}</small></div>`).join('')}</div>`}

/* ---------- TRABAJADOR (usuario: Trabajador 1) ---------- */
const W=()=>JSON.parse(localStorage.getItem('ab_work')||'{}'),saveW=o=>localStorage.setItem('ab_work',JSON.stringify(o));
const WST={Activo:'g',Descanso:'n',Falta:'r',Permiso:'y'},hoyK=()=>new Date().toDateString(),nowT=()=>new Date().toLocaleString('es-MX');
const WAV=[{id:'a1',x:'Recuerda usar casco, lentes y botas en toda el área de planta.',t:'Recursos Humanos'},{id:'a2',x:'La nómina se deposita los días 15 y último de cada mes.',t:'Recursos Humanos'},{id:'a3',x:'Los domingos la planta no opera y no hay envíos.',t:'Recursos Humanos'}];
const WDOC=[['Contrato de trabajo','Contrato individual de trabajo entre ALPHA-BLOCK y el trabajador.'],['Reglamento interno','Normas de conducta, puntualidad y uso de equipo dentro de la planta.'],['Constancia laboral','Se hace constar que el trabajador labora actualmente en ALPHA-BLOCK.'],['Política de seguridad y EPP','Uso obligatorio de casco, lentes, guantes, botas y tapones auditivos.']];
$$('#wNav button').forEach(b=>b.onclick=()=>worker(b.dataset.t));
function worker(t){S.wtab=t;$$('#wNav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#wMain').innerHTML=WV[t]();if(t==='actividades')chkRender()}
function wkLine(){const w=W(),reg=w.regD===hoyK(),e=w.estado||'Activo';return `Trabajador 1: <span class="pill ${WST[e]}">${e}</span> · Asistencia: <span class="pill ${reg?'g':''}">${reg?'Registrada':'Sin registrar'}</span>`}
function quins(){const n=new Date();let y=n.getFullYear(),m=n.getMonth(),h=n.getDate()>15?2:1;const L=[];for(let i=0;i<4;i++){h--;if(h<1){h=2;m--;if(m<0){m=11;y--}}const last=new Date(y,m+1,0).getDate(),a=h==1?1:16,b=h==1?15:last,mes=new Date(y,m,1).toLocaleDateString('es-MX',{month:'long',year:'numeric'});L.push({k:`${y}-${m+1}-Q${h}`,t:`Quincena ${h} · ${a} al ${b} de ${mes}`})}return L}
const WV={
estado(){const w=W(),e=w.estado||'Activo',reg=w.regD===hoyK();S.west=e;
 return `<h2>Hola, Trabajador 1</h2>
 <div class="card"><small>MI ESTADO ACTUAL</small><div class="bigst ${WST[e]}">${e}</div>${w.motivo&&(e==='Falta'||e==='Permiso')?`<p style="margin-top:8px">Motivo: ${esc(w.motivo)}</p>`:''}</div>
 <div class="card"><h3>Informar mi estado</h3><div class="packs">${Object.keys(WST).map(k=>`<button class="${k===e?'on':''}" onclick="pickEst('${k}')">${k}</button>`).join('')}</div><input id="wMot" placeholder="Motivo (obligatorio en falta o permiso)" value="${esc(w.motivo||'')}"><button class="btn alt" onclick="saveEst()">Enviar a Recursos Humanos</button><p id="wMsg" class="errt"></p></div>
 <div class="card"><h3>Sistema de asistencia</h3><p>Estado de hoy: <span class="pill ${reg?'g':'y'}">${reg?'Registrado':'Sin registrar'}</span></p>${reg?`<p style="margin-top:6px">Entrada registrada a las ${w.regT}</p>`:'<button class="btn" onclick="regAsist()">Registrar mi asistencia</button>'}</div>
 <video class="vid" src="${ASSETS.empresa}" controls playsinline onerror="this.remove()"></video>`},
actividades(){return `<h2>Mis actividades</h2><div class="card"><h3>Actividades del día ${edb('chk_w')}</h3><div id="chkBox"></div></div>${commonCards('w')}`},
calendario(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),f=new Date(y,m,1).getDay(),dm=new Date(y,m+1,0).getDate();
 let c=['D','L','M','M','J','V','S'].map(x=>`<b>${x}</b>`).join('')+'<span style="visibility:hidden"></span>'.repeat(f);
 for(let d=1;d<=dm;d++){const w=(f+d-1)%7;c+=`<span class="${w==0?'rest':'wk'} ${d==n.getDate()?'td':''}">${d}</span>`}
 return `<h2>Mi calendario</h2><div class="card"><h3>${n.toLocaleDateString('es-MX',{month:'long',year:'numeric'})}</h3><div class="cal">${c}</div><p style="margin-top:10px"><span class="pill" style="background:#d4f0dc;color:#14532d">Trabajo</span> <span class="pill" style="background:#cfd6e4;color:#10213A">Descanso</span></p><p style="margin-top:8px;font-size:13px;color:#7A828E">Horario: lunes a sábado de 08:00 a 15:00. Descanso: domingo.</p></div>`},
nomina(){const w=wEmp();return `<h2>Mis nóminas</h2>`+quins().map((x,i)=>{const sd=w.sal,dd=15,neto=sd*dd,[yy,mm,q]=x.k.split('-'),fp=(q==='Q1'?15:new Date(+yy,+mm,0).getDate())+'/'+pad(+mm,2)+'/'+yy;
  DOCS['nom'+i]={title:'RECIBO DE NÓMINA',sub:x.t,folio:'NOM-'+x.k.replace(/-/g,''),file:'Nomina-'+x.k,meta:[['Periodo',x.t],['Fecha de pago',fp],['Tipo de nómina','Ordinaria quincenal'],['Días pagados',String(dd)]],
   blocks:[{h:'Datos del trabajador',cols:2,kv:[['Nombre',w.n],['No. de empleado',w.id],['Puesto',w.pu],['Área',w.ar],['NSS',w.imss],['Salario diario',mxn(sd)]]},
    {h:'Percepciones',table:{head:['Clave','Concepto','Importe'],rows:[['P001','Sueldo ('+dd+' días)',mxn(neto)],['P010','Bonos y estímulos',mxn(0)]],foot:[['','Total percepciones',mxn(neto)]],num:[2]}},
    {h:'Deducciones',table:{head:['Clave','Concepto','Importe'],rows:[['D001','ISR',mxn(0)],['D002','Cuota obrera IMSS',mxn(0)]],foot:[['','Total deducciones',mxn(0)]],num:[2]}}],
   totals:[['Neto a pagar',mxn(neto),1]],words:numLetras(neto),signs:['Recibí de conformidad · '+w.n,co('rh')],note:'Recibí de '+co('nombre')+' la cantidad neta señalada por los conceptos descritos, sin que se me adeude cantidad alguna por este periodo.'};
  return `<div class="card"><h3>${x.t}</h3><p>Neto a pagar: <b>${mxn(neto)}</b></p>${dbtn('nom'+i)}</div>`}).join('')},
avisos(){const w=W(),rd=w.read||[],L=[...(w.avisos||[]),...WAV];
 return `<h2>Avisos de Recursos Humanos</h2>`+L.map(a=>{const r=rd.includes(a.id);return `<div class="al ${r?'n':'y'}" onclick="readAv('${a.id}')" style="${r?'opacity:.6':''}"><b>${r?'':'● '}${esc(a.x)}</b><br><small>${a.t}</small></div>`}).join('')+'<small>Toca un aviso para marcarlo como leído.</small>'},
docs(){return `<h2>Documentos del trabajo</h2>`+WDOC.map((x,i)=>{DOCS['doc'+i]=()=>wDoc(i);
  return `<div class="card"><h3>${x[0]}</h3><small>${x[1]}</small>${dbtn('doc'+i)}</div>`}).join('')}};
function pickEst(k){S.west=k;$$('#wMain .packs button').forEach(b=>b.classList.toggle('on',b.textContent===k))}
function saveEst(){const e=S.west||'Activo',mo=$('#wMot').value.trim(),m=$('#wMsg');
 if((e==='Falta'||e==='Permiso')&&!mo){m.style.color='';m.textContent='Escribe el motivo.';return}
 const w=W();w.estado=e;w.motivo=(e==='Falta'||e==='Permiso')?mo:'';saveW(w);
 const d=AS();(d.notifs=d.notifs||[]).unshift({a:'w',l:e==='Falta'?'y':'g',x:`Estado: ${e}${w.motivo?' · '+w.motivo:''}`,t:nowT()});saveAS(d);
 worker('estado');const mm=$('#wMsg');mm.style.color='#28A745';mm.textContent='Estado enviado a Recursos Humanos.'}
function regAsist(){const w=W();w.regD=hoyK();w.regT=new Date().toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});saveW(w);
 const d=AS();(d.notifs=d.notifs||[]).unshift({a:'w',l:'g',x:'Asistencia registrada a las '+w.regT,t:nowT()});saveAS(d);worker('estado')}
function readAv(id){const w=W();w.read=w.read||[];if(!w.read.includes(id))w.read.push(id);saveW(w);worker('avisos')}
function sendAviso(){const x=$('#rhAv').value.trim(),m=$('#rhMsg');if(!x){m.style.color='';m.textContent='Escribe el aviso.';return}
 const w=W();(w.avisos=w.avisos||[]).unshift({id:'r'+Date.now(),x,t:'Recursos Humanos · '+nowT()});saveW(w);sendMsg('w',x,'g');$('#rhAv').value='';m.style.color='#28A745';m.textContent='Aviso enviado a los trabajadores.'}

/* =====================================================================
   ERP ALPHA-BLOCK · MÓDULOS AÑADIDOS
   Compras y Ventas, pólizas automáticas, CxC/CxP, conciliación, estados
   financieros, inventarios (reorden, lotes, transferencias), producción
   (explosión de materiales, órdenes de fabricación), RH (expedientes),
   usuario TRANSPORTE (ruta simulada + seguimiento de 2 camiones) y
   checklist diario con diagrama de avance por área.
   Todo se guarda en localStorage (ab_erp, ab_trk, ab_area).
   ===================================================================== */
const ERPK='ab_erp',DIA=864e5,IVA=.16,r2=n=>Math.round(n*100)/100,fx=n=>Number(n).toLocaleString('es-MX'),pad=(n,l=3)=>String(n).padStart(l,'0');
const CTA={1020:'Bancos',1050:'Clientes (cuentas por cobrar)',1150:'Inventario de materia prima',1180:'IVA acreditable',2010:'Proveedores (cuentas por pagar)',2180:'IVA trasladado',3010:'Capital social',4010:'Ventas',5010:'Costo de ventas',6010:'Sueldos y salarios',6020:'Gastos bancarios'};
const BOD=['Planta principal','Almacén EPP y montacargas','Bodega Centro'];
function ERP0(){return{n:{oc:14,cot:1,cv:0,of:0,pol:0,lot:5,prov:4,emp:7},
 prov:[{id:'PR-01',n:'Distribuidora de Cemento del Sur',mp:'MP-01',pu:218,tel:'962 000 0001'},{id:'PR-02',n:'Agregados del Soconusco',mp:'MP-02',pu:310,tel:'962 000 0002'},{id:'PR-03',n:'Gravas y Triturados del Sur',mp:'MP-03',pu:340,tel:'962 000 0003'},{id:'PR-04',n:'Servicio de agua en pipa',mp:'MP-04',pu:.05,tel:'962 000 0004'}],
 cot:[{id:'COT-001',prov:'PR-01',mp:'MP-01',q:400,pu:218,est:'Recibida',t:nowT()}],
 oc:[{id:'OC-014',prov:'PR-02',mp:'MP-02',q:20,pu:310,est:'Pendiente',t:nowT(),pag:false}],
 cv:[],vp:[],cob:{},conc:{},nom:[],of:[],lot:[],mpa:{},asg:{},mpAdd:{},mpUse:{},ptD:0,stk:{},tr:[],crm:{},al:{},
 rop:{'MP-01':100,'MP-02':10,'MP-03':8,'MP-04':3000},rec:{'MP-01':25,'MP-02':3.5,'MP-03':2.5,'MP-04':700},
 pol:[{id:'PL-000',tipo:'Apertura',x:'Saldos iniciales',t:'—',L:[[1020,450000,0],[1150,150000,0],[3010,0,600000]]}],
 emp:[['E-01','Ana Pérez','Administrativa','Administración',450],['E-02','Luis Gómez','Operario de planta','Producción',315.04],['E-03','María Ruiz','Técnica de calidad','Laboratorio',520],['E-04','Carlos Díaz','Jefe de producción','Producción',600],['E-05','Rosa Méndez','Operaria de planta','Curado',315.04],['E-06','Jorge Sánchez','Montacarguista','Almacenes',340],['E-07','Trabajador 1','Operario de planta','Producción',315.04]].map(x=>({id:x[0],n:x[1],pu:x[2],ar:x[3],sal:x[4],f:'2026-01-05',tel:'962 000 0000',imss:'Pendiente de captura'}))}}
const SE=e=>localStorage.setItem(ERPK,JSON.stringify(e));
const ER=()=>{let e=null;try{e=JSON.parse(localStorage.getItem(ERPK))}catch(x){}if(!e){e=ERP0();SE(e)}return e};
const mpR=c=>MP.find(m=>m[0]==c),mpN=c=>(mpR(c)||[c,c])[1],G=id=>$('#'+id).value,rd=()=>admin(S.mod);
const sel=(id,o,v)=>`<select id="${id}">${o.map(x=>`<option value="${x[0]}" ${x[0]==v?'selected':''}>${x[1]}</option>`).join('')}</select>`;
const pillE=(t,c='')=>`<span class="pill ${c}">${t}</span>`;
const bt=(t,f,c='')=>`<button class="btn sm ${c}" onclick="${f}">${t}</button>`;
function adjMP(e,c,dE,dU){const m=mpR(c);m[3]+=dE;m[4]+=dU||0;e.mpAdd[c]=(e.mpAdd[c]||0)+dE;e.mpUse[c]=(e.mpUse[c]||0)+(dU||0)}
/* Reaplicar existencias y lotes guardados al abrir la página */
(function(){const e=ER();MP.forEach(m=>{m[3]+=e.mpAdd[m[0]]||0;m[4]+=e.mpUse[m[0]]||0});
 e.lot.forEach(l=>LOTS.push({id:l.id,off:Math.floor((Date.now()-l.ts)/DIA),q:l.q,mpa:null}));LOTS.forEach(l=>{if(e.mpa[l.id]!=null)l.mpa=e.mpa[l.id]})})();

/* ---------- Pólizas automáticas ---------- */
function pol(e,tipo,x,L){const id='PL-'+pad(++e.n.pol);e.pol.push({id,tipo,x,t:nowT(),L:L.map(l=>[l[0],r2(l[1]),r2(l[2])])});return id}
const sal=(e,c)=>e.pol.reduce((a,p)=>a+p.L.filter(l=>l[0]==c).reduce((b,l)=>b+l[1]-l[2],0),0);
function syncVentas(e){let ch=0;ORD.filter(o=>o.s==3&&!e.vp.includes(o.id)).forEach(o=>{const s=r2(o.q*PRICE),iv=r2(s*IVA),c=r2(o.q*VAR);pol(e,'Ingreso','Venta '+o.id+' · '+o.c,[[1050,s+iv,0],[4010,0,s],[2180,0,iv],[5010,c,0],[1150,0,c]]);e.vp.push(o.id);ch=1});if(ch)SE(e)}
const ot=o=>r2(o.q*o.pu),otI=o=>r2(ot(o)+r2(ot(o)*IVA));

/* ---------- COMPRAS Y VENTAS (módulo 6 del administrador) ---------- */
function addProv(){const e=ER(),n=G('pvN').trim(),pu=+G('pvP');if(!n||!(pu>0))return alert('Captura nombre y precio de referencia.');e.prov.push({id:'PR-'+pad(++e.n.prov,2),n,mp:G('pvM'),pu,tel:G('pvT').trim()});SE(e);rd()}
function delProv(i){const e=ER();e.prov.splice(i,1);SE(e);rd()}
function addCot(){const e=ER(),p=e.prov.find(x=>x.id==G('ctP')),q=+G('ctQ'),pu=+G('ctU');if(!p||!(q>0)||!(pu>0))return alert('Captura proveedor, cantidad y precio.');e.cot.unshift({id:'COT-'+pad(++e.n.cot),prov:p.id,mp:p.mp,q,pu,est:'Recibida',t:nowT()});SE(e);rd()}
function cotAct(id,a){const e=ER(),c=e.cot.find(x=>x.id==id);if(a==='ap'){c.est='Aprobada';e.oc.unshift({id:'OC-'+pad(++e.n.oc),prov:c.prov,mp:c.mp,q:c.q,pu:c.pu,est:'Pendiente',t:nowT(),pag:false})}else c.est='Rechazada';SE(e);rd()}
function ocAct(id,a){const e=ER(),o=e.oc.find(x=>x.id==id);
 if(a==='aut')o.est='Autorizada';
 else if(a==='rec'){const s=ot(o),iv=r2(s*IVA);o.est='Recibida';o.rec=nowT();adjMP(e,o.mp,o.q,0);pol(e,'Egreso (compra)','Recepción '+o.id+' · '+mpN(o.mp),[[1150,s,0],[1180,iv,0],[2010,0,s+iv]])}
 else if(a==='pag'){const T=otI(o);o.pag=true;pol(e,'Egreso (pago)','Pago a proveedor '+o.id,[[2010,T,0],[1020,0,T]])}
 SE(e);rd()}
function addCV(){const e=ER(),c=G('cvC').trim(),q=+G('cvQ'),pu=+G('cvU');if(!c||!(q>0)||!(pu>0))return alert('Captura cliente, bloques y precio.');e.cv.unshift({id:'CV-'+pad(++e.n.cv),c,q,pu,est:'Enviada',t:nowT()});SE(e);rd()}
function cvAct(id,a){const e=ER(),x=e.cv.find(v=>v.id==id);if(a==='acc'){const oid='ORD-'+pad(ORD.length+1);ORD.unshift({id:oid,c:x.c,q:x.q,s:0});x.est='Aceptada';x.ord=oid;updBell()}else x.est='Rechazada';SE(e);rd()}
function crmOpen(i){const e=ER(),c=[...new Set(ORD.map(o=>o.c))][i],d=e.crm[c]||{notas:[],prox:'',f:''};
 modal(`<h3>Seguimiento · ${esc(c)}</h3><div>${d.notas.map(n=>`<div class="al n"><small>${n.t}</small><br>${esc(n.x)}</div>`).join('')||'<small>Sin notas.</small>'}</div><input id="crN" placeholder="Nueva nota de seguimiento"><input id="crP" placeholder="Próxima acción (llamada, visita, cotización…)" value="${esc(d.prox||'')}"><input id="crF" type="date" value="${d.f||''}"><button class="btn" onclick="crmSave(${i})">Guardar</button><button class="btn out" onclick="closeM()">Cerrar</button>`)}
function crmSave(i){const e=ER(),c=[...new Set(ORD.map(o=>o.c))][i],d=e.crm[c]=e.crm[c]||{notas:[],prox:'',f:''},n=G('crN').trim();if(n)d.notas.unshift({x:n,t:nowT()});d.prox=G('crP').trim();d.f=G('crF');SE(e);closeM();rd()}
AV[5]=()=>{const e=ER();syncVentas(e);const pend=e.oc.filter(o=>o.est=='Pendiente').length,comp=e.oc.filter(o=>o.est=='Recibida').reduce((a,o)=>a+otI(o),0),cls=[...new Set(ORD.map(o=>o.c))],vta=ORD.reduce((a,o)=>a+o.q*PRICE,0);
 const pv=e.prov,mpo=MP.map(m=>[m[0],m[0]+' · '+m[1]]);
 return `<h1 class="t">Compras y ventas</h1>
 <div class="grid"><div class="card kpi"><small>OC por autorizar</small><h2>${pend}</h2></div><div class="card kpi"><small>Compras recibidas (con IVA)</small><h2>${mxn(comp)}</h2></div><div class="card kpi"><small>Pedidos de clientes</small><h2>${ORD.length}</h2><small>${mxn(vta)} sin IVA</small></div><div class="card kpi"><small>Cotizaciones de venta abiertas</small><h2>${e.cv.filter(c=>c.est=='Enviada').length}</h2></div></div>
 <div class="card"><h3>Proveedores</h3>${tbl(['ID','Proveedor','Insumo','Precio ref.','Teléfono',''],pv.map((p,i)=>[p.id,esc(p.n),mpN(p.mp),mxn(p.pu),esc(p.tel||'-'),bt('Quitar',`delProv(${i})`,'out')]))}
  <div class="row"><input id="pvN" placeholder="Nombre del proveedor">${sel('pvM',mpo)}<input id="pvP" type="number" step="0.01" placeholder="Precio ref. (MXN)"><input id="pvT" placeholder="Teléfono"></div>${bt('Agregar proveedor','addProv()')}</div>
 <div class="card"><h3>Cotizaciones de compra</h3><div class="row">${sel('ctP',pv.map(p=>[p.id,p.n]))}<input id="ctQ" type="number" placeholder="Cantidad"><input id="ctU" type="number" step="0.01" placeholder="Precio unitario"></div>${bt('Registrar cotización','addCot()')}
  ${tbl(['Folio','Proveedor','Insumo','Cantidad','P. unit.','Total','Estado',''],e.cot.map(c=>[c.id,esc((pv.find(p=>p.id==c.prov)||{n:c.prov}).n),mpN(c.mp),fx(c.q),mxn(c.pu),mxn(ot(c)),pillE(c.est,c.est=='Aprobada'?'g':c.est=='Rechazada'?'r':'y'),c.est=='Recibida'?bt('Aprobar → OC',`cotAct('${c.id}','ap')`)+' '+bt('Rechazar',`cotAct('${c.id}','re')`,'out'):''])) }</div>
 <div class="card"><h3>Órdenes de compra</h3>${tbl(['OC','Proveedor','Insumo','Cantidad','Total + IVA','Estado','Acción'],e.oc.map(o=>[o.id,esc((pv.find(p=>p.id==o.prov)||{n:o.prov}).n),mpN(o.mp),fx(o.q),mxn(otI(o)),pillE(o.est=='Recibida'?(o.pag?'Recibida y pagada':'Recibida · por pagar'):o.est,o.est=='Recibida'?(o.pag?'g':'y'):o.est=='Autorizada'?'n':'y'),o.est=='Pendiente'?bt('Autorizar',`ocAct('${o.id}','aut')`):o.est=='Autorizada'?bt('Recibir en almacén',`ocAct('${o.id}','rec')`):!o.pag?bt('Registrar pago',`ocAct('${o.id}','pag')`):'—']))}<small>Al recibir: sube la existencia, se genera la póliza y la cuenta por pagar. Al pagar: póliza de egreso.</small></div>
 <div class="card"><h3>Cotizaciones de venta</h3><div class="row"><input id="cvC" placeholder="Cliente"><input id="cvQ" type="number" placeholder="Bloques"><input id="cvU" type="number" step="0.01" value="${PRICE}"></div>${bt('Enviar cotización','addCV()')}
  ${tbl(['Folio','Cliente','Bloques','P. unit.','Total','Estado',''],e.cv.map(c=>[c.id,esc(c.c),fx(c.q),mxn(c.pu),mxn(ot(c)),pillE(c.est,c.est=='Aceptada'?'g':c.est=='Rechazada'?'r':'y')+(c.ord?' '+c.ord:''),c.est=='Enviada'?bt('Aceptada → pedido',`cvAct('${c.id}','acc')`)+' '+bt('Rechazada',`cvAct('${c.id}','re')`,'out'):'']))}</div>
 <div class="card"><h3>Seguimiento de clientes (CRM)</h3>${tbl(['Cliente','Pedidos','Bloques','Último estado','Próxima acción',''],cls.map((c,i)=>{const L=ORD.filter(o=>o.c==c),d=e.crm[c]||{};return [esc(c),L.length,fx(L.reduce((a,o)=>a+o.q,0)),STG[L[0].s],esc(d.prox||'—')+(d.f?' · '+d.f:''),bt('Seguimiento',`crmOpen(${i})`,'out')]}))}<small>Los estados de los pedidos se cambian en Inicio → Órdenes recientes.</small></div>`};

/* ---------- INICIO ADMIN: avance de checklist por área ---------- */
const _AV=AV.slice();
AV[0]=()=>_AV[0]()+`<div class="card"><h3>Avance de actividades diarias por área</h3>${Object.keys(CHK).map(k=>{const s=chkSt(k,chkVals(k));return `<p style="margin-top:8px"><b>${AREAS[k].n}</b> · real ${s.re}% · esperado ${s.ex}% <span class="pill ${s.re>=s.ex?'g':'r'}">${s.re>=s.ex?'En tiempo':'Atrasado'}</span></p><div class="bar"><i style="width:${s.re}%"></i></div>`}).join('')}</div>`;

/* ---------- PRODUCCIÓN Y SUMINISTRO: explosión, órdenes, camiones ---------- */
function need(e,q){return MP.map(m=>[m[0],r2(q/1000*(e.rec[m[0]]||0))])}
function exCalc(){const e=ER(),q=+$('#exQ').value||0;$('#exOut').innerHTML=tbl(['Insumo','Requerido','Existencia','Faltante',''],need(e,q).map(n=>{const ex=mpR(n[0])[3],f=Math.max(0,n[1]-ex);return [mpN(n[0]),fx(+n[1].toFixed(2)),fx(ex),f?`<span class="pill r">${fx(+f.toFixed(2))}</span>`:'<span class="pill g">Suficiente</span>',f?bt('Generar OC',`genOC('${n[0]}',${Math.ceil(f)})`):'']}))}
function recSave(c,v){const e=ER();e.rec[c]=+v||0;SE(e);exCalc()}
function genOC(c,q){const e=ER(),p=e.prov.find(x=>x.mp==c);if(!p)return alert('Primero registra un proveedor para '+mpN(c));e.oc.unshift({id:'OC-'+pad(++e.n.oc),prov:p.id,mp:c,q,pu:p.pu,est:'Pendiente',t:nowT(),pag:false});SE(e);alert('Se generó la orden de compra '+e.oc[0].id+' (pendiente de autorizar en Compras y Ventas).');rd()}
function addOF(){const e=ER(),q=+G('ofQ');if(!(q>0))return alert('Captura los bloques a fabricar.');e.of.unshift({id:'OF-'+pad(++e.n.of),q,est:'Planeada',t:nowT()});SE(e);rd()}
function ofAct(id,a){const e=ER(),o=e.of.find(x=>x.id==id);
 if(a==='ini'){const N=need(e,o.q),f=N.filter(n=>mpR(n[0])[3]<n[1]);if(f.length)return alert('Materia prima insuficiente: '+f.map(n=>mpN(n[0])).join(', ')+'. Genera una orden de compra desde la explosión de materiales.');N.forEach(n=>adjMP(e,n[0],-n[1],n[1]));o.est='En proceso';o.ini=nowT()}
 else{o.est='Terminada';o.fin=nowT();const l={id:'L-'+(1201+e.n.lot++),ts:Date.now(),q:o.q,of:o.id};e.lot.push(l);LOTS.push({id:l.id,off:0,q:l.q,mpa:null});o.lote=l.id}
 SE(e);rd()}
const exProd=()=>{const e=ER();return `<div class="card"><h3>Explosión de materiales (insumos)</h3><label>Bloques a fabricar</label><input id="exQ" type="number" value="1800" oninput="exCalc()"><small>Receta por cada 1,000 bloques (editable):</small>
 <div class="row">${MP.map(m=>`<div><small>${m[1]} (${m[2]})</small><input type="number" step="0.1" value="${e.rec[m[0]]}" onchange="recSave('${m[0]}',this.value)"></div>`).join('')}</div><div id="exOut" style="margin-top:8px"></div></div>
 <div class="card"><h3>Órdenes de fabricación</h3><div class="row"><input id="ofQ" type="number" placeholder="Bloques a fabricar"></div>${bt('Crear orden','addOF()')}
 ${tbl(['Orden','Bloques','Estado','Inicio','Fin / lote',''],e.of.map(o=>[o.id,fx(o.q),pillE(o.est,o.est=='Terminada'?'g':o.est=='En proceso'?'y':'n'),o.ini||'—',o.fin?o.fin+' · '+o.lote:'—',o.est=='Planeada'?bt('Iniciar (consume insumos)',`ofAct('${o.id}','ini')`):o.est=='En proceso'?bt('Terminar → lote',`ofAct('${o.id}','fin')`):'']))}<small>Al terminar se crea un lote que pasa a curado (7 días) y laboratorio.</small></div>
 ${logHTML()}`};
AV[1]=()=>{const h=_AV[1]()+exProd();return h};

/* ---------- CONTABILIDAD: pólizas, CxC, CxP, conciliación, estados ---------- */
function cobrar(id){const e=ER(),o=ORD.find(x=>x.id==id),T=r2(o.q*PRICE)+r2(o.q*PRICE*IVA);e.cob[id]=1;pol(e,'Ingreso (cobro)','Cobro '+id+' · '+o.c,[[1020,T,0],[1050,0,T]]);SE(e);rd()}
function togConc(id){const e=ER();e.conc[id]=!e.conc[id];SE(e);rd()}
function addCom(){const e=ER(),m=+G('cmM');if(!(m>0))return alert('Captura el importe.');pol(e,'Egreso','Comisión bancaria',[[6020,m,0],[1020,0,m]]);SE(e);rd()}
function estados(e){const a=c=>sal(e,c),ing=-a(4010),cv=a(5010),su=a(6010),gb=a(6020),res=ing-cv-su-gb,A=[[1020,a(1020)],[1050,a(1050)],[1150,a(1150)],[1180,a(1180)]],P=[[2010,-a(2010)+0],[2180,-a(2180)+0]],cap=-a(3010),ta=A.reduce((x,y)=>x+y[1],0),tp=P.reduce((x,y)=>x+y[1],0);
 const fm=[['Empresa',co('nombre')],['Fecha de corte',fLarga()],['Moneda','Pesos mexicanos (MXN)'],['Elaboró',co('cont')]],sg=['Elaboró · '+co('cont'),'Autorizó · '+co('rep')];
 DOCS.bal={title:'BALANCE GENERAL',sub:'Estado de situación financiera al '+fLarga(),folio:'BG-'+ymd(),file:'Balance-General-'+ymd(),meta:fm,
  blocks:[{h:'Activo',table:{head:['Cuenta','Descripción','Importe'],rows:A.map(x=>[String(x[0]),CTA[x[0]],mxn(x[1])]),foot:[['','Total activo',mxn(ta)]],num:[2]}},
   {h:'Pasivo',table:{head:['Cuenta','Descripción','Importe'],rows:P.map(x=>[String(x[0]),CTA[x[0]],mxn(x[1])]),foot:[['','Total pasivo',mxn(tp)]],num:[2]}},
   {h:'Capital contable',table:{head:['Cuenta','Descripción','Importe'],rows:[['3010','Capital social',mxn(cap)],['—','Resultado del ejercicio',mxn(res)]],foot:[['','Total capital contable',mxn(cap+res)]],num:[2]}}],
  totals:[['Total activo',mxn(ta)],['Total pasivo + capital',mxn(tp+cap+res),1]],signs:sg};
 DOCS.res={title:'ESTADO DE RESULTADOS',sub:'Del inicio del ejercicio al '+fLarga(),folio:'ER-'+ymd(),file:'Estado-de-Resultados-'+ymd(),meta:fm,
  blocks:[{h:'Resultados del periodo',table:{head:['Concepto','Importe'],rows:[['Ventas netas',mxn(ing)],['(-) Costo de ventas',mxn(cv)],['Utilidad bruta',mxn(ing-cv)],['(-) Sueldos y salarios',mxn(su)],['(-) Gastos bancarios',mxn(gb)]],num:[1]}}],
  totals:[['Utilidad bruta',mxn(ing-cv)],[res>=0?'Utilidad neta del ejercicio':'Pérdida neta del ejercicio',mxn(res),1]],signs:sg};
 return {ing,cv,su,gb,res,A,P,cap,ta,tp}}
const exCont=()=>{const e=ER();syncVentas(e);const E=estados(e),B=[];e.pol.forEach(p=>p.L.forEach(l=>{if(l[0]==1020)B.push([p,l[1]-l[2]])}));const lib=B.reduce((a,b)=>a+b[1],0),ban=B.filter(b=>b[0].tipo=='Apertura'||e.conc[b[0].id]).reduce((a,b)=>a+b[1],0);
 const cxc=ORD.filter(o=>e.vp.includes(o.id)&&!e.cob[o.id]),cxp=e.oc.filter(o=>o.est=='Recibida'&&!o.pag);
 return `<div class="card"><h3>Pólizas automáticas</h3><small>Se generan solas al: recibir compras, pagar proveedores, completar pedidos, cobrar y pagar nómina.</small>${tbl(['Póliza','Tipo','Concepto','Cuenta','Debe','Haber'],e.pol.slice().reverse().slice(0,25).flatMap(p=>p.L.map((l,i)=>[i?'':p.id,i?'':p.tipo,i?'':esc(p.x),l[0]+' '+CTA[l[0]],l[1]?mxn(l[1]):'',l[2]?mxn(l[2]):''])))}<small>Se muestran las últimas 25 pólizas.</small></div>
 <div class="grid"><div class="card"><h3>Cuentas por cobrar</h3>${cxc.length?tbl(['Pedido','Cliente','Importe + IVA',''],cxc.map(o=>[o.id,esc(o.c),mxn(r2(o.q*PRICE)+r2(o.q*PRICE*IVA)),bt('Cobrar',`cobrar('${o.id}')`)])):'<small>Sin saldos por cobrar.</small>'}</div>
 <div class="card"><h3>Cuentas por pagar</h3>${cxp.length?tbl(['OC','Proveedor','Importe + IVA',''],cxp.map(o=>[o.id,esc((e.prov.find(p=>p.id==o.prov)||{n:o.prov}).n),mxn(otI(o)),bt('Pagar',`ocAct('${o.id}','pag')`)])):'<small>Sin saldos por pagar.</small>'}</div></div>
 <div class="card"><h3>Conciliación bancaria</h3><small>Marca los movimientos que ya aparecen en el estado de cuenta del banco.</small>${tbl(['Póliza','Concepto','Importe','En banco'],B.map(b=>[b[0].id,esc(b[0].x),mxn(b[1]),b[0].tipo=='Apertura'?'✔':`<input type="checkbox" class="ck" ${e.conc[b[0].id]?'checked':''} onchange="togConc('${b[0].id}')">`]))}
  <p>Saldo según libros: <b>${mxn(lib)}</b> · Saldo según banco: <b>${mxn(ban)}</b> · Diferencia (en tránsito): <b>${mxn(lib-ban)}</b> ${pillE(Math.abs(lib-ban)<.01?'Conciliado':'Pendiente',Math.abs(lib-ban)<.01?'g':'y')}</p><div class="row"><input id="cmM" type="number" step="0.01" placeholder="Comisión bancaria (MXN)"></div>${bt('Registrar comisión','addCom()','out')}</div>
 <div class="grid"><div class="card"><h3>Balance general</h3>${tbl(['Concepto','Importe'],[['<b>Activo</b>',''],...E.A.map(x=>[CTA[x[0]],mxn(x[1])]),['<b>Total activo</b>','<b>'+mxn(E.ta)+'</b>'],['<b>Pasivo</b>',''],...E.P.map(x=>[CTA[x[0]],mxn(x[1])]),['<b>Capital</b>',''],['Capital social',mxn(E.cap)],['Resultado del ejercicio',mxn(E.res)],['<b>Pasivo + capital</b>','<b>'+mxn(E.tp+E.cap+E.res)+'</b>']])}${dbtn('bal')}</div>
 <div class="card"><h3>Estado de resultados</h3>${tbl(['Concepto','Importe'],[['Ventas',mxn(E.ing)],['Costo de ventas',mxn(E.cv)],['<b>Utilidad bruta</b>','<b>'+mxn(E.ing-E.cv)+'</b>'],['Sueldos y salarios',mxn(E.su)],['Gastos bancarios',mxn(E.gb)],['<b>Utilidad neta</b>','<b>'+mxn(E.res)+'</b>']])}${dbtn('res')}</div></div>`};
AV[2]=()=>_AV[2]()+exCont();

/* ---------- INVENTARIOS: existencias, reorden, lotes, transferencias ---------- */
function invAlerts(){const e=ER(),d=AS();let ch=0;MP.forEach(m=>{const r=e.rop[m[0]];if(m[3]<=r&&!e.al[m[0]]){e.al[m[0]]=1;(d.notifs=d.notifs||[]).unshift({a:'inv',l:'y',x:`${m[1]} en punto de reorden (existencia ${fx(m[3])} ≤ ${fx(r)}). Genera una orden de compra.`,t:nowT()});ch=1}else if(m[3]>r)e.al[m[0]]=0});if(ch){saveAS(d);SE(e);updBell()}else SE(e)}
const getS=(e,b,it)=>b==BOD[0]?(it=='PT'?Math.floor(stock()/100)+(e.ptD||0):mpR(it)[3]):((e.stk[b]||{})[it]||0);
function setS2(e,b,it,d){if(b==BOD[0]){if(it=='PT')e.ptD=(e.ptD||0)+d;else adjMP(e,it,d,0)}else{e.stk[b]=e.stk[b]||{};e.stk[b][it]=(e.stk[b][it]||0)+d}}
function transf(){const e=ER(),de=G('trD'),a=G('trA'),it=G('trI'),q=+G('trQ');if(de==a)return alert('Elige bodegas distintas.');if(!(q>0))return alert('Captura la cantidad.');if(getS(e,de,it)<q)return alert('Existencia insuficiente en '+de+'.');setS2(e,de,it,-q);setS2(e,a,it,q);e.tr.unshift({t:nowT(),de,a,it,q});SE(e);rd()}
function setMPa(){const e=ER(),id=G('lbL'),v=parseFloat(G('lbV'));if(isNaN(v))return alert('Captura la resistencia en MPa.');e.mpa[id]=v;LOTS.find(l=>l.id==id).mpa=v;if(v<9){const d=AS();(d.notifs=d.notifs||[]).unshift({a:'lypd',l:'r',x:`Lote ${id} rechazado: ${v} MPa (mínimo 9 MPa).`,t:nowT()});saveAS(d)}SE(e);rd()}
function asgLote(){const e=ER();if(!G('asL')||!G('asP'))return alert('No hay lote liberado o pedido disponible.');e.asg[G('asL')]=G('asP');SE(e);rd()}
const exInv=()=>{const e=ER(),IT=[...MP.map(m=>[m[0],m[1]]),['PT','Producto terminado (tarimas de 100)']],est=l=>l.mpa!=null?(l.mpa>=9?(l.off>=7?['Liberado','g']:['En curado','y']):['Rechazado','r']):l.off<7?['En curado','y']:['En laboratorio','n'];
 return `<div class="card"><h3>Existencias en tiempo real y punto de reorden</h3>${tbl(['Código','Insumo','Existencia','Reorden','Estado',''],MP.map(m=>{const r=e.rop[m[0]],b=m[3]<=r;return [m[0],m[1],fx(m[3])+' '+m[2].split(' ')[0],`<input type="number" value="${r}" style="width:90px" onchange="const x=ER();x.rop['${m[0]}']=+this.value;SE(x)">`,b?'<span class="pill r">Reordenar</span>':'<span class="pill g">Suficiente</span>',b?bt('Generar OC',`genOC('${m[0]}',${Math.max(r*2-m[3],r)})`):'']}))}<small>Las alertas de reorden llegan solas a la campana del administrador.</small></div>
 <div class="card"><h3>Trazabilidad por lotes</h3>${tbl(['Lote','Fabricado','Cantidad','Resistencia','Estado','Ubicación','Pedido asignado'],LOTS.map(l=>{const s=est(l);return [l.id,fdate(day(l.off)),fx(l.q),l.mpa?l.mpa+' MPa':'Pendiente',pillE(s[0],s[1]),l.off<7?'Área de curado':s[0]=='Liberado'?'Producto terminado':'Laboratorio',e.asg[l.id]||'—']}))}
  <div class="row"><div><label>Registrar resistencia (MPa)</label>${sel('lbL',LOTS.map(l=>[l.id,l.id]))}<input id="lbV" type="number" step="0.1" placeholder="MPa"></div><div><label>Asignar lote a pedido</label>${sel('asL',LOTS.filter(l=>l.mpa>=9&&l.off>=7).map(l=>[l.id,l.id]))}${sel('asP',ORD.filter(o=>o.s<3).map(o=>[o.id,o.id+' · '+o.c]))}</div></div>${bt('Guardar resistencia','setMPa()')} ${bt('Asignar lote','asgLote()','out')}</div>
 <div class="card"><h3>Existencias por bodega / sucursal</h3>${tbl(['Artículo',...BOD],IT.map(i=>[i[1],...BOD.map(b=>fx(getS(e,b,i[0])))]))}
  <div class="row">${sel('trD',BOD.map(b=>[b,'De: '+b]))}${sel('trA',BOD.map((b,i)=>[b,'A: '+b]),BOD[2])}${sel('trI',IT.map(i=>[i[0],i[1]]))}<input id="trQ" type="number" placeholder="Cantidad"></div>${bt('Transferir','transf()')}
  ${e.tr.length?tbl(['Fecha','De','A','Artículo','Cantidad'],e.tr.slice(0,8).map(t=>[t.t,t.de,t.a,t.it=='PT'?'Tarimas PT':mpN(t.it),fx(t.q)])):''}</div>`};
AV[3]=()=>_AV[3]()+exInv();

/* ---------- RECURSOS HUMANOS: expedientes y póliza de nómina ---------- */
function addEmp(){const e=ER(),n=G('emN').trim(),s=+G('emS');if(!n||!(s>0))return alert('Captura nombre y salario diario.');e.emp.push({id:'E-'+pad(++e.n.emp,2),n,pu:G('emP').trim()||'Operario',ar:G('emA'),sal:s,f:new Date().toISOString().slice(0,10),tel:G('emT').trim()||'—',imss:'Pendiente de captura'});SE(e);rd();nom()}
function delEmp(i){const e=ER();if(!confirm('¿Dar de baja a '+e.emp[i].n+'?'))return;e.emp.splice(i,1);SE(e);rd()}
function verEmp(i){const x=ER().emp[i];DOCS.exp={title:'EXPEDIENTE DE PERSONAL',sub:x.n,folio:'EXP-'+x.id,file:'Expediente-'+x.id,meta:[['No. de empleado',x.id],['Fecha de ingreso',x.f],['Área',x.ar],['Estatus','Activo']],
  blocks:[{h:'Datos generales',kv:[['Nombre completo',x.n],['Teléfono',x.tel],['NSS / IMSS',x.imss]]},{h:'Datos laborales',kv:[['Puesto',x.pu],['Área de adscripción',x.ar],['Salario diario',mxn(x.sal)],['Jornada','Lunes a sábado, 08:00 a 15:00'],['Tipo de contrato','Por tiempo indeterminado']]},
   {h:'Documentación del expediente',table:{head:['Documento','Estado'],rows:[['Contrato individual de trabajo','Entregado'],['Identificación oficial','Entregado'],['CURP y RFC','Entregado'],['Alta en el IMSS',x.imss],['Comprobante de domicilio','Entregado'],['Constancia de capacitación en seguridad','Entregado']]}}],
  signs:[co('rh'),x.n]};
 modal(`<h3>Expediente ${x.id}</h3><p><b>${esc(x.n)}</b></p><p>${esc(x.pu)} · ${esc(x.ar)}</p><p>Salario diario: ${mxn(x.sal)}</p><p>Ingreso: ${x.f}</p><p>Teléfono: ${esc(x.tel)}</p><p>NSS/IMSS: ${esc(x.imss)}</p>${dbtn('exp')}<button class="btn out" onclick="closeM()">Cerrar</button>`)}
function nomTotal(){return STAFF.reduce((a,s,i)=>{const d=$('#d'+i),b=$('#b'+i),x=$('#x'+i);return a+(s[2]*(d?+d.value||0:15)+(b?+b.value||0:0)-(x?+x.value||0:0))*s[1]},0)}
function polNom(){const e=ER(),k=quins()[0].k;if(e.nom.includes(k))return alert('Ya existe la póliza de esa quincena.');const T=r2(nomTotal());e.nom.push(k);pol(e,'Egreso (nómina)','Nómina '+quins()[0].t,[[6010,T,0],[1020,0,T]]);SE(e);alert('Póliza de nómina generada por '+mxn(T)+'. Revísala en Contabilidad.');rd();nom()}
const exRH=()=>{const e=ER();return `<div class="card"><h3>Expedientes del personal</h3>${tbl(['ID','Nombre','Puesto','Área','Salario/día','',''],e.emp.map((p,i)=>[p.id,esc(p.n),esc(p.pu),esc(p.ar),mxn(p.sal),bt('Expediente',`verEmp(${i})`,'out'),bt('Baja',`delEmp(${i})`,'out')]))}
 <div class="row"><input id="emN" placeholder="Nombre completo"><input id="emP" placeholder="Puesto">${sel('emA',['Administración','Producción','Curado','Laboratorio','Almacenes','Seguridad','Transporte'].map(x=>[x,x]))}<input id="emS" type="number" step="0.01" placeholder="Salario diario"><input id="emT" placeholder="Teléfono"></div>${bt('Dar de alta','addEmp()')}</div>
 <div class="card"><h3>Contabilización de nómina</h3><p>Total de la quincena capturada arriba: <b id="nomT2"></b></p>${bt('Generar póliza de nómina','polNom()')}</div>`};
AV[4]=()=>_AV[4]()+exRH();
const _adm=admin;let tka,tkv;
admin=function(i){clearInterval(tka);_adm(i);if(i==1){exCalc();tka=setInterval(()=>{const b=$('#trkBox');if(!b||S.role!=='admin')return clearInterval(tka);trkTick();b.innerHTML=trkLive(1)},1000)}if(i==3)invAlerts();if(i==4)$('#nomT2').textContent=mxn(nomTotal())};
const _lo=logout;logout=function(){clearInterval(tka);clearInterval(tkv);_lo()};

/* ---------- CHECKLIST DIARIO + DIAGRAMA DE AVANCE (todas las áreas) ---------- */
/* [hora inicio, duración (min), actividad] · jornada 08:00–15:00 */
const CHK={
mp:[['08:00',45,'Inventario de cemento, arena, gravilla y agua'],['08:45',75,'Recibir y registrar entregas de proveedores'],['10:00',60,'Surtir materia prima a producción'],['11:30',60,'Revisar nivel de la cisterna CI-01'],['13:00',90,'Cerrar existencias y reportar faltantes']],
p:[['08:00',30,'Revisión de tolvas, bandas y vibro-compactadora'],['08:30',150,'Primer bloque de producción (meta 1,800/día)'],['11:00',60,'Mezclado y dosificación'],['12:00',90,'Segundo bloque de producción'],['13:30',90,'Limpieza y reporte de producción']],
c:[['08:00',60,'Revisar humedad y estantes de curado'],['09:00',90,'Acomodar bloques recién fabricados'],['10:30',120,'Registrar días de curado por lote'],['12:30',60,'Separar lotes listos para laboratorio'],['13:30',90,'Reporte de estantes ocupados']],
lypd:[['08:00',60,'Preparar equipo de laboratorio'],['09:00',120,'Pruebas de resistencia (≥ 9 MPa)'],['11:00',90,'Registrar resultados por lote'],['12:30',60,'Revisar y separar producto defectuoso'],['13:30',90,'Emitir visto bueno de lotes']],
pt:[['08:00',60,'Contar tarimas en stock'],['09:00',120,'Recibir lotes liberados'],['11:00',120,'Preparar pedidos para envío'],['13:00',60,'Coordinar salida con transporte'],['14:00',60,'Cierre y reporte de tarimas']],
a:[['08:00',60,'Revisar existencias de EPP'],['09:00',60,'Inspección diaria del montacargas'],['10:00',120,'Entregar EPP al personal'],['12:00',60,'Registrar horas de uso del montacargas'],['13:00',120,'Reportar faltantes y mantenimiento']],
seg:[['08:00',30,'Ronda de apertura de la planta'],['08:30',150,'Control de entradas y salidas de camiones'],['11:00',120,'Registro de visitantes'],['13:00',60,'Ronda de verificación perimetral'],['14:00',60,'Cierre de bitácora']],
trans:[['08:00',30,'Revisión de camiones (aceite, llantas, frenos)'],['08:30',60,'Verificar carga y claves del cargamento'],['09:30',180,'Entregas de la mañana'],['12:30',120,'Entregas de la tarde'],['14:30',30,'Registro de tiempos y cierre']],
w:[['08:00',15,'Registro de asistencia y revisión de EPP'],['08:15',45,'Revisión del equipo y área asignada'],['09:00',180,'Apoyo en la línea de producción'],['12:00',120,'Acomodo de bloques en curado y tarimas'],['14:00',60,'Limpieza del área y reporte de fin de turno']]};
const tm=s=>{const a=s.split(':');return +a[0]*60+ +a[1]};
const chkVals=k=>{const c=(AS().chk||{})[k],v=c&&c.d===hoyK()?c.v:[],n=new Date(),now=n.getHours()*60+n.getMinutes();if(!n.getDay())return v;return CHK[k].map((t,i)=>!!v[i]||now>=Math.min(900,tm(t[0])+t[1]))};
function chkSt(k,v){const T=CHK[k],n=new Date(),now=n.getHours()*60+n.getMinutes();let tot=0,re=0,ex=0;T.forEach((t,i)=>{const s=tm(t[0]);tot+=t[1];if(v[i])re+=t[1];ex+=t[1]*Math.max(0,Math.min(1,(now-s)/t[1]))});return{re:Math.round(re/tot*100),ex:Math.round(ex/tot*100)}}
function chkInner(k){const v=chkVals(k),T=CHK[k],n=new Date(),now=n.getHours()*60+n.getMinutes(),s=chkSt(k,v),pos=m=>Math.max(0,Math.min(100,(m-480)/420*100));
 const rows=T.map((t,i)=>{const a=tm(t[0]),b=a+t[1],st=v[i]?['Hecha','g','g']:now>b?['Retrasada','r','r']:now>=a?['En curso','y','y']:['Pendiente','','p'];return {a,b,t,i,st}});
 return `<p><b>Avance real: ${s.re}%</b> · Esperado a esta hora: ${s.ex}% ${pillE(s.re>=s.ex?'En tiempo':'Atrasado',s.re>=s.ex?'g':'r')}</p>
 <div class="bar"><i style="width:${s.re}%"></i></div><small>Barra: avance real · Línea de tiempo: avance esperado ${s.ex}%</small>
 ${rows.map(r=>`<label class="chkr"><input type="checkbox" class="ck" ${v[r.i]?'checked':''} onchange="chkT('${k}',${r.i})"><span>${r.t[0]} · ${r.t[2]}</span>${pillE(r.st[0],r.st[1])}</label>`).join('')}
 <h3 style="margin-top:12px">Diagrama de tiempos (08:00 – 15:00)</h3><div class="gantt"><i class="gnow" style="left:${pos(now)}%"></i>${rows.map(r=>`<div class="gr"><span>${r.t[0]}</span><div class="gt"><i class="gb ${r.st[2]}" style="left:${pos(r.a)}%;width:${pos(r.b)-pos(r.a)}%"></i></div></div>`).join('')}</div><small>Verde: hecha · Amarillo: en su horario · Rojo: retrasada · Gris: pendiente · Línea azul: hora actual</small>`}
function chkRender(){const k=myKey(),b=$('#chkBox');if(!b)return;b.innerHTML=chkInner(k);const p=$('#pct');if(p){p.value=chkSt(k,chkVals(k)).re;$('#pctV').textContent=p.value}}
function chkT(k,i){const d=AS();d.chk=d.chk||{};let c=d.chk[k];if(!c||c.d!==hoyK())c=d.chk[k]={d:hoyK(),v:[]};c.v[i]=!c.v[i];saveAS(d);chkRender()}
const _area=areaView;
areaView=function(){_area();const k=S.area;if(!CHK[k])return;$('#arMain h1').insertAdjacentHTML('afterend',`<div class="card"><h3>Actividades del día ${edb('chk_'+k)}</h3><div id="chkBox"></div></div>`);chkRender();if(k==='trans'){clearInterval(tkv);tkv=setInterval(()=>{const el=$('#trkLive');if(!el||S.role!=='area')return clearInterval(tkv);const f=trkTick();el.innerHTML=trkLive();if(f)sfxAlert()},1000)}};

/* ---------- TRANSPORTE: ruta simulada y seguimiento de camiones ---------- */
const TSIM=6; /* segundos reales por cada minuto simulado del viaje */
const PLANTA=[-92.297,14.858],px=p=>[Math.round((p[0]+92.5)*1000),Math.round((14.98-p[1])*1000)];
const DEST=[
 {n:'Tapachula Centro',c:'Constructora Tapachula',km:9,min:25,w:[[-92.28,14.885],[-92.263,14.908]],tr:['Carretera a Puerto Madero','Entronque hacia el centro','Zona urbana','Llegada a obra']},
 {n:'Tuxtla Chico',c:'Distribuidora Sur',km:24,min:40,w:[[-92.25,14.89],[-92.21,14.92],[-92.18,14.94]],tr:['Salida de la planta','Tramo hacia el norte','Aproximación a Tuxtla Chico','Llegada a bodega']},
 {n:'Puerto Madero',c:'Materiales del Soconusco',km:20,min:30,w:[[-92.34,14.8],[-92.38,14.75],[-92.42,14.71]],tr:['Carretera a Puerto Madero','Tramo costero','Aproximación a Puerto Madero','Llegada al cliente']},
 {n:'Ciudad Hidalgo',c:'Ferretería La Unión',km:50,min:60,w:[[-92.27,14.8],[-92.2,14.73],[-92.15,14.68]],tr:['Salida de la planta','Tramo carretero','Aproximación a Ciudad Hidalgo','Llegada a ferretería']}];
const dPts=d=>[PLANTA,...d.w].map(px);
function along(P,f){let L=[],t=0;for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);L.push(l);t+=l}let m=f*t;for(let i=0;i<L.length;i++){if(m<=L[i]||i==L.length-1){const k=L[i]?Math.min(1,m/L[i]):1;return[P[i][0]+(P[i+1][0]-P[i][0])*k,P[i][1]+(P[i+1][1]-P[i][1])*k]}m-=L[i]}return P[P.length-1]}
const TK=()=>{let o=null;try{o=JSON.parse(localStorage.getItem('ab_trk'))}catch(x){}o=o||{t1:{n:'Camión 1 · Isuzu ELF 600',st:'idle',trip:null,hist:[]},t2:{n:'Camión 2 · Isuzu ELF 600',st:'idle',trip:null,hist:[]}};o.plan=o.plan||[];return o},STK=o=>localStorage.setItem('ab_trk',JSON.stringify(o));
const simMin=t=>(Date.now()-t.t0)/1000/TSIM;
function trkTick(){const T=TK();let fired=0;['t1','t2'].forEach(k=>{const c=T[k],t=c.trip;if(!t)return;const d=DEST[t.d],pr=Math.min(1,simMin(t)/d.min);[25,50,75,100].forEach((th,j)=>{if(pr*100>=th&&!t.ms.includes(th)){t.ms.push(th);fired=1;const rest=Math.round(d.km*(1-th/100)),x=th==100?`Llegó a ${d.n} (${d.c}) · entrega concluida`:`Va al ${th}% de la ruta · ${d.tr[j]} · faltan ${rest} km`;t.log.push({t:nowT(),m:Math.round(Math.min(simMin(t),d.min)),x});
  const a=AS();(a.notifs=a.notifs||[]).unshift({a:'trans',l:th==100?'g':'y',x:`${c.n} · ${t.clave} → ${d.c}: ${x}. Carga: ${t.bl} bloques / ${t.tar} tarimas (${fx(t.kg)} kg) · Lote ${t.lote}.`,t:nowT()});saveAS(a);
  if(th==100){if(t.plan){const pl=T.plan.find(x=>x.id==t.plan);if(pl)pl.est='Entregada'}sendMsg('cli',`Tu pedido ${t.ped} fue entregado en ${d.n}.`,'g',{nm:t.cl});sendMsg('pt',`${c.n} entregó ${t.bl} bloques del pedido ${t.ped}.`,'g');c.hist.unshift({...t,fin:nowT(),dur:d.min});c.hist=c.hist.slice(0,10);c.trip=null;c.st='idle'}}})});if(fired){STK(T);updBell()}return fired}
function trkStart(){const T=TK(),k=G('tkC'),c=T[k];if(c.trip)return alert('Ese camión ya está en ruta.');const d=+G('tkD'),ped=G('tkP'),tar=+G('tkT'),lote=G('tkL');if(!ped||!lote)return alert('Elige un pedido y un lote liberado.');
 const o=ORD.find(x=>x.id==ped),dd=new Date(),clave=`CG-${String(dd.getFullYear()).slice(2)}${pad(dd.getMonth()+1,2)}${pad(dd.getDate(),2)}-${k.toUpperCase()}-${pad(c.hist.length+1,2)}-${ped.slice(4)}`;
 const t={d,ped,cl:o.c,tar,bl:tar*100,kg:tar*1030,clave,lote,t0:Date.now(),ms:[],log:[{t:nowT(),m:0,x:'Salida de planta · Carretera a Puerto Madero km 6+500'}]};if(S.planId){const pl=T.plan.find(x=>x.id==S.planId);if(pl){pl.est='En ruta';t.plan=pl.id}S.planId=null}c.trip=t;c.st='run';STK(T);
 sendMsg('cli',`Tu pedido ${ped} salió de planta rumbo a ${DEST[d].n}.`,'g',{nm:o.c});sendMsg('seg',`Salida de ${c.n} · ${clave} · ${t.bl} bloques.`,'g');
 const a=AS();(a.notifs=a.notifs||[]).unshift({a:'trans',l:'g',x:`${c.n} salió a ${DEST[d].n} · ${clave} · ${t.bl} bloques / ${tar} tarimas (${fx(t.kg)} kg) · Lote ${lote}.`,t:nowT()});saveAS(a);updBell();areaView()}
function trkMap(T){const hoy=T.plan.filter(x=>x.d===hoyK()&&x.est==='Programada').map(x=>+x.dest);const ds=DEST.map((d,i)=>{const P=dPts(d),act=['t1','t2'].some(k=>T[k].trip&&T[k].trip.d==i),pl=hoy.includes(i);return `<polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${act?'#C84B59':pl?'#10213A':'#9aa3b2'}" stroke-width="${act?4:pl?3:2}" stroke-dasharray="${act||pl?'':'5 4'}" stroke-linejoin="round"/><circle cx="${P[P.length-1][0]}" cy="${P[P.length-1][1]}" r="6" fill="#10213A"/><text x="${P[P.length-1][0]+9}" y="${P[P.length-1][1]+4}" font-size="11" fill="#10213A">${d.n}</text>`}).join(''),pp=px(PLANTA);
 const tr=['t1','t2'].map((k,j)=>{const t=T[k].trip;if(!t)return '';const d=DEST[t.d],p=along(dPts(d),Math.min(1,simMin(t)/d.min));return `<g><circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#FFC107" stroke="#10213A" stroke-width="2"/><text x="${p[0]}" y="${p[1]+4}" font-size="11" font-weight="700" text-anchor="middle" fill="#10213A">C${j+1}</text></g>`}).join('');
 return `<svg viewBox="0 0 400 340" class="map"><rect width="400" height="340" fill="#e7eef3"/><path d="M0 250 L0 340 L170 340 Q110 300 60 250Z" fill="#bcd6ea"/><text x="10" y="325" font-size="10" fill="#5b7ea0">Océano Pacífico</text><path d="M0 120H400M0 220H400M120 0V340M280 0V340" stroke="#fff" stroke-width="6" opacity=".7"/>${ds}<rect x="${pp[0]-8}" y="${pp[1]-8}" width="16" height="16" fill="#C84B59" stroke="#fff" stroke-width="2"/><text x="${pp[0]+12}" y="${pp[1]-8}" font-size="11" font-weight="700" fill="#C84B59">ALPHA-BLOCK</text>${tr}<g font-size="10" fill="#10213A"><rect x="262" y="8" width="130" height="38" rx="6" fill="#fff" opacity=".85"/><line x1="270" y1="20" x2="290" y2="20" stroke="#C84B59" stroke-width="4"/><text x="296" y="23">En ruta</text><line x1="270" y1="36" x2="290" y2="36" stroke="#10213A" stroke-width="3"/><text x="296" y="39">Programada hoy</text></g></svg>`}
function trkLive(adm){const T=TK();trkTick();const T2=TK();
 const cards=['t1','t2'].map(k=>{const c=T2[k],t=c.trip;if(!t)return `<div class="card tkc"><b>${c.n}</b><br>${pillE('Disponible en planta','g')}</div>`;const d=DEST[t.d],m=Math.min(simMin(t),d.min),pr=Math.round(m/d.min*100);
  return `<div class="card tkc"><b>${c.n}</b> ${pillE('En ruta','y')}<br>Destino: <b>${d.n}</b> (${esc(d.c)})<div class="bar" style="margin:6px 0"><i style="width:${pr}%"></i></div>Ruta: <b>${pr}%</b> · ${Math.round(d.km*pr/100)} de ${d.km} km · faltan ~${Math.max(0,Math.round(d.min-m))} min<br>Tramo: ${d.tr[Math.min(3,Math.floor(pr/25))]}<br><small>Cargamento <b>${t.clave}</b> · Pedido ${t.ped} · ${t.bl} bloques / ${t.tar} tarimas · ${fx(t.kg)} kg · Lote ${t.lote}</small></div>`}).join('');
 const L=[];['t1','t2'].forEach((k,j)=>{const c=T2[k];[...(c.trip?[c.trip]:[]),...c.hist].forEach(t=>t.log.forEach(l=>L.push([c.n.split(' ·')[0],t.clave,l.t,l.m,l.x])))});
 return `${trkMap(T2)}<h3 style="margin-top:10px">Rutas para hoy</h3>${planTbl(T2,adm)}<div class="grid" style="margin-top:10px">${cards}</div><h3 style="margin-top:10px">Registro de tiempos</h3>${L.length?tbl(['Camión','Cargamento','Hora real','Min. de viaje','Evento'],L.reverse().slice(0,12).map(l=>[l[0],l[1],l[2],l[3],esc(l[4])])):'<small>Aún no hay viajes registrados.</small>'}
 <h3 style="margin-top:10px">${adm?'Notificaciones enviadas al conductor':'Notificaciones de administración'}</h3>${drvMsgs(adm)}`}
AREAS.trans={n:'Transporte',
 act:()=>{const lib=LOTS.filter(l=>l.off>=7&&l.mpa>=9),T=TK();return `<div class="grid"><div>${sel('tkC',[['t1',T.t1.n],['t2',T.t2.n]])}${sel('tkD',DEST.map((d,i)=>[i,d.n+' · '+d.c+' · '+d.km+' km']))}${sel('tkP',ORD.filter(o=>o.s<3).map(o=>[o.id,o.id+' · '+o.c+' · '+fx(o.q)+' bloques']))}</div><div>${sel('tkT',[[1,'1 tarima (100 bloques)'],[2,'2 tarimas (200 bloques)'],[3,'3 tarimas (300 bloques · ~3,090 kg)']],3)}${sel('tkL',lib.map(l=>[l.id,'Lote '+l.id+' · '+l.mpa+' MPa']))}<button class="btn alt" onclick="trkStart()">Iniciar ruta</button></div></div><small>Capacidad: 3 tarimas por viaje (1,030 kg c/u).</small><div id="trkLive" style="margin-top:10px">${trkLive()}</div>`},
 pre:['Salida de planta confirmada','Retraso por tráfico','Falla mecánica del camión','Entrega concluida sin novedades'],
 f:['Camión','Pedido entregado','Hora de llegada','Incidencias en ruta']};
AREAS.inv={n:'Inventarios'};
/* =====================================================================
   COORDINACIÓN, NOTIFICACIONES, ALARMA, LOGÍSTICA Y CATÁLOGOS EDITABLES
   ===================================================================== */
const CO=[['nombre','Razón social','ALPHA-BLOCK S.A. de C.V.'],['rfc','RFC','ABL260105AB1'],['reg','Régimen fiscal','601 · General de Ley Personas Morales'],['dir','Domicilio','Carretera a Puerto Madero km 6+500, Col. Llano de la Lima, Tapachula, Chiapas, C.P. 30798'],['tel','Teléfono','962 000 0000'],['mail','Correo','contacto@alpha-block.com'],['web','Sitio web','www.Alpha-block.com.mx'],['rep','Representante legal','Dirección General'],['rh','Responsable de Recursos Humanos','Jefatura de Recursos Humanos'],['cont','Contador responsable','Contaduría General'],['precio','Precio unitario del bloque (MXN)','24.5'],['meta','Meta de producción diaria (bloques)','1800']];
const co=k=>(CO.find(c=>c[0]==k)||[])[2]||'';
function applyCO(){const p=parseFloat(co('precio'));if(p>0)PRICE=p}
const EQ=[['Tolvas de dosificación','Operando','Recepción y dosificación de agregados','Recepción'],['Banda 1 (13 m)','Activa','Flujo continuo de agregados hacia la mezcladora','Recepción'],['Banda 2 (7 m)','Carga alta','Alimentación a la vibro-compactadora','Recepción'],['Vibro-compactadora QT4-16','Paro','Ciclo de 7.15 min · 5 bloques por ciclo','Moldeo']];
const EQST={'Operando':'g','Activa':'g','Carga alta':'y','Mantenimiento':'y','Paro':'r','Fuera de servicio':'r'};
const eqP=e=>`<p>${esc(e[0])}: ${pillE(e[1],EQST[e[1]]||'')}${e[2]?`<br><small>${esc(e[2])}</small>`:''}</p>`;
const OPX=[['Servicios (agua, luz, internet)',35000],['Reposición de EPP y herramientas',4200],['Combustible de reparto',12800]];
const ZONAS=[['Área de maniobra'],['Muelle de carga y descarga'],['Almacén de cemento'],['Almacén de arena y gravilla'],['Cisterna CI-01'],['Producción (tolvas, bandas y QT4-16)'],['Área de curado y secado'],['Laboratorio de calidad'],['Material no conforme'],['Almacén de producto terminado'],['Almacén de EPP y montacargas'],['Oficinas administrativas'],['Caseta de vigilancia y acceso'],['Estacionamiento']];
const TELS=[['Emergencias','911','Número único de emergencias'],['Denuncia anónima','089','Reporte anónimo de delitos'],['Policía Judicial','(962) 628-2803',''],['Secretaría de Seguridad','(962) 625-0332 / (962) 626-8955',''],['Policía de Tránsito','(962) 628-7347',''],['Cruz Roja Mexicana','(962) 626-1949 / (962) 625-3506','Servicio de ambulancias, primeros auxilios y traslado hospitalario'],['Bomberos','(962) 625-2065','Atención en incendios, rescates y emergencias relacionadas con fuego o materiales peligrosos'],['Protección Civil','(962) 626-1085 / (962) 626-3957','Información y apoyo ante desastres naturales o situaciones de emergencia comunitaria'],['Urgencias médicas','(962) 625-1304','Atención médica urgente para enfermedades o accidentes']];
const REL={mp:['p','a','pt'],p:['mp','c','lypd','a','w'],c:['p','lypd','pt'],lypd:['p','c','pt'],pt:['c','lypd','trans','a'],a:['mp','p','pt','trans','seg','w'],seg:['mp','p','c','lypd','pt','a','trans','w'],trans:['pt','a','seg'],w:['p','a','seg']};
const IFZ=['mp','p','c','lypd','pt','a','seg','trans','w','cli'];
AREAS.mp.ed='mp';AREAS.p.ed='eq';AREAS.a.ed='epp';AREAS.trans.ed='dest';

/* ---------- Notificaciones entre interfaces ---------- */
const myKey=()=>S.role==='area'?S.area:S.role==='worker'?'w':S.role==='client'?'cli':'adm';
const NMK=k=>k==='todos'?'Todas las interfaces':(AREAS[k]||{n:k}).n;
function refresh(){if(S.role==='admin')admin(S.mod);else if(S.role==='area')areaView();else if(S.role==='worker')worker(S.wtab||'estado');else if(S.role==='client')client(S.tab||'inicio')}
function sendMsg(a,x,l='g',ex={}){const d=AS();(d.msgs=d.msgs||[]).unshift({id:'m'+Date.now()+Math.random().toString(36).slice(2,6),de:myKey(),a,l,x,t:nowT(),leido:[],...ex});d.msgs=d.msgs.slice(0,250);saveAS(d);updBell()}
function notifyAdm(a,l,x){const d=AS();(d.notifs=d.notifs||[]).unshift({a,l,x,t:nowT()});saveAS(d)}
function myMsgs(){const k=myKey(),nm=prof().name;return (AS().msgs||[]).filter(m=>m.de!==k&&(m.a===k||(m.a==='todos'&&k!=='cli'))&&(!m.nm||m.nm===nm))}
function readMsg(id){const d=AS(),m=(d.msgs||[]).find(x=>x.id==id),k=myKey();if(m&&!m.leido.includes(k)){m.leido.push(k);saveAS(d)}updBell()}
function ackMsg(id){readMsg(id);const d=AS(),m=(d.msgs||[]).find(x=>x.id==id),k=myKey();if(!m)return;m.ack=m.ack||[];if(!m.ack.includes(k)){m.ack.push(k);saveAS(d);notifyAdm(k,'g',`Enterado: ${m.x}`)}refresh()}
function myBellHTML(){const k=myKey(),L=myMsgs().slice(0,20);return L.length?L.map(m=>`<div class="al ${m.l}" style="${m.leido.includes(k)?'opacity:.6':''}" onclick="readMsg('${m.id}');$('#alerts').classList.add('hide');refresh()"><b>${NMK(m.de)} · ${LVL[m.l]}</b><br><small>${esc(m.x)} · ${m.t}</small></div>`).join(''):'<small>No hay notificaciones nuevas.</small>'}
function msgList(){const k=myKey(),L=myMsgs().slice(0,15);return L.length?L.map(m=>`<div class="al ${m.l}" style="${m.leido.includes(k)?'opacity:.7':''}"><b>${NMK(m.de)}</b> ${pillE(LVL[m.l],m.l)}<br>${esc(m.x)}<br><small>${m.t}</small><div style="margin-top:6px">${(m.ack||[]).includes(k)?pillE('Enterado','g'):bt('Enterado',`ackMsg('${m.id}')`,'out')}</div></div>`).join(''):'<small>Sin notificaciones.</small>'}
function cliMsg(){const x=$('#ccX').value.trim(),m=$('#ccM');if(!x){m.style.color='';m.textContent='Escribe tu mensaje.';return}notifyAdm('cli','g',`${prof().name||'Cliente'}: ${x}`);$('#ccX').value='';m.style.color='#28A745';m.textContent='Mensaje enviado. Te responderemos por este medio.'}

/* ---------- Alarma (Seguridad y Administración) ---------- */
let alA=null,alCtx=null,alOsc=null,alInt=null;
function alarmBanner(){const al=AS().alarm;return al&&al.act?`<div class="al r alb"><b>ALARMA ACTIVA · ${esc(al.zona)}</b> ${pillE(al.mot,'r')}<br><small>${esc(al.x||'')} ${al.t}</small><div class="row" style="margin-top:8px">${bt('Ver aviso','alarmShow(AS().alarm)')} ${bt('Desactivar alarma','alarmOff()','out')}</div></div>`:''}
function alarmCheck(){if(!(S.role==='admin'||(S.role==='area'&&S.area==='seg')))return;const al=AS().alarm;if(al&&al.act){if(sessionStorage.getItem('ab_al')!==al.id){alarmShow(al);if(S.role==='admin')admin(S.mod)}}else if(!$('#alarmBox').classList.contains('hide'))alarmHide()}
function alarmShow(al){if(!al)return;sessionStorage.setItem('ab_al',al.id);const b=$('#alarmBox');
 b.innerHTML=`<div class="alw"><div class="alw-h">ALARMA ACTIVADA</div><p><b>Área:</b> ${esc(al.zona)}</p><p><b>Motivo:</b> ${esc(al.mot)}${al.x?' · '+esc(al.x):''}</p><p><small>${al.t} · ${NMK(al.by)}</small></p><div class="alw-w">⚠ Advertencia: sonido de alarma real. ¿Deseas reproducirlo?</div><div class="row"><button class="btn alt" onclick="alarmPlay()">Reproducir sonido</button><button class="btn out" onclick="alarmStop()">Detener sonido</button></div><div class="row"><button class="btn" onclick="alarmOff()">Desactivar alarma</button><button class="btn out" onclick="alarmHide()">Cerrar aviso</button></div></div>`;b.classList.remove('hide')}
function alarmHide(){$('#alarmBox').classList.add('hide');alarmStop()}
function alarmPlay(){alarmStop();bgm.pause();const a=new Audio('assets/sonidos/alarma.mp3');a.loop=true;a.onerror=alarmSynth;alA=a;a.play().catch(alarmSynth)}
function alarmSynth(){if(alOsc)return;if(alA){alA.pause();alA=null}try{alCtx=new(window.AudioContext||window.webkitAudioContext)();alOsc=alCtx.createOscillator();const g=alCtx.createGain();alOsc.type='sawtooth';g.gain.value=.22;alOsc.connect(g);g.connect(alCtx.destination);alOsc.frequency.value=650;alOsc.start();let up=0;alInt=setInterval(()=>{up=!up;alOsc&&alOsc.frequency.setTargetAtTime(up?1250:650,alCtx.currentTime,.12)},600)}catch(x){}}
function alarmStop(){if(alA){alA.pause();alA=null}clearInterval(alInt);if(alOsc){try{alOsc.stop()}catch(x){}alOsc=null}if(alCtx){alCtx.close().catch(()=>{});alCtx=null}}
function alarmOff(){const d=AS(),al=d.alarm;if(al&&al.act){al.act=false;al.fin=nowT();const h=(d.alh||[]).find(x=>x.id==al.id);if(h){h.act=false;h.fin=al.fin}(d.notifs=d.notifs||[]).unshift({a:myKey(),l:'g',x:`Alarma desactivada · ${al.mot} en ${al.zona}`,t:al.fin});(d.msgs=d.msgs||[]).unshift({id:'m'+Date.now(),de:myKey(),a:'todos',l:'g',x:`Alarma desactivada: ${al.mot} en ${al.zona}. Se reanudan actividades.`,t:al.fin,leido:[]});saveAS(d)}alarmHide();updBell();refresh()}

/* ---------- Logística (administración ↔ transporte) ---------- */
const LGPRE=['Comunícate con administración','Cambio de ruta: confirma con administración antes de salir','El cliente solicita confirmar hora de llegada','Regresa a planta al concluir la entrega','Precaución: tráfico intenso en la ruta','Precaución: lluvia en la zona, reduce la velocidad','Carga adicional pendiente en planta','Verifica la documentación del cargamento'];
const tkN=k=>k==='ambos'||!k?'Ambos camiones':(TK()[k]||{n:k}).n.split(' ·')[0];
function logHTML(){const T=TK();DOCS.ruta=rutaDoc;
 return `<div class="card"><h3>Logística · comunicación con transporte ${edb('dest')}</h3>
 <div class="grid"><div><h4>Programar ruta para hoy</h4>${sel('lgC',[['t1',T.t1.n],['t2',T.t2.n]])}${sel('lgD',DEST.map((d,i)=>[i,d.n+' · '+d.c+' · '+d.km+' km']))}${sel('lgP',ORD.filter(o=>o.s<3).map(o=>[o.id,o.id+' · '+o.c+' · '+fx(o.q)+' bloques']))}<div class="row"><input id="lgH" type="time" value="09:00">${sel('lgT',[[1,'1 tarima'],[2,'2 tarimas'],[3,'3 tarimas']],3)}</div><button class="btn" onclick="lgAdd()">Programar ruta</button></div>
 <div><h4>Notificar al conductor</h4>${sel('lgK',[['ambos','Ambos camiones'],['t1',T.t1.n],['t2',T.t2.n]])}${sel('lgL',[['g','Informativa'],['y','Precaución'],['r','Importante']])}<select id="lgPre"><option value="">Escribir mensaje propio…</option>${LGPRE.map(x=>`<option>${x}</option>`).join('')}</select><input id="lgX" placeholder="Mensaje para el conductor"><button class="btn alt" onclick="lgMsg()">Enviar notificación</button><p id="lgM" class="errt"></p></div></div>
 <label style="display:block;margin-top:6px;font-weight:600">Hoja de ruta del día</label>${dbtn('ruta')}
 <div id="trkBox" style="margin-top:10px">${trkLive(1)}</div></div>`}
function planTbl(T,adm){const P=T.plan.filter(p=>p.d===hoyK()).sort((a,b)=>a.h<b.h?-1:1);if(!P.length)return '<small>No hay rutas programadas para hoy.</small>';
 return tbl(['Hora','Camión','Destino','Pedido','Carga','Estado',''],P.map(p=>{const D=DEST[p.dest]||{n:'—',c:''};return [p.h,tkN(p.k),esc(D.n+' · '+D.c),p.ped,p.tar+' tarimas',pillE(p.est,p.est=='Entregada'?'g':p.est=='En ruta'?'y':'n'),p.est!=='Programada'?'':adm?bt('Quitar',`lgDel('${p.id}')`,'out'):T[p.k].trip?'<small>Camión en ruta</small>':bt('Iniciar ruta',`trkStartPlan('${p.id}')`)]}))}
function drvMsgs(adm){const L=(AS().msgs||[]).filter(m=>m.a==='trans'&&(!adm||m.de==='adm')).slice(0,8);if(!L.length)return '<small>Sin notificaciones.</small>';
 if(adm)return tbl(['Hora','Para','Mensaje','Estado'],L.map(m=>[m.t,tkN(m.tk),esc(m.x),(m.ack||[]).length?pillE('Enterado','g'):m.leido.length?pillE('Leído','n'):pillE('Sin leer','y')]));
 return L.map(m=>`<div class="al ${m.l}"><b>${NMK(m.de)} → ${tkN(m.tk)}</b> ${pillE(LVL[m.l],m.l)}<br>${esc(m.x)}<br><small>${m.t}</small><div style="margin-top:6px">${(m.ack||[]).includes('trans')?pillE('Enterado','g'):bt('Enterado',`ackMsg('${m.id}')`,'out')}</div></div>`).join('')}
function lgAdd(){const T=TK(),k=G('lgC'),dest=+G('lgD'),ped=G('lgP'),h=G('lgH')||'09:00',tar=+G('lgT');if(!ped)return alert('No hay pedidos pendientes para programar.');
 T.plan.push({id:'R'+Date.now(),d:hoyK(),h,k,dest,ped,tar,est:'Programada'});T.plan=T.plan.filter(p=>p.d===hoyK()||p.est!=='Programada').slice(-60);STK(T);
 sendMsg('trans',`Ruta programada ${h}: ${tkN(k)} → ${DEST[dest].n} (${DEST[dest].c}) · pedido ${ped} · ${tar} tarimas.`,'g',{tk:k});rd()}
function lgDel(id){const T=TK();T.plan=T.plan.filter(p=>p.id!==id);STK(T);rd()}
function lgMsg(){const x=G('lgPre')||G('lgX').trim(),m=$('#lgM');if(!x){m.style.color='';m.textContent='Elige un mensaje o escríbelo.';return}sendMsg('trans',x,G('lgL'),{tk:G('lgK')});$('#lgX').value='';$('#lgPre').value='';m.style.color='#28A745';m.textContent='Notificación enviada al conductor.';const b=$('#trkBox');if(b)b.innerHTML=trkLive(1)}
function trkStartPlan(id){const T=TK(),p=T.plan.find(x=>x.id==id);if(!p)return;if(T[p.k].trip)return alert('Ese camión ya está en ruta.');
 if(!$('#tkP')||!$('#tkP').querySelector(`option[value="${p.ped}"]`))return alert('El pedido '+p.ped+' ya no está pendiente.');if(!$('#tkL')||!$('#tkL').value)return alert('No hay lotes liberados para cargar.');
 $('#tkC').value=p.k;$('#tkD').value=p.dest;$('#tkP').value=p.ped;$('#tkT').value=p.tar;S.planId=id;trkStart()}
function rutaDoc(){const T=TK(),P=T.plan.filter(p=>p.d===hoyK()).sort((a,b)=>a.h<b.h?-1:1),L=[];['t1','t2'].forEach(k=>{const c=T[k];[...(c.trip?[c.trip]:[]),...c.hist].forEach(t=>t.log.forEach(l=>L.push([tkN(k),t.clave,l.t,String(l.m),l.x])))});
 return {title:'HOJA DE RUTA Y CONTROL DE VIAJES',sub:'Programación y seguimiento de entregas del día',folio:'HR-'+ymd(),file:'Hoja-de-ruta-'+ymd(),meta:[['Unidades','2 camiones Isuzu ELF 600'],['Capacidad por viaje','3 tarimas · 3,090 kg'],['Origen',co('dir')],['Rutas programadas',String(P.length)]],
  blocks:[{h:'Rutas programadas para hoy',table:{head:['Hora','Camión','Destino','Cliente','Pedido','Carga','Estado'],rows:P.map(p=>{const D=DEST[p.dest]||{};return [p.h,tkN(p.k),D.n||'—',D.c||'—',p.ped,p.tar+' tarimas',p.est]})}},
   {h:'Unidades en ruta',table:{head:['Camión','Cargamento','Destino','Pedido','Carga','Lote'],rows:['t1','t2'].filter(k=>T[k].trip).map(k=>{const t=T[k].trip;return [tkN(k),t.clave,DEST[t.d].n,t.ped,t.bl+' bloques / '+t.tar+' tarimas',t.lote]})}},
   {h:'Registro de tiempos',table:{head:['Camión','Cargamento','Hora','Min.','Evento'],rows:L.reverse().slice(0,30)}}],
  signs:['Logística / despacho','Conductor','Seguridad (salida de planta)']}}

/* ---------- Documentos laborales y reportes ---------- */
function wEmp(){return ER().emp.find(x=>x.n==='Trabajador 1')||{id:'E-07',n:'Trabajador 1',pu:'Operario de planta',ar:'Producción',sal:315.04,f:'2026-01-05',tel:'962 000 0000',imss:'Pendiente de captura'}}
function wDoc(i){const x=WDOC[i],w=wEmp(),t=x[0].toLowerCase(),fi=fLarga(new Date(w.f+'T12:00')),base={title:x[0].toUpperCase(),folio:'RH-'+pad(i+1,2)+'-'+ymd(),file:x[0].replace(/\s+/g,'-')+'-'+w.id};
 if(t.includes('contrato'))return {...base,sub:'Por tiempo indeterminado',meta:[['Trabajador',w.n],['No. de empleado',w.id],['Puesto',w.pu],['Fecha de inicio',fi]],
  blocks:[{p:[`CONTRATO INDIVIDUAL DE TRABAJO POR TIEMPO INDETERMINADO que celebran, por una parte, ${co('nombre')}, representada en este acto por ${co('rep')}, a quien en lo sucesivo se denominará “EL PATRÓN”, y por la otra ${w.n}, a quien en lo sucesivo se denominará “EL TRABAJADOR”, al tenor de las siguientes declaraciones y cláusulas.`]},
   {h:'Declaraciones',list:[`EL PATRÓN declara ser una empresa dedicada a la fabricación y comercialización de bloques huecos de concreto, con domicilio en ${co('dir')}.`,'EL TRABAJADOR declara contar con la capacidad, conocimientos y aptitudes necesarios para desempeñar el puesto que se le encomienda.']},
   {h:'Cláusulas',list:[`PRIMERA. EL TRABAJADOR prestará sus servicios como ${w.pu} en el área de ${w.ar}, realizando las actividades inherentes a dicho puesto.`,`SEGUNDA. El lugar de trabajo será la planta ubicada en ${co('dir')}.`,'TERCERA. La jornada de trabajo será de lunes a sábado de 08:00 a 15:00 horas; el domingo será el día de descanso semanal.',`CUARTA. EL TRABAJADOR percibirá un salario diario de ${mxn(w.sal)} ${numLetras(w.sal)}, pagadero los días 15 y último de cada mes.`,'QUINTA. EL TRABAJADOR gozará de las prestaciones que establece la Ley Federal del Trabajo: aguinaldo, vacaciones, prima vacacional y seguridad social.','SEXTA. EL TRABAJADOR se obliga a usar el equipo de protección personal asignado y a cumplir el Reglamento Interior de Trabajo y la Política de Seguridad de la empresa.',`SÉPTIMA. El presente contrato es por tiempo indeterminado y surte efectos a partir del ${fi}.`,'OCTAVA. Para lo no previsto en el presente contrato, las partes se sujetan a lo dispuesto por la Ley Federal del Trabajo.']},
   {p:[`Leído que fue el presente contrato y enteradas las partes de su contenido y alcance legal, lo firman por duplicado en Tapachula, Chiapas, a ${fLarga()}.`]}],signs:['EL PATRÓN · '+co('rep'),'EL TRABAJADOR · '+w.n]};
 if(t.includes('reglamento'))return {...base,sub:'Reglamento Interior de Trabajo',meta:[['Aplica a','Todo el personal de planta y oficinas'],['Vigencia','A partir de su publicación']],
  blocks:[{h:'Disposiciones',list:['Artículo 1. El presente reglamento es de observancia obligatoria para todo el personal de '+co('nombre')+'.','Artículo 2. La jornada es de lunes a sábado de 08:00 a 15:00 horas. El registro de asistencia se realiza al ingresar a la planta.','Artículo 3. Se considera retardo el ingreso posterior a las 08:10 horas; tres retardos en un periodo de 30 días equivalen a una falta.','Artículo 4. Toda falta o permiso debe notificarse a Recursos Humanos indicando el motivo, de preferencia con anticipación.','Artículo 5. Es obligatorio el uso del equipo de protección personal en todas las áreas de la planta.','Artículo 6. Queda prohibido operar maquinaria o el montacargas sin autorización y capacitación previa.','Artículo 7. Cada trabajador debe mantener limpia y ordenada su área de trabajo conforme a la metodología 5S.','Artículo 8. Toda incidencia, falla de equipo o accidente debe reportarse de inmediato al jefe de área.','Artículo 9. Queda prohibido presentarse bajo el influjo de alcohol o sustancias, así como introducirlas a la planta.','Artículo 10. El incumplimiento de este reglamento se sancionará conforme a la Ley Federal del Trabajo.']}],signs:[co('rh'),'Enterado · '+w.n]};
 if(t.includes('constancia'))return {...base,sub:'A quien corresponda',meta:[['Trabajador',w.n],['No. de empleado',w.id]],
  blocks:[{p:['Por medio de la presente se hace constar que '+w.n+' labora en '+co('nombre')+' desde el '+fi+', desempeñando el puesto de '+w.pu+' en el área de '+w.ar+', con un salario diario de '+mxn(w.sal)+' y una jornada de lunes a sábado de 08:00 a 15:00 horas.','Durante su permanencia ha mostrado responsabilidad y cumplimiento de las normas internas de la empresa.','Se extiende la presente a petición del interesado para los fines legales que a él convengan, en Tapachula, Chiapas, a '+fLarga()+'.']}],signs:['Atentamente · '+co('rh')]};
 if(t.includes('seguridad')||t.includes('epp'))return {...base,sub:'Política de seguridad e higiene y uso de equipo de protección personal',meta:[['Aplica a','Todo el personal y visitantes'],['Referencia','NOM-017-STPS-2008 (EPP)']],
  blocks:[{h:'Objetivo',p:['Prevenir accidentes y enfermedades de trabajo mediante el uso correcto del equipo de protección personal y el cumplimiento de las medidas de seguridad en cada área de la planta.']},
   {h:'Equipo de protección obligatorio por área',table:{head:['Área','Equipo de protección personal'],rows:[['Materia prima','Casco, guantes, botas de seguridad y mascarilla'],['Producción','Casco, lentes, guantes, botas, tapones auditivos y mascarilla'],['Curado y producto terminado','Casco, guantes y botas de seguridad'],['Laboratorio','Lentes, guantes, bata y botas de seguridad'],['Almacenes y montacargas','Casco, chaleco reflejante, guantes y botas'],['Transporte','Chaleco reflejante, guantes y botas de seguridad']]}},
   {h:'Reglas generales',list:['Revisar el estado del EPP al inicio de cada turno y solicitar su reposición cuando esté dañado.','Respetar la señalización, los pasillos peatonales y las zonas de maniobra del montacargas.','No retirar guardas ni dispositivos de seguridad de la maquinaria.','Conocer las rutas de evacuación, los puntos de reunión y los números de emergencia.','Reportar de inmediato cualquier condición o acto inseguro.']}],signs:[co('rh'),'Enterado · '+w.n]};
 return {...base,meta:[['Trabajador',w.n],['Puesto',w.pu]],blocks:[{p:[x[1]]}],signs:[co('rh'),w.n]}}
function areaDoc(k){const A=AREAS[k],v=chkVals(k),s=CHK[k]?chkSt(k,v):{re:0,ex:0},d=AS(),R=(d.reps||[]).filter(r=>r.a===k).slice(0,10),N=((d.notes||{})[k]||[]).slice(0,10),now=new Date().getHours()*60+new Date().getMinutes();
 return {title:'REPORTE DIARIO DE ACTIVIDADES',sub:A.n,folio:'RD-'+k.toUpperCase()+'-'+ymd(),file:'Reporte-'+A.n.split(' ')[0]+'-'+ymd(),meta:[['Área',A.n],['Jornada','08:00 – 15:00'],['Avance real',s.re+'%'],['Avance esperado',s.ex+'%']],
  blocks:[{h:'Actividades del día',table:{head:['Hora','Duración','Actividad','Estado'],rows:(CHK[k]||[]).map((t,i)=>[t[0],t[1]+' min',t[2],v[i]?'Hecha':now>tm(t[0])+t[1]?'Retrasada':now>=tm(t[0])?'En curso':'Pendiente'])}},
   {h:'Reportes enviados',table:{head:['Fecha y hora','Avance','Datos reportados'],rows:R.map(r=>[r.t,r.p+'%',r.x||'Sin datos adicionales'])}},
   ...(N.length?[{h:'Notas',list:N.map(n=>n.t+' · '+n.x)}]:[])],signs:['Responsable de '+A.n,'Vo. Bo. Administración']}}

/* ---------- MÓDULO 7: Coordinación general ---------- */
const CATS=[['co','Datos de la empresa'],['eq','Equipos de producción'],['alerts','Incidencias de producción'],['mp','Insumos de materia prima'],['opx','Cuentas de gastos'],['staff','Plantilla y salarios'],['emp','Lista de asistencia'],['epp','Equipo de protección personal'],['dest','Destinos de logística'],['zonas','Áreas de la planta'],['tels','Teléfonos de emergencia'],['wav','Avisos de Recursos Humanos'],['wdoc','Documentos laborales']];
const ifRow=k=>{const d=AS(),s=CHK[k]?chkSt(k,chkVals(k)):null,lr=(d.reps||[]).find(r=>r.a==k),ln=(d.notifs||[]).find(n=>n.a==k),pend=(d.msgs||[]).filter(m=>(m.a==k||(m.a=='todos'&&k!='cli'))&&m.de!==k&&!m.leido.includes(k)).length;return {s,lr,ln,pend}};
AV[6]=()=>{const d=AS(),M=(d.msgs||[]).filter(m=>m.de==='adm').slice(0,12),zon=d.zon||{},bad=ZONAS.filter(z=>zon[z[0]]&&zon[z[0]].st!=='Normal');DOCS.coord=coordDoc;
 return `<h1 class="t">Coordinación general</h1>${alarmBanner()}
 <div class="card"><h3>Estado de las interfaces</h3>${tbl(['Interfaz','Checklist (real / esperado)','Último reporte','Última notificación','Pendientes',''],IFZ.map(k=>{const r=ifRow(k);return [NMK(k),r.s?`${r.s.re}% / ${r.s.ex}% ${pillE(r.s.re>=r.s.ex?'En tiempo':'Atrasado',r.s.re>=r.s.ex?'g':'r')}`:'—',r.lr?`${r.lr.p}%<br><small>${r.lr.t}</small>`:'—',r.ln?`${esc(r.ln.x.length>70?r.ln.x.slice(0,70)+'…':r.ln.x)}<br><small>${r.ln.t}</small>`:'—',r.pend?pillE(r.pend+' sin leer','y'):pillE('Al día','g'),bt('Notificar',`coTo('${k}')`,'out')]}))}${dbtn('coord')}</div>
 <div class="card" id="coBox"><h3>Enviar notificación</h3><label>Destino</label><select id="coD"><option value="todos">Todas las interfaces</option>${IFZ.map(k=>`<option value="${k}">${NMK(k)}</option>`).join('')}</select><label>Nivel</label>${sel('coL',[['g','Informativa'],['y','Precaución'],['r','Importante']])}<input id="coX" placeholder="Instrucción o aviso"><button class="btn alt" onclick="coSend()">Enviar</button><p id="coM" class="errt"></p></div>
 <div class="card"><h3>Notificaciones enviadas por administración</h3>${M.length?tbl(['Hora','Para','Mensaje','Leído por'],M.map(m=>[m.t,m.a==='trans'&&m.tk?NMK('trans')+' · '+tkN(m.tk):NMK(m.a),esc(m.x),m.leido.length?m.leido.map(NMK).join(', ')+((m.ack||[]).length?' '+pillE('Enterado','g'):''):pillE('Sin leer','y')])):'<small>Aún no se han enviado notificaciones.</small>'}</div>
 <div class="card"><h3>Estado de las áreas de la planta</h3>${bad.length?bad.map(z=>{const s=zon[z[0]];return `<div class="al ${ZSC[s.st]}"><b>${esc(z[0])}</b> ${pillE(s.st,ZSC[s.st])}<br><small>${esc(s.x||'')} ${s.t}</small></div>`}).join(''):'<small>Todas las áreas reportan operación normal o aún no hay reportes de Seguridad.</small>'}</div>
 <div class="card"><h3>Catálogos editables</h3><div class="cats">${CATS.map(c=>`<button class="btn sm out" onclick="editT('${c[0]}')">${c[1]}</button>`).join('')}</div>
  <div class="row" style="margin-top:10px">${sel('coChk',Object.keys(CHK).map(k=>[k,NMK(k)]))}<button class="btn sm" onclick="editT('chk_'+G('coChk'))">Editar actividades diarias</button><button class="btn sm out" onclick="editT('pre_'+G('coChk'))">Editar notas predeterminadas</button></div></div>`};
function coTo(k){$('#coD').value=k;$('#coBox').scrollIntoView({behavior:'smooth'});$('#coX').focus()}
function coSend(){const x=G('coX').trim(),m=$('#coM');if(!x){m.style.color='';m.textContent='Escribe la notificación.';return}const a=G('coD');sendMsg(a,x,G('coL'),a==='trans'?{tk:'ambos'}:{});rd();const mm=$('#coM');mm.style.color='#28A745';mm.textContent='Notificación enviada a '+NMK(a)+'.'}
function coordDoc(){const zon=AS().zon||{};return {title:'REPORTE DE COORDINACIÓN GENERAL',sub:'Estado de las interfaces y áreas de la planta',folio:'CG-'+ymd(),file:'Coordinacion-'+ymd(),meta:[['Jornada','08:00 – 15:00'],['Interfaces coordinadas',String(IFZ.length)]],
 blocks:[{h:'Avance por interfaz',table:{head:['Interfaz','Avance real','Avance esperado','Último reporte','Notificaciones pendientes'],rows:IFZ.map(k=>{const r=ifRow(k);return [NMK(k),r.s?r.s.re+'%':'—',r.s?r.s.ex+'%':'—',r.lr?r.lr.p+'% · '+r.lr.t:'—',String(r.pend)]})}},
  {h:'Estado de las áreas',table:{head:['Área','Estado','Observación','Último reporte'],rows:ZONAS.map(z=>{const s=zon[z[0]]||{};return [z[0],s.st||'Sin reporte',s.x||'',s.t||'']})}}],signs:['Coordinación general',co('rep')]}}

/* ---------- Editor de catálogos (información por defecto editable) ---------- */
const clone=o=>JSON.parse(JSON.stringify(o)),repl=(a,r)=>a.splice(0,a.length,...r);
const CFG=(()=>{try{return JSON.parse(localStorage.getItem('ab_cfg'))||{}}catch(x){return {}}})(),saveCFG=()=>localStorage.setItem('ab_cfg',JSON.stringify(CFG));
const edb=k=>`<button class="btn sm out edb" onclick="editT('${k}')">Editar</button>`;
const LV3=[['g','Normal'],['y','Precaución'],['r','Urgente']];
const EDT={
 co:{t:'Datos de la empresa',fixed:1,cols:[{l:'Dato',ro:1},{l:'Valor'}],get:()=>CO.map(c=>[c[1],c[2]]),set:r=>{r.forEach((x,i)=>{if(CO[i])CO[i][2]=String(x[1])});applyCO()}},
 eq:{t:'Equipos de producción',cols:[{l:'Equipo'},{l:'Estado',o:Object.keys(EQST)},{l:'Detalle'},{l:'Zona',o:['Recepción','Moldeo']}],get:()=>clone(EQ),set:r=>repl(EQ,r)},
 alerts:{t:'Incidencias de producción',cols:[{l:'Nivel',o:LV3},{l:'Incidencia'},{l:'Descripción'}],get:()=>ALERTS.map(a=>[a.l,a.t,a.d]),set:r=>repl(ALERTS,r.map(x=>({l:x[0],t:x[1],d:x[2],m:1})))},
 mp:{t:'Insumos de materia prima',cols:[{l:'Código'},{l:'Insumo'},{l:'Unidad'},{l:'Existencia',n:1},{l:'Utilizado',n:1}],get:()=>MP.map(m=>[m[0],m[1],m[2],m[3],m[4]]),
  set:(r,load)=>{const e=ER();repl(MP,r.map(x=>[x[0],x[1],x[2],+x[3]||0,+x[4]||0]));if(load)MP.forEach(m=>{m[3]+=e.mpAdd[m[0]]||0;m[4]+=e.mpUse[m[0]]||0})},
  base:r=>{const e=ER();return r.map(m=>[m[0],m[1],m[2],(+m[3]||0)-(e.mpAdd[m[0]]||0),(+m[4]||0)-(e.mpUse[m[0]]||0)])}},
 opx:{t:'Cuentas de gastos',cols:[{l:'Cuenta'},{l:'Importe (MXN)',n:1}],get:()=>clone(OPX),set:r=>repl(OPX,r)},
 staff:{t:'Plantilla y salarios',cols:[{l:'Área'},{l:'Personas',n:1},{l:'Salario diario (MXN)',n:1}],get:()=>clone(STAFF),set:r=>repl(STAFF,r)},
 emp:{t:'Lista de asistencia',cols:[{l:'Nombre'},{l:'Asistencia',o:['Presente','Retardo','Falta']}],get:()=>EMP.map(e=>[e.n,e.a]),set:r=>repl(EMP,r.map(x=>({n:x[0],a:x[1]})))},
 epp:{t:'Equipo de protección personal',cols:[{l:'Equipo'},{l:'Existencia',n:1}],get:()=>clone(EPP),set:r=>repl(EPP,r)},
 dest:{t:'Destinos de logística',cols:[{l:'Destino'},{l:'Cliente'},{l:'Distancia (km)',n:1},{l:'Tiempo (min)',n:1},{l:'Latitud',n:1},{l:'Longitud',n:1}],get:()=>DEST.map(d=>{const w=d.w[d.w.length-1];return [d.n,d.c,d.km,d.min,w[1],w[0]]}),
  set:r=>{const old=clone(DEST);repl(DEST,r.map((x,i)=>{const o=old[i],lw=o&&o.w[o.w.length-1],same=lw&&lw[1]==x[4]&&lw[0]==x[5];return {n:x[0],c:x[1],km:+x[2]||1,min:+x[3]||1,w:same?o.w:[[+x[5]||-92.26,+x[4]||14.9]],tr:same?o.tr:['Salida de la planta','Tramo carretero','Aproximación a '+x[0],'Llegada al cliente']}}))}},
 zonas:{t:'Áreas de la planta',cols:[{l:'Área'}],get:()=>clone(ZONAS),set:r=>repl(ZONAS,r)},
 tels:{t:'Teléfonos de emergencia',cols:[{l:'Servicio'},{l:'Teléfono(s)'},{l:'Descripción'}],get:()=>clone(TELS),set:r=>repl(TELS,r)},
 wav:{t:'Avisos de Recursos Humanos',cols:[{l:'Aviso'},{l:'Emisor'}],get:()=>WAV.map(a=>[a.x,a.t]),set:r=>repl(WAV,r.map((x,i)=>({id:'a'+(i+1),x:x[0],t:x[1]||'Recursos Humanos'})))},
 wdoc:{t:'Documentos laborales',cols:[{l:'Documento'},{l:'Descripción'}],get:()=>clone(WDOC),set:r=>repl(WDOC,r)}};
Object.keys(CHK).forEach(k=>{EDT['chk_'+k]={t:'Actividades diarias · '+NMK(k),cols:[{l:'Hora (HH:MM)'},{l:'Duración (min)',n:1},{l:'Actividad'}],get:()=>clone(CHK[k]),set:r=>repl(CHK[k],r.map(x=>[/^\d{1,2}:\d{2}$/.test(x[0])?x[0]:'08:00',+x[1]||30,x[2]]))};
 if(AREAS[k]&&AREAS[k].pre)EDT['pre_'+k]={t:'Notas predeterminadas · '+NMK(k),cols:[{l:'Nota'}],get:()=>AREAS[k].pre.map(x=>[x]),set:r=>{AREAS[k].pre=r.map(x=>x[0])}}});
function edCell(c,v){v=v==null?'':v;if(c.o)return `<select>${c.o.map(o=>{const[val,lab]=Array.isArray(o)?o:[o,o];return `<option value="${esc(val)}" ${val==v?'selected':''}>${esc(lab)}</option>`}).join('')}</select>`;return `<input ${c.n?'type="number" step="any"':''} value="${esc(v)}" ${c.ro?'readonly class="ro"':''}>`}
function edRow(E,r){return `<tr>${E.cols.map((c,j)=>`<td>${edCell(c,r[j])}</td>`).join('')}${E.fixed?'':`<td><button type="button" class="btn sm out" onclick="this.closest('tr').remove()">Quitar</button></td>`}</tr>`}
function editT(k){const E=EDT[k];if(!E)return;
 modal(`<h3>Editar · ${E.t}</h3><div class="tw"><table class="edt"><thead><tr>${E.cols.map(c=>`<th>${c.l}</th>`).join('')}${E.fixed?'':'<th></th>'}</tr></thead><tbody id="edB">${E.get().map(r=>edRow(E,r)).join('')}</tbody></table></div>${E.fixed?'':`<button class="btn sm out" style="margin-top:8px" onclick="edAdd('${k}')">Agregar fila</button>`}<div class="row"><button class="btn" onclick="edSave('${k}')">Guardar cambios</button><button class="btn out" onclick="edReset('${k}')">Restaurar información por defecto</button></div><button class="btn out" onclick="closeM()">Cancelar</button>`);$('#mbox').classList.add('wide')}
function edAdd(k){const E=EDT[k];$('#edB').insertAdjacentHTML('beforeend',edRow(E,E.cols.map(c=>c.o?(Array.isArray(c.o[0])?c.o[0][0]:c.o[0]):c.n?0:'')))}
function edSave(k){const E=EDT[k],rows=[...$$('#edB tr')].map(tr=>[...tr.querySelectorAll('input,select')].map((el,j)=>E.cols[j].n?(parseFloat(el.value)||0):el.value.trim())).filter(r=>E.fixed||r.some((v,j)=>!E.cols[j].o&&v!==''&&v!==0));
 E.set(clone(rows));CFG[k]=E.base?E.base(rows):rows;saveCFG();closeM();refresh()}
function edReset(k){if(!confirm('¿Restaurar la información por defecto?'))return;const E=EDT[k];delete CFG[k];saveCFG();E.set(clone(DEF[k]),true);closeM();refresh()}
const DEF={};Object.keys(EDT).forEach(k=>{const E=EDT[k];DEF[k]=clone(E.base?E.base(E.get()):E.get());if(CFG[k])try{E.set(clone(CFG[k]),true)}catch(x){}});applyCO();

/* ---------- AVANCE AUTOMÁTICO SEGÚN FECHA Y HORA (lunes a sábado, 08:00 – 15:00) ---------- */
ORD.forEach(o=>o.t0=480);
function reloj(){const n=new Date(),now=n.getHours()*60+n.getMinutes(),fin=now>=900;if(!n.getDay()||now<480)return;
 /* Pedidos: avanzan de estado y quedan completados a las 15:00 */
 ORD.forEach(o=>{if(o.t0===undefined)o.t0=now;if(o.t0>=900)return;const a=Math.max(480,o.t0),s=fin?3:Math.floor((now-a)/(900-a)*3);if(s>o.s)o.s=s});
 /* Rutas programadas: salen a su hora; a las 15:00 quedan entregadas */
 const T=TK();let ch=0;T.plan.filter(p=>p.d===hoyK()&&p.est==='Programada').forEach(p=>{const c=T[p.k];if(fin){if(tm(p.h)<=900){p.est='Entregada';ch=1}return}
  if(now<tm(p.h)||c.trip)return;const o=ORD.find(x=>x.id==p.ped),l=LOTS.find(x=>x.mpa>=9),tar=+p.tar;
  c.trip={d:+p.dest,ped:p.ped,cl:o?o.c:'',tar,bl:tar*100,kg:tar*1030,clave:`CG-${ymd()}-${p.k.toUpperCase()}-${p.ped.slice(4)}`,lote:l?l.id:'—',t0:Date.now(),ms:[],plan:p.id,log:[{t:nowT(),m:0,x:'Salida de planta · programada '+p.h}]};c.st='run';p.est='En ruta';ch=1});
 if(fin)['t1','t2'].forEach(k=>{if(T[k].trip){T[k].trip.t0=0;ch=1}});
 if(ch)STK(T);trkTick();
 /* Órdenes de fabricación: inician en la jornada y terminan a las 15:00 (si hay materia prima) */
 const e=ER();let oc=0;e.of.forEach(o=>{if(o.t0===undefined||o.d!==hoyK()){if(o.est==='Terminada')return;o.t0=o.d?480:now;o.d=hoyK();oc=1}
  if(o.t0>=900||o.est==='Terminada')return;
  if(o.est==='Planeada'){const N=need(e,o.q);if(N.some(x=>mpR(x[0])[3]<x[1]))return;N.forEach(x=>adjMP(e,x[0],-x[1],x[1]));o.est='En proceso';o.ini=nowT();oc=1}
  if(fin){o.est='Terminada';o.fin=nowT();const l={id:'L-'+(1201+e.n.lot++),ts:Date.now(),q:o.q,of:o.id};e.lot.push(l);LOTS.push({id:l.id,off:0,q:l.q,mpa:null});o.lote=l.id;oc=1}});
 if(oc)SE(e);
 if($('#chkBox'))chkRender()}
reloj();setInterval(reloj,15000);

/* ---------- ENCARGADOS: son trabajadores de la misma plantilla (uno por área) ---------- */
const ENC={mp:'Luis Gómez',p:'Carlos Díaz',c:'Rosa Méndez',lypd:'María Ruiz',pt:'Trabajador 1',a:'Jorge Sánchez',seg:'Guardia 1',trans:'Chofer 1'};
STAFF.splice(0,STAFF.length,...STAFF.filter(x=>!/^Jefes/.test(x[0])));
(function(){const e=ER();let ch=0;[['Chofer 1','Chofer','Transporte',380],['Guardia 1','Guardia','Seguridad',315.04]].forEach(([n,pu,ar,sal])=>{if(!e.emp.some(x=>x.n===n)){e.emp.push({id:'E-'+pad(++e.n.emp,2),n,pu,ar,sal,f:'2026-01-05',tel:'962 000 0000',imss:'Pendiente de captura'});ch=1}});if(ch)SE(e)})();
const _avEnc=areaView;
areaView=function(){_avEnc();const h=$('#arMain h1');if(h&&ENC[S.area])h.insertAdjacentHTML('afterend',`<p><b>Encargado:</b> ${ENC[S.area]}</p>`)};