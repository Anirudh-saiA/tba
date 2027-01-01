// Small editorial illustrations for the step-by-step business diagrams.
const drawings={
 invoice:'M13 6h24v36l-4-3-4 3-4-3-4 3-4-3-4 3z M18 14h14M18 20h8m-8 6h14',
 bank:'M4 17 24 6l20 11H4m4 20h32M5 42h38M12 21v12m8-12v12m8-12v12m8-12v12',
 tag:'M5 7h19l19 19-17 17L5 22ZM14 14a3 3 0 1 0 .01 0M21 19l9 9',
 chart:'M6 5v36h36M13 34V23h5v11zm10 0V14h5v20zm10 0V8h5v26z',
 rate:'M10 39 38 9M10 14a6 6 0 1 0 12 0 6 6 0 1 0-12 0M26 34a6 6 0 1 0 12 0 6 6 0 1 0-12 0',
 clock:'M24 5a19 19 0 1 0 .01 0M24 13v12l10 5',
 box:'M5 15 24 5l19 10v19L24 44 5 34ZM5 15l19 10 19-10M24 25v19M15 10l19 10v8',
 coins:'M6 15a14 6 0 1 0 28 0 14 6 0 1 0-28 0M6 15v17c1 7 24 8 28 1V15M6 23c1 7 26 7 28 0',
 split:'M24 4a20 20 0 1 0 20 20H24ZM30 4v14h14Q41 7 30 4M24 24 12 39',
 check:'M9 6h30v36H9ZM15 14h17M15 20h12M16 30l5 5 12-11',
 chip:'M9 9h30v30H9ZM16 16h16v16H16ZM15 4v5m9-5v5m9-5v5M15 39v5m9-5v5m9-5v5M4 15h5m-5 9h5m-5 9h5m30-18h5m-5 9h5m-5 9h5',
 shop:'M6 20v21h36V20M4 20 10 7h28l6 13Q39 28 32 20q-8 8-16 0Q9 28 4 20M13 41V29h8v12m6-12h10v6H27zM16 20l2-13m14 13L30 7',
 truck:'M4 11h24v22H4ZM28 18h9l7 9v6H28ZM11 38a4 4 0 1 0 8 0 4 4 0 1 0-8 0M31 38a4 4 0 1 0 8 0 4 4 0 1 0-8 0'
}
const tracks={
 'markets':[['invoice','Sales','Start with the money billed for work.'],['coins','Costs & tax','Account for expenses, other income, tax and minority interests.'],['rate','Margin','Divide owners’ profit by sales to see what each ₹100 earned.']],
 'economy':[['bank','RBI decision','The central bank changes its policy rate.'],['clock','Reset date','The next reset is when the benchmark can affect a floating loan.'],['invoice','Loan bill','Check the revised payment and term against the contract.']],
 'companies':[['box','Bookings','Count the domestic parcels booked in one financial year.'],['coins','Revenue','Add up the revenue from those same parcels.'],['split','Per parcel','Divide revenue by bookings. The mix of deliveries can change that average.']],
 'startups':[['split','Your stake','Start with your share of all the existing shares.'],['coins','New capital','When a company issues shares, the investor’s cash goes to the company.'],['rate','New stake','The total share count grows. Your original shares now cover a smaller fraction.']],
 'run-a-business':[['shop','Sale','Start with the amount the customer pays you.'],['truck','Unit cost','Subtract what you spend to make and deliver that item.'],['chart','Break-even','Count how many contributions it takes to cover your fixed costs.']],
 'rules-and-tax':[['shop','Investment','Combine eligible plant, machinery and equipment under the same PAN.'],['invoice','Turnover','Use the applicable turnover after excluding exports.'],['check','Size band','Choose the smallest category that fits both values.']],
 'ai-and-tech':[['chip','Draft','Time the task before and after using AI.'],['check','Review','Subtract time spent checking and correcting the output.'],['coins','Value','Price the remaining hours and subtract the monthly subscription.']],
 'consumer-traps':[['tag','Cash price','Start with what you would pay in cash today.'],['invoice','EMIs & fees','Add the down payment, fees and all monthly instalments.'],['coins','Extra paid','Take away the cash price to see what the credit costs.']]
}
function diagram(key){
 const track=tracks[key]
 return `<div class="sequence" aria-label="Illustrated explanation" data-sequence>
 <div class="between"><h2>How it works</h2><button type="button" class="runMovie" data-play><i aria-hidden="true"></i><span>Play</span></button></div>
 <div class="steps">${track.map(([symbol,label,detail],i)=>`<button type="button" data-step-text="${detail}" aria-pressed="${i===0}"><span><svg aria-hidden="true" width="42" height="42" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="${drawings[symbol]}"/></svg></span>${label}</button>`).join('')}</div>
 <p class="sceneCopy" aria-live="polite">${track[0][2]}</p></div>`
}
module.exports={diagram}
