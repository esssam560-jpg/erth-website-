(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=document.body.dataset.page;
const H=window.HOMES, ST=window.STATUS;
const fmt=n=>n.toLocaleString('en-US');
const NAV=[['index.html','الرئيسيّة'],['homes.html','المنازل'],['life.html','الحياة في إرث'],['about.html','من نحن'],['contact.html','التواصل']];

/* ---------- أيقونات خطية رفيعة ---------- */
const S=(p,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
const IC={
  area:S('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  bed:S('<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 15h18M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/>'),
  bath:S('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3zM7 12V6a2 2 0 0 1 4 0M6 19l-1 2M18 19l1 2"/>'),
  heart:S('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>')
};
const DIAMONDS='<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 2l5 5-5 5-5-5zM6 12l5 5-5 5-5-5zM26 12l5 5-5 5-5-5zM16 22l5 5-5 5-5-5z" transform="translate(0 -1) scale(.97)"/></svg>';
const SOC={
  tt:'<svg viewBox="0 0 24 24"><path d="M16.6 3a5 5 0 0 0 4 4.4v3a8 8 0 0 1-4-1.2v6.3a6.500 6.500 0 1 1-6.500-6.500h.7v3.100a3.500 3.500 0 1 0 2.700 3.400V3z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M17.500 3h3.200l-7 8 8.200 10h-6.400l-5-6.200L4.800 21H1.600l7.500-8.600L1.300 3h6.600l4.500 5.700zM16.400 19h1.800L6.800 4.800H4.900z"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><path d="M12 7.500A4.500 4.500 0 1 0 12 16.500 4.500 4.500 0 0 0 12 7.500zm0 7.400a2.900 2.900 0 1 1 0-5.800 2.900 2.900 0 0 1 0 5.800zM17.300 6.200a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200zM7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 1.800A3.700 3.700 0 0 0 3.800 7.500v9a3.700 3.700 0 0 0 3.700 3.700h9a3.700 3.700 0 0 0 3.700-3.700v-9a3.700 3.700 0 0 0-3.700-3.700z"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.200 14.200c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800 0-1.300.7-1.900.9-2.200.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .600l-.4.600-.3.400c-.1.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.400.3.100.5.100.7-.1l.9-1c.2-.3.4-.2.700-.1l1.900.9c.3.100.5.200.5.400.1.100.1.700-.1 1.300z"/></svg>'
};

/* ---------- الهيدر + القايمة + الفوتر ---------- */
function layout(){
  const cur=location.pathname.split('/').pop()||'index.html';
  document.body.insertAdjacentHTML('afterbegin',`
  <header id="hdr"><div class="wrap">
    <a class="logo" href="index.html" aria-label="إرْث"><img class="l-light" src="img/logo-green.png" alt="شعار إرْث"><img class="l-dark" src="img/logo-ivory.png" alt=""></a>
    <button class="mbtn" id="mbtn" aria-label="القايمة" aria-expanded="false">${DIAMONDS}</button>
  </div></header>
  <div id="menu" aria-hidden="true">
    <nav class="links">${NAV.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}</nav>
    <div class="side">
      <img src="img/iron.webp" alt="">
      <div><div class="eyebrow">ERTH · JEDDAH</div><p>بيوت منفردة على أراضٍ واسعة، بخصوصية تامة.<br><span class="ph-note" style="color:var(--gold-l)">[رقم الجوال] · [البريد الإلكتروني]</span></p></div>
    </div>
  </div>`);
  document.body.insertAdjacentHTML('beforeend',`
  <footer data-theme="light">
    <div class="wrap">
      <div class="cta center"><h2>وجهتك القادمة، تبدأ بخطوة.</h2><p>تواصل مع إرث</p><a class="btn solid" href="contact.html">سجّل اهتمامك</a></div>
      <div class="cols">
        <div class="about"><b>عقارٌ يُسكن، وإرثٌ يبقى.</b>وجهات مختارة، ومعلومات واضحة تساعدك على الاختيار.<br><span style="font-size:13px;color:#6b6f63">المملكة العربية السعودية · جدّة</span></div>
        <div><h4>اكتشف إرث</h4><ul>${NAV.slice(1).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="blog.html">المدوّنة</a></li></ul></div>
        <div><h4>خلّنا نتواصل</h4><ul><li class="ph-note">[رقم الجوال]</li><li class="ph-note">[البريد الإلكتروني]</li></ul>
          <div class="soc"><a href="#" aria-label="TikTok">${SOC.tt}</a><a href="#" aria-label="X">${SOC.x}</a><a href="#" aria-label="Instagram">${SOC.ig}</a><a href="#" aria-label="WhatsApp">${SOC.wa}</a></div></div>
      </div>
      <div class="lic"><div><b>رخصة الوساطة والتسويق العقاري</b><span class="ph-note">[رقم الرخصة] · [صاحب الترخيص] · [جهة الإصدار]</span></div><a class="btn line sm" href="about.html#trust">عرض الترخيص</a></div>
      <p class="small">جميع الصور تصورية. الأسعار والتوفر قابلة للتغيير؛ تواصل معنا لتأكيد التفاصيل.</p>
    </div>
    <div class="endcap" data-theme="dark"><img class="bgimg" src="img/hero-family.webp" alt="" loading="lazy"><img class="mark" src="img/logo-ivory.png" alt="شعار إرْث" loading="lazy"><div class="bar"><span>© إرْث. جميع الحقوق محفوظة.</span><a href="#" id="toTop">للأعلى ↑</a></div></div>
  </footer>`);
  $('#toTop').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
  const open=v=>{document.body.classList.toggle('menu-open',v);$('#mbtn').setAttribute('aria-expanded',v);$('#menu').setAttribute('aria-hidden',!v)};
  $('#mbtn').addEventListener('click',()=>open(!document.body.classList.contains('menu-open')));
  $$('#menu a').forEach(a=>a.addEventListener('click',()=>open(false)));
  addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
  // لون الهيدر يتبع القسم اللي تحته
  const hdr=$('#hdr');
  const theme=()=>{
    const els=document.elementsFromPoint(innerWidth/2,48).filter(e=>!e.closest('#hdr,#menu'));
    const t=els.map(e=>e.closest('[data-theme]')).find(Boolean);
    hdr.classList.toggle('dark',!!t&&t.dataset.theme==='dark');
  };
  addEventListener('scroll',theme,{passive:true});addEventListener('resize',theme);addEventListener('load',theme);theme();
  // اللوجو والنقط: يختفوا تدريجيًا لما تنزل بعد أول 100px ويرجعوا لما تطلع (زي ثرى)
  let lastY=scrollY;
  addEventListener('scroll',()=>{
    const y=scrollY;
    if(y>100&&y>lastY+2)hdr.classList.add('hide');
    else if(y<lastY-2||y<=100)hdr.classList.remove('hide');
    lastY=y;
  },{passive:true});
}

/* ---------- ظهور هادي + عدّاد ---------- */
function motion(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  $$('.rv').forEach(el=>io.observe(el));
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; co.unobserve(e.target);
    const to=+e.target.dataset.to, t0=performance.now();
    const step=t=>{const p=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  }),{threshold:.6});
  $$('.count').forEach(el=>co.observe(el));
}

/* ---------- كلمة بتتبدّل في الهيرو ---------- */
function rotator(){
  const el=$('#rotw'); if(!el)return;
  const words=['العائلة','الضيافة','الخيل','الهدوء','الإرث']; let i=0;
  setInterval(()=>{el.classList.add('out');setTimeout(()=>{i=(i+1)%words.length;el.textContent=words[i];el.classList.remove('out')},460)},2600);
}

/* ---------- المحفوظات ---------- */
const saved={
  get(){try{return JSON.parse(localStorage.getItem('erth_saved')||'[]')}catch(e){return[]}},
  has(id){return this.get().includes(id)},
  toggle(id){let a=this.get();a=a.includes(id)?a.filter(x=>x!==id):[...a,id];try{localStorage.setItem('erth_saved',JSON.stringify(a))}catch(e){}return a}
};
const price=h=>h.price?`<span class="num">${fmt(h.price)}</span><i class="sar" aria-label="ريال"></i>`:'السعر عند الطلب';
function card(h,i=0){
  return `<a class="hc rv d${i%3}" href="home.html?h=${h.id}">
    <button class="save${saved.has(h.id)?' on':''}" data-id="${h.id}" aria-label="حفظ المنزل">${IC.heart}</button>
    <div class="ph"><img src="img/${h.img}.webp" alt="${h.name} — صورة تصورية" loading="lazy"></div>
    <div class="meta"><span>${ST[h.status]}</span><span>·</span><span>${h.type}</span></div>
    <h3>${h.name}</h3><div class="hood">${h.hood}</div>
    <div class="price">${h.price?`<span class="lbl">تبدأ من</span><span class="num">${fmt(h.price)}</span><i class="sar" aria-label="ريال"></i>`:'السعر عند الطلب'}</div>
    <div class="specs"><span title="الحمامات" aria-label="الحمامات">${IC.bath}<span class="num">${h.bath}</span></span><span title="غرف النوم" aria-label="غرف النوم">${IC.bed}<span class="num">${h.bed}</span></span><span title="مساحة الأرض" aria-label="مساحة الأرض">${IC.area}<span class="num">${fmt(h.land)}</span></span></div>
    <span class="more">تفاصيل المنزل</span></a>`;
}
function bindSave(root,after){
  root.addEventListener('click',e=>{
    const b=e.target.closest('.save'); if(!b)return;
    e.preventDefault();e.stopPropagation();
    saved.toggle(b.dataset.id); b.classList.toggle('on'); if(after)after();
  });
}

/* ---------- الرئيسية ---------- */
function home(){
  const grid=$('#grid'); let only=false;
  const savedBtn=$('#savedBtn');
  const render=()=>{
    const list=only?H.filter(h=>saved.has(h.id)):H;
    grid.innerHTML=list.length?list.map(card).join(''):'<p class="empty">لسه ما حفظت أي منزل. اضغط على القلب في أي كرت.</p>';
    savedBtn.textContent=`اختياراتي (${saved.get().length})`; savedBtn.classList.toggle('on',only);
    $$('.rv',grid).forEach(el=>el.classList.add('in'));
  };
  render(); bindSave(grid,()=>{ if(only)render(); else savedBtn.textContent=`اختياراتي (${saved.get().length})` });
  savedBtn.addEventListener('click',()=>{only=!only;render()});
  $$('.tab').forEach(t=>t.addEventListener('click',()=>{
    $$('.tab').forEach(x=>x.classList.toggle('on',x===t));
    $$('.pane').forEach(p=>p.hidden=p.id!==t.dataset.pane);
  }));
  const lm=$('#loadmap');
  if(lm)lm.addEventListener('click',()=>{
    const box=$('#mapbox');
    box.innerHTML='<iframe title="خريطة جدّة" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=39.05%2C21.40%2C39.35%2C21.75&layer=mapnik"></iframe>';
  });
}

/* ---------- صفحة المنازل: فلاتر وترتيب ---------- */
function homes(){
  const st={city:'all',status:'all',type:'all',bed:0,max:30000000,sort:'def',only:false};
  const grid=$('#grid'), count=$('#count');
  const render=()=>{
    let l=H.filter(h=>(st.city==='all'||h.hood===st.city)&&(st.status==='all'||h.status===st.status)&&(st.type==='all'||h.type===st.type)&&h.bed>=st.bed&&h.price<=st.max&&(!st.only||saved.has(h.id)));
    if(st.sort==='lo')l.sort((a,b)=>a.price-b.price); if(st.sort==='hi')l.sort((a,b)=>b.price-a.price);
    count.innerHTML=`<span class="num">${l.length}</span> من <span class="num">${H.length}</span> منزل`;
    grid.innerHTML=l.length?l.map(card).join(''):'<p class="empty">ما في نتائج بهذه الخيارات. جرّب تخفّف الفلاتر.</p>';
    $$('.rv',grid).forEach(el=>el.classList.add('in'));
    $('#savedBtn').textContent=`اختياراتي (${saved.get().length})`; $('#savedBtn').classList.toggle('on',st.only);
  };
  const chips=(sel,key)=>$$(sel).forEach(c=>c.addEventListener('click',()=>{
    $$(sel).forEach(x=>x.classList.toggle('on',x===c)); st[key]=c.dataset.v; render();
  }));
  chips('.c-city','city'); chips('.c-status','status');
  $('#sort').addEventListener('change',e=>{st.sort=e.target.value;render()});
  $('#advBtn').addEventListener('click',()=>$('#adv').classList.toggle('open'));
  $('#f-type').addEventListener('change',e=>{st.type=e.target.value;render()});
  $('#f-bed').addEventListener('change',e=>{st.bed=+e.target.value;render()});
  $('#f-max').addEventListener('input',e=>{st.max=+e.target.value;$('#f-out').textContent=fmt(st.max);render()});
  $('#savedBtn').addEventListener('click',()=>{st.only=!st.only;render()});
  bindSave(grid,()=>{ if(st.only)render(); else $('#savedBtn').textContent=`اختياراتي (${saved.get().length})` });
  render();
}

/* ---------- تفاصيل منزل ---------- */
function detail(){
  const id=new URLSearchParams(location.search).get('h');
  const h=H.find(x=>x.id===id)||H[0];
  document.title=`${h.name} | إرْث`;
  const gal=[h.img,'hedge','stone','iron','leather','rug','window'].filter((v,i,a)=>a.indexOf(v)===i);
  const imgs=gal.map(g=>`img/${g}.webp`);
  const show=imgs.slice(0,5), more=imgs.length-5;
  const rows=[['المدينة',h.hood],['الحي','قيد التحديد'],['نوع البيت',h.type],['مساحة الأرض',`<span class="num">${fmt(h.land)}</span><span class="u">م²</span>`],['المساحة المبنية',`<span class="num">${fmt(h.built)}</span><span class="u">م²</span>`],['غرف النوم',`<span class="num">${h.bed}</span>`],['الحمامات',`<span class="num">${h.bath}</span>`],['حالة المشروع',ST[h.status]],['يبدأ من',price(h)]];
  $('#detail').innerHTML=`
  <section class="dtop" data-theme="dark"><div class="wrap">
    <div class="crumb"><span>${h.hood}</span><a href="homes.html">جميع المنازل ↗</a></div>
    <h1>${h.name}</h1><p class="sub">${h.sub}</p>
    <button class="btn glass save-d" data-id="${h.id}">${saved.has(h.id)?'محفوظ ✓':'حفظ المنزل'}</button>
  </div></section>
  <div class="gwrap" data-theme="dark"><div class="gal">
    ${show.map((s,i)=>`<button data-i="${i}" aria-label="صورة ${i+1}"><img src="${s}" alt="${h.name} — صورة ${i+1} — صورة تصورية">${i===4&&more>0?`<span class="plus num">+${more} صور</span>`:''}</button>`).join('')}
  </div></div>
  <section><div class="wrap det-wrap">
    <h2 class="rv">تفاصيل المنزل</h2>
    <div class="det rv">${rows.map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')}</div>
    <div class="acc rv">
      <details open><summary>عن البيت والموقع</summary><div class="bd"><p>${h.sub} بيت منفرد على أرضه، بحدائق وأسوار شجر وممشى يقود إلى بابه. تُحدَّد تفاصيل الموقع الدقيق عند التواصل.</p></div></details>
      <details><summary>النماذج والأسعار</summary><div class="bd"><ul><li>${h.name} — ${price(h)}</li><li>الأسعار والشروط والتوفر قابلة للتغيير بحسب تاريخ العرض.</li></ul></div></details>
      <details><summary>المزايا</summary><div class="bd"><ul><li>خصوصية تامة وأرض واسعة</li><li>حدائق ومسطحات خضراء</li><li>قرب من الإسطبلات وحلبة البولو</li><li>مهبط مروحية خاص بالمجمّع</li></ul></div></details>
      <details><summary>الضمانات</summary><div class="bd"><p>تُحدَّد بنود الضمان في العقد حسب نظام البيع المعتمد.</p></div></details>
      <details><summary>المواد والمورّدون</summary><div class="bd"><p>حجر طبيعي، حديد مشغول، سور شجري، جلد وخشب.</p><div class="mats"><img src="img/stone.webp" alt="حجر"><img src="img/iron.webp" alt="حديد"><img src="img/hedge.webp" alt="سور شجري"><img src="img/leather.webp" alt="جلد"></div></div></details>
      <details><summary>الملاحظات</summary><div class="bd"><p>جميع الصور تصورية، والمرافق حسب المخطط المعتمد والتراخيص.</p></div></details>
    </div>
    <div class="interest">
      <div class="rv"><div class="eyebrow">CONTACT</div><h2>مهتم بالمنزل؟</h2><p class="lead" style="margin-top:14px">اترك لنا تفاصيلك وسنتصل بك.</p></div>
      <form class="rv d1" data-form novalidate>
        <div><label>الاسم الكريم</label><input name="name" required></div>
        <div><label>البريد الإلكتروني</label><input name="email" type="email" dir="ltr" style="text-align:right"></div>
        <div><label>رقم التواصل</label><input name="phone" type="tel" required dir="ltr" style="text-align:right"></div>
        <input type="hidden" name="home" value="${h.name}"><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div><button class="btn solid" type="submit">إرسال</button></div><p class="ok">وصلتنا رسالتك. نتواصل معك قريبًا.</p>
      </form>
    </div>
  </div></section>`;
  // ظهور
  $$('#detail .rv').forEach(el=>el.classList.add('in'));
  // حفظ
  $('.save-d').addEventListener('click',e=>{saved.toggle(h.id);e.target.textContent=saved.has(h.id)?'محفوظ ✓':'حفظ المنزل'});
  // لايت بوكس
  let cur=0; const lb=$('#lb'), li=$('#lb img');
  const go=i=>{cur=(i+imgs.length)%imgs.length;li.src=imgs[cur];lb.classList.add('open')};
  $$('.gal button').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.i)));
  $('#lb .x').addEventListener('click',()=>lb.classList.remove('open'));
  $('#lb .p').addEventListener('click',()=>go(cur+1)); $('#lb .nx').addEventListener('click',()=>go(cur-1));
  addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
}

