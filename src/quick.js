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
