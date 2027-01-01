const fs=require('node:fs'),path=require('node:path')
const {fields}=require('./src/engine.js')
const read=p=>fs.readFileSync(p,'utf8'), json=p=>JSON.parse(read(p))
const edition=json('src/edition.json'), refs=json('src/sources.json'), entries={}
const root=path.resolve('site')
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
for(const f of fs.readdirSync('stories').filter(n=>n.endsWith('.txt'))){
 const item=json('stories/'+f)
 if(item.status!=='approved')continue
 const id=f.slice(0,-4)
 if(!/^[a-z0-9-]+$/.test(id)||!refs[item.source]||!item.body||!item.title||!item.genre)throw Error('Incomplete story '+f)
 entries[id]={...item,id}
}
const lead=entries[edition.top],briefs=edition.briefs.map(i=>entries[i]).filter(Boolean),news=edition.latest.map(i=>entries[i]).filter(Boolean)
const archive=edition.older.map(i=>entries[i]).filter(Boolean)
const desks=json('src/desks.json'), {diagram}=require('./src/motion.cjs')
const feed=require('./src/feed.js'),snap=json('src/dispatch.json')
const slug=s=>s.toLowerCase().replaceAll(' ','-')
const route=s=>s.id==='lead'?'parcels':'read-'+s.id
const byDesk=k=>desks[k].slice(5).map(s=>entries[s]).filter(Boolean)
const subjects=Object.values(desks).map(s=>s[0])
const visible=Object.keys(desks).flatMap(byDesk)
const stories=Object.fromEntries(visible.map(s=>[route(s),s]))
const pages={index:'The Business Algorithm — India edition', tools:'Free business tools',wire:'Latest news',...Object.fromEntries(Object.entries(desks).map(([k,[n]])=>[k,n])),...Object.fromEntries(visible.map(s=>[route(s),s.title])),...Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.title]))}
for(const item of visible){
 if(!item.what||!item.idea||!item.why||!item.unknown||!item.try||!desks[slug(item.genre)]||!item.art)throw Error('Incomplete article '+item.id)
}
const isHere=genre=>page===genre||stories[page]?.genre===desks[genre][0]||fields[page]?.genre===desks[genre][0]
const li=s=>link(slug(s),s,'',isHere(slug(s))?'here':'')
const toolList=()=>Object.values(desks).map(([,key])=>link(key,esc(fields[key].title))).join('')
const playButton=()=>'<button type="button" class="runMovie" data-play><i aria-hidden="true"></i><span>Play chart</span></button>'
const dates=Object.keys(snap.sources).length?Math.max(...Object.values(snap.sources)):0
function sourceDesk(genre='',extended=false){
 const selected=feed.pick(snap.items,genre,extended?2000:6)
 return `<section class="section wire" id="${id('updates')}" data-wire="${genre}" data-limit="${extended?2000:6}">
 ${sectionLabel(extended?'Latest news':'Latest news',`<button type="button" class="refresh">${icon('reset',17)} Check for updates</button>`)}
 <p class="info">Read each report on the publisher’s site. Images come from publisher feeds where available. TBA illustrations stand in for missing images.</p>
 ${extended?`<div class="filters"><button data-filter="" aria-pressed="true">All topics</button>${Object.entries(desks).map(([k,d])=>`<button data-filter="${k}" aria-pressed="false">${d[0]}</button>`).join('')}</div>`:''}
 ${extended?`<div class="picker"><select aria-label="Publisher"><option value="">All publishers</option>${Object.keys(feed.hosts).filter(n=>snap.items.some(it=>it.source===n)).sort().map(n=>`<option>${n}</option>`).join('')}</select><input type="search" aria-label="Filter topics" placeholder="Find a topic or company"></div><p class="info profile" aria-live="polite"></p>`:''}
 <div class="wirelist">${selected.map((w,i)=>`<a href="${esc(w.link)}" target="_blank" rel="noopener noreferrer">${i<3?picture({art:desks[w.genre][2]}):''}<span class="cap">${w.source}</span><b>${esc(w.heading||w.label)}</b><time>${w.observed?'Seen ':''}${feed.when(w.when,w.dateOnly)}</time></a>`).join('')}</div>
 <div class="wirefoot"><span role="status">Saved edition · ${feed.when(dates)}</span>${extended?'':link('wire','All news by publisher','','plainlink')}</div>
 ${extended?`<details class="proof"><summary>How the feed works ${icon('down',15)}</summary><div class="math"><p>Akashvani’s public news API supplies business and national links. This page checks for changes every 15 minutes while open. The local server refreshes the full news snapshot every 15 minutes. Standalone copies check Akashvani and retain the saved newspaper links. Last successful checks in this copy — ${Object.entries(feed.papers).map(([id,[name]])=>name+" ("+id+") · "+(snap.sources[id]?feed.when(snap.sources[id]):"unavailable")).join(". ")}. ${['rbi','rbin','sebi','pib'].map((k,i)=>['RBI news','RBI circulars','SEBI','PIB'][i]+' · '+(snap.sources[k]?feed.when(snap.sources[k]):'unavailable')).join('. ')}. “Seen” means the feed omitted a publication date.</p><p>We match topic words and keep the latest link per publisher and topic. These labels can miss context. Read the original before relying on it. TBA articles go through a separate review.</p></div></details>`:''}
 </section>`
}

