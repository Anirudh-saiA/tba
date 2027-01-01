// Run after node build.cjs. These tests do not contact external sites.
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const {execFileSync} = require('node:child_process')
const assert = require('node:assert/strict')
const {fields,calculate,rate} = require('../src/engine.js')
process.chdir(path.resolve(__dirname,'..'))
const read = file => fs.readFileSync(file,'utf8')
const example = name => fields[name].data.map(x => x[1])
const take = (key,...values) => calculate(key,values.length ? values : example(key))
const be = (...values)=>take('break-even',...values)
const emi = (...values)=>take('true-cost',...values)
const split = (...values)=>take('splitter',...values)
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' differs from '+b)
assert.equal(be().units,3000)
assert.equal(be('2,40,000',1,200,120).units,3001)
assert.equal(be(0,0,200,120).units,0)
assert.equal(be(0,0,100,100).units,0)
assert.equal(be(1.01,.99,1.01,.98).units,67)
assert.equal(be(1.00,0,.30,.20).units,10)
assert.equal(be(10000000000,10000000000,.01,0).units,2000000000000)
assert.match(be(20,0,100,100).error,/nothing/)
assert.match(be(20,0,100,110).error,/loses/)
assert.equal(split().left,1755300)
assert.equal(split().per100.toFixed(2),'23.98')
assert.equal(split(10,5,2,3).per100,0)
assert.equal(split(100,100,40,10).per100,-50)
assert.equal(split(400,0,0,0).per100,100)
assert.match(split(0,10,1,0).error,/zero/)
assert.equal(emi().extra,368000)
assert.equal(emi().total,2368000)
assert.equal(emi().annual.toFixed(2),'18.50')
assert.equal(emi(12000,0,0,1000,12).annual,0)
assert.equal(emi(13000,1000,400,1000,12).extra,40000)
assert.ok(emi(13000,0,0,1000,12).annual<0)
assert.ok(emi(13000,13000,0,1000,12).error)
assert.ok(emi(13000,0,13000,1000,12).error)
for(const months of [0,2.9,601])assert.ok(emi(13000,0,0,1000,months).error)
for(const term of [1,6,12,24,60,600]){
  const payment=12000*.01/(1-Math.pow(1.01,-term))
  const answer=rate(12000,payment,term)
  close(answer.monthly,1)
  close(answer.annual,100*(1.01**12-1))
}
let edge=0
for(const id in fields){
  for(const [i] of fields[id].data.entries()){
    for(const bad of ['', '−1',-1, ' ', '99999999999999','12.345','0/0','12,34','1e100']){
      const nums=example(id)
      nums[i]=bad
      const outcome=calculate(id,nums)
      assert.ok(outcome.error)
      assert.strictEqual(i,outcome.index)
      edge++
    }
  }
}
console.log('Passed calculations and '+edge+' input validation checks.')
const feed=require('../src/feed.js')
const snapshot=require('../src/dispatch.json')
const desks=require('../src/desks.json')
const pages=JSON.parse(read('site/assets/generated.json'))
assert.equal(Object.keys(fields).length,8)
for(const key in desks){
  assert.ok(pages.includes(key))
  assert.ok(pages.includes(desks[key][1]))
  assert.ok(feed.pick(snapshot.items,key).length)
}
assert.equal(take('report-card').ratio.toFixed(2),'18.97')
assert.equal(calculate('report-card',[49244,7823],{company:'infosys'}).ratio.toFixed(2),'15.89')
assert.equal(take('share',60,5,1).after,50)
assert.ok(take('share',101,5,1).error)
assert.equal(take('ai-value',10,9,500,1500).net,-100000)
assert.equal(take('ai-value',10,7,500,1500).net,0)
assert.equal(take('ai-value',10,2,500,1500).net,250000)
for(const [a,b,k] of [[25000000,100000000,'Micro'],[25000001,1,'Small'],[0,100000001,'Small'],[250000000,1000000000,'Small'],[250000001,1000,'Medium'],[100,1000000001,'Medium'],[1250000000,5000000000,'Medium'],[1250000001,0,'Above medium'],[0,5000000001,'Above medium']]) assert.equal(take('size',a,b).kind,k)
assert.ok(calculate('india',[1000],{role:2}).answer.includes('93,765.80'))
assert.ok(calculate('india',[100000],{role:1}).answer.includes('₹500'))
assert.ok(calculate('india',[100],{role:3}).answer.includes('107.90'))
assert.ok(take('india').answer.includes('106.17'))
assert.equal(feed.permitted('https://rbi.org.in.example.com/','RBI'),false)
assert.equal(feed.classify('Nagpur meeting','PIB','https://pib.gov.in/path',Date.now()).length,0)
assert.equal(feed.classify('Sensex stock price','Akashvani','https://newsonair.gov.in/path',Date.now()).length,0)
assert.equal(feed.merge(snapshot.items,snapshot.items).length,snapshot.items.length)