/* ---------- مقال ---------- */
function article(){
  const id=new URLSearchParams(location.search).get('a');
  const p=window.POSTS.find(x=>x.id===id)||window.POSTS[0];
  document.title=`${p.title} | إرْث`;
  $('#art').innerHTML=`<div class="eyebrow">${p.tag}</div><h1>${p.title}</h1><div class="d num">${p.date}</div><img class="cover" src="img/${p.img}.webp" alt="${p.title} — صورة تصورية">`+
    p.body.map(([t,v])=>t==='p'?`<p>${v}</p>`:t==='h'?`<h2>${v}</h2>`:`<ul>${v.map(x=>`<li>${x}</li>`).join('')}</ul>`).join('');
}
function posts(){
  const el=$('#posts'); if(!el)return;
  el.innerHTML=window.POSTS.map((p,i)=>`<a class="post rv d${i}" href="article.html?a=${p.id}"><div class="ph"><img src="img/${p.img}.webp" alt="${p.title}" loading="lazy"></div><span class="tag">${p.tag}</span><h3>${p.title}</h3><div class="d num">${p.date}</div></a>`).join('');
  $$('.rv',el).forEach(x=>x.classList.add('in'));
}

/* ---------- فورمز + اختيارات الحياة ---------- */
function forms(){
  $$('form[data-form]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();
    if(f.website&&f.website.value)return; // honeypot
    const req=$$('[required]',f).find(i=>!i.value.trim()); if(req){req.focus();return}
    // اربط الفورم هنا بخدمة استقبال (مثلًا Formspree) قبل النشر
    $('button[type=submit]',f).style.display='none'; $('.ok',f).style.display='block';
  }));
  $$('.chips[data-group]').forEach(g=>$$('.chip',g).forEach(c=>c.addEventListener('click',()=>$$('.chip',g).forEach(x=>x.classList.toggle('on',x===c)))));
}

layout(); rotator(); posts();
if(page==='home')home();
if(page==='homes')homes();
if(page==='detail')detail();
if(page==='article')article();
motion(); forms();
})();
