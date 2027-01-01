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

