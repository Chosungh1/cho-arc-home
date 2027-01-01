(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function el(h){var t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild}
var W=window.ORDER.map(function(n){return window.WORKS.filter(function(w){return w.n==n})[0]}),PL=window.PLANS,T=window.TX,D=window.DIM,CN={};
window.CATS.forEach(function(c){CN[c[0]]=c[1]});
function card(h,src,t,m,alt){var g=h?'a':'div';return '<'+g+' class="card"'+(h?' href="'+h+'"':'')+'><span class="ph"><img loading="'+(["p/04/01.jpg", "p/09/k7.jpg", "p/05/01.jpg"].indexOf(src)<0?'lazy':'eager')+'" alt="'+(alt||t)+'" src="s-'+src.replace(/\//g,'-')+'"></span><span class="cp"><b>'+t+'</b><i>'+m+'</i></span></'+g+'>'}
function wc(w){return card('#p-'+w.n,'p/'+w.f+'/'+w.i[0]+'.jpg',w.t,[w.v||CN[w.c],(/^\d{4}년/.exec(w.g)||[w.g])[0]].filter(Boolean).join(', '))}
function pc(p){return card('#q-'+p.i,'r/'+p.i+'.jpg',p.t,p.u)}
$('#picks').innerHTML=W.slice(0,9).map(wc).join('');$('#wn').textContent=W.length;if($('#upicks')){$('#upicks').innerHTML=PL.slice(0,4).map(pc).join('');$('#un').textContent=PL.length}
var cat,go=false,grid=$('#works'),pl=$('#plans'),fil=$('#filters');grid.innerHTML=W.map(wc).join('');if(pl)pl.innerHTML=PL.map(pc).join('');
$$('.card',grid).forEach(function(a,i){a.dataset.c=W[i].c+(W[i].c2?' '+W[i].c2:'')});
window.CATS.concat(pl?[['plan','도면에 머문 건축']]:[]).forEach(function(c){var b=el('<button type="button" data-c="'+c[0]+'">'+c[1]+'</button>');b.onclick=function(){var u=location.hash=='#unbuilt';if(c[0]=='plan'){if(!u){go=true;location.hash='unbuilt'}}else{setCat(c[0]);if(u){go=true;location.hash='project'}}};fil.appendChild(b)});
function setCat(c){cat=c;$$('button',fil).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c==c)});grid.hidden=c=='plan';grid.toggleAttribute('data-all',c=='all');$$('.card',grid).forEach(function(a){a.hidden=c!='all'&&a.dataset.c.split(' ').indexOf(c)<0});if(pl){$('#plan').hidden=c!='all'&&c!='plan';$('#plan').style.marginTop=c=='plan'?'0':''}}
setCat('all');
$('#services').innerHTML=window.SERVICES.map(function(s,i){return '<li><h3>'+s[0]+'</h3><p>'+s[1]+'</p>'+(i==5?'<a href="https://check.cho-arc.com/" target="_blank" rel="noopener">1분 확인하기</a>':'')+'</li>'}).join('');
$('#yl').innerHTML=window.YEARS.map(function(y){var c=window.ALL.filter(function(a){return a[0]==y[0]})[0];return '<li><h3>'+y[0]+(c?'<i>인허가 '+c[1]+'건</i>':'')+'</h3><ul>'+y[1].map(function(r){return '<li><span>'+(r[2]?'<a href="#p-'+r[2]+'">'+r[0]+'</a>':r[0])+'</span><span>'+r[1]+'</span></li>'}).join('')+'</ul></li>'}).join('');
$('#all').innerHTML=window.ALL.map(function(y){return '<h3>'+y[0]+' <i>'+y[1]+'건</i></h3><ul>'+y[2].map(function(r){return '<li>'+r[0]+' '+r[1]+(r[2]!='설계'||r[3]?' <i>'+[r[2]!='설계'?r[2]:'',r[3]?r[3]+'건':''].filter(Boolean).join(', ')+'</i>':'')+'</li>'}).join('')+'</ul>'}).join('');
$('#pub').innerHTML=window.PUBLIC.map(function(g){return '<div class="pg"><h3>'+g[0]+'</h3><ul>'+g[1].map(function(r){return '<li><span>'+r[0]+'</span><span>'+r[1]+(r[2]?', '+r[2]:'')+'</span></li>'}).join('')+'</ul></div>'}).join('');
$('#mgrid').innerHTML=window.MEDIA.map(function(m,i){return '<figure><img alt="'+m[1]+'" src="a-'+m[0]+'.jpg" loading="lazy" style="aspect-ratio:'+(i?1.5:16/9)+'"><figcaption><b>'+m[1]+'</b><i>'+m[2]+'</i><p>'+m[3]+'</p><p class="en" lang="en">'+m[4]+'</p></figcaption></figure>'}).join('');
$('#mlink').innerHTML=window.MEDIA_LINK?'<a class="btn" href="'+window.MEDIA_LINK+'" target="_blank" rel="noopener">작업 더 보기</a>':'';$('#mlink').hidden=!window.MEDIA_LINK;
var item=$('#v-item'),f=$('#ask');
function draw(kind,n){var plan=kind=='q',L=plan?PL:W,id=function(x){return plan?x.i:x.n},w=L.filter(function(x){return id(x)==n})[0];if(!w)return false;
 var t=T[n],rows=(plan?[['용도',w.u],['단계','도면에 머문 건축']]:[['용도',w.u],['규모',w.s],['위치',w.l],['업무',w.r],['단계',w.g],['이미지',w.k]]).filter(function(r){return r[1]});
 var pics=(plan?[['r/'+n+'.jpg',D['r/'+n],'렌더']].concat(w.v?[]:[['m/'+n+'.jpg',D['m/'+n],'3D 모형']]):w.i.map(function(i,j){return ['p/'+w.f+'/'+i+'.jpg',D[w.f+'/'+i],j+1]})).map(function(x){return [x[0],x[1]||1.33,x[2]]}),link=plan?w.h:w.m;
 var im=function(x,s){return '<img alt="'+w.t+' '+x[2]+'" src="'+x[0].replace(/\//g,'-')+'" loading="'+(s?'lazy':'eager')+'" style="aspect-ratio:'+x[1]+(s||'')+'">'};
 var R='',q=pics.slice(1),big=false;while(q.length){if(q.length==1||(big&&q[0][1]>1.2)){var o=q.shift();R+='<div class="row one'+(o[1]<1?' tall':'')+(plan?' md':'')+'">'+im(o,';')+'</div>';big=false}else{R+='<div class="row">'+q.splice(0,2).map(function(x){return im(x,';flex:'+x[1]+' 1 0')}).join('')+'</div>';big=true}}
 if(plan&&w.v)R='<div class="views">'+w.v.map(function(v){return '<figure>'+im(['r/'+v[0]+'.jpg',D['r/'+v[0]]||1.5,v[1]],';')+'<figcaption><b>'+v[1]+'</b><p>'+v[2]+'</p><p class="en" lang="en">'+v[3]+'</p></figcaption></figure>'}).join('')+'</div>';
 var k=L.indexOf(w),rest=L.slice(k+1).concat(L.slice(0,k)),more=(plan?rest:rest.filter(function(x){return x.c==w.c}).slice(0,2).concat(rest.filter(function(x){return x.c!=w.c}))).slice(0,4);
 item.innerHTML='<div class="it"><h1 tabindex="-1">'+w.t+'</h1><p lang="en">'+t.e+'</p></div><div class="hd'+(pics[0][1]<1?' tall':'')+'">'+im(pics[0])+'<div><dl>'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1].replace(/([\d,.]+㎡)/,'<span class="nw">$1</span>')+'</dd></div>'}).join('')+'</dl><p class="tx">'+t.t[0]+'</p><p class="en" lang="en">'+t.t[1]+'</p><p class="lk">'+(link?'<a target="_blank" rel="noopener" href="'+link+'">3D 모형 보기</a>':'')+'<button type="button" class="da">'+'이 작업으로 문의하기</button></p></div></div>'+R+'<div class="mo"><h2>'+(plan?'도면에 머문 다른 건축':'다른 작품')+'</h2><div class="grid">'+more.map(plan?pc:wc).join('')+'</div></div>';
 $('.da',item).onclick=function(){f.elements.topic.value='건축 설계';if(!f.elements.msg.value)f.elements.msg.value=w.t+' 보고 문의드립니다.';go=true;location.hash='contact'};
 return true}
