(()=>{
  const $=(sel,el=document)=>el.querySelector(sel)
  const all=(sel,el=document)=>Array.from(el.querySelectorAll(sel))
  const element=(name,txt='',cls='')=>{const a=document.createElement(name);a.textContent=txt;a.className=cls;return a}
  const current=()=>$('[data-page]:not([hidden])')
  function configure(el,inputs,id){
    const groups=all('[data-opt]',el)
    const ctx={}
    let defaults=[]
    function initial(reset){
      const set=(group,index)=>all('button',group).forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
      const read=group=>Number($('[aria-pressed=true]',group).dataset.idx)
      if(reset)groups.forEach((g,i)=>set(g,!i&&el.dataset.seed==='infosys'?1:0))
      defaults=TBAEngine.fields[id].data.map(x=>x[1])
      if(id==='report-card'){
        ctx.company=read(groups[0])?'infosys':'tcs'
        ctx.previous=!!read(groups[1])
        defaults=TBAEngine.reports[ctx.company].data[Number(ctx.previous)]
      }else if(id==='india'){
        ctx.role=read(groups[0])
        const [role,label,val]=TBAEngine.baskets[ctx.role]
        $('label b',el).textContent=label
        inputs[0].setAttribute('aria-label',label)
        defaults=[val]
      }
      inputs.forEach((x,i)=>x.value=defaults[i])
    }
    initial(true)
    return {ctx,initial,same:()=>inputs.every((x,i)=>x.value===String(defaults[i]))}
  }
  function drawMeters(parent,rows){
    let meters=all('.measure',parent)
    if(rows.length!==meters.length){
      parent.replaceChildren()
      rows.forEach(()=>{
        const m=element('div','','measure')
        m.append(element('span'),element('b'),element('div'))
        $('div',m).append(element('i'))
        parent.append(m)
      })
      meters=all('.measure',parent)
    }
    rows.forEach(([title,ratio,number],i)=>{
      const m=meters[i]
      $('span',m).textContent=title
      $('b',m).textContent=number+(ratio>1?' (over)':'')
      $('i',m).style.width=Math.min(1,ratio)*100+'%'
    })
  }
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  function film(el,buttons,update,chart=false){
    const play=$('[data-play]',el)
    const label=$('span',play)
    const caption=$(chart?'.filmCaption':'.sceneCopy',el)
    const lines=chart?['Bookings grew 5.3% in 2025–26.','Revenue grew much faster, by 72.76%.','Dividing the two totals gives ₹151.39 per parcel, up 64.09%.']:buttons.map(b=>b.dataset.stepText)
    const order=chart?[2,1,0]:[0,1,2]
    let position=-1,timer,playing=false
    const stop=(end=false)=>{
      playing=false;clearTimeout(timer)
      label.textContent=motion.matches?'Next step':end?'Replay':position>=0?'Resume':chart?'Play chart':'Play'
      play.classList.remove('running')
      if(end)position=-1
    }
    const show=i=>{
      update(buttons[i])
      caption.hidden=false
      caption.textContent=chart?lines[order.indexOf(i)]:lines[i]
      if(!motion.matches)caption.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:250})
    }
    const advance=()=>{
      if(document.hidden||el.closest('[data-page]').hidden){stop();return}
      if(position===2){stop(true);return}
      show(order[++position])
      if(motion.matches){if(position===2)position=-1;return}
      if(position===2){stop(true);return}
      timer=setTimeout(advance,3200)
    }
    play.addEventListener('click',()=>{
      if(playing){stop();return}
      if(!motion.matches){playing=true;label.textContent='Pause';play.classList.add('running')}
      advance()
    })
    buttons.forEach((btn,i)=>btn.addEventListener('click',()=>{
      position=order.indexOf(i)
      stop(position===2)
      show(i)
    }))
    motion.addEventListener('change',()=>stop(true))
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()})
    el.addEventListener('stop-play',()=>stop(true))
    stop()
  }
  function sequence(el){
    const btns=all('[data-step-text]',el)
    film(el,btns,b=>{
      btns.forEach((x,i)=>{x.setAttribute('aria-pressed',String(x===b));x.classList.toggle('done',i<btns.indexOf(b))})
    })
  }
  // Source links only. Never use article text, cookies, device IDs or form data in requests.
  const memory=new Map()
  let clock=0
  let latestDispatch=null
  async function readDispatch(){
    if(!/^https?:$/.test(location.protocol))return null
    try{
      const r=await fetch('news.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(9000)})
      if(!r.ok)return null
      const data=await r.json()
      if(!data||!Array.isArray(data.items)||!data.sources)return null
      const changed=Math.max(...Object.values(data.sources).filter(Number.isFinite))
      if(!Number.isFinite(changed))return null
      if(changed>=Math.max(...Object.values(TBAData.dispatch.sources)))latestDispatch=data
      return latestDispatch
    }catch{return null}
  }
  async function readAir(key,force){
    const cached=memory.get(key)
    if(cached?.pending)return cached.pending
    if(cached?.timestamp&&Date.now()-cached.timestamp<(force?15000:900000))return cached
    const job=(async()=>{
      const ctrl=new AbortController()
      const limit=setTimeout(()=>ctrl.abort(),12000)
      try{
        const r=await fetch(DeskFeed.endpoints[key],{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:ctrl.signal})
        if(!r.ok)throw Error('Feed unavailable')
        const items=DeskFeed.rest(await r.json())
        const state={items,timestamp:Date.now()}
        memory.set(key,state);return state
      }catch{if(cached)memory.set(key,cached);else memory.delete(key);return null}
      finally{clearTimeout(limit)}
    })()
    memory.set(key,{pending:job})
    return job
  }
  function live(page){
    const block=$('[data-wire]',page)
    if(!block)return
    let genre=block.dataset.wire,list=$('.wirelist',block),status=$('[role=status]',block),button=$('button.refresh',block)
    const {items,sources}=TBAData.dispatch
    const snapshot=()=>DeskFeed.when(Math.max(...Object.values(latestDispatch?.sources||sources)))
    const pub=$('select',block),q=$('input',block)
    pub?.addEventListener('change',paint)
    q?.addEventListener('input',paint)
    function paint(){
      const name=pub?.value
      if(pub) $('.profile',block).textContent=Object.values(DeskFeed.papers).find(row=>row[0]===name)?.[2]||({Inc42:'Indian startups and technology',RBI:'Banking notices and monetary policy',SEBI:'Capital markets and regulatory filings',PIB:'Government press releases',Akashvani:'Public broadcaster · national and business updates'}[name]||'')
      const include=x=>(!name||x.source===name)&&(!q||(x.source+' '+(x.heading||'')+' '+x.label+' '+x.link.replaceAll('-',' ')).toLowerCase().includes(q.value.trim().toLowerCase()))
      const rows=DeskFeed.pick(DeskFeed.merge(latestDispatch?.items||items,...Array.from(memory.values()).map(t=>t.items||[])).filter(include),genre,Number(block.dataset.limit))
      list.replaceChildren()
      for(const entry of rows){
        const a=element('a')
        a.href=entry.link;a.target='_blank';a.rel='noopener noreferrer'
        if(list.childElementCount<3||entry.photo){
          const box=element('span','','plate'), img=element('img')
          const file=TBAData.desks[entry.genre][2]+'.webp'
          img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer'
          const fallback=typeof Artwork==='undefined'?'assets/'+file:Artwork[file]
          const photo=DeskFeed.photo(entry.photo)
          if(photo)box.classList.add('publisherImage')
          img.onerror=()=>{img.onerror=null;box.classList.remove('publisherImage');img.src=fallback}
          img.src=photo||fallback
          box.append(img);a.append(box)
        }
        a.append(element('span',entry.source,'cap'),element('b',entry.heading||entry.label),element('time',(entry.observed?'Seen ':'')+DeskFeed.when(entry.when,entry.dateOnly)))
        list.append(a)
      }
      if(!rows.length)list.append(element('p','No matching source links today. You can still read the TBA articles.'))
    }
    async function refresh(force=false){
      if(document.hidden||page.hidden||button.disabled)return
      if(!navigator.onLine){status.textContent='Offline · Saved links from '+snapshot();return}
      button.disabled=true;block.setAttribute('aria-busy','true')
      status.textContent='Checking for updates…'
      const keys=block.dataset.wire?['business','national',...({'startups':['start'],'ai-and-tech':['tech']}[block.dataset.wire]||[])]:Object.keys(DeskFeed.endpoints)
      try{
        const [fresh,results]=await Promise.all([readDispatch(),Promise.all(keys.map(k=>readAir(k,force)))])
        const received=results.filter(Boolean)
        if(fresh&&pub){for(const name of new Set(fresh.items.map(x=>x.source))){if(!Array.from(pub.options).some(o=>o.value===name)){const option=element('option',name);pub.append(option)}}}
        paint()
        const checked=received.length?DeskFeed.when(Math.max(...received.map(x=>x.timestamp))):''
        status.textContent=received.length?(received.length===keys.length?'Akashvani checked · ':'Partial update · ')+checked+' · Snapshot updated '+snapshot():(fresh?'News snapshot · ':'Update unavailable. Showing saved links · ')+snapshot()
      }finally{button.disabled=false;block.removeAttribute('aria-busy')}
    }
    all('[data-filter]',block).forEach(b=>b.addEventListener('click',()=>{
      genre=b.dataset.filter;all('[data-filter]',block).forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)));paint()
    }))
    button.addEventListener('click',()=>refresh(true))
    paint();block.checkFeed=refresh
  }
  let nextRate=0
  async function rate(){
    all('[data-today]').forEach(el=>el.textContent=DeskFeed.when(Date.now(),true))
    if(!navigator.onLine||Date.now()<nextRate)return
    nextRate=Date.now()+900000
    try{
      const fx=await (await fetch(DeskFeed.fxURL,{credentials:'omit',signal:AbortSignal.timeout(9000)})).json()
      if(DeskFeed.validFX(fx)&&fx.date>='£DATE')all('[data-rate]').forEach(el=>el.textContent='USD / INR ₹'+fx.rate+' · ECB · '+DeskFeed.when(Date.parse(fx.date),true))
    }catch{}
  }
  function checkPage(){
    rate()
    const block=$('[data-wire]',current())
    clearInterval(clock)
    if(block){
      block.checkFeed()
      clock=setInterval(()=>{rate();block.checkFeed()},900000)
    }
    reading()
  }
  function reading(){
    const story=$('.story',current())
    if(!story)return
    const progress=Math.min(1,Math.max(0,-story.getBoundingClientRect().top/Math.max(1,story.offsetHeight-innerHeight)))
    $('.reading',story).style.transform='scaleX('+progress+')'
  }

  function tools(el){
    const id=el.dataset.tool, obj=TBAEngine.fields[id]
    const inputs=all('input',el)
    const settings=configure(el,inputs,id)
    function show(){
      const v=inputs.map(x=>x.value)
      const r=TBAEngine.calculate(id,v,settings.ctx)
      all('[data-reference]',el).forEach(x=>x.hidden=x.dataset.reference!==(r.source||settings.ctx.company||obj.source))
      inputs.forEach((x,i)=>x.setAttribute('aria-invalid',String(i===r.index)))
      const result=$('.response',el),chart=$('.visual',el),work=$('.working',el)
      result.textContent=r.error||r.answer
      el.classList.toggle('bad',!!r.error)
      chart.hidden=!!r.error
      work.replaceChildren()
      const unchanged=settings.same()
      $('.origin',el).textContent=unchanged?'Starting example. See the assumptions and source below.':'Using your current entries, including any example values you kept.'
      if(r.error){work.textContent='Complete the entries above to see the calculation.';return}
      const data=r.segments,total=data.reduce((s,x)=>s+x[1],0)
      const bars=$('.bar',el),keys=$('.keys',el)
      drawMeters($('.meters',el),r.meters||[])
      bars.hidden=!total
      while(bars.children.length<data.length)bars.append(element('span','','slice'))
      keys.replaceChildren()
      all('.slice',bars).forEach((bar,i)=>{
        const part=data[i]
        bar.style.width=(total&&part?part[1]/total*100:0)+'%'
        bar.className='slice s'+(id==='splitter'?[0,2,3,1][i]:i)
        if(!part||(!part[1]&&data.length>2&&i<3))return
        const key=element('span','','legend')
        key.append(element('i','','swatch s'+(id==='splitter'?[0,2,3,1][i]:i)),element('span',part[0]+' '),element('b',part[2]))
        keys.append(key)
      })
      $('.explain',el).textContent=r.caption||''
      for(const line of r.lines)work.append(element('p',line))
    }
    inputs.forEach(input=>input.addEventListener('input',show))
    all('[data-opt] button',el).forEach(b=>b.addEventListener('click',()=>{
      all('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',String(b===x)))
      settings.initial(false);show()
    }))
    $('.reset',el).addEventListener('click',()=>{settings.initial(true);show();inputs[0].focus()})
    show()
    addEventListener('pageshow',e=>{if(e.persisted){settings.initial(true);show()}})
  }
  function plot(el){
    const update=btn=>{
      const series=JSON.parse(btn.dataset.series)
      const step=Number(btn.dataset.step)
      for(const b of all('button[data-series]',el))b.setAttribute('aria-pressed',String(b===btn))
      $('.chartTitle',el).textContent=btn.dataset.title
      $('.chartUnit',el).textContent=btn.dataset.unit
      all('.level .tick',el).forEach((n,i)=>n.textContent=String((3-i)*step))
      all('.column',el).forEach((bar,i)=>{
        bar.style.height=(series[i][0]/(step*3)*100)+'%'
        $('b',bar).textContent=series[i][1]
      })
      $('.chartAnnounce',el).textContent=btn.dataset.title+', '+btn.dataset.unit+'. '+series.map((pair,i)=>['2023–24','2024–25','2025–26'][i]+' '+pair[1]).join(', ')
    }
    film(el,all('button[data-series]',el),update,true)
  }
  function connect(page){
    const closeMenus=()=>all('.pull[open]',page).forEach(x=>x.open=false)
    all('.pull',page).forEach(el=>el.addEventListener('toggle',()=>{if(el.open)all('.pull',page).forEach(x=>{if(x!==el)x.open=false})}))
    page.addEventListener('click',e=>{if(!e.target.closest('.pull')||e.target.closest('a'))closeMenus()})
    page.addEventListener('focusin',e=>{if(!e.target.closest('.pull'))closeMenus()})
    page.addEventListener('keydown',e=>{if(e.key==='Escape'){let x=$('.pull[open]',page);if(x){closeMenus();$('summary',x).focus()}}})
    all('[data-tool]',page).forEach(tools)
    all('.plot',page).forEach(plot)
    all('[data-sequence]',page).forEach(sequence)
    all('[data-quick]',page).forEach(form=>{
      const [title,,,,,,fn,suffix]=Quick[form.dataset.quick][form.dataset.num]
      const draw=()=>{
        const [a,b]=all('input',form).map(x=>x.valueAsNumber)
        let error=![a,b].every(Number.isFinite)?'Fill in both values.':a<=0||b<0?'Use a positive first value and zero or more for the second.':Math.max(a,b)>1e12||a<0.0001?'Try smaller amounts or larger units.':/Seats|Orders|Accepted outputs/.test(form.textContent)&&!Number.isInteger(a)?'Use a whole count.':''
        const value=fn(a,b)
        $('output',form).textContent=error|| (Math.abs(value)>Number.MAX_SAFE_INTEGER?'Try smaller values.':title+' · '+(suffix?'':'₹')+value.toLocaleString('en-IN',{maximumFractionDigits:2})+(suffix||''))
      }
      form.oninput=draw;form.onreset=()=>setTimeout(draw);draw()
    })
    const catalogue=$('.catalogue',page)
    if(catalogue){
      const input=$('input',catalogue),entries=all('.entry',catalogue),more=$('.moreReads',catalogue)
      let count=6
      const display=()=>{
        const q=input.value.trim().toLowerCase()
        const filtered=entries.filter(x=>x.textContent.toLowerCase().includes(q))
        entries.forEach(x=>x.hidden=true)
        filtered.slice(0,count).forEach(x=>x.hidden=false)
        more.hidden=filtered.length<=count
        $('[role=status]',catalogue).hidden=!!filtered.length
        return filtered
      }
      input.oninput=()=>{count=6;display()}
      more.onclick=()=>{const n=count;count+=6;const row=display()[n];if(row)$('a',row).focus()}
      display()
    }
    live(page)
    const dialog=$('dialog',page)
    const search=$('input',dialog),list=$('.matches',dialog)
    const initial=all('[data-search]',dialog)
    const find=()=>{
      const q=search.value.toLocaleLowerCase('en-IN').trim()
      let n=0
      for(const a of initial){a.hidden=!a.dataset.search.includes(q);if(!a.hidden)n++}
      all('.externalMatch',list).forEach(a=>a.remove())
      if(q.length>=2){
        const rows=DeskFeed.pick(DeskFeed.merge(latestDispatch?.items||TBAData.dispatch.items,...Array.from(memory.values()).map(t=>t.items||[])).filter(x=>(x.source+' '+(x.heading||x.label)).toLowerCase().includes(q)),null,20)
        for(const x of rows){
          const a=element('a','','externalMatch')
          a.href=x.link;a.rel='noopener noreferrer';a.target='_blank'
          a.append(element('span',x.source+' · '+DeskFeed.when(x.when,true),'cap'),element('b',x.heading||x.label))
          list.append(a);n++
        }
      }
      $('.notFound',dialog).hidden=!!n
    }
    $('.find',page).addEventListener('click',()=>{closeMenus();search.value='';find();dialog.showModal();search.focus()})
    $('.dismiss',dialog).addEventListener('click',()=>dialog.close())
    dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('a'))dialog.close()})
    search.addEventListener('input',find)
    search.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();$('a:not([hidden])',list)?.click()}})
    page.addEventListener('click',e=>{
      const t=e.target.closest('a')
      if(t&&t.hash&&t.hash===location.hash)locate()
    })
  }
  const bundle=!!document.querySelector('body[data-bundle]')
  function locate(){
    for(const dlg of all('dialog[open]'))dlg.close()
    const target=location.hash.slice(1).split('/')
    if(bundle){
      const pages=all('[data-page]'),newpage=pages.find(x=>x.dataset.page===target[0])||pages[0]
      let old=current()
      if(old!==newpage)all('.plot,[data-sequence]',old).forEach(x=>x.dispatchEvent(new Event('stop-play')))
      for(const el of pages)el.hidden=el!==newpage
      document.title=newpage.dataset.title
      if(old!==newpage||target.length===1){scrollTo(0,0);$('main',newpage).focus({preventScroll:true})}
      target.shift()
    }
    checkPage()
    const id=target[0]
    if(!id)return
    const node=all('[id]',current()).find(el=>el.id===id)
    if(node){
      if(node.matches('details.row'))node.open=true
      const focus=node.matches('details')?$('summary',node):node
      if(!focus.hasAttribute('tabindex')&&!focus.matches('summary,button,a'))focus.tabIndex=-1
      focus.focus({preventScroll:true})
      node.scrollIntoView({block:'start'})
    }
  }
  all('[data-page]').forEach(connect)
  addEventListener('hashchange',locate)
  if(location.hash)locate()
  else checkPage()
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkPage()})
  addEventListener('scroll',reading,{passive:true})
})()

