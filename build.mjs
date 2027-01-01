// 用 content/ 里的内容生成妇科内页。运行：node build.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pages, phases, hub } from './content/pages.mjs';
const { videos, collections } = JSON.parse(readFileSync('content/videos.json','utf8'));
for (const c of Object.values(collections)) for (const q of c.parts) q.v = q.v.filter(i => videos.find(v => v.id===(i.id||i))?.ready !== false);
for (const c of Object.values(collections)) c.parts = c.parts.filter(q => q.v.length);
for (const c of Object.values(collections)) for (const p of c.parts) { p.why = Object.fromEntries(p.v.filter(x=>x.why_en||x.why_zh).map(x=>[x.id,{en:x.why_en,zh:x.why_zh}])); p.v = p.v.map(x=>x.id); }
const SITE = JSON.parse(readFileSync('content/site.json','utf8'));
const V = Object.fromEntries(videos.map(v => [v.id, v])), P = Object.fromEntries([...pages, hub].map(p => [p.file, p]));
for (const [k,c] of Object.entries(collections)) for (const p of c.parts) for (const id of p.v) if (!V[id]) throw new Error(`合集 ${k} 里写了 ${id}，但视频列表里没有这个编号`);
const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const t = x => `<span data-en>${e(x.en)}</span><span data-zh>${e(x.zh)}</span>`;
const L = (en,zh) => t({en,zh});
const TLC = SITE.booking, IG = SITE.instagram;
// 分享到 Facebook / 微信时显示的标题、说明和图
const share = (title,desc,path) => `${SITE.trial ? '<meta name="robots" content="noindex">\n' : ''}<link rel="canonical" href="${SITE.url}/${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="意針堂 Yi’s Healing Path">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${SITE.url}/${path}">
<meta property="og:image" content="${SITE.url}/assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f1f0ea">`;



const { services, places, clinicPhone } = JSON.parse(readFileSync('content/services.json','utf8'));
// 顶栏“治疗范围”只放四个大类；月经、PMS、备孕在妇科页里面
const CATS = [
  { id:'womens', page:true, t:{en:"Women's health",zh:'妇科'}, n:{en:'Cycles, fertility, menopause',zh:'月经、备孕、更年期'} },
  { id:'muscles', t:{en:'Muscles and joints',zh:'肌骨痛症'}, n:{en:'Neck and shoulders, lower back, sciatica',zh:'颈肩、腰背、坐骨神经痛'} },
  { id:'internal', t:{en:'Internal medicine',zh:'内科'}, n:{en:'Digestion, tiredness, low energy',zh:'消化、疲劳、乏力'} },
  { id:'sleep', t:{en:'Stress and sleep',zh:'情志与睡眠'}, n:{en:'Anxiety, insomnia, headaches',zh:'焦虑、失眠、头痛'} }
];
const ORDER = ['periods.html','pms.html','trying-to-conceive.html'];
// ---- 长文章：content/articles.json 写日期、图、旁边的小视频；正文在 content/articles/名字.en.md 和 .zh.md ----
const ARTS = JSON.parse(readFileSync('content/articles.json','utf8'));
const TAGS = JSON.parse(readFileSync('content/tags.json','utf8'));   // 主题标签：文章在 articles.json 里用 tags 写名字
for (const a of ARTS) for (const k of a.tags||[]) if (!TAGS[k]) throw new Error(`${a.slug} 的标签没有定义：${k}`);
// 写了 parent 的是“深入篇”：从主文章里点进去，也放在知识分享的“同行交流”里；不出现在妇科总页和页脚
const TOP = ARTS.filter(a => !a.parent && !a.series);
// ---- 小系列：content/guides.json。开篇只有几句话，写在妇科下面；文章在 articles.json 里用 series 写系列的名字 ----
const GUIDES = JSON.parse(readFileSync('content/guides.json','utf8'));
for (const g of GUIDES) { g.file = g.slug+'.html'; for (const q of g.parts) if (!ARTS.find(a=>a.slug===q.art && a.series===g.slug)) throw new Error(`系列 ${g.slug} 里写了 ${q.art}，但文章列表里没有`); }
for (const a of ARTS) if (a.series && !GUIDES.find(g=>g.slug===a.series)) throw new Error(`${a.slug} 的系列没有定义：${a.series}`);
const comments = peer => !process.env.PREVIEW ? '' : `<section class="cmts" id="comments"><h2>${peer?L('Discussion','同行讨论'):L('Comments','留言')}</h2>
  <p>${peer?L('Practitioners are welcome to join in. Please use your real name, and leave out anything that could identify a patient.','欢迎同行一起讨论。请用真实姓名。讲到病案的时候，不要写出能认出患者的内容。'):L("Questions and thoughts are welcome. Please leave out private medical details. I can't assess your own case here, so for that please book a visit.",'欢迎提问，也欢迎说说你的想法。请不要写私人的病历细节。你自己的情况，我没有办法在这里判断，需要预约见面看。')}</p>
  <p class="s">${L("I read every comment before it appears. Your email is never shown. I can't publish comments about treatment results, because Australian rules don't allow them on a practitioner's website.",'每条留言我都会先看过，再显示出来。你的邮箱不会公开。评价治疗效果的留言我不能放上来，因为澳洲不允许医师的网站这样做。')}</p>
  <form onsubmit="return false"><label>${L('Name','姓名')}<input type="text" autocomplete="off"></label><label>${L('Email (not shown)','邮箱（不会公开）')}<input type="text" autocomplete="off"></label><label class="w">${L('Comment','留言')}<textarea rows="4"></textarea></label><button type="button" class="pbtn">${L('Send','发送')}</button></form>
  <div class="cm"><b>${L('Example name','示例姓名')}</b><p>${peer?L('This is where a comment from another practitioner would appear.','同行的留言会显示在这里。'):L("This is where a reader's comment would appear.",'读者的留言会显示在这里。')}</p><div class="cm"><b>${L('Yi Ren','任意')}</b><p>${L('And my reply would sit underneath.','我的回复会显示在下面。')}</p></div></div>
  <p class="s">${L('Sample only. The form is not connected yet.','这里只是样子，还没有接上。')}</p></section>`;
