// Run node refresh.cjs to take a new snapshot and build. --watch repeats hourly.
const fs=require('node:fs'), path=require('node:path'), {execFileSync}=require('node:child_process')
const feed=require('./src/feed.js')
function xml(raw,id,now=Date.now()){
  const tag=(s,t)=>(s.match(new RegExp('<'+t+'>([\\s\\S]*?)</'+t+'>','i'))?.[1]||'').trim().replace(/^<!\[CDATA\[|\]\]>$/g,'').replaceAll('&amp;','&').trim()
  if(!/<rss\b/i.test(raw)||!/<item>/i.test(raw))throw Error('Missing RSS entries')
  return raw.split('<item>').slice(1,130).flatMap(s=>{
    const kind=feed.papers[id]?.[0]|| (id==='pib'?'PIB':id==='sebi'?'SEBI':'RBI')
    const link=tag(s,'link').replace(/^http:/i,'https:')
    const date=tag(s,'pubDate')
    let time=Date.parse(date)
    if(kind==='RBI'&&/:\d\d$/.test(date))time=Date.parse(date+' +0530')
    if(kind==='SEBI')time=Date.parse(date.replace(/(\d+ \w+), (\d+) \+0530/,'$1 $2 00:00:00 +0530'))
    if(!date&&kind==='PIB')time=now
    const heading=feed.headline(tag(s,'title'))
    const image=s.split('</item>')[0].match(/https:\/\/[\w.-]+\/[^<>"'\s]*?\.(?:jpg|webp|jpeg|png)/i)?.[0]
    return feed.classify(heading,kind,link,time,!date,kind==='SEBI').map(x=>feed.papers[id]?{...x,heading,photo:feed.photo(image)}:x)
  })
}
async function update(){
 process.chdir(__dirname)
 const file='src/dispatch.json'
 const before=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{sources:{},items:[]}
 const sources={...before.sources},all=[]
 let successes=0,fx=before.fx
 await Promise.all(Object.entries({inc42:feed.inc42,fx:feed.fxURL,...feed.endpoints,...feed.releases}).map(async ([k,url])=>{
   try{
     const response=await fetch(url,{signal:AbortSignal.timeout(22000),credentials:'omit',referrerPolicy:'no-referrer'})
     if(!response.ok)throw Error('HTTP '+response.status)
     const s=await response.text()
     if(s.length>3000000)throw Error('Feed too large')
     if(k==='fx'){
       const value=JSON.parse(s)
       if(!feed.validFX(value))throw Error('Invalid currency data')
       if(!fx||fx.date<=value.date)fx=value
       sources.fx=Date.now();successes++;return
     }
     const rows=k==='inc42'?feed.rest(JSON.parse(s),'Inc42'):feed.endpoints[k]?feed.rest(JSON.parse(s)):xml(s,k)
     const valid=rows.filter(x=>x.source!=='PIB'||/PRID=\d+/i.test(x.link))
     if(valid.length){
       for(const x of valid)if(x.observed)x.when=before.items.find(y=>y.link===x.link&&y.observed)?.when||x.when
       sources[k]=Date.now();all.push(...valid);successes++
     }
     console.log(k,valid.length,'topic matches')
   }catch(err){console.warn(k,'kept its previous snapshot.',err.message)}
 }))
 if(!successes){console.warn('No new items. Keeping prior snapshot.');return false}
 const replaced=new Set(all.map(x=>x.link))
 const items=feed.merge(all,before.items.filter(x=>!replaced.has(x.link)&&x.when>Date.now()-90*86400000))
 fs.writeFileSync(file+'.tmp',JSON.stringify({sources,items,fx},null,2)+'\n')
 fs.renameSync(file+'.tmp',file)
 console.log('Retained',items.length,'topic links in',new Set(items.map(i=>i.genre)).size,'sections')
 return true
}
module.exports={xml,update}
if(require.main===module){
 async function run(){
  try{if(!await update())throw Error('No feeds reachable');if(!process.argv.includes('--only'))execFileSync(process.execPath,['build.cjs'],{cwd:__dirname,stdio:'inherit'})}
  catch(e){console.error(e.message);if(!process.argv.includes('--watch'))process.exitCode=1}
  if(process.argv.includes('--watch'))setTimeout(run,3600000)
 }
 run()
}
