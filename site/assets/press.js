// Integer paise for all currency inputs. No network or persistence.
const TBAEngine = (() => {
  const count = new Intl.NumberFormat('en-IN', {maximumFractionDigits:0})
  const decimal = new Intl.NumberFormat('en-IN', {minimumFractionDigits:2,maximumFractionDigits:2})
  const num = n => Number.isInteger(n) ? count.format(n) : decimal.format(n)
  const money = p => '₹' + num(p/100)
  const rounded = n => decimal.format(n)
  const fields = {
    'break-even': {title:'Break-even Finder', genre:'Run a business', source:'lab', intro:'An X-ray lab, one year. Replace these with your own figures for the same period.',data:[
      ['Fixed costs',240000],['Profit wanted',0],['Price per item',200],['Cost per item',120]
    ]},
    'true-cost': {title:'True Cost Checker',genre:'Consumer traps',source:'loan',intro:'Use the cash price, the amount paid today and all equal monthly instalments.',data:[
      ['Cash price',20000],['Down payment',0],['Upfront fees',400],['Monthly EMI',970],['Months',24]
    ]},
    'splitter': {title:'₹100 Splitter',genre:'Companies',source:'tcs',intro:'TCS, Jul–Sep 2026, in ₹ crore. Use one unit for every entry. Enter 0 for unused costs.',data:[
      ['Sales',73188],['Direct costs',44470],['Selling & admin',11165],['Other costs',0]
    ]}
  }
  const reports={
    tcs:{name:'TCS',data:[[73188,13884],[65799,12075]]},
    infosys:{name:'Infosys',data:[[49244,7823],[44490,7364]]}
  }
  const baskets=[
    ['Shop owner','Price of basket (₹)',100,'cpi','Nov 2026','CPI inflation',6.17],
    ['Borrower','Outstanding loan (₹)',100000,'policy','4 Dec 2026','Repo rate',6],
    ['Importer','Dollar invoice ($)',1,'fx','31 Dec 2026','Rupees per dollar',93.7658],
    ['Student','Earlier output index',100,'gdp','Jul–Sep 2026','Real GDP growth',7.9]
  ]
  Object.assign(fields,{
    'report-card':{title:'Company Report Card',genre:'Markets',source:'tcs',intro:'Compare the September quarters. Use the filed numbers or enter your own figures in ₹ crore.',data:[['Sales',73188],['Owners’ profit',13884]]},
    india:{title:'India in 4 Numbers',genre:'Economy',source:'cpi',intro:'Choose a perspective and change the amount to see how one economic figure works.',data:[['Price of basket (₹)',100]]},
    share:{title:'Share Calculator',genre:'Startups',source:'share',intro:'One new equity round. Use the same money unit for the valuation and the amount raised.',data:[['Your current stake',100,'%'],['Value before','5000000','₹'],['Money raised',1000000,'₹']]},
    size:{title:'Business Size Checker',genre:'Rules and tax',source:'msme',intro:'Use rupees. Include plant, machinery or equipment and combined yearly turnover excluding exports for one PAN.',data:[['Eligible investment',25000000],['Turnover in India',100000000]]},
    'ai-value':{title:'Is This AI Worth It?',genre:'AI and tech',source:'study',intro:'A practice budget for one month. Count time saved before review, then enter the extra checking time separately.',data:[['Hours saved',10,'h'],['Hours checking',2,'h'],['Value per hour',500],['Monthly price',1500]]}
  })
  function more(id,p,context){
    const val=n=>num(n/100), pct=n=>n>0&&n<.005?'<0.005%':rounded(n)+'%'
    if(id==='report-card'){
      const [sales,gain]=p, ratio=gain/sales*100
      const company=reports[context.company]||reports.tcs
      const year=context.previous?'2025':'2026', raw=company.data[context.previous?1:0]
      const used=raw[0]*100===sales&&raw[1]*100===gain
      const subject=used?company.name:'Your business'
      const source=context.company==='infosys'?'infosys':'tcs'
      return {ratio,source,used,answer:subject+' kept '+(gain>0&&ratio<.005?'less than ₹0.005':'₹'+rounded(ratio))+' in profit for each ₹100 of sales.',
        segments:[['Rest of sales',Math.max(0,sales-gain),money(Math.max(0,sales-gain))+' cr'],['Owners’ profit',gain,money(gain)+' cr']],
        caption:'Sales of '+money(sales)+' crore '+(used?'in Jul–Sep '+year:'in your example')+'. '+(gain>sales?'Profit exceeds sales. Check for other income and confirm the units.':'Profit is after tax and non-controlling interests.'),
        lines:['Profit per ₹100 = profit attributable to owners ÷ sales × 100.',val(gain)+' ÷ '+val(sales)+' × 100 ≈ ₹'+rounded(ratio)+' per ₹100.','Reference for '+company.name+', Jul–Sep '+year+' in ₹ crore. Sales '+num(raw[0])+', owners’ profit '+num(raw[1])+'. Both are transcribed from the consolidated results.','The difference between revenue and owners’ profit includes expenses, other income, tax and the share due to other owners.']}
    }
    if(id==='india'){
      const i=Number(context.role)||0,[role,label,def,source,period,tag,rate]=baskets[i]
      const x=p[0]/100
      const blocks=[
        {answer:'The same basket would cost '+money(p[0]*1.0617)+' if its price rose in line with inflation.',labels:['Earlier cost','Rise'],parts:[x,x*.0617],caption:'Your supplier’s price can move differently from the national index.',formula:money(p[0])+' × (1 + 6.17 ÷ 100) ≈ '+money(p[0]*1.0617)+'. The input is last year’s price.'},
        {answer:'A full pass-through would add '+money(p[0]*.005)+' in interest over a year.',labels:['At 5.50%','Added at 6%'],parts:[x*.055,x*.005],caption:'A rate change of 0.50 percentage points, with a constant loan balance and no repayments. Actual spreads and reset dates vary.',formula:money(p[0])+' × (6.00 − 5.50) ÷ 100 = '+money(p[0]*.005)+'. The chart compares the two policy rates on the same balance.'},
        {answer:'A $'+num(x)+' invoice comes to '+money(p[0]*93.7658)+' before bank charges.',labels:['At the reference rate'],parts:[x*93.7658],caption:'Banks add their own exchange margins and charges. This is a dated reference rate.',formula:'$'+num(x)+' × ₹93.7658 per dollar ≈ '+money(p[0]*93.7658)+'. We use the unrounded rate.'},
        {answer:'An output index of '+num(x)+' becomes '+num(x*1.079)+' with this growth rate.',labels:['Earlier level','Growth'],parts:[x,x*.079],caption:'Real growth removes the effect of price changes. This illustrates the past year, without predicting the next one.',formula:num(x)+' × (1 + 7.9 ÷ 100) ≈ '+num(x*1.079)+' at the published growth rate.'}
      ]
      const z=blocks[i]
      return {answer:z.answer,caption:z.caption,source,lines:[z.formula],segments:z.parts.map((n,j)=>[z.labels[j],n,(i===3?'':'₹')+num(n)]),indicator:i}
    }
    if(id==='share'){
      const [stake,pre,funds]=p
      if(stake>10000)return {index:0,error:'Your stake must be between 0% and 100%.'}
      if(!pre)return {index:1,error:'Enter a positive pre-money valuation.'}
      const after=stake/100*pre/(pre+funds),investors=funds/(pre+funds)*100
      const others=(100-stake/100)*pre/(pre+funds)
      return {after,answer:'Your stake goes from '+val(stake)+'% to '+pct(after)+' after this round.',
        segments:[['New investor',investors,pct(investors)],['Your stake',after,pct(after)],['Other holders',others,pct(others)]],
        caption:'The company is valued at '+money(pre+funds)+' after the new cash. '+(funds?'Your share count stays the same.':'With no new cash, ownership is unchanged.'),
        lines:['New stake = old stake × value before ÷ (value before + money raised).',val(stake)+'% × '+money(pre)+' ÷ ('+money(pre)+' + '+money(funds)+') ≈ '+pct(after)+'.','Investor = '+money(funds)+' ÷ '+money(pre+funds)+' × 100 ≈ '+pct(investors)+'. Other existing holders keep the same fraction of their old stake that you do.','Assumes one issue at a single price, with no convertible debt, transfers, special rights or new employee pool.']}
    }
    if(id==='size'){
      const [investment,turnover]=p,cr=1000000000
      const bands=[['Micro',2.5,10],['Small',25,100],['Medium',125,500]]
      const chosen=bands.find(([,a,b])=>investment<=a*cr&&turnover<=b*cr)
      const [,a,b]=chosen||bands[2]
      const kind=chosen?chosen[0]:'Above medium'
      return {kind,answer:chosen?'Your figures fit the '+kind.toLowerCase()+' enterprise limits.':'At least one amount is above the medium enterprise limit.',
        segments:[],meters:[['Investment',investment/(a*cr),money(investment)+' of ₹'+a+' cr'],['Turnover',turnover/(b*cr),money(turnover)+' of ₹'+b+' cr']],
        caption:'Both limits must be met. '+(!investment&&!turnover?'Both amounts are zero. Check that you have counted all eligible units. ':'')+'This estimates the size band. Confirm formal status on Udyam.',
        lines:['Check both amounts against each pair of ceilings, starting at micro. Equality qualifies. Use ₹1 crore = ₹1,00,00,000.','Your investment is '+money(investment)+' and domestic turnover is '+money(turnover)+'.',...bands.map(([label,x,y])=>label+' — investment ≤ ₹'+x+' crore ('+(investment<=x*cr?'fits':'over')+'), turnover ≤ ₹'+y+' crore ('+(turnover<=y*cr?'fits':'over')+').'),'S.O. 1364(E) applies from 1 April 2025. Combine eligible units under one PAN and exclude export turnover. Official valuations and transition rules also apply.']}
    }
    if(id==='ai-value'){
      const [saved,checked,worth,price]=p
      if(saved>74400||checked>74400)return {index:saved>74400?0:1,error:'For one person, enter at most 744 hours in a month (31 × 24).'}
      const gross=saved*worth/100,cost=checked*worth/100+price
      const net=(saved-checked)*worth/100-price
      const negative=net<0,amount=net&&Math.abs(net)<.5?'less than ₹0.005':money(Math.abs(net))
      return {net,answer:net===0?'The time saved just covers review and the subscription.':negative?'You fall short by '+amount+' a month.':'You gain '+amount+' a month in time value after costs.',
        segments:[],meters:[['Time saved',gross/Math.max(1,gross,cost),money(gross)],['Checking + price',cost/Math.max(1,gross,cost),money(cost)]],
        caption:'Time value only. '+(!worth?'An hour valued at zero has no cash benefit. ':'')+'The benefit depends on how you use those hours.',
        lines:['Monthly value = (hours saved − extra checking hours) × hourly value − monthly price.','('+val(saved)+' − '+val(checked)+') × '+money(worth)+' − '+money(price)+' = '+(negative?'−':'')+amount+'.','Gross value = '+val(saved)+' × '+money(worth)+' ≈ '+money(gross)+'. Review and price = '+val(checked)+' × '+money(worth)+' + '+money(price)+' ≈ '+money(cost)+'.','Use one person’s time and include all recurring usage charges. If saved time is already net of review, use zero checking hours.']}
    }
  }

  function parse(value,label){
    let a=String(value??'').trim()
    if(a.length>32)return {error:'Entry too long. Use a smaller value.'}
    let months=label==='Months'
    if(!a)return {error:'Fill in '+label.toLowerCase()+' to see the answer.'}
    if(a.includes('-')||a.includes('−'))return {error:label+' cannot be negative.'}
    if(a.includes(',')&&!/^(?:\d{1,3}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+)(?:\.\d{0,2})?$/.test(a))return {error:'Check the commas in '+label.toLowerCase()+'.'}
    a=a.replaceAll(',','')
    if(months&&!/^\d+$/.test(a))return {error:'Use a whole number of months.'}
    if(!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(a))return {error:'Use numbers with up to two decimal places for '+label.toLowerCase()+'.'}
    if(months&&(Number(a)<1||Number(a)>600))return {error:'Use a term from 1 to 600 months.'}
    if(!months&&Number(a)>1e10)return {error:'Amount too large. Enter 10,00,00,00,000 or less.'}
    const p=months?Number(a):Math.round(Number(a)*100)
    if(!p&&['Sales','Price per item','Cash price','Monthly EMI'].includes(label))return {error:label+' must be greater than zero.'}
    return {p}
  }
  // Solve for the log of the monthly accumulation factor. The log scale
  // works for subsidies and avoids overflow for large positive yields.
  function rate(principal,payment,n){
    if(principal===payment*n)return {monthly:0,annual:0}
    let a=-40,b=40
    for(let i=0;i<128;i++){
      const t=(a+b)/2
      const pv=payment*(t===0?n:-Math.expm1(-n*t)/Math.expm1(t))
      if(pv>principal)a=t
      else b=t
    }
    return {monthly:Math.expm1((a+b)/2)*100,annual:Math.expm1(6*(a+b))*100}
  }
  function calculate(id,values,context={}){
    const spec=fields[id]
    let p=[]
    for(const [i,[label]] of spec.data.entries()){
      const x=parse(values[i],id==='india'?baskets[context.role||0][1]:label)
      if(x.error)return {...x,index:i}
      p.push(x.p)
    }
    if(!['break-even','true-cost','splitter'].includes(id))return more(id,p,context)
    if(id==='break-even'){
      const [fixed,profit,price,cost]=p
      const contribution=price-cost
      if(contribution<=0){
        if(!fixed&&!profit)return {answer:'With no fixed costs or target, zero sales break even.',segments:[],lines:['Fixed costs and desired profit are both zero. Selling zero units meets the target. Each sale '+(contribution<0?'loses '+money(-contribution):'adds nothing')+'.'],units:0}
        return {error:contribution===0?'Each sale leaves nothing for the target. Raise the price or lower the unit cost.':'Each sale loses '+money(-contribution)+'. The target cannot be reached at this price.',index:3}
      }
      const units=Math.ceil((fixed+profit)/contribution)
      const bare=Math.ceil(fixed/contribution)
      const output = units*contribution-fixed
      return {units,bare,answer:units===0?'You already break even at zero sales.':'You need '+count.format(units)+(units===1?' sale':' sales')+(profit?' to earn at least '+money(profit)+'.':' to break even.'),
        segments:[['Fixed costs',fixed,money(fixed)],['Profit at target',output,money(output)]],
        caption:'Each sale contributes '+money(contribution)+' after its unit cost.',
        lines:['Round up (fixed costs + desired profit) ÷ (price − cost per item).','('+money(fixed)+' + '+money(profit)+') ÷ ('+money(price)+' − '+money(cost)+') = '+count.format(units)+' whole sales after rounding up.','Break-even alone takes '+count.format(bare)+' sales. At the target, '+count.format(units)+' × '+money(contribution)+' − '+money(fixed)+' = '+money(output)+' in profit.','Assumes the same selling price and unit cost on every sale.']}
    }
    if(id==='true-cost'){
      const [cash,down,fee,emi,n]=p
      if(down>=cash)return {error:'The down payment must be less than the cash price.',index:1}
      const net=cash-down-fee
      if(net<=0)return {error:'Upfront fees and the down payment must leave a positive amount financed.',index:2}
      const total=emi*n+fee+down,extra=total-cash
      const {monthly,annual}=rate(net,emi,n)
      if(!Number.isFinite(annual)||annual>1e6||annual<=-99.995)return {error:'This rate is outside the display range. Check the payment, fee and term.',index:3}
      const pct=Math.abs(annual)>0&&Math.abs(annual)<.005?(annual<0?'between −0.005% and 0%':'under 0.005%'):rounded(annual)+'%'
      return {total,extra,annual,monthly,answer:(extra>0?'You pay '+money(extra)+' extra':extra<0?'You pay '+money(-extra)+' less than cash':'You pay the cash price')+', at '+pct+' effective yearly interest.',
        segments:extra>=0?[['Cash price',cash,money(cash)],['Extra',extra,money(extra)]]:[['Total paid',total,money(total)],['Saving',-extra,money(-extra)]] ,
        caption:'Total paid over '+n+(n===1?' month':' months')+' including upfront costs is '+money(total)+'.',
        lines:['Total paid = down payment + upfront fees + monthly EMI × months.',money(down)+' + '+money(fee)+' + '+money(emi)+' × '+n+' = '+money(total)+'. Subtract '+money(cash)+' to get '+(extra<0?'−':'')+money(Math.abs(extra))+'.',
          'Net financed = '+money(cash)+' − '+money(down)+' − '+money(fee)+' = '+money(net)+'.',
          'We find the monthly rate r that makes the present value of all payments equal the net amount financed. Each payment is discounted by the time until it is due.',
          money(net)+' = sum of '+money(emi)+' ÷ (1 + r)ᵏ for months k = 1 to '+n+'. Monthly rate ≈ '+monthly.toFixed(6)+'%.',
          'Effective yearly rate = ((1 + r)¹² − 1) × 100 ≈ '+pct+'. We compound the unrounded monthly rate. A lender’s stated APR may use a different annualisation convention.',
          'Assumes fees paid today and equal payments starting one month from now. Include all required upfront charges. Do not count financed fees twice. No final lump sum. A negative rate means these payments total less than the cash price.']}
    }
    const [sales,...costs]=p,total=costs.reduce((a,b)=>a+b,0),left=sales-total
    const per=p=>p/sales*100
    const quote=p=>p!==0&&per(Math.abs(p))<.005?'less than ₹0.005':'₹'+rounded(per(Math.abs(p)))
    const names=['Direct','Selling & admin','Other']
    return {left,per100:per(left),answer:left===0?'Your costs use all ₹100 of sales.':(left>0?'You keep ':'You lose ')+quote(left)+' per ₹100 of sales.',
      segments:[...costs.map((p,i)=>[names[i],p,quote(p)]),['Left',Math.max(left,0),left>0?quote(left):'₹0']],
      caption:left<0?'Costs exceed sales by '+num(-left/100)+' in your chosen units. The bar shows total costs.':'The bar divides ₹100 of sales. Only the costs you enter are deducted.',
      lines:['Each amount per ₹100 = cost ÷ sales × 100. Inputs are in the same units, ₹ crore in the example.',...costs.map((p,i)=>names[i]+' — '+num(p/100)+' ÷ '+num(sales/100)+' × 100 ≈ '+quote(p)+'.'),
        'Remaining = ('+num(sales/100)+' − '+num(total/100)+') ÷ '+num(sales/100)+' × 100 ≈ '+(left<0?'−':'')+quote(left)+'.','Calculations use full precision. Rounding individual slices may give a small difference. In the TCS example, the amount left is operating profit before other income and tax.']}
  }
  return {fields,calculate,rate,reports,baskets}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=TBAEngine

;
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
;
const Quick={
 markets:[['Sales growth','Previous sales ₹',50000,'Current sales ₹',60000,'(Current ÷ previous − 1) × 100',(a,b)=>100*(b/a-1),'%'],['Profit margin','Sales ₹',75000,'Net profit ₹',9000,'Profit ÷ sales × 100',(a,b)=>100*b/a,'%']],
 economy:[['Dollar invoice','Invoice USD',200,'Rupees per dollar',90,'Dollars × exchange rate before fees',(a,b)=>a*b],['Basket cost','Basket today ₹',4000,'Price rise %',5,'Basket × (1 + rise ÷ 100)',(a,b)=>a*(1+b/100)]],
 companies:[['Markup','Unit cost ₹',80,'Selling price ₹',100,'(Price ÷ cost − 1) × 100',(a,b)=>100*(b/a-1),'%'],['Revenue per order','Orders',250,'Revenue ₹',80000,'Revenue ÷ orders',(a,b)=>b/a]],
 startups:[['Cash runway','Monthly net spend ₹',50000,'Cash ₹',320000,'Cash ÷ monthly net spend at a steady pace',(a,b)=>b/a,' months'],['Post-money value','Pre-money ₹',5000000,'New capital ₹',1000000,'Pre-money + fresh equity capital',(a,b)=>a+b]],
 'run-a-business':[['Contribution per sale','Price ₹',250,'Variable cost ₹',170,'Price − variable cost before overheads',(a,b)=>a-b],['Reorder point','Units used daily',14,'Delivery days',4,'Daily use × delivery days, rounded up without safety stock',(a,b)=>Math.ceil(a*b),' units']],
 'rules-and-tax':[['Add GST','Before tax ₹',1000,'Applicable rate %',18,'Base × (1 + rate ÷ 100)',(a,b)=>a*(1+b/100)],['Remove GST','Including tax ₹',1180,'Applicable rate %',18,'Total ÷ (1 + rate ÷ 100)',(a,b)=>a/(1+b/100)]],
 'ai-and-tech':[['Cost per usable output','Accepted outputs',75,'Total spend ₹',1500,'Spend ÷ accepted outputs',(a,b)=>b/a],['Team subscription','Seats',5,'Monthly price per seat ₹',1200,'Seats × unit price before tax',(a,b)=>a*b]],
 'consumer-traps':[['Price per 100 g','Weight in grams',350,'Pack price ₹',99,'Pack price ÷ weight × 100',(a,b)=>b/a*100],['Checkout surcharge','Listed price ₹',500,'Final bill ₹',570,'Final bill − listed price including all extras',(a,b)=>b-a]]
}
if(typeof module!=='undefined')module.exports=Quick
;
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
      if(DeskFeed.validFX(fx)&&fx.date>='2026-12-31')all('[data-rate]').forEach(el=>el.textContent='USD / INR ₹'+fx.rate+' · ECB · '+DeskFeed.when(Date.parse(fx.date),true))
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