var SUB={services:'about',years:'about','public':'about',all:'about'},pos={},cur=null;
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(first){var h=location.hash.slice(1),m=/^([pq])-(\d+)$/.exec(h),v='home',s=null;
 if(cur!==null)pos[cur]=scrollY;
 if(m&&draw(m[1],m[2]))v='item';else if(h=='unbuilt'){v='project';setCat('plan')}else if(SUB[h]){v=SUB[h];s=$('#s-'+h)}else if($('#v-'+h)&&h!='item')v=h;
 if(h=='project'&&cat=='plan')setCat('all');$$('.view').forEach(function(x){x.classList.toggle('on',x.id=='v-'+v)});
 var on=h=='unbuilt'||(m&&m[1]=='q')?'unbuilt':v=='item'?'project':v;$$('.top a[href^="#"]').forEach(function(a){if(a.getAttribute('href')=='#'+on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(s&&s.tagName=='DETAILS')s.open=true;
 scrollTo(0,!go&&!first&&pos[h]!=null?pos[h]:s?s.getBoundingClientRect().top+scrollY-96:0);
 if(first&&s){var mv=false,al=function(){if(!mv)scrollTo(0,s.getBoundingClientRect().top+scrollY-96)};['wheel','touchstart','keydown'].forEach(function(e){window.addEventListener(e,function(){mv=true},{once:true,passive:true})});if(document.fonts)document.fonts.ready.then(al);window.addEventListener('load',al)}
 if(!first){var t=$('#v-'+v+' h1');if(t)t.focus({preventScroll:true})}
 cur=h;go=false}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;go=true;menu(false);if(a.getAttribute('href')==(location.hash||'#home')){go=false;scrollTo({top:0,behavior:'smooth'})}});
window.addEventListener('hashchange',function(){route()});
var mb=$('.mb'),nav=$('#nav');
function menu(o){nav.classList.toggle('on',o);document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){menu(!nav.classList.contains('on'))};
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&nav.classList.contains('on')){menu(false);mb.focus()}});
var up=$('#up');up.onclick=function(){scrollTo({top:0,behavior:'smooth'})};window.addEventListener('scroll',function(){up.hidden=scrollY<700},{passive:true});
var out=$('#out'),st=$('#st');
$$('[data-topic]').forEach(function(a){a.addEventListener('click',function(){f.elements.topic.value=a.dataset.topic})});
f.addEventListener('submit',function(e){e.preventDefault();var v=f.elements;
 var t='[홈페이지 문의]\n이름: '+v.who.value+'\n연락처: '+v.tel.value+'\n문의 종류: '+v.topic.value+'\n위치: '+v.loc.value+'\n내용: '+v.msg.value;
 out.hidden=false;out.value=t;
 var ok=function(){st.textContent='복사했습니다. 카카오톡이나 이메일에 붙여 넣어 주세요.'},no=function(){out.focus();out.select();st.textContent='아래 내용을 길게 눌러 복사한 뒤 보내 주세요.'};
 try{navigator.clipboard.writeText(t).then(ok,no)}catch(x){no()}});
route(true);
})();
