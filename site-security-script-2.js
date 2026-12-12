(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Menu mobile */
  var mb=document.getElementById('menuBtn'), menu=document.getElementById('menu');
  mb.addEventListener('click',function(){var o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');mb.setAttribute('aria-expanded','false')}});

  /* Luce che segue il cursore */
  var glow=document.querySelector('.glow');
  window.addEventListener('pointermove',function(e){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});

  /* Rete di neuroni nell'apertura */
  var cv=document.getElementById('neurons'), ctx=cv.getContext('2d'), pts=[], W, H, mouse={x:-999,y:-999};
  var cols=['#ff4f8b','#ffd23f','#7fd1ff','#f6f1e7'];
  function size(){var r=cv.getBoundingClientRect(), d=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    var n=Math.round(Math.min(110,W*H/11000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2+1,c:cols[i%4],p:Math.random()*6});}
  size();window.addEventListener('resize',size);
  cv.parentElement.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
  cv.parentElement.addEventListener('pointerleave',function(){mouse.x=mouse.y=-999});
  var sparks=[];
  function frame(t){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<pts.length;i++){var a=pts[i];
      if(!reduce){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;}
      var dm=Math.hypot(a.x-mouse.x,a.y-mouse.y);
      if(dm<140){a.x+=(a.x-mouse.x)/dm*.6;a.y+=(a.y-mouse.y)/dm*.6}
      for(var j=i+1;j<pts.length;j++){var b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<130){ctx.strokeStyle='rgba(127,209,255,'+(1-d/130)*.28+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
          if(!reduce&&Math.random()<.0009)sparks.push({a:a,b:b,k:0,c:a.c});}}
      var pr=a.r+Math.sin(t/600+a.p)*.6;
      ctx.fillStyle=a.c;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(a.x,a.y,Math.max(.5,pr),0,7);ctx.fill();ctx.globalAlpha=1;}
    for(var s=sparks.length-1;s>=0;s--){var sp=sparks[s];sp.k+=.025;if(sp.k>=1){sparks.splice(s,1);continue}
      var x=sp.a.x+(sp.b.x-sp.a.x)*sp.k,y=sp.a.y+(sp.b.y-sp.a.y)*sp.k;
      ctx.fillStyle=sp.c;ctx.shadowColor=sp.c;ctx.shadowBlur=14;ctx.beginPath();ctx.arc(x,y,2.6,0,7);ctx.fill();ctx.shadowBlur=0;}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* Video della Puntata 0: YouTube si carica solo al clic (nessun cookie prima) */
  var pn=document.getElementById('playNora');
  function playNoraInline(){
    var phone=pn.closest('.phone');
    if(!phone.querySelector('iframe')){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/JBoI3e8VW2g?autoplay=1&rel=0&playsinline=1';
      f.title='Il cervello (ci) mente — Puntata 0';
      f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen=true;
      f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
      phone.appendChild(f);
      pn.hidden=true;
      var note=phone.querySelector('.yt-note');if(note)note.hidden=true;
    }
    return phone;
  }
  pn.addEventListener('click',playNoraInline);
  document.querySelectorAll('[data-play-nora]').forEach(function(link){
    link.addEventListener('click',function(event){
      event.preventDefault();
      var phone=playNoraInline();
      phone.scrollIntoView({behavior:'smooth',block:'center'});
    });
  });

  /* Sottotitoli che scorrono nel telefono di Nora */
  var lines=["Hai presente quando fai una cosa…","…e un secondo dopo ti chiedi: «Ma perché l'ho fatto?»","Benvenuta. Benvenuto. Sei nel posto giusto.","Io sono Nora.","Il cervello non ci mostra il mondo così com'è.","Ce lo racconta."];
  var cap=document.getElementById('noraCaption'), li=0;
  if(!reduce) setInterval(function(){li=(li+1)%lines.length;cap.style.opacity=0;setTimeout(function(){cap.textContent=lines[li];cap.style.opacity=1},250)},3200);
  cap.style.transition='opacity .25s';
  document.querySelectorAll('.phone .wave i').forEach(function(el,i){el.style.animationDelay=(i*0.09)+'s'});

  /* Conto alla rovescia per l'Episodio 1 (domenica 29/11/2026, ore 19:00, ora italiana) */
  var target=new Date('2026-11-29T19:00:00+01:00').getTime(), cd=document.getElementById('countdown');
  function tick(){var d=target-Date.now();
    if(d<=0){cd.innerHTML='';document.querySelector('.ep-card:not(.live) .status').textContent='Online su Instagram';return;}
    var g=Math.floor(d/864e5),h=Math.floor(d%864e5/36e5),m=Math.floor(d%36e5/6e4),s=Math.floor(d%6e4/1e3);
    cd.innerHTML=[[g,'giorni'],[h,'ore'],[m,'min'],[s,'sec']].map(function(x){return '<div><b>'+String(x[0]).padStart(2,'0')+'</b><small>'+x[1]+'</small></div>'}).join('');}
  tick();setInterval(tick,1000);

  /* Elenco puntate per volume (dal Calendario editoriale v2) */
  var V={
    1:{d:"Il film in testa: il giro di prova, la percezione, la memoria e le emozioni. Perché vediamo, ricordiamo e sentiamo quello che il cervello prevede.",
      e:[[2,"Prima del pensiero c'è una vita da sostenere",""],[3,"Una rete che cresce dentro un mondo",""],[4,"Il mondo che sembra arrivare già spiegato",""],[5,"Sentire qualcosa, capire che cosa",""],[6,"Il cervello parte prima di te",""],[7,"I cervelli lavorano insieme (di nascosto)",""],[8,"Non esiste una mente sola",""],[9,"La realtà che inventiamo insieme",""],[10,"Il cervello crede alle sue invenzioni",""],[11,"Il contesto entra nella scena","Lotto"],[12,"Dal finestrino della roulotte","Lotto"],[13,"Dare senso ai sensi","Lotto"],[14,"Il predatore nel cespuglio","Lotto"],[15,"Sono le illusioni a essere un'illusione","Lotto"],[16,"L'ho visto con i miei occhi","Seth"],[17,"È stato sicuramente lui","Seth"],[18,"Non è cambiato niente","Seth"],[19,"Dove ho lasciato la macchina?","Della Sala"],[20,"Una memoria perfetta è un inferno","Della Sala"],[21,"Dormiamoci su","Della Sala"],[22,"Tredici sillabe","Ebbinghaus"],[23,"Il calendario di Elena","Smith e Scarf"],[24,"Chiamali tutti «tesoro»","Della Sala"],[25,"La porta della cucina","Della Sala"],[26,"Si sono schiantate?","Carofiglio"],[27,"Lo ricorda il telefono","Hansen"],[28,"Rendere visibile l'invisibile","Lotto"],[29,"Il serpente nell'orto","Lotto e Barrett"],[30,"Il presente ricordato","Lotto e Barrett"],[31,"Se un albero cade nell'open space","Barrett"],[32,"L'ultima patatina","Barrett"],[33,"Parole che non si traducono","Barrett"],[34,"L'esposizione canina","Barrett"],[35,"Otto modi di avere paura","Barrett"],[36,"La faccia dell'Excel","Barrett; Ekman e Keltner"],[37,"Il carro di Platone","Barrett"],[38,"La Fata Cranky","Barrett"],[39,"La pasticceria nuova","Lieberman e Long"],[40,"La giostra e il ponte","Lieberman e Long"],[41,"Sfogati, che ti fa bene","Goleman"],[42,"Rifalle","Goleman"],[43,"So già cosa pensa di me","Seth"]]},
    2:{d:"Chi scrive il copione: decisioni, influenza, parole. Le scorciatoie con cui scegliamo, i trucchi con cui ci convincono, le bugie che raccontiamo anche a noi stessi.",
      e:[[46,"Diciassette per ventiquattro","Kahneman"],[47,"Quello che mi viene in mente","Kahneman"],[48,"Gianni e la Panda","Kahneman"],[49,"Quale stanza?","Kahneman"],[50,"Il capo che urla (e quello che loda)","Kahneman"],[51,"Una moneta alla volta","Kahneman"],[52,"Sconto contanti","Kahneman"],[53,"La casella già spuntata","Kahneman"],[54,"Siamo tutti guidatori sopra la media","Lotto"],[55,"Colline più ripide, monete più grandi","Lotto"],[56,"L'ultima mezz'ora","Kahneman"],[57,"Chi ha mangiato il mio tramezzino?","Kahneman"],[58,"Il terzo vagone","Shermer"],[59,"Lo fa apposta","Shermer"],[60,"L'osso duro","Shermer"],[61,"Quanti su cento?","Gigerenzer"],[62,"Il triangolo della bugia","Siracusano; Nichelli"],[63,"La bugia che racconti a te stessa","Siracusano"]]},
    3:{d:"Il terzo volume è in revisione: titoli e ordine dei capitoli si annunciano appena sono pronti.",e:[]}
  };
  var cur=1, all=false, list=document.getElementById('epList'), desc=document.getElementById('volDesc'), more=document.getElementById('moreBtn');
  function render(){var v=V[cur];desc.textContent=v.d;
    var items=all?v.e:v.e.slice(0,9);
    list.innerHTML=items.length?items.map(function(x){return '<li><span class="k">EP '+String(x[0]).padStart(2,'0')+'</span><span class="t">'+x[1]+'</span><span class="a">'+(x[2]?x[2]:'prossimamente')+'</span></li>'}).join(''):'<li><span class="k">—</span><span class="t">Titoli in arrivo</span><span class="a">seguici per saperlo per primo</span></li>';
    more.style.display=v.e.length>9?'':'none';more.textContent=all?'Mostra meno':'Mostra tutte ('+v.e.length+')';}
  document.querySelectorAll('.vol-tabs button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.vol-tabs button').forEach(function(x){x.setAttribute('aria-selected','false')});
    b.setAttribute('aria-selected','true');cur=+b.dataset.v;all=false;render();})});
  more.addEventListener('click',function(){all=!all;render()});
  render();

  /* Estratto interattivo: il Prologo in chat */
  var body=document.getElementById('chatBody'), bpm=document.getElementById('bpm'), heart=document.querySelector('.heart span'), timers=[], playing=false;
  var script=[
    [0,'typing'],
    [1200,'in big','Dobbiamo parlare!',138],
    [2300,'thought','Oh cazzo. Mi lascia.',150],
    [3500,'thought','Non ho prove. Ho una certezza. Con timbro e firma notarile.',158],
    [5000,'thought','Sarà il pigiama: lui mi regala il pizzo, io rispondo con il pigiamone rosa.',164],
    [6600,'thought','O la fiancata della macchina. Gialla come il pilastro del nostro garage.',170],
    [8100,'thought','Mi vedo già sola sotto la pioggia. In pigiama, ovviamente.',176],
    [9300,'typing'],
    [10600,'in','Per il compleanno di mia sorella. Che le regaliamo?',120],
    [12000,'thought calm','Sua sorella. Il regalo.',96],
    [13300,'thought calm','In dieci secondi avevo già perso il compagno… e prenotato il divano di Marisa.',78]
  ];
  function setBpm(n){bpm.textContent=n;heart.style.setProperty('--bpm',(60/n)+'s');}
  function reset(){timers.forEach(clearTimeout);timers=[];body.innerHTML='';setBpm(72);playing=false;document.getElementById('playChat').textContent='Leggi il messaggio';}
  function play(){if(playing)return;reset();playing=true;
    script.forEach(function(s){timers.push(setTimeout(function(){
      var ty=body.querySelector('.typing');if(ty)ty.remove();
      if(s[1]==='typing'){var t=document.createElement('div');t.className='typing';t.innerHTML='<i></i><i></i><i></i>';body.appendChild(t);return;}
      var el=document.createElement('div');
      el.className=s[1].indexOf('in')===0?'bubble '+s[1]:s[1];
      el.textContent=s[2];body.appendChild(el);if(s[3])setBpm(s[3]);
    },reduce?0:s[0]))});
    timers.push(setTimeout(function(){playing=false;document.getElementById('playChat').textContent='Rileggi';},reduce?0:14000));
  }
  document.getElementById('playChat').addEventListener('click',play);
  document.getElementById('resetChat').addEventListener('click',reset);
  setBpm(72);
  /* parte da sola quando l'estratto entra nello schermo */
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){play();io.disconnect();}},{threshold:.5});io.observe(document.getElementById('chat'));}

  /* Il ragioniere conta */
  var cnt=document.querySelector('[data-count]');
  if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(en){if(en[0].isIntersecting){setTimeout(function(){cnt.textContent='1'},500);io2.disconnect();}});io2.observe(cnt);} else cnt.textContent='1';
})();