const inl = s => e(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,x,u)=>`<a class="lk" href="${u}"${/^https?:/.test(u)?' target="_blank" rel="noopener"':''}>${x}</a>`).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>');
// 图的宽高写进页面，图还没加载完的时候位置也不会跳
const dims = f => { const b = readFileSync('.'+f); for (let i=2; i<b.length;) { if (b[i]!==0xff) { i++; continue; } const k=b[i+1]; if (k>=0xc0 && k<=0xcf && ![0xc4,0xc8,0xcc].includes(k)) return ` width="${b.readUInt16BE(i+7)}" height="${b.readUInt16BE(i+5)}"`; i += 2+b.readUInt16BE(i+2); } return ''; };
function parseArticle(src, images) {
  const bl = src.replace(/\r/g,'').trim().split(/\n{2,}/); const out = { title:bl.shift().replace(/^# /,''), lead:bl.shift().replace(/^\*|\*$/g,''), secs:[], end:'', abs:'' };
  // 题目和副标题下面、第一个 ## 之前，是摘要；每篇都要有
  const warn = x => `<p class="warn">${inl(x.replace(/^> /,''))}</p>`;
  while (bl.length && !/^## /.test(bl[0])) { const x = bl.shift().trim(); out.abs += /^> /.test(x) ? warn(x) : `<p>${inl(x)}</p>`; }
  if (!out.abs) throw new Error(`《${out.title}》开头还没有摘要`);
  let img = 0, done = false, cur;
  const table = rows => { const r = rows.map(x=>x.replace(/^\||\|$/g,'').split('|').map(c=>c.trim())); const h = r[0], body = r.slice(2), mx = !h[0];
    const cell = (c,i) => { const [a,z] = mx ? c.split(/\s*→\s*/) : [c]; return `<td data-h="${e(h[i+1])}">${z?`<span>${inl(a)}</span><b>${inl(z)}</b>`:inl(c)}</td>`; };
    return `<table class="${mx?'mx':'tb'}"><thead><tr>${h.map(c=>c?`<th scope="col">${inl(c)}</th>`:'<td></td>').join('')}</tr></thead><tbody>${body.map(x=>`<tr><th scope="row">${inl(x[0])}</th>${x.slice(1).map(cell).join('')}</tr>`).join('')}</tbody></table>`; };
  for (let i=0;i<bl.length;i++) { const x = bl[i].trim(), ls = x.split('\n');
    if (x === '---') { done = true; continue; }
    if (done) { out.end = inl(x.replace(/^\*|\*$/g,'')); continue; }
    if (/^## /.test(x)) { out.secs.push(cur = { h:x.slice(3), html:'', subs:[] }); continue; }
    if (/^### /.test(x)) { const id = `s${out.secs.length}-${cur.subs.length+1}${/[\u4e00-\u9fff]/.test(out.title)?'z':''}`; cur.subs.push([id,x.slice(4)]); cur.html += `<h3 id="${id}">${inl(x.slice(4))}</h3>`; continue; }
    const pic = x.match(/^\*Image: ([\s\S]*)\*$/);
    if (pic) { const f = images[img++]; if (!f) throw new Error('文章里的图比 articles.json 里写的多'); cur.html += `<figure><div class="fig"><img src="..${f}" alt="${e(pic[1])}"${dims(f)} loading="lazy"></div><button class="zoom" type="button">${/[\u4e00-\u9fff]/.test(out.title)?'点开看大图':'Tap to enlarge'}</button><figcaption>${inl(bl[++i].trim())}</figcaption></figure>`; continue; }
    if (/^> /.test(x)) { cur.html += warn(x); continue; }
    if (/^\+\+\+ /.test(x)) { cur.html += `<details class="fold"><summary>${inl(x.slice(4))}</summary><div>`; continue; }
    if (x === '+++') { cur.html += '</div></details>'; continue; }
    if (/^\|/.test(x)) { cur.html += table(ls); continue; }
    if (/^- /.test(x)) { cur.html += `<ul>${ls.map(l=>`<li>${inl(l.replace(/^- /,''))}</li>`).join('')}</ul>`; continue; }
    if (/^1\. /.test(x)) { cur.html += `<ol>${ls.map(l=>`<li>${inl(l.replace(/^\d+\. /,''))}</li>`).join('')}</ol>`; continue; }
    cur.html += `<p>${inl(ls.join(' '))}</p>`;
  }
  return out;
}
const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// 日期只写到月，不写哪一天（articles.json 里也只写 2027-01）
const fullDate = d => { const [y,m] = d.split('-').map(Number); return { en:`${MON[m-1]} ${y}`, zh:`${y}年${m}月` }; };
for (const a of ARTS) {
  a.file = a.slug+'.html'; const en0 = readFileSync(`content/articles/${a.slug}.en.md`,'utf8'), zh0 = readFileSync(`content/articles/${a.slug}.zh.md`,'utf8');
  a.en = parseArticle(en0,a.images); a.zh = parseArticle(zh0,a.images);
  if (a.en.secs.length !== a.zh.secs.length) throw new Error(`${a.slug}：中英文的段落数对不上`);
  // 每一节大概几分钟，开篇链接到某一节的时候用
  { const cut = x => x.replace(/\r/g,'').split(/\n(?=## )/).slice(1), ez = cut(zh0), ee = cut(en0); a.secMins = ee.map((x,i)=>({ en:Math.max(1,Math.round(x.split(/\s+/).length/220)), zh:Math.max(1,Math.round(ez[i].replace(/[^\u4e00-\u9fff]/g,'').length/380)) })); }
  a.mins = { en:Math.round(en0.split(/\s+/).length/220), zh:Math.round(zh0.replace(/[^\u4e00-\u9fff]/g,'').length/380) };
  a.title = { en:a.en.title, zh:a.zh.title }; a.lead = { en:a.en.lead, zh:a.zh.lead }; a.when = fullDate(a.date);
  for (const v of Object.values(a.videos).flat()) if (typeof v==='string' && !V[v]) throw new Error(`${a.slug} 旁边写了 ${v}，但视频列表里没有`);
}
// R：首页在哪；W：妇科页在哪
const menuItems = (R,W,here) => `<div class="dd"><a${here?' class="here"':''} href="${R}#scope">${L('What we treat','治疗范围')}</a><div class="panel">${CATS.map(c=>`<div><a class="cat" href="${c.page ? W+'index.html' : R+'#'+c.id}"><b>${t(c.t)}</b><span class="n">${t(c.n)}</span></a></div>`).join('')}</div></div>
      <a href="${R}#services">${L('Services','诊疗项目')}</a>
      <a href="${R}#about">${L('About','关于')}</a>
      <a href="${R}#journal">${L('Journal','知识分享')}</a>
      <a href="${R}#contact">${L('Contact','联系我们')}</a>`;
const exploreCol = R => `<div class="foot-col"><h5>${L('Explore','导航')}</h5><a href="${R}#scope">${L('What we treat','治疗范围')}</a><a href="${R}#services">${L('Services','诊疗项目')}</a><a href="${R}#about">${L('About','关于医师')}</a><a href="${R}#journal">${L('Journal','知识分享')}</a><a href="${R}#contact">${L('Contact','联系我们')}</a></div>`;

const head = p => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e(p.title)}</title>
<meta name="description" content="${e(p.desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@200;300;400;500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500;1,600&family=Spectral:ital,wght@0,300;0,400;0,500;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/site.css">
<link rel="stylesheet" href="../assets/pages.css">
<link rel="icon" href="../assets/favicon.svg">
<link rel="apple-touch-icon" href="../assets/touch-icon.png">
${share(p.title,p.desc,'womens-health/'+(p===hub?'':p.file))}
</head>
<body class="lang-en wh">
<a class="skip" href="#main">${L('Skip to content','跳到正文')}</a>
<header>
  <div class="wrap nav">
    <a class="brand" href="../index.html"><span class="cn">意針堂</span><span class="en"><span>Yi’s Healing Path</span> <small>Acupuncture &amp; Chinese Medicine</small></span></a>
    <nav class="menu" aria-label="Main">
      ${menuItems('../index.html','',true)}
      <div class="lang-toggle"><button id="btn-zh" onclick="setLang('zh')">中</button><button id="btn-en" class="on" onclick="setLang('en')">EN</button></div>
      <a class="book-btn" href="${TLC}" target="_blank" rel="noopener">${L('Book Now','立即预约')}</a>
    </nav>
    <button class="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>
<main id="main" class="pg">
`;
const foot = `
<section class="sec who"><div class="wrap">
  <img class="me" src="../assets/yi-ren.jpg" alt="Yi Ren" width="150" height="186" loading="lazy">
  <div><h2>${L('Yi Ren, Acupuncturist','任意，注册针灸师')}</h2>
  <p>${L('AHPRA-registered, seeing people at TLC Acupuncture in Brisbane, in English and Mandarin. Bring your questions, your chart, or just a rough idea of your dates.','AHPRA 注册针灸师，在布里斯班 TLC Acupuncture 出诊，中英文都可以。带上你的问题、体温表，或者大概记得的日期就好。')}</p></div>
  <div class="btns"><a class="pbtn" href="${TLC}" target="_blank" rel="noopener">${L('Book at TLC Acupuncture','在 TLC 预约')}</a></div>
</div></section>
</main>
<footer class="after-meadow">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand"><div class="cn">意針堂</div><div class="en"><span>Yi’s Healing Path</span> <small>Acupuncture &amp; Chinese Medicine</small></div>
        <p>${L('General information only. It does not replace advice from your own health practitioner.','网站内容仅供一般了解，不能代替你自己的医生或治疗师的建议。')}</p></div>
      <div class="foot-col"><h5>${L("Women's health",'妇科')}</h5>${ORDER.map(f=>`<a href="${f}">${t(P[f].nav)}</a>`).join('')}${[...GUIDES,...TOP].filter(a=>a.category==='womens').map(a=>`<a href="${a.file}">${t(a.nav)}</a>`).join('')}</div>
      ${exploreCol('../index.html')}
    </div>
    <div class="foot-bottom"><span>© 2026 意針堂 Yi’s Healing Path</span><span>${L('AHPRA Registered Acupuncturist · Brisbane','AHPRA 注册针灸师 · Brisbane')}</span></div>
  </div>
</footer>
<script src="../assets/site.js"></script>
</body>
</html>
`;
// 样稿里的视频放在 s5/，第 1 集借用已经上传的；正式版全部在 clip/ 里
const clip = id => !process.env.PREVIEW ? '..'+(V[id].video||`/clip/${id}.mp4`) : id === 'e01' ? '../../site/assets/egg/e01.mp4' : `../../s5/clip/${id}.mp4`;
const count = c => c.parts.reduce((n,p)=>n+p.v.length,0);
const mins = c => { const s=c.parts.flatMap(p=>p.v).reduce((n,i)=>{const [m,x]=V[i].len.split(':');return n+ +m*60+ +x},0); return Math.round(s/60); };
const cov = (id,R) => R + (V[id].cover||`/art/c${id.slice(1)}.jpg`).replace(/^\//,'');
const pile = (ids,R) => `<span class="pile" aria-hidden="true">${ids.map(i=>`<img src="${cov(i,R)}" alt="" width="52" height="92" loading="lazy">`).join('')}</span>`;
const ids = c => c.parts.flatMap(p=>p.v);
const crumb = (items) => `<nav class="crumb" aria-label="Breadcrumb">${items.map(([x,h])=>h?`<a href="${h}">${t(x)}</a><span aria-hidden="true">›</span>`:`<span>${t(x)}</span>`).join('')}</nav>`;
const TR = {en:'What we treat',zh:'治疗范围'}, WH = {en:"Women's health",zh:'妇科'};

const THEATRE = `<dialog class="theatre"><button class="x" type="button" aria-label="Close">×</button><div class="in">
  <div class="screen"><video playsinline controls preload="none"></video></div>
  <div class="say"><small></small><h2></h2><p></p><div class="btns"><button class="pbtn line prev" type="button">${L('Previous','上一集')}</button><button class="pbtn next" type="button">${L('Next episode','下一集')}</button></div></div>
</div></dialog>`;
function player(c) {
  const li = (id,why) => { const v=V[id]; return `<li><button class="mini" type="button" data-id="${id}" data-date="${v.date}" data-src="${clip(id)}"><img src="${cov(id,'../')}" alt="${e(v.q_en)} ${e(v.q_zh)}" width="104" height="185"><span class="no" hidden>${L(`Episode ${v.ep}`,`第 ${v.ep} 集`)}</span><span class="q" hidden>${L(v.q_en,v.q_zh)}</span><span class="s" hidden>${L(v.s_en,v.s_zh)}</span><span class="m">${v.len}</span>${why?`<span class="y">${t(why)}</span>`:''}</button></li>`; };
  return `<section class="sec alt" id="watch"><div class="wrap">
  <div><div><h2>${L(c.t_en,c.t_zh)}</h2><p class="sub">${L(c.d_en,c.d_zh)}</p></div></div>
  ${c.jump?`<p class="jump"><button type="button" data-to="${c.jump}">${L('Short on time? Go straight to the PMS episode','时间不多？直接看经前那一集')}</button></p>`:''}
  <div class="shelf">${c.parts.map(p=>`<div><h3>${L(p.en,p.zh)}</h3><ol class="row">${p.v.map(i=>li(i,p.why?.[i])).join('')}</ol></div>`).join('')}</div>
  <p class="fine">${L(`Tap a cover to play. ${count(c)} episodes, about ${mins(c)} minutes in all, with English voice and subtitles in English and Chinese. General information only, not medical advice.`,`点一下封面就能播放。共 ${count(c)} 集，一共约 ${mins(c)} 分钟，英文配音，中英双语字幕。仅供一般了解，不能代替诊疗。`)} <a class="lk" href="${IG}" target="_blank" rel="noopener">${L('Follow on Instagram','在 Instagram 关注')}</a></p>
</div>
${THEATRE}</section>`;
}
const tile = f => { const c=collections[P[f].col]; return `<a class="tile" href="${f}">${pile(ids(c).slice(0,4),'../')}<span><b>${t(P[f].nav)}</b><span class="n">${L(`${count(c)} short videos`,`${count(c)} 个短片`)}</span></span></a>`; };

mkdirSync('womens-health',{recursive:true});
for (const p of pages) {
  const c = collections[p.col];
  writeFileSync('womens-health/'+p.file, head(p) + `
<section class="ph"><div class="wrap">
  <div>${crumb([[TR,'../index.html#scope'],[WH,'index.html'],[p.nav]])}
  <h1>${t(p.h1)}</h1><p class="lead">${t(p.lead)}</p>
  <div class="btns"><a class="pbtn" href="#watch">${L(`Watch the ${count(c)} episodes`,`看这 ${count(c)} 集`)}</a><a class="pbtn line" href="${TLC}" target="_blank" rel="noopener">${L('Book a visit','预约')}</a></div></div>
</div></section>
${player(c)}
${p.types?`<section class="sec"><div class="wrap"><h2>${t(p.types.h)}</h2><p class="sub">${t(p.types.p)}</p>
<div class="kinds">${p.types.rows.map(r=>`<article><h3>${t(r.t)}</h3><p>${t(r.n)}</p><dl class="wob"><dt>${t(p.types.cn)}</dt><dd>${t(r.c)}</dd><dt>${t(p.types.cd)}</dt><dd>${t(r.d)}</dd></dl></article>`).join('')}</div></div></section>`:''}
<section class="sec"><div class="wrap two"><h2>${t(p.sec.h)}</h2><ul class="asks">${p.sec.items.map(i=>`<li class="wob"><b>${t(i.t)}</b><p>${t(i.p)}</p></li>`).join('')}</ul></div></section>
${p.phases?`<section class="sec"><div class="wrap"><h2>${t(phases.h)}</h2><p class="sub">${t(phases.p)}</p><div class="phases">${phases.items.map(i=>`<div><span class="w">${t(i.w)}</span><b>${t(i.t)}</b><p>${t(i.p)}</p></div>`).join('')}</div></div></section>`:''}
<section class="sec nl"><div class="wrap"><div class="note two"><h2>${t(p.doc.h)}</h2><ul>${p.doc.items.map(i=>`<li class="wob">${t(i)}</li>`).join('')}</ul></div></div></section>
<section class="sec"><div class="wrap two"><h2>${t(p.res.h)}</h2><div class="prose">${p.res.p.map(x=>`<p>${t(x)}</p>`).join('')}
<ul class="refs">${p.refs.map(([n,u])=>`<li><a class="lk" href="${u}" target="_blank" rel="noopener">${e(n)}</a></li>`).join('')}</ul></div></div></section>
<section class="sec"><div class="wrap two"><h2>${L('Questions','常见问题')}</h2><div class="faq">${p.faq.map((f,i)=>`<details class="wob"${i?'':' open'}><summary>${t(f.q)}</summary><p>${t(f.a)}</p></details>`).join('')}</div></div></section>
<section class="sec"><div class="wrap"><h2>${L("More in women's health",'妇科里的其他内容')}</h2><div class="more">${p.rel.map(tile).join('')}</div></div></section>
` + foot);
}
// ---- 文章页 ----
const slot = v => { if (typeof v==='string') { const x=V[v]; return `<button class="mini vs" type="button" data-id="${v}" data-src="${clip(v)}"><img src="${cov(v,'../')}" alt="" width="98" height="174" loading="lazy"><span class="no" hidden>${L(`Episode ${x.ep}`,`第 ${x.ep} 集`)}</span><span class="q" hidden>${L(x.q_en,x.q_zh)}</span><span class="s" hidden>${L(x.s_en,x.s_zh)}</span><span class="vt"><b>${L(x.q_en,x.q_zh)}</b><span class="m">${x.len}</span></span></button>`; }
  return `<div class="vs soon"><span class="cv" aria-hidden="true"></span><span class="vt"><b>${t(v)}</b><span class="m">${L('Video on its way','视频准备中')}</span></span></div>`; };
const both = (en,zh) => `<div class="lg" data-en>${en}</div><div class="lg" data-zh lang="zh">${zh}</div>`;
const low = x => /^[A-Z]{2}/.test(x) ? x : x.toLowerCase();
for (const a of ARTS) {
  const up = ARTS.find(x=>x.slug===a.parent), g = GUIDES.find(x=>x.slug===a.series), ug = up && GUIDES.find(x=>x.slug===up.series), subs = ARTS.filter(x=>x.parent===a.slug);
  const ld = { '@context':'https://schema.org','@type':'Article', headline:a.title.en, alternativeHeadline:a.title.zh, description:a.lead.en, abstract:a.en.abs.replace(/<[^>]+>/g,' ').trim(), datePublished:a.date, keywords:(a.tags||[]).map(k=>TAGS[k].en), inLanguage:['en','zh'], image:SITE.url+a.images[0], author:{'@type':'Person',name:'Yi Ren',jobTitle:'Acupuncturist (AHPRA registered)'} };
  writeFileSync('womens-health/'+a.file, head({ title:a.title.en+' | Yi Ren, Acupuncturist, Brisbane', desc:a.lead.en, file:a.file }).replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>\n</head>`) + `
<section class="ph aph"><div class="wrap"><div>${crumb([[TR,'../index.html#scope'],[WH,'index.html'],...(ug?[[ug.nav,ug.file]]:[]),...(up?[[up.nav,up.file]]:[]),...(g?[[g.nav,g.file]]:[]),[a.nav]])}
  <h1>${t(a.title).replace(/([^>]*：)([^<]*)/,'<span class="ib">$1</span><span class="ib">$2</span>')}</h1><p class="lead">${t(a.lead)}</p>
  <p class="by"><time datetime="${a.date}">${t(a.when)}</time><span>${L('Yi Ren, Acupuncturist','任意，注册针灸师')}</span><span>${L(`${a.mins.en} min read`,`约 ${a.mins.zh} 分钟读完`)}</span>${up?`<span>${L('For practitioners','写给同行')}</span>`:''}</p></div></div></section>
<article class="art"><div class="wrap">
  <section class="abs"><h2>${L('Abstract','摘要')}</h2>${both(a.en.abs,a.zh.abs)}${a.note?`<div class="before"><p>${t(a.note)}</p><p><a class="lk" href="${up.file}">${L('Go to the main article','去看主文章')}</a></p></div>`:''}</section>
  <details class="toc" open><summary>${L('In this article','这篇讲什么')}</summary><ol>${a.en.secs.map((x,i)=>`<li><a href="#s${i+1}">${L(x.h,a.zh.secs[i].h)}</a>${up && x.subs.length>2 ? both(...[x,a.zh.secs[i]].map(y=>y.subs.map(([id,h])=>`<a class="tsub" href="#${id}">${e(h)}</a>`).join(''))) : ''}</li>`).join('')}</ol></details>
  ${a.en.secs.map((x,i)=>{ const vs=a.videos[i+1]; return `<section class="as${vs?' has':''}" id="s${i+1}"><h2>${L(x.h,a.zh.secs[i].h)}</h2>${vs?`<aside aria-label="Videos"><div class="stick">${vs.map(slot).join('')}</div></aside>`:''}<div class="tx">${both(x.html,a.zh.secs[i].html)}</div></section>`; }).join('\n  ')}
  ${g&&g.parts.some(q=>q.art!==a.slug)?`<section class="deeper"><h2>${L(`More on ${low(g.nav.en)}`,`${g.nav.zh}的${new Set(g.parts.map(q=>q.art)).size>2?'其他几篇':'另一篇'}`)}</h2>${[...new Set(g.parts.map(q=>q.art))].filter(k=>k!==a.slug).map(k=>{const x=ARTS.find(y=>y.slug===k);return `<a href="${x.file}"><b>${t(x.title)}</b><span class="n">${t(x.lead)}</span><span class="m">${L(`${x.mins.en} min read`,`约 ${x.mins.zh} 分钟`)}</span></a>`}).join('')}</section>`:''}
  ${subs.length?`<section class="deeper"><h2>${L('Go deeper','想再深入一点')}</h2>${subs.map(x=>`<a href="${x.file}"><b>${t(x.title)}</b><span class="n">${t(x.card)}</span><span class="m">${L(`Written for practitioners, ${x.mins.en} min read`,`写给同行，约 ${x.mins.zh} 分钟`)}</span></a>`).join('')}</section>`:''}
  ${a.tags?.length?`<nav class="topics" aria-label="Topics"><b>${L('Topics','相关主题')}</b><span class="tags">${a.tags.map(k=>`<a href="../index.html#tag-${k}">${t(TAGS[k])}</a>`).join('')}</span></nav>`:''}
  <div class="end">${both(`<p>${a.en.end}</p>`,`<p>${a.zh.end}</p>`)}<p>${up?`<a class="lk" href="${up.file}">${L('Back to the main article','回到主文章')}</a><a class="lk" style="margin-left:26px" href="../index.html#journal-peers">${L('More for practitioners','更多同行交流')}</a>`:`${g?`<a class="lk" style="margin-right:26px" href="${g.file}">${L(`Back to ${low(g.nav.en)}`,`回到${g.nav.zh}`)}</a>`:''}<a class="lk" href="../index.html#journal">${L('More from the journal','回到知识分享')}</a>`}</p></div>
${comments(up)}</div>${THEATRE}</article>
<section class="sec"><div class="wrap"><h2>${L("More in women's health",'妇科里的其他内容')}</h2><div class="more">${a.related.map(tile).join('')}</div></div></section>
` + foot);
}
// ---- 小系列的开篇：一分钟看完，再点进去看文章，或者直接看短片 ----
// 短片跟着文章走：articles.json 里把「准备中」换成真的一集，文章和开篇会一起出现。guides.json 里的 watch 写取文章哪几节的短片，不写就取整篇
// 开篇只放已经做好的；这一段一集都还没做好，就先放一个「准备中」
const watch = q => { const a=ARTS.find(x=>x.slug===q.art), all=(q.watch||Object.keys(a.videos)).flatMap(k=>a.videos[k]||[]), on=[...new Set(all.filter(v=>typeof v==='string'))], l=on.length?on:all.slice(0,1);
  return l.length?`<div class="gv"><span class="gvh">${!on.length?L('Short video','短片'):L(l.length>1?'Or watch the short videos':'Or watch the short video','或者直接看短片')}</span><div>${l.map(slot).join('')}</div></div>`:''; };
for (const g of GUIDES) writeFileSync('womens-health/'+g.file, head({ title:g.nav.en+' | Yi Ren, Acupuncturist, Brisbane', desc:g.desc.en, file:g.file }) + `
<section class="ph aph"><div class="wrap"><div>${crumb([[TR,'../index.html#scope'],[WH,'index.html'],[g.nav]])}
  <h1>${t(g.nav)}</h1><p class="lead">${t(g.lead)}</p></div></div></section>
<article class="art guide"><div class="wrap">
  <p class="gi">${t(g.intro)}</p>
  <figure><div class="fig"><img src="..${g.image}" alt="${e(g.alt.en)}"${dims(g.image)}></div><dl class="three">${g.three.map(x=>`<div><dt>${t(x.w)}</dt><dd>${t(x.f)}</dd><dd class="k">${t(x.k)}</dd></div>`).join('')}</dl></figure>
  <div class="gl">${g.parts.map(q=>{const a=ARTS.find(x=>x.slug===q.art);const m=q.sec?a.secMins[q.sec-1]:a.mins;return `<section><h2>${t(q.h)}</h2><p>${t(q.p)}</p><a class="go" href="${a.file}${q.sec?'#s'+q.sec:''}"><span>${q.sec?L('Read this section','看这一节'):L('Read the article','看这一篇')}</span><b>${q.sec?L(a.en.secs[q.sec-1].h,a.zh.secs[q.sec-1].h):t(a.title)}</b><i>${L(`${m.en} min`,`约 ${m.zh} 分钟`)}</i></a>${watch(q)}</section>`}).join('')}${g.parts.every(q=>q.sec)?[...new Set(g.parts.map(q=>q.art))].map(k=>{const a=ARTS.find(x=>x.slug===k);return `<section><h2>${L('Or read it all','想从头看完整篇')}</h2><a class="go" href="${a.file}"><span>${L('Read the full article','看整篇文章')}</span><b>${t(a.title)}</b><i>${L(`${a.mins.en} min`,`约 ${a.mins.zh} 分钟`)}</i></a></section>`}).join(''):''}</div>
  <div class="end"><p>${L('General information only, not a diagnosis or a treatment plan.','以上是一般性信息，不构成诊断或治疗方案。')}</p></div>
</div>${THEATRE}</article>
` + foot);
const sets = (R,W) => `<div class="sets">${['cycle','pms','ttc'].map(k=>{const c=collections[k];return `<a class="set" href="${W}${c.page}#watch"><span><b>${L(c.t_en,c.t_zh)}</b><span class="go">${L(`${count(c)} episodes, about ${mins(c)} min`,`${count(c)} 集，约 ${mins(c)} 分钟`)}</span></span>${pile(ids(c),R)}</a>`}).join('')}</div>`;
writeFileSync('womens-health/index.html', head(hub) + `
<section class="ph"><div class="wrap"><div>${crumb([[TR,'../index.html#scope'],[WH]])}<h1>${t(hub.h1)}</h1><p class="lead">${t(hub.lead)}</p>
<div class="btns"><a class="pbtn" href="#stages">${L('Find your stage','找到你的阶段')}</a><a class="pbtn line" href="#little-egg">${L('Watch Little Egg','看小卵日记')}</a></div></div></div></section>
<section class="sec" id="stages"><div class="wrap"><h2>${L('Where are you now?','你现在在哪个阶段？')}</h2><div class="life">${hub.stages.map(s=>`<section><h3>${t(s.t)}</h3><p>${t(s.p)}</p><ul>${s.l.map(i=>i.guide?(g=>`<li class="wob"><a href="${g.file}"><span>${t(g.nav)}</span><span class="n">${(n=>L(`Short guide and ${n>1?n+' articles':'one article'}`,n>1?`一分钟开篇和 ${n} 篇文章`:'一分钟开篇和长文章'))(new Set(g.parts.map(q=>q.art)).size)}</span></a></li>`)(GUIDES.find(g=>g.slug===i.guide)):i.art?(a=>`<li class="wob"><a href="${a.file}"><span>${t(a.nav)}</span><span class="n">${L('Article','文章')}</span></a></li>`)(ARTS.find(a=>a.slug===i.art)):i.file?`<li class="wob"><a href="${i.file}"><span>${t(P[i.file].nav)}</span><span class="n">${L(`Guide and ${count(collections[P[i.file].col])} videos`,`文章和 ${count(collections[P[i.file].col])} 个短片`)}</span></a></li>`:`<li class="wob"><div><span>${t(i.t)}</span><span class="n">${L('Guide on its way','文章准备中')}</span></div></li>`).join('')}</ul></section>`).join('')}</div></div></section>
<section class="sec alt" id="little-egg"><div class="wrap"><div><div><h2>${L("Little Egg's diaries",'小卵日记')}</h2><p class="sub">${L("Little stories about your body, about a minute each. They come in sets, so you can watch one after another.",'讲身体的小故事，每集一分钟左右。按主题排成合集，可以一集接一集地看。')}</p></div></div>${sets('../','')}</div></section>
` + foot);

// 首页：只改几处
let h = readFileSync(existsSync('source/home.html') ? 'source/home.html' : '/home/claude/renyi2026-ai/yizhentang-website/index.html','utf8');
const sub = (a,b2) => { if (!h.includes(a)) throw new Error('首页找不到：'+a.slice(0,70)); h = h.replace(a, () => b2); };
h = h.replace('<span data-en>Attuned<br>','<span data-en><span class="nm">Yi’s Healing Path</span> ').replace('<br>Chinese&nbsp;Medicine',' <br>Chinese&nbsp;Medicine').replace('<span data-zh>意針堂<br>','<span data-zh>意針堂 <br>');
h = h.replace(/<style>[\s\S]*?<\/style>/, '<link rel="stylesheet" href="assets/site.css">\n<link rel="stylesheet" href="assets/pages.css">');
{ const n = h.length; h = h.replace(/(<nav class="menu">)[\s\S]*?(\s*<div class="lang-toggle">)/, (m,x,y) => `${x}\n      ${menuItems('','womens-health/',false)}${y}`); if (h.length === n) throw new Error('首页菜单没找到'); }
// 身心都看，不只写女性健康
sub(`Traditional Chinese medicine for the modern body. Specialising in women's health and gynaecology, guiding the body back to its own natural rhythm.`, `Chinese medicine for body and mind. From women's health and pain to stress and sleep, guiding you back to your own natural rhythm.`);
sub('以传统中医智慧回应现代身体的失衡。专注女性健康与妇科调理，让每一次治疗都回到身体本来的节律。', '以传统中医智慧回应现代身心的失衡。从女性健康、疼痛，到情绪与睡眠，让每一次治疗都回到身心本来的节律。');
sub(`Traditional Chinese medicine for the modern body. Specialising in women's health and holistic care.`, `Chinese medicine for body and mind. Women's health, pain, stress and sleep.`);
sub('以传统中医智慧，回应现代身体的失衡。专注女性健康与整体调理。', '以传统中医智慧，回应现代身心的失衡。女性健康、疼痛、情绪与睡眠。');
sub(`意針堂 · Dr Yi Ren</span>`, `意針堂 · Dr Yi Ren (Acupuncturist)</span>`);
sub(`<span data-en>Book with Dr Yi Ren @ TLC Acupuncture today</span>`, `<span data-en>Book with Dr Yi Ren (Acupuncturist) @ TLC Acupuncture</span>`);
sub(`<span data-zh>立即预约 Dr Yi Ren @ TLC Acupuncture</span>`, `<span data-zh>立即预约 Dr Yi Ren（针灸师）@ TLC Acupuncture</span>`);
{ // 妇科卡片移到第一张，加入口
  const cards = h.match(/      <div class="scope-card">[\s\S]*?<\/div>\n        <h3>[\s\S]*?<span class="zh-big">.<\/span>\n      <\/div>\n/g);
  if (cards?.length !== 4) throw new Error('治疗范围卡片数量不对');
  const w = cards[2].replace('</p>', `</p>\n        <div class="kidlinks"><a href="womens-health/index.html">${L("All women's health",'妇科总页')}</a>${ORDER.map(f=>`<a href="womens-health/${f}">${t(P[f].nav)}</a>`).join('')}${[...GUIDES,...TOP].filter(a=>a.category==='womens').map(a=>`<a href="womens-health/${a.file}">${t(a.nav)}</a>`).join('')}</div>`);
  const mind = cards[0].replace('Stress-related Conditions','Stress and Sleep').replace('压力相关问题','情志与睡眠');
  const order = [w, cards[1], cards[3], mind].map((c,i)=>c.replace(/scope-num">\d\d/, `scope-num">0${i+1}`).replace('<div class="scope-card">', `<div class="scope-card" id="${CATS[i].id}">`));
  h = h.replace(cards.join(''), () => order.join(''));
}
// 诊疗项目
const svc = `<section class="svc" id="services"><div class="wrap">
    <div class="sec-head"><p class="sec-tag">${L('Services','诊疗项目')}</p><h2>${L('What a session can include','诊疗方法')}</h2>
      <p class="sub">${L('It depends on you and on the day. A visit may use one of these, or a few together.','看你当天的情况来定，可能只用一种，也可能几种一起。')}</p></div>
    <div class="svc-grid">${services.map(x=>`<div><h3>${t(x.t)}</h3><p>${t(x.d)}</p></div>`).join('')}</div>
  </div></section>

`;
{ const n = h.length; h = h.replace(/(<!--[^>]*-->\s*)?<section class="journal"/, m => svc + m); if (h.length === n) throw new Error('知识分享那一段没找到'); }
// 顺序：第一屏 → 治疗范围 → 诊疗方法 → 关于 → 知识分享 → 联系
{ const m = h.match(/(<!--[^>]*-->\s*)?<section class="about"[\s\S]*?<\/section>\s*/); if (!m) throw new Error('关于那一段没找到');
  h = h.replace(m[0], ''); const n = h.length; h = h.replace(/(<!--[^>]*-->\s*)?<section class="journal"/, x => m[0] + x); if (h.length === n) throw new Error('知识分享那一段没找到'); }
// 联系我们：预约全部去 TLC，不再用自己的日历
const tel = clinicPhone.replace(/\s/g,'');
const contact = `<section class="contact" id="contact"><div class="wrap contact-grid">
    <div><p class="sec-tag">${L('Contact','联系我们')}</p><h2>${L('Book or ask a question','预约和咨询')}</h2>
      <p class="sub">${L('Yi sees people at TLC Acupuncture in Brisbane, in English and Mandarin. Book online, or call the clinic and ask for Yi Ren.','任意（Yi Ren）在布里斯班的 TLC Acupuncture 出诊，中英文都可以。你可以在线预约，也可以打电话给诊所，说找 Yi Ren。')}</p>
      <div class="btns"><a class="pbtn" href="${TLC}" target="_blank" rel="noopener">${L('Book at TLC Acupuncture','在 TLC 预约')}</a><a class="pbtn line" href="tel:${tel}">${L('Call '+clinicPhone,'致电 '+clinicPhone)}</a></div></div>
    <div class="places">${places.map(x=>`<div><h3>${t(x.t)}</h3><p class="when">${t(x.n)}</p><p>${x.a}</p><a class="lk" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent('TLC Acupuncture '+x.a)}" target="_blank" rel="noopener">${L('Open in Maps','在地图里打开')}</a></div>`).join('')}</div>
  </div></section>`;
{ const n = h.length; h = h.replace(/<section class="booking" id="booking">[\s\S]*?<\/section>/, () => contact).replace(/<!-- Cal\.com[\s\S]*?<\/script>\s*/, ''); if (h.length === n || /cal\.com|my-cal/i.test(h)) throw new Error('旧的预约日历没有去干净'); }
h = h.replace(/<button class="(book-btn|btn-primary)" onclick="document\.getElementById\('booking'\)\.scrollIntoView\(\)">([\s\S]*?)<\/button>/g, (m,c,x) => `<a class="${c}" href="${TLC}" target="_blank" rel="noopener">${x.trim()}</a>`);
h = h.replace(/<div class="foot-col">\s*<h5><span data-en>Explore[\s\S]*?<\/div>/, () => exploreCol(''));
if (h.includes('#booking') || h.includes("'booking'")) throw new Error('还有地方指向旧的预约日历');
sub(`<!-- FOOTER -->`, `<!-- 小卵日记：一排很小的封面 -->
<section class="tiny"><div class="wrap"><a href="womens-health/index.html#little-egg"><span class="t"><b>${L("Little Egg's diaries",'小卵日记')}</b><span class="n">${L('Tiny videos about your body and your cycle','讲身体和周期的小短片')}</span></span>${pile(['e01','e04','e05','e07','e09','e10','e11'],'')}</a></div></section>

<!-- FOOTER -->`);
h = h.replace(/function setLang\(lang\)\{[\s\S]*?\n\}\n/, '').replace(/document\.querySelector\('\.hamburger'\)\.addEventListener[\s\S]*?\n\}\);\n/, '');
sub(`<script>\n`, `<script src="assets/site.js"></script>\n<script>\n`);
h = h.replace(/(<div class="portrait">\s*<img src=")data:image\/jpeg;base64,[^"]+/, '$1assets/yi-ren.jpg');
h = h.replace(/(<h1[\s\S]*?)<span class="amp-bg">&amp;<\/span>/, '$1').replace(/(<h1[\s\S]{0,400}?)Acupuncture(?=\s*(<br>|<\/?span|$|\s))/, '$1Acupuncture &amp;');
// 「意」不是 intention（太刻意）：是心静、专注、人在当下
sub('Where intention guides the needle', 'Where a quiet mind guides the needle');
{ const yiChar = readFileSync('assets/yi-char.svg','utf8').trim();
  const n = h.length; h = h.replace(/(<\/div>\s*)(<div class="about-body">)/, (_,a,b) => `${a}<div class="yi-note">${yiChar}
        <h4>${L('The Yi in the name','名字里的「意」')}</h4>
        <p>${L('Yi (意) doesn’t fit into one English word. It is a quiet, settled awareness: the mind is calm, you are fully here, and nothing is forced.','「意」是用心：心静下来，专注、有觉察，人在当下，不刻意，也不勉强。')}</p>
        <p>${L('About 1,900 years ago, the court physician Guo Yu said that medicine is yi. As the needle goes in, he said, the spirit rests between the heart and the hand. That is how I like to work.','一千九百多年前，太医郭玉说：“医之为言意也。”下针的时候，“神存于心手之际”。我很喜欢这句话，扎针时的存神守意，就是这样。')}</p>
        <p>${L('It also happens to be my name.','它也正巧是我的名字。')}</p>
      </div>
      ${b}`); if (h.length === n) throw new Error('关于那一段没找到'); }
sub('Acupuncture &amp; <br>Chinese&nbsp;Medicine', '<span class="l">Acupuncture</span> <span class="l am">&amp;</span> <br><span class="l">Chinese&nbsp;Medicine</span>'); // 英文大标题：电脑上 & 和 Chinese Medicine 各起一行，离针远一点
h = h.replace(/(<a class="brand"[\s\S]*?<span class="en">|<div class="brand"[\s\S]*?<span class="en">)[^<]*/, '$1<span>Yi’s Healing Path</span> <small>Acupuncture &amp; Chinese Medicine</small>');
h = h.replace(/<title>[^<]*/, '<title>意針堂 Yi’s Healing Path | Acupuncture &amp; Chinese Medicine, Brisbane').replace('<div class="en">Attuned Acupuncture &amp; Chinese Medicine</div>','<div class="en"><span>Yi’s Healing Path</span> <small>Acupuncture &amp; Chinese Medicine</small></div>').replaceAll('Attuned Acupuncture &amp; Chinese Medicine','Yi’s Healing Path');
const ht = (h.match(/<title>([^<]*)/)||[])[1]?.replace(/&amp;/g,'&') || '意針堂 Yi’s Healing Path';
h = h.replace(/\s*<link rel="icon"[^>]*>/g,'').replace('</head>', () => `<link rel="icon" href="assets/favicon.svg">\n<link rel="apple-touch-icon" href="assets/touch-icon.png">\n${share(ht,'Chinese medicine and acupuncture in Brisbane, for body and mind: women\'s health, pain, stress and sleep.','')}\n</head>`);
{ // 妇科放到“特别关注领域”第一条
  const it = h.match(/ {10}<div class="interest-item">[\s\S]*?<\/div>\n/g); if (it?.length !== 4) throw new Error('特别关注领域条数不对');
  h = h.replace(it.join(''), () => [it[2],it[0],it[1],it[3]].join(''));
}
// 小标题补上中文；预约那一段的小标题和大标题重复，去掉
for (const [en,zh] of [['The Practitioner','关于医师'],['Areas of Care','治疗范围'],['Journal','知识分享']]) sub(`<p class="sec-tag">${en}</p>`, `<p class="sec-tag">${L(en,zh)}</p>`);
{ // 联系方式：没填的不显示，不再写 TBC
  const line = [SITE.phone && `<a href="tel:${SITE.phone.replace(/\s/g,'')}">${SITE.phone}</a>`, SITE.email && `<a href="mailto:${SITE.email}">${SITE.email}</a>`, `<a href="${IG}" target="_blank" rel="noopener">Instagram</a>`].filter(Boolean).join('\n        ');
  const n = h.length; h = h.replace(/<p><span data-en>Phone: TBC[\s\S]*?<\/p>\s*<p><span data-en>Email: TBC[\s\S]*?<\/p>/, () => line); if (h.length === n) throw new Error('页脚联系方式没找到');
}
h = h.replace('family=Inter:wght@300;400;500','family=Spectral:ital,wght@0,300;0,400;0,500;1,400').replace('Noto+Serif+SC:wght@400;500','Noto+Serif+SC:wght@300;400;500');
h = h.replace('<span data-en>The Practitioner</span><span data-zh>关于医师</span>','<span data-en>The Practitioner</span><span data-zh>针灸师</span>');
h = h.replace('family=Cormorant+Garamond:wght@400;500;600;700','family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500;1,600');
{ // 知识分享：像博客一样按日期排，每一篇的图片大小和排版都一样；长文章点开是单独一页
  const rep = (re,b2) => { const n = h; h = h.replace(re, () => b2); if (h === n) throw new Error('知识分享的脚本没对上：'+re); };
  const list = ARTS.map(a => ({ peer:!!a.parent, slug:a.slug, tags:a.tags||[], date:a.date, category:a.category, url:`womens-health/${a.file}`, cover:a.cover.replace(/^\//,''), title_en:a.title.en, title_zh:a.title.zh, excerpt_en:a.lead.en, excerpt_zh:a.lead.zh, min_en:a.mins.en, min_zh:a.mins.zh }));
  rep(/let POSTS_CACHE = \[\];/, `let POSTS_CACHE = [];\nconst ARTICLES = ${JSON.stringify(list)};\nconst TAGS = ${JSON.stringify(TAGS)};`);
  rep(/const list=Array\.isArray\(raw\)\?raw:\(raw\.posts\|\|\[\]\);/, 'const list=[...ARTICLES,...(Array.isArray(raw)?raw:(raw.posts||[]))];');
  rep(/const en=dt\.toLocaleDateString\([^;]*;\s*const zh=[^;]*;/, "const en=dt.toLocaleDateString('en-AU',{year:'numeric',month:'long',timeZone:'UTC'}); const zh=dt.getUTCFullYear()+'年'+(dt.getUTCMonth()+1)+'月';");
  rep(/function renderCards\(\)\{[\s\S]*?\n\}\n/, `function renderCards(){
  const grid=document.getElementById('blogGrid');
  const list=POSTS_CACHE.filter(p=>inView(p)&&(CURRENT_CAT==='all'||p.category===CURRENT_CAT));
  if(!list.length){ grid.innerHTML=emptyMsg(); return; }
  const two=(en,zh)=>'<span data-en>'+en+'</span><span data-zh>'+zh+'</span>';
  grid.innerHTML=list.map((p,i)=>{
    const gi=POSTS_CACHE.indexOf(p), d=fmtDate(p.date), c=CATEGORIES[p.category];
    const go=p.url?'href="'+p.url+'"':'href="#journal" onclick="openPost('+gi+');return false"';
    return '<article class="entry">'
      +'<time datetime="'+p.date+'">'+two(d.en,d.zh)+'</time>'
      +'<span class="pic">'+(p.cover?'<img src="'+p.cover+'" alt="">':'<span class="ch">'+(p.char||'針')+'</span>')+'</span>'
      +'<span class="tx"><span class="aud'+(p.peer?' pro':'')+'">'+(p.peer?two('For practitioners','同行交流 · 适合专业人士'):two('For everyone','科普 · 适合大众'))+'</span>'+(c?'<span class="k">'+two(c.en,c.zh)+(p.min_en?'<i></i>'+two(p.min_en+' min read','约 '+p.min_zh+' 分钟'):'')+'</span>':'')
      +'<h3><a '+go+'>'+two(esc(p.title_en),esc(p.title_zh).replace(/^(.*：)(.*)$/,"<span class=ib>$1</span><span class=ib>$2</span>"))+'</a></h3><span class="ex">'+two(esc(p.excerpt_en||''),esc(p.excerpt_zh||''))+'</span>'
      +((p.tags||[]).some(k=>TAGS[k])?'<span class="tags">'+p.tags.filter(k=>TAGS[k]).map(k=>'<a href="#tag-'+k+'"'+(k===TAG?' class="on" aria-current="true"':'')+' onclick="setTag(\\''+k+'\\',true);return false">'+two(TAGS[k].en,TAGS[k].zh)+'</a>').join('')+'</span>':'')+'</span></article>';
  }).join('');
}
`);
  rep(/if\(!POSTS_CACHE\.length\)\{ bar\.innerHTML=''; return; \}/, "if(used.size<2){ bar.innerHTML=''; return; }   // 只有一类文章时不显示分类按钮");
  h = h.replace('class="blog-grid" id="blogGrid"','class="entries" id="blogGrid"');
  // 主页上全部显示，每篇标注适合谁看；也可以只看科普或只看同行交流。地址 #journal-peers 直接打开同行交流
  rep(/const used=new Set\(POSTS_CACHE\.map/, 'const used=new Set(POSTS_CACHE.filter(inView).map');
  rep(/let CURRENT_CAT = "all";/, `let CURRENT_CAT = "all";
let VIEW = location.hash==='#journal-peers' ? 2 : 0;   // 0 全部  1 科普  2 同行交流
const tagOf = h => { const k=(h.match(/^#tag-([\\w-]+)$/)||[])[1]; return k&&Object.hasOwn(TAGS,k)?k:''; };
let TAG = tagOf(location.hash);   // 点了主题标签，就只看这个主题的文章
const inView = p => TAG ? (p.tags||[]).includes(TAG) : !VIEW || !!p.peer===(VIEW===2);
function showTag(){
  const el=document.getElementById('jtag'); el.hidden=!TAG; if(!TAG) return;
  const n=POSTS_CACHE.filter(inView).length, x=TAGS[TAG];
  el.innerHTML='<span data-en>Topic: <b>'+x.en+'</b>, '+n+(n===1?' article':' articles')+'</span><span data-zh>主题：<b>'+x.zh+'</b>，'+n+' 篇</span><button type="button" onclick="setView(0)"><span data-en>Show all articles</span><span data-zh>看全部文章</span></button>';
}
function setTag(k,go){
  setView(0); TAG=k; history.replaceState(null,'','#tag-'+k);
  if(POSTS_CACHE.length){ renderCatFilter(); renderCards(); showTag(); }
  if(go) document.getElementById('journal').scrollIntoView();
}
function setView(v,go){
  if(TAG){ TAG=''; history.replaceState(null,'','#journal'); }
  VIEW=v; CURRENT_CAT='all'; showTag();
  document.querySelectorAll('.jtabs button').forEach((b,i)=>{ b.classList.toggle('on',i===v); b.setAttribute('aria-pressed',i===v); });
  document.querySelectorAll('.jnote').forEach((n,i)=>{ n.hidden=i+1!==v; });
  if(POSTS_CACHE.length){ renderCatFilter(); renderCards(); }
  if(go) document.getElementById('journal').scrollIntoView();
}
addEventListener('hashchange',()=>{ const k=tagOf(location.hash); if(k) setTag(k,true); else if(location.hash==='#journal-peers') setView(2,true); else if(location.hash==='#journal') setView(0); });`);
  rep(/<div class="cat-filter" id="catFilter"><\/div>/, `<div class="jtabs" role="group" aria-label="Journal sections"><button type="button" class="on" aria-pressed="true" onclick="setView(0)">${L('All','全部')}</button><button type="button" aria-pressed="false" onclick="setView(1)">${L('For everyone','科普')}</button><button type="button" aria-pressed="false" onclick="setView(2)">${L('For practitioners','同行交流')}</button></div>
    <p class="jnote" hidden>${L('Plain explanations of common conditions, and how I treat them.','用平常的话讲常见的问题，还有我怎么治。')}</p>
    <p class="jnote" hidden>${L("How I tell patterns apart, choose points and think about herbs. If you are here about your own health, please start with “For everyone”.",'讲我怎么辨证、选穴和考虑用药。如果你是来了解自己的情况，请先看「科普」。')}</p>
    <p class="jtag" id="jtag" hidden></p>
    <div class="cat-filter" id="catFilter"></div>`);
  rep(/\nloadPosts\(\);/, `\nif(TAG) addEventListener('load',()=>{ const k=TAG; let n=0; (function go(){ if(!POSTS_CACHE.length&&n++<40) return setTimeout(go,100); setTag(k,true); })(); });\nelse if(VIEW) addEventListener('load',()=>setView(VIEW,true));\nloadPosts();`);
}
h = h.replaceAll("'Cormorant Garamond',serif","'Cormorant Garamond','Noto Serif SC',serif");   // 中文标题也用衬线字
writeFileSync('index.html', h);
// 给搜索引擎的网站地图，和找不到页面时的提示页
const urls = ['', 'womens-health/', ...pages.map(p=>'womens-health/'+p.file), ...[...GUIDES,...ARTS].map(a=>'womens-health/'+a.file)];
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${SITE.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nDisallow: /admin/\nDisallow: /source/\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync('404.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Page not found | 意針堂 Yi’s Healing Path</title><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@500;600&family=Cormorant+Garamond:wght@600&family=Spectral&display=swap" rel="stylesheet"><link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/pages.css"><link rel="icon" href="/assets/favicon.svg"></head>
<body class="lang-en"><main id="main" class="pg"><section class="sec"><div class="wrap"><h1>${L("This path doesn't lead anywhere",'这条路走不通')}</h1><p class="sub">${L('The page may have moved. The home page is a good place to start again.','页面可能搬走了，回首页重新找找看。')}</p><div class="btns"><a class="pbtn" href="/">${L('Back to home','回首页')}</a></div></div></section></main><script src="/assets/site.js"></script></body></html>
`);
console.log('ok', pages.length + GUIDES.length + ARTS.length + 2, 'pages');
// 样式和脚本有改动时换一个编号，浏览器就不会继续用旧的
{
  const ver = Object.fromEntries(['site.css','pages.css','site.js'].map(f => [f, createHash('md5').update(readFileSync('assets/'+f)).digest('hex').slice(0,8)]));
  for (const f of ['index.html','404.html','womens-health/index.html', ...pages.map(p=>'womens-health/'+p.file), ...[...GUIDES,...ARTS].map(a=>'womens-health/'+a.file)])
    writeFileSync(f, readFileSync(f,'utf8').replace(/(assets\/)(site\.css|pages\.css|site\.js)(\?v=\w+)?"/g, (m,a,n) => `${a}${n}?v=${ver[n]}"`));
}
