/* 所有页面共用：中英切换（同一次浏览里跨页面记住，重新打开回到英文）、手机菜单、小封面点开播放 */
{
  const store = { get(k){ try{ return localStorage.getItem(k) }catch(e){ return null } }, set(k,v){ try{ localStorage.setItem(k,v) }catch(e){} } };
  const visit = { get(k){ try{ return sessionStorage.getItem(k) }catch(e){ return null } }, set(k,v){ try{ sessionStorage.setItem(k,v) }catch(e){} } };
  const $ = (s,r=document) => r.querySelector(s), $$ = (s,r=document) => [...r.querySelectorAll(s)];

  /* ---- 语言 ---- */
  window.setLang = lang => {
    document.body.classList.toggle('lang-zh', lang==='zh');
    document.body.classList.toggle('lang-en', lang!=='zh');
    document.documentElement.lang = lang==='zh' ? 'zh' : 'en';
    $('#btn-zh')?.classList.toggle('on', lang==='zh');
    $('#btn-en')?.classList.toggle('on', lang!=='zh');
    visit.set('lang', lang);
  };
  if (visit.get('lang')==='zh') setLang('zh');

  /* ---- 从别的页面点进某一节：等字体和图都好了，再对准一次；读者自己滑动过就不动 ---- */
  if (location.hash.length>1) {
    let moved = false; const mine = () => { moved = true; }; ['wheel','touchstart','keydown','mousedown'].forEach(k => addEventListener(k, mine, {once:true, passive:true}));
    const aim = () => { const x = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (x && !moved) x.scrollIntoView({behavior:'instant', block:'start'}); };
    aim(); addEventListener('load', () => { aim(); document.fonts?.ready.then(aim); setTimeout(aim, 500); });
  }

  /* ---- 手机菜单 ---- */
  const burger = $('.hamburger'), menu = $('.menu');
  burger?.addEventListener('click', () => { const open = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', open); });
  menu?.addEventListener('click', e => { if (e.target.closest('a[href]')) menu.classList.remove('open'); });

  /* ---- 顶栏：开头深色，滑过第一屏的图以后变浅 ---- */
  const bar = $('header'), first = $('.hero, .ph');
  if (bar) {
    const tone = () => bar.classList.toggle('low', first ? first.getBoundingClientRect().bottom <= bar.offsetHeight + 60 : scrollY > 40);
    addEventListener('scroll', tone, {passive:true}); addEventListener('resize', tone); tone();
  }

  /* ---- 手机上：图放大，可以左右滑 ---- */
  $$('.zoom').forEach(z => { const word = z.textContent; z.addEventListener('click', () => { const big = z.parentElement.classList.toggle('big'); z.textContent = big ? (/[a-z]/i.test(word) ? 'Back to small' : '缩回去') : word; }); });

  /* ---- 小封面 → 点开播放 ---- */
  const minis = $$('.mini'), box = $('.theatre');
  if (minis.length && box) {
    const video = $('video',box), prev = $('.prev',box), next = $('.next',box);
    let seen; try { seen = new Set(JSON.parse(store.get('egg-seen')||'[]')) } catch(e) { seen = new Set() }
    const out = () => true;   // 网站上所有集都能直接看，不等发布日期
    const near = (from,step) => { for (let i=from+step; i>=0 && i<minis.length; i+=step) if (out(minis[i])) return i; return -1; };
    let now = 0;
    const show = i => {
      now = i; const m = minis[i]; box.classList.remove('done');
      $('small',box).innerHTML = $('.no',m).innerHTML; $('h2',box).innerHTML = $('.q',m).innerHTML; $('p',box).innerHTML = $('.s',m).innerHTML;
      prev.disabled = near(i,-1)<0; next.disabled = near(i,1)<0;
      video.src = m.dataset.src; video.setAttribute('aria-label', $('.q [data-en]',m).textContent);
      if (!box.open) box.showModal();
      video.play().catch(() => {});
    };
    minis.forEach((m,i) => {
      if (seen.has(m.dataset.id)) m.classList.add('seen');
      m.addEventListener('click', () => { show(i); });
    });
    prev.addEventListener('click', () => show(near(now,-1)));
    next.addEventListener('click', () => show(near(now,1)));
    $('.x',box).addEventListener('click', () => box.close());
    box.addEventListener('click', e => { if (e.target===box) box.close(); });
    box.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); minis[now].focus({preventScroll:true}); });
    video.addEventListener('ended', () => {
      const id = minis[now].dataset.id; seen.add(id); store.set('egg-seen', JSON.stringify([...seen]));
      minis.filter(m => m.dataset.id===id).forEach(m => m.classList.add('seen'));
      if (near(now,1)>=0) box.classList.add('done');
    });
    const jump = $('.jump button');
    if (jump) { const j = minis.findIndex(m => m.dataset.id===jump.dataset.to); if (out(minis[j])) jump.addEventListener('click', () => show(j)); else jump.closest('.jump').hidden = true; }
  }
}
