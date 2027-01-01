// Shared in-browser and Node feed logic. External copy never becomes a TBA article.
const DeskFeed=(()=>{
  const air='https://newsonair.gov.in/wp-json/wp/v2/posts?'
  const queries={business:'categories=39',national:'categories=41706',tech:'categories=39,41706&search=artificial%20intelligence',start:'categories=39,41706&search=startup'}
  const endpoints=Object.fromEntries(Object.entries(queries).map(([k,q])=>[k,air+q+'&per_page=100&_fields=link,date_gmt,title'+(k==='business'?',_links,_embedded&_embed=wp:featuredmedia':'')]))
  const inc42='https://inc42.com/wp-json/wp/v2/posts?per_page=30&_embed=wp:featuredmedia'
  const releases={rbi:'https://www.rbi.org.in/pressreleases_rss.xml',rbin:'https://www.rbi.org.in/notifications_rss.xml',sebi:'https://www.sebi.gov.in/sebirss.xml',pib:'https://www.pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1&reg=3'}
  const hosts={Inc42:'inc42.com',Akashvani:'newsonair.gov.in',RBI:'rbi.org.in',SEBI:'sebi.gov.in',PIB:'pib.gov.in'}
  const papers={
    mint:['Mint','https://www.livemint.com/rss/companies','Companies, markets and the economy'],
    mintm:['Mint','https://www.livemint.com/rss/markets'],
    minte:['Mint','https://www.livemint.com/rss/economy'],
    bs:['Business Standard','https://www.business-standard.com/rss/companies-101.rss','Corporate reporting and company results'],
    et:['Economic Times','https://economictimes.indiatimes.com/rssfeeds/13352306.cms','Industry and business developments'],
    ie:['Indian Express','https://indianexpress.com/section/business/feed/','Business and public policy'],
    hindu:['The Hindu','https://www.thehindu.com/business/feeder/default.rss','Business and economic reporting']
  }
  for(const [id,[name,url]] of Object.entries(papers)){
    releases[id]=url
    hosts[name]=new URL(url).hostname.replace(/^www\./,'')
  }
  const fxURL='https://api.frankfurter.dev/v2/rate/USD/INR?providers=ECB'
  const validFX=x=>x?.base==='USD'&&x.quote==='INR'&&Number.isFinite(x.rate)&&x.rate>0&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&Date.parse(x.date)<=Date.now()
  const permitted=(link,source)=>{
    try{const u=new URL(link);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!!hosts[source]&&[hosts[source],'www.'+hosts[source]].includes(u.hostname)&&u.pathname.length>1}catch{return false}
  }
  // Manually written topic index. Keep source URLs and dates, discard all publisher text.
  const topics={
   'consumer-traps':[
    [/\b(?:credit cards?|EMIs?|loan rates?)/i,'Borrowing costs'],
    [/\b(?:(?:bank|card|service|processing|convenience|delivery|hidden|late) fees?\b|surcharges?|hidden charges|subscriptions?)/i,'Consumer charges'],
    [/\b(?:scams?|phishing)/i,'Avoiding scams'],
    [/digital lending|loan apps?/i,'Checking a digital lender'],
    [/unregulated|financial fraud|cyber fraud|fraudulent|misleading ad/i,'Consumer warnings and fraud prevention'],
    [/consumer protection|borrower|customer protection|consumer grievances?|ombudsman/i,'Customer rights and complaints'],
    [/\b(?:UPI|BHIM|digital payments?)\b/i,'Payment apps and everyday transfers']],
   'ai-and-tech':[
    [/\b(?:chatgpt|openai|anthropic|generative ai)/i,'Generative AI'],
    [/\b(?:software|technology|cloud computing)/i,'Business technology'],
    [/semiconductor|ai chips?/i,'Chipmaking and supply chains'],
    [/AI compute|\bGPUs?\b|data cent(?:re|er)s?/i,'Computing power for AI'],
    [/artificial intelligence|\bAI\b|IndiaAI/i,'Developments in artificial intelligence'],
    [/digital services|cyber security|cyber threats|data protection/i,'Security and digital services'],
    [/electronics|digital infrastructure/i,'Electronics and digital infrastructure']],
   'startups':[
    [/shut(?:ting)? down.*start.?up|start.?up.*(?:closure|shuts down)/i,'Startup closures'],
    [/fund of funds|alternative investment fund|venture capital/i,'Rules and funding for investment funds'],
    [/incubator|incubation|accelerator|seed fund/i,'Early funding and incubation'],
    [/start[ -]?ups?|entrepreneurship|\bfounders\b/i,'India’s startup ecosystem']],
   'rules-and-tax':[
    [/\b(?:tax(es|ation)?\b|TDS)/i,'Tax policy'],
    [/\b(?:compliance|regulat(ions?|ory)|notification)/i,'Regulatory changes'],
    [/\bGST\b|goods and services tax/i,'Goods and services tax'],
    [/income tax|direct tax|taxpayer/i,'Tax administration'],
    [/customs dut|import dut|tariff/i,'Customs rules and tariffs'],
    [/digital banking/i,'Digital banking requirements'],
    [/listing obligations|disclosure requirements/i,'Disclosure rules for companies'],
    [/foreign direct investment|FC-GPR/i,'Foreign investment filings']],
   markets:[
    [/market cap/i,'Changes in market value'],
    [/dow jones|nasdaq|S&P 500|US stock market/i,'US equity markets'],
    [/(?:delay|postpone).*results/i,'Earnings announcement delays'],
    [/\b(?:nifty|sensex|benchmark indices|stock market)/i,'Equity markets'],
    [/\b(?:bond yields?|government bonds?)/i,'Government bonds'],
    [/\b(?:mutual funds?)/i,'Mutual funds'],
    [/listing obligations/i,'What listed companies must disclose'],
    [/issue of capital|capital market/i,'Rules for raising capital'],
    [/disclosure norms|foreign portfolio|FPIs?\b/i,'Foreign portfolio investment'],
    [/financial stability/i,'Financial stability report'],
    [/depositories|clearing corporations|custodian/i,'How market infrastructure is regulated'],
    [/quarterly results|net profit|financial results|earnings/i,'Company results and earnings']],
   economy:[
    [/\b(?:rupee|forex|dollar)/i,'Currency markets'],
    [/\b(?:imports?\b|trade deficit)/i,'International trade'],
    [/\b(?:budget 2027|union budget)/i,'Union budget'],
    [/services (production|sector)/i,'Output in the services sector'],
    [/industrial growth|industrial production|manufacturing growth/i,'Industrial production'],
    [/inflation|consumer price index/i,'Inflation and price indices'],
    [/forex reserves|foreign exchange reserves/i,'India’s foreign exchange reserves'],
    [/GDP|econom(y|ic) growth/i,'Economic growth'],
    [/repo rate|monetary policy|policy rates?/i,'Monetary policy and borrowing'],
    [/bank credit|statement of position/i,'India’s banking system']],
   companies:[
    [/\b(?:acqui[rs]|merger|takeover)/i,'Deals and acquisitions'],
    [/\b(?:sales|deliveries)/i,'Sales and deliveries'],
    [/\b(?:plants?|factory|factories|manufacturing)/i,'Production capacity'],
    [/\b(?:airline|flight|aviation)/i,'Airline operations'],
    [/\b(?:CEO|resigns|appoints)/i,'Leadership changes'],
    [/\b(?:revenue|profits?|results)/i,'Company performance'],
    [/khadi|KVIC/i,'Khadi producers and their sales'],
    [/India Post|postal department|postal services/i,'Postal services and logistics'],
    [/BHIM|NPCI/i,'The network behind digital payments'],
    [/foreign direct investment|FC-GPR/i,'Overseas capital in Indian companies'],
    [/steel production|cement production|coal production/i,'Industrial producers'],
    [/net profit|quarterly results|turnover|sales growth|revenue growth/i,'Sales and reported profit'],
    [/fintech|MSMEs?|small enterprises/i,'Small firms and their operating environment']],
   'run-a-business':[
    [/\b(?:logistics|shipping costs?|freight)/i,'Freight and distribution'],
    [/\b(?:wages?|hiring|payroll)/i,'Staffing costs'],
    [/\b(?:retail|merchants?)/i,'Retail operations'],
    [/exporters|exports|agri-exports/i,'Markets for Indian exporters'],
    [/FTAs?\b|trade pacts?|trade agreements?|trade ties/i,'Using trade agreements'],
    [/digital payments?|BHIM|\bUPI\b/i,'Taking digital payments'],
    [/Vishwakarma|artisan/i,'Support for craftspeople'],
    [/MSME|small business/i,'Support for smaller businesses'],
    [/customer service|cross-border/i,'Cross-border banking services'],
    [/taxpayers|sourcing|supply chain/i,'Business administration']]
  }
  function classify(title,source,link,when,observed=false,dateOnly=false){
    if((source==="RBI"&&/[?&](?:prid|id)=(?:64291|64288|13819|13818)(?:&|$)/i.test(link))||link?.includes?.("rbi-to-introduce-forex-help-desks")||!permitted(link,source)||typeof title!=='string'||!Number.isFinite(when)||when>Date.now()+300000||when<Date.now()-86400000*90)return []
    const clean=title.replace(/&#?\w+;/g,' ').replace(/\s+/g,' ').trim()
    if(!clean||/gold price|silver price|stock price|commodit(y|ies) prices|share price|stock picks?|stocks to (buy|watch)|target price|buy or sell|auction|(?:\border in\b)|recovery certificate|court order|\bcricket\b/i.test(clean))return []
    const entity=clean.match(/\b(?:Tata Motors|Tata Steel|Tata|Maruti Suzuki|Maruti|Hyundai|Mahindra|Reliance|Adani|Infosys|TCS|HDFC Bank|ICICI Bank|SBI|Axis Bank|ITC|ONGC|SpiceJet|IndiGo|Air India|Zomato|Swiggy|Zepto|Blinkit|Ola|Uber|Flipkart|Amazon|Apple|Nvidia|Microsoft|OpenAI|Google|Meta|Tesla|RBI|SEBI|NPCI|Bajaj|Wipro|Paytm|PhonePe|BSNL|Airtel|Jio|Samsung|BYD|JSW|Vodafone Idea|Larsen & Toubro|Meesho|LG|BSE|NSE|GST Council|DMart|Hindustan Unilever|Honda|Toyota|Hero MotoCorp|TVS Motor|ITC Hotels|Nestle|Zerodha|Groww|Oyo|Coal India|Vedanta|Hindustan Zinc|IRCTC)\b/i)?.[0]
    const out=[]
    for(const [genre,rules] of Object.entries(topics)){
      const match=rules.find(([pattern])=>pattern.test(clean))
      if(match)out.push({source,link,when,genre,label:(entity?entity+' · ':'')+match[1],observed,dateOnly})
    }
    return out
  }
  const imageHosts=['inc42.com','asset.inc42.com','newsonair.gov.in','www.livemint.com','images.indianexpress.com','bsmedia.business-standard.com','th-i.thgim.com','img.etimg.com']
  function photo(src){
    try{
      const u=new URL(src)
      return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&imageHosts.includes(u.hostname)&&/\.(?:webp|jpe?g|png)$/i.test(u.pathname)?u.href:''
    }catch{return ''}
  }
  const headline=t=>String(t||'').replace(/<[^>]+>/g,'').replace(/&#(x[\da-f]+|\d+);/ig,(_,n)=>String.fromCodePoint(Math.min(1114111,parseInt(n.replace(/^x/i,'0x'))||32))).replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&rsquo;','’').replace(/\s+/g,' ').trim().slice(0,250)
  function rest(data,source='Akashvani'){
    if(!Array.isArray(data)||!data.length)throw Error('Empty news response')
    return data.flatMap(x=>{
      const t=headline(x?.title?.rendered),media=x?._embedded?.['wp:featuredmedia']?.[0]
      return classify(t,source,x?.link,Date.parse(x?.date_gmt+'Z')).map(row=>({...row,heading:t,photo:photo(media?.source_url)}))
    })
  }
  function merge(...groups){
    const byTopic=new Set(),byURL=new Set()
    return groups.flat().sort((a,b)=>b.when-a.when).filter(x=>{
      const tag=x.source+'|'+x.genre+'|'+(x.heading||x.label), key=x.genre+'|'+x.link
      if(byTopic.has(tag)||byURL.has(key)||!permitted(x.link,x.source))return false
      byTopic.add(tag);byURL.add(key);return true
    })
  }
  function pick(items,genre,limit=4){
    const list=[],seen=new Set()
    for(const it of items){
      if((genre&&it.genre!==genre)||seen.has(it.link))continue
      list.push(it);seen.add(it.link)
      if(list.length===limit)break
    }
    return list
  }
  const when=(ts,dateOnly=false)=>new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric',...dateOnly?{}:{hour:'numeric',minute:'2-digit'},timeZone:'Asia/Kolkata'}).format(ts)+(dateOnly?'':' IST')
  return {inc42,photo,headline,papers,hosts,fxURL,validFX,classify,rest,merge,pick,endpoints,releases,when,permitted}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=DeskFeed