const icons={
 search:'<circle cx="10" cy="10" r="7.5"/><path d="m16 16 6 6"/>',
 tools:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M8 6h8m-8 5h1m3 0h.2m3 0h1M8 15h1m3 0h.2m3 0h1M8 19h1m3 0h.2m3 0h1"/>',
 down:'<path d="m5 9 7 7 7-7"/>',more:'<path d="M4 12h16M12 4v16"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
 reset:'<path d="M3 6v6h6M3 12a9 9 0 1 1 3 6"/>',
 book:'<path d="M3 4h5q4 0 4 3 0-3 4-3h5v15h-6q-3 0-3 2 0-2-3-2H3zM12 7v13"/>',
 lock:'<rect x="5" y="10" width="14" height="11"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>'
}
const icon=(i,w=18)=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg>`
let page,portable=false
const title=p=>p==='index'?pages[p]:pages[p]+' · The Business Algorithm'
const id=k=>portable?page+'-'+k:k
const href=(p,k='')=>{if(!pages[p])throw Error('Missing page '+p); return portable?'#'+p+(k?'/'+p+'-'+k:''):(page===p&&k?'':p+'.html')+(k?'#'+k:'')}
const link=(p,label,k='',c='')=>`<a class="${c}" href="${href(p,k)}">${label}</a>`

const logo=()=>link("index",`<img src="assets/tba.svg" alt="tba" width="150" height="56"><span>The Business<br>Algorithm</span>`,'','brand')
const cite=(key,full=false)=>{const [name,date,label,url]=refs[key];return `<a class="source" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name+' · '+date+' · '+label+' (opens in a new tab)')}">${esc(name)}${full?' · '+esc(label):''}</a> <span class="srcdate">· ${esc(date)}${url.includes('rbi.org.in')?' · Link may be unavailable':''}</span>`}
const small=(s,pre='')=>`<span class="cap">${pre}${esc(s)}</span>`
const check=(s,body,cl='')=>`<details class="proof ${cl}"><summary>${s} ${icon('down',15)}</summary><div class="math">${body}</div></details>`
const method=(s)=>check('Check it yourself',`<p>${esc(s.note)}</p>${cite(s.source,true)}`)
const socials=()=>json('src/socials.json').map(([name,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`).join('')
const header=()=>`<a class="skip" href="${href(page,'main')}">Skip to content</a>
<header id="${id('top')}" class="mast">
 <div class="mastline">${logo()}<div class="date"><span>India edition</span><time data-today>${feed.when(dates,true)}</time></div>
 <div class="tools">${link("tools","Free tools","","wireTop")}<button class="find" aria-label="Search this edition">${icon('search',22)}<span>Search</span></button>
 <details class="pull"><summary>${icon('menu',22)} <span>Menu</span></summary>
 <nav class="menu" aria-label="Sections">${link('index','About TBA','about')+link('index','Topics and tools','topics')+subjects.map(li).join('')+link('index','Articles','articles')+link('wire','Latest news')+link('tools','All tools')+link('index','Follow TBA','follow')}<div class="menuSocial" aria-label="Social channels">${socials()}</div></nav></details></div></div>
 <div class="rates">${link('wire','Latest news ↗')}<a href="${feed.fxURL}" target="_blank" rel="noopener noreferrer" title="Reference rate for one US dollar in rupees via Frankfurter" data-rate>USD / INR ₹${snap.fx.rate} · ECB · ${feed.when(Date.parse(snap.fx.date),true)}</a></div>
</header>`
function search(){
 const list=visible.map(s=>[route(s),s.title,s.genre,'',s.body])
 list.push(...Object.entries(fields).map(([k,v])=>[k,v.title,'Tool · '+v.genre,'',v.intro+' '+whyTools[k]]))
 list.push(...archive.map(s=>['index',s.title,s.genre,'old-'+s.id,s.body]),...Object.entries(desks).map(([k,d])=>[k,d[0],'Section','',d[4]]))
 list.push(['index',edition.word[0],'Word of the day','word',edition.word[1]],['wire','Latest news','News feeds','','RSS news updates today sources'],['tools','All tools','Free tools','','calculator'])
 return `<dialog aria-label="Search this edition"><div class="inside"><div class="between"><h2>Search this edition</h2><button class="dismiss" aria-label="Close search">${icon('close',25)}</button></div>
 <input type="search" autocomplete="off" aria-label="Search stories and tools" placeholder="Search stories and tools" maxlength="100">
 <div class="matches">${list.map(([p,title,label,k,other])=>`<a data-search="${esc([title,label,other].join(' ').toLowerCase())}" href="${href(p,k)}">${small(label)}<b>${esc(title)}</b></a>`).join('')}</div>
 <p class="notFound" hidden>No matches. Try “parcel”, “EMI” or “GDP”.</p></div></dialog>`
}
const foot=()=>`<footer id="${id('follow')}"><div class="follow"><h2>Follow TBA</h2><nav class="socialLinks" aria-label="Follow The Business Algorithm">${socials()}</nav></div><div class="mastline">${logo()}<p>Where business makes sense.</p>${link(page,'Back to top','top','toplink')}</div><div class="notes"><span>Free daily business reading for India. No accounts or tracking.</span><strong>For learning only. Not investment advice.</strong></div></footer>${search()}`
const postData=[['2023–24',755.47,578.42],['2024–25',656.94,712.01],['2025–26',1134.91,749.64]]
const money=n=>n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})
const series=[
 ['Per parcel','Revenue per parcel','₹ per domestic parcel',60,postData.map(([,r,n])=>[r*100/n,'₹'+money(r*100/n)])],
 ['Revenue','Parcel revenue','₹ crore',450,postData.map(([,r])=>[r,money(r)])],
 ['Bookings','Parcels booked','Lakh parcels',300,postData.map(([,,n])=>[n,money(n)])]
]
const parcelProof=()=>`<p>For each financial year, divide domestic parcel revenue in ₹ crore by bookings in lakh, then multiply by 100 to get rupees per parcel. One crore equals 100 lakh.</p>${postData.map(([yr,r,n])=>`<p><b>${yr}</b> &nbsp; ${money(r)} ÷ ${money(n)} × 100 ≈ ₹${money(r*100/n)}</p>`).join('')}
 <p><b>2025–26 against 2024–25</b></p>
 <p>Bookings grew by (749.64 ÷ 712.01 − 1) × 100 ≈ 5.29%.<br>Revenue grew by (1,134.91 ÷ 656.94 − 1) × 100 ≈ 72.76%.</p>
 <p>Average revenue grew by ((1,134.91 ÷ 749.64) ÷ (656.94 ÷ 712.01) − 1) × 100 ≈ 64.09%. We use unrounded averages and round the headline to the nearest whole percent.</p>${cite('post',true)}`
function chart(){
 return `<figure class="plot"><figcaption><div class="between"><h2 class="chartTitle">Revenue per parcel</h2>${playButton()}</div><span class="chartUnit">₹ per domestic parcel</span></figcaption>
 <div class="chartSwitch" role="group" aria-label="Chart measure">${series.map(([label,title,unit,step,data],i)=>`<button aria-pressed="${i===0}" data-series="${esc(JSON.stringify(data))}" data-title="${title}" data-unit="${unit}" data-step="${step}">${label}</button>`).join('')}</div>
 <div class="chartAnnounce sr" aria-live="polite">Revenue per domestic parcel. 2023–24 ₹130.61, 2024–25 ₹92.27 and 2025–26 ₹151.39.</div>
 <div class="graph" aria-hidden="true">${[180,120,60,0].map((y,i)=>`<div class="level" style="top:${i*100/3}%"><span class="tick">${y}</span></div>`).join('')}
 <div class="columns">${series[0][4].map(([v,name],j)=>`<div class="column" style="height:${100*v/180}%"><b>${name}</b><span>${postData[j][0]}</span></div>`).join('')}</div></div>
 <p class="filmCaption" hidden aria-live="polite"></p><div class="attribution">${cite('post')}</div>
 ${check('Check it yourself',parcelProof())}</figure>`
}
function cover(s,label,tag='h1'){
 if(!s)return ''
 const headline=esc(s.title).replace('64% more','<mark>64% more</mark>')
 return `<article class="cover"><a href="${href(route(s))}" class="spread" data-story="${s.id}"><div class="coverCopy"><span class="cap"><em>${label}</em> &nbsp; / &nbsp; ${s.genre}</span><${tag}>${headline}</${tag}><p>${esc(s.body)}</p><span class="readMore">Read the story <span aria-hidden="true">↗</span></span></div>${picture(s,true)}</a></article>`
}
function picture(s,priority=false){
 return `<span class="plate"><img ${priority?'fetchpriority="high"':'loading="lazy"'} src="assets/${s.art}.webp" alt=""></span>`
}
function readingTime(s){
 const words=[s.title,s.one||s.body,...s.what,s.why,s.idea,s.unknown,s.try].join(' ').trim().split(/\s+/).length
 return `<span title="Estimated from ${words} words at 200 words per minute, rounded up">About ${Math.ceil(words/200)} min read</span>`
}
function tile(s){
 return `<article class="entry"><a href="${href(route(s))}" data-story="${s.id}">${picture(s)}<span class="folio cap"><em>${esc(s.genre)}</em>${esc(refs[s.source][1])}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></a></article>`
}
function spread(name,list,style=''){
 return list.length?`<section class="section magazine">${sectionLabel(name)}<div class="shelf ${style}">${list.map(tile).join('')}</div></section>`:''
}
function sectionLabel(name,suffix=''){return `<div class="sectionhead"><h2>${name}</h2>${suffix}</div>`}

function numbers(){
 return `<section id="${id('numbers')}" class="section numbers">${sectionLabel('India in <mark>4 numbers</mark>',link('india','Try the numbers','','plainlink'))}<div class="indicators">
 ${edition.numbers.map(([ref,label,n,period,copy,method])=>`<article><h3>${label}</h3><strong>${n}</strong>${small(period)}<p>${copy}</p><div class="credit">${cite(ref)}</div>${check('Check it yourself',`<p>${method}</p>${cite(ref,true)}`)}</article>`).join('')}</div></section>`
}
const toolRefs={
 'break-even':'The example is a teaching exercise about annual X-ray costs. Desired profit starts at zero by definition. The target extends the break-even formula by adding desired profit to fixed costs.',
 'true-cost':'The RBI example uses a ₹20,000 loan, ₹400 charges and 24 rounded instalments of ₹970. We use the loan as the cash price with no down payment. We use the rounded payment schedule and compound monthly, so our rate differs from the published APR.',
 'splitter':'The starting numbers are TCS’s consolidated figures in ₹ crore for the quarter ended 30 September 2026. Direct costs are cost of revenue. Selling and administration includes all remaining operating expenses here.'
}
function row(s,key,showCategory=true){
 return `<details class="row" id="${id(key)}"><summary>${showCategory?small(s.genre):''}<b>${esc(s.title)}</b><span class="dateTiny">${refs[s.source][1]}</span>${icon('more',19)}</summary>
 <div class="rowbody"><p>${esc(s.body)}</p><p>${esc(s.note)}</p><div>${cite(s.source,true)}</div>
 ${s.id==='tcs'?link('splitter','Try the ₹100 Splitter'):s.id==='fees'?link('true-cost','Check an EMI'):s.id==='export'?link('break-even','Find your break-even point'):s.id==='postalservice'&&lead?link('parcels','Read the parcel story'):''}</div></details>`
}
Object.assign(toolRefs,{
 'report-card':'These examples use net profit attributable to shareholders, in ₹ crore. Choose either company and quarter to load its original figures.',
 india:'Examples use a reference basket, a reference loan, one dollar or an index base. These practice amounts let you scale the published indicators.',
 share:'The guide illustrates a five-to-one ratio of valuation to new money. We use the same ratio in rupees as a teaching example and start with all current owners together. No currency conversion is implied.',
 size:'The defaults use the notified micro limits. Use the guidance for eligible investment and turnover.',
 'ai-value':'The four starting values are TBA practice inputs, chosen to demonstrate the maths. The Home Office study explains why checking time matters. It does not supply prices or benefits for Indian businesses.'
})
const toolChoices={
 'report-card':[['Company',['TCS','Infosys']],['Quarter',['Sep 2026','Sep 2025']]],
 india:[['Perspective',['Shop owner','Borrower','Importer','Student']]]
}
const whyTools={
 'report-card':'Compare each ₹100 of sales across companies and quarters.',
 'share':'See how a funding round changes what you own.',
 'size':'Check both MSME thresholds in rupees.',
 'splitter':'Find how much of a sale goes to each cost.',
 'break-even':'Find the sales needed to cover costs or reach a profit.',
 'true-cost':'Check the extra rupees and effective annual interest.',
 'india':'Translate a national number into a cost you recognise.',
 'ai-value':'Weigh time saved against review and subscription costs.'
}
const toolProof=k=>{
 if(k==='india')return ['cpi','policy','fx','gdp'].map((ref,j)=>`<div data-reference="${ref}" ${j===0?'':'hidden'}><p>${edition.numbers.find(n=>n[0]===ref)[5]}</p>${cite(ref,true)}</div>`).join('')
 if(k==='report-card')return ['tcs','infosys'].map(ref=>`<div data-reference="${ref}" ${ref==='tcs'?'':'hidden'}>${cite(ref,true)}</div>`).join('')
 return [fields[k].source,...(k==='size'?['base','udyam']:[])].map(ref=>`<div>${cite(ref,true)}</div>`).join('')
}
function buttonsFor(k,seed=''){
 const opt=toolChoices[k]||[]
 return opt.map(([group,choices],i)=>`<div class="options" role="group" aria-label="${group}" data-opt="${i}">${choices.map((title,j)=>`<button type="button" data-idx="${j}" aria-pressed="${j===(seed==='infosys'&&!i?1:0)}">${title}</button>`).join('')}</div>`).join('')
}
function calc(key,seed=''){
 const ob=fields[key]
 return `<section data-tool="${key}" data-seed="${seed}" class="calc" aria-label="${ob.title}"><div class="calculator">
 <div class="inputs"><div class="between"><h2>${ob.title}</h2><button type="button" class="reset">${icon('reset',16)} Reset</button></div><p>${esc(ob.intro)}</p>${buttonsFor(key,seed)}
 <div class="fields">${ob.data.map(([label,def,unit])=>`<label class="field"><b>${esc(label)}</b><span><em class="${unit && unit!=='₹'?'suffix':''}">${unit||(['Months','Price of basket (₹)'].includes(label)?'':'₹')}</em><input type="text" value="${def}" autocomplete="off" aria-label="${esc(label)}" spellcheck="false" inputmode="${label==='Months'?'numeric':'decimal'}"></span></label>`).join('')}</div>
 </div><div class="answer"><div class="response" aria-live="polite" aria-atomic="true"></div>
 <div class="visual"><div class="bar" aria-hidden="true"></div><div class="keys"></div><div class="meters"></div><p class="explain"></p></div>
 ${check('Check it yourself',`<p class="origin"></p><div class="working"></div><p>${toolRefs[key]}</p>${toolProof(key)}<p>Method · TBA · ${edition.short}</p>`)}
 </div></div><div class="privacy">${icon('lock',16)} Calculated on your device. Nothing is saved.</div>
 <noscript>Enable JavaScript for the on-device calculator.</noscript></section>`
}
function toolNav(){return `<nav class="toolNav" aria-label="Free calculators">${link('tools','All tools')}${toolList()}</nav>`}
const Quick=require('./src/quick.js')
function quick(k){
 return `<section class="section quick">${sectionLabel(desks[k][0]+' · Quick checks')}${Quick[k].map(([name,a,x,b,y,rule],i)=>check(name,`<form data-quick="${k}" data-num="${i}" autocomplete="off"><label>${a}<input type="number" step="any" value="${x}"></label><label>${b}<input type="number" step="any" value="${y}"></label><output aria-live="polite"></output><button type="reset">Reset</button></form><p>${rule}</p><p>Practice inputs by TBA · 1 Jan 2027. ${k==='rules-and-tax'?'Use the applicable rate for your invoice. ':''}Your inputs stay on this device.</p>`)).join('')}</section>`
}
function directory(){
 return `<div class="sectionIntro">${link('index','Today')} / Tools</div><h1 class="big">Free business <mark>tools</mark></h1>
 <p class="intro">Start with a question. Change the numbers, see the result and check the maths.</p>
 <section class="directory">${Object.entries(desks).map(([k,[genre,key,art]])=>`<a href="${href(key)}"><img src="assets/${art}.webp" width="110" height="110" alt=""><div>${small(genre)}<h2>${esc(fields[key].title)}</h2><p>${whyTools[key]}</p></div></a>`).join('')}</section>${Object.keys(desks).map(quick).join('')}`
}
function sectionPage(k){
 const [title,tool,art,head]=desks[k],[first,...others]=byDesk(k)
 return `<div class="sectionIntro">${link("index","Today")} / ${title}</div>
 <div class="deskTitle"><h1 class="big">${title}</h1>${link(tool,esc(fields[tool].title),'','cta')}</div>
 ${cover(first,head,'h2')}${spread('More in '+title,others,others.length===1?'single':'')}
 ${sourceDesk(k)}<section class="section">${sectionLabel('How it works')}${diagram(k)}</section>
 <section class="section">${sectionLabel('Try the tool')}${calc(tool)}</section>${quick(k)}`
}
function fullStory(s){
 const k=slug(s.genre),tool=desks[k][1]
 return `<article class="story"><div class="reading" aria-hidden="true"></div><div class="sectionIntro">${link('index','Today')} / ${link(k,s.genre)} / ${edition.short}</div>
 <header class="articleOpener"><div><h1 class="big">${esc(s.title).replace('64% more','<mark>64% more</mark>')}</h1><section class="standfirst">${small('In one line')}<p>${esc(s.one||s.body)}</p></section><div class="jump">${readingTime(s)}${link(page,esc(fields[tool].title)+" ↓","calculator")}</div></div>${picture(s,true)}</header>
 <div class="read firstCopy"><h2>What happened</h2>${s.what.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="credit">${cite(s.source)}</div>${s===lead?chart():method(s)}</div>
 <div class="read"><h2>Why it matters to a business</h2><p>${esc(s.why)}</p><h2>The idea behind it</h2><p>${esc(s.idea)}</p>
 ${['lead','tcs','dilution','rules','volume','policy','aicost','fees'].includes(s.id)?diagram(k):''}
 <h2>What we do not know yet</h2><p>${esc(s.unknown)}</p></div>
 <section class="section" tabindex="-1" id="${id('calculator')}">${sectionLabel('Try the tool',link(tool,'Open tool','','plainlink'))}<p>${esc(s.try)}</p>${calc(tool,s.id)}</section>
 <section class="read sources"><h2>Sources</h2>${Array.from(new Set([s.source,...(s.extra||[]),fields[tool].source])).map(ref=>`<p>${cite(ref,true)}</p>`).join('')}<h2>Corrections</h2><p>${esc(s.corrections||'No corrections recorded. We list any changes here with the date and the original wording.')}</p>${link(k,'More in '+s.genre,'','plainlink')}</section>${spread('Keep reading',byDesk(k).filter(x=>x!==s).slice(0,2),'pair')}</article>`
}
function home(){
 const list=[lead,...briefs,entries.tcsai,...news,...visible].filter((x,i,l)=>x&&l.indexOf(x)===i)
 return `<section class="opening" id="${id('about')}">
 <div><div class="cap">The Business Algorithm</div><h1>We explain<br>business better.</h1>
 <p>We unpack the news behind India’s businesses, show where the numbers come from and give you tools to check the maths yourself.</p>
 <div class="paths">${link('index','Explore topics ↓','topics','primary')}${link('index','Read articles','articles')}</div></div>
 <figure class="world"><canvas id="atlas" width="1190" height="960" role="img" aria-label="An illustrated globe showing connections from Mumbai"></canvas><img src="assets/port.webp" alt="Illustration of a container ship"><figcaption>India and the world · Illustrative trade routes</figcaption></figure></section>
 <section class="section topics" id="${id('topics')}">${sectionLabel('Topics and tools',link('tools','All tools →','','plainlink'))}
 <div class="topicRows">${Object.entries(desks).map(([k,[name,key,art,,desc]])=>`<article><a href="${href(k)}">${picture({art})}<h3>${esc(name)}</h3><p>${esc(desc)}</p></a>${link(key,esc(fields[key].title)+' →','','toolLink')}</article>`).join('')}</div></section>
 <section class="section catalogue" id="${id('articles')}">${sectionLabel('Articles',`<input type="search" aria-label="Search TBA articles" placeholder="Search articles" autocomplete="off">`)}
 <div class="shelf">${list.map(tile).join('')}</div><p role="status" hidden>No matching articles. Try another search.</p><button class="moreReads">Show more articles ↓</button></section>
 ${sourceDesk()}
 <section class="section word" id="${id('word')}"><div>${small('Word of the day')}<h2>${esc(edition.word[0])}</h2></div><div><strong>${esc(edition.word[1])}</strong><p>${esc(edition.word[2])}</p></div></section>
 <section class="section">${sectionLabel('From the archive')+archive.map(s=>row(s,'old-'+s.id)).join('')}</section>`
}
function render(key){
 page=key
 let body=page==='index'?home():desks[page]?sectionPage(page):stories[page]?fullStory(stories[page]):page==='tools'?directory():page==='wire'?`<div class="sectionIntro">${link('index','Today')} / Outside reporting</div><h1 class="sr">Latest news</h1>${sourceDesk('',true)}`:`<div class="sectionIntro">${link('tools','Tools')} / ${link(slug(fields[page].genre),fields[page].genre)}</div><h1 class="sr">${fields[page].title}</h1>${calc(page)}${toolNav()}`
 return `<div class="paper ${fields[key]?'toolPage':''}" data-page="${page}" data-title="${esc(title(page))}" ${portable&&key!=='index'?'hidden':''}>${header()}<main id="${id('main')}" tabindex="-1">${body}</main>${foot()}</div>`
}

const css=read('src/style.css')+read('src/responsive.css')+read('src/press.css')+read('src/mag.css')+read('src/classic.css')
const extras=`const TBAData=${JSON.stringify({dispatch:snap,desks,base:edition.date}).replaceAll('<','\\u003c')};`
const script=['engine.js','feed.js','quick.js','client.js'].map(f=>read('src/'+f).replace('£DATE',snap.fx.date)).join(';\n')
function html(code,p){
 const hasFeed=true
 return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#e2e5e4"><meta name="referrer" content="no-referrer"><title>${esc(title(p))}</title><meta name="description" content="${esc(p==='index'?'A free Indian business paper. Read the day’s brief, check the numbers and work out your costs.':stories[p]?.body||desks[p]?.[4]||whyTools[p]||title(p))}"><link rel="icon" href="assets/tba.svg" type="image/svg+xml">
 ${portable?'<style>'+css+'</style>':'<link rel="preload" href="assets/newsreader.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="assets/style.css">'}
 </head><body ${portable?'data-bundle':''}>${code}
 ${portable?'<script>'+extras+script+'</script>':(hasFeed?'<script src="assets/dispatch.js"></script>':'')+'<script src="assets/press.js"></script>'}${p==='index'?(portable?'<script>'+read('site/assets/globe.js')+'</script>':'<script defer src="assets/globe.js"></script>'):''}</body></html>`
}
for(const [file,txt] of Object.entries({'style.css':css,'dispatch.js':extras,'press.js':script}))fs.writeFileSync('site/assets/'+file,txt)
fs.writeFileSync('site/news.json',JSON.stringify(snap))
const manifest='site/assets/generated.json'
const prev=fs.existsSync(manifest)?json(manifest):['index','parcels','companies','splitter','true-cost','break-even']
for(const f of prev)if(/^[a-z0-9-]+$/.test(f)&&!pages[f])fs.rmSync(path.join(root,f+'.html'),{force:true})
for(const key of Object.keys(pages))fs.writeFileSync('site/'+key+'.html',html(render(key),key))
fs.writeFileSync(manifest,JSON.stringify(Object.keys(pages)))
portable=true
const types={svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'}
const dataUrl=f=>'data:'+types[f.split('.').pop()]+';base64,'+fs.readFileSync('site/assets/'+f).toString('base64')
let embedded=html(Object.keys(pages).map(render).join(''),'index')
const imgs=new Set()
embedded=embedded.replace(/src="assets\/([\w.-]+\.(webp|svg))"/g,(m,f)=>{imgs.add(f);return 'data-file="'+f+'"'})
embedded=embedded.replace(/url\(([\w.-]+\.woff2)\)/g,(m,f)=>'url('+dataUrl(f)+')').replace('href="assets/tba.svg"','href="'+dataUrl('tba.svg')+'"')
const art=Object.fromEntries([...imgs].map(k=>[k,dataUrl(k)]))
embedded=embedded.replace('<script>',()=>'<script>const Artwork='+JSON.stringify(art)+';document.querySelectorAll("img[data-file]").forEach(img=>img.src=Artwork[img.dataset.file]);')
fs.writeFileSync('TBA-Classic.html',embedded)
console.log('Built',Object.keys(pages).length,'pages,',visible.length,'approved articles and',archive.length,'short archive examples.')