const site=Object.fromEntries(pages.map(k=>[k+'.html',read('site/'+k+'.html')]))
const preview=read('TBA-Classic.html')
new Function(preview.split('<script>')[1].split('</script>')[0])
const refs = JSON.parse(read('src/sources.json'))
const valid = new Set(Object.values(refs).map(x=>new URL(x[3]).href))
valid.add(feed.fxURL)
for(const [,url] of JSON.parse(read('src/socials.json')))valid.add(new URL(url).href)
for(const it of snapshot.items){
  assert.ok(feed.permitted(it.link,it.source))
  valid.add(new URL(it.link).href)
}
assert.ok(!preview.includes('127.0.0.1')&&!preview.includes('localhost')&&!preview.includes('portable-check'))
assert.ok(!/<(?:iframe|base)\b|<script[^>]+src=|<link[^>]+stylesheet|<img[^>]+src="(?!data:)/.test(preview))
assert.ok(!/url\((?!data:)/.test(preview.split('<style>')[1].split('</style>')[0]))
assert.ok(preview.includes('data:font/woff2')&&preview.includes('data:image/webp'))
console.log('Standalone HTML contains no localhost link, server or external asset dependency.')
let links=0
for(const [file,html] of [...Object.entries(site),['bundle',preview]]){
  const ids=Array.from(html.matchAll(/\sid="([^"]*)"/g),m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  assert.ok(html.includes('For learning only. Not investment advice.'))
  for(const [,url] of JSON.parse(read('src/socials.json')))assert.ok(html.includes('href="'+url+'"'),url)
  for(const [,link] of html.matchAll(/\s(?:src|href)="([^"]+)"/g)){
    if(link.startsWith('data:'))continue
    if(link.startsWith('https://')){
      assert.ok(valid.has(new URL(link.replaceAll('&amp;','&')).href),link)
      continue
    }
    links++
    if(file==='bundle'){
      assert.ok(link.startsWith('#'),link)
      const [p,anchor]=link.slice(1).split('/')
      assert.ok(pages.includes(p),p)
      if(anchor)assert.ok(anchor.startsWith(p+'-') && ids.includes(anchor),anchor)
    }else{
      const [f,anchor]=link.split('#')
      if(f)assert.ok(fs.existsSync('site/'+f),f)
      if(anchor)assert.ok(site[f||file]?.includes('id="'+anchor+'"'),file+' '+link)
    }
  }
}
assert.doesNotMatch(preview,/localStorage|sessionStorage|indexedDB|document\.cookie|XMLHttpRequest/)
console.log('Checked '+links+' internal links and assets across both formats.')
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tba-test-'))
try{
  for(const name of ['src','stories','site/assets','build.cjs'])fs.cpSync(name,path.join(temp,name),{recursive:true})
  fs.copyFileSync('site/parcels.html',path.join(temp,'site/parcels.html'))
  const drafts=[]
  for(const n of ['lead','electronics']){
    const f=path.join(temp,'stories',n+'.txt'),s=JSON.parse(read(f))
    drafts.push(s.title)
    s.status='draft'
    fs.writeFileSync(f,JSON.stringify(s))
  }
  execFileSync(process.execPath,['build.cjs'],{cwd:temp})
  const updated=read(path.join(temp,'TBA-Classic.html'))
  for(const draft of drafts)assert.ok(!updated.includes(draft))
  assert.ok(!fs.existsSync(path.join(temp,'site/parcels.html')))
  assert.ok(!updated.includes('href="#parcels'))
  console.log('A separate draft build omitted both withdrawn items and the old story page.')
}finally{
  fs.rmSync(temp,{recursive:true,force:true})
}
