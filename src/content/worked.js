// Worked examples, question-and-answer format. Keyed by card id; build.js sets card.ex from here.
// q: full question data (everything needed, no "as above"); req: what's required;
// steps: [{ d: the working, w: why }]; pattern: the reusable method.
const { T, UL } = require('../h.js');

module.exports = {

/* ---------------- Chapter 1 ---------------- */
'c1-c05': {
  title: 'Café sandwich: who bears the tax?',
  q: UL([
    'A café sells a sandwich for <b>$6</b> plus <b>20% sales tax</b>, so the customer pays $7.20',
    'The café collects the <b>$1.20</b> tax and pays it over to the tax authority',
  ]),
  req: 'State who has the formal incidence and who has the effective incidence, and whether the tax is direct or indirect.',
  steps: [
    { d: 'Formal incidence: the <b>café</b>', w: 'Formal incidence = who is legally required to pay the tax over. The café sends the $1.20 to the authority.' },
    { d: 'Effective incidence: the <b>customer</b>', w: 'Effective incidence = who actually bears the cost. The $1.20 is in the price the customer pays, so it comes out of their pocket.' },
    { d: 'The tax is <b>indirect</b>', w: 'The person who pays it over (café) is not the person who bears it (customer). Different people = indirect.' },
  ],
  pattern: 'Ask "who sends the money to the authority?" (formal) and "whose pocket is it really from?" (effective). If they differ, the tax is indirect.',
},

'c1-c07': {
  title: 'A and B: classify the tax',
  q: UL([
    'Taxpayer A earns <b>$40,000</b> and pays <b>$4,000</b> tax',
    'Taxpayer B earns <b>$80,000</b> and pays <b>$6,400</b> tax',
  ]),
  req: 'Is the tax progressive, proportional or regressive?',
  steps: [
    { d: 'A’s effective rate = 4,000 ÷ 40,000 = <b>10%</b>', w: 'The classification depends on tax as a % of income, not the dollar amount.' },
    { d: 'B’s effective rate = 6,400 ÷ 80,000 = <b>8%</b>', w: 'Same calculation for the higher earner.' },
    { d: 'The rate falls (10% → 8%) as income rises → <b>regressive</b>', w: 'Rate rises with income = progressive; stays the same = proportional; falls = regressive. B pays more dollars, but that doesn’t matter.' },
  ],
  pattern: 'Work out tax ÷ income for each person, then see which way the % moves as income goes up.',
},

'c1-c11': {
  title: 'Bread supply chain: VAT at each stage',
  q: UL([
    'VAT rate: <b>20%</b>. All prices below are net of VAT',
    'Grower sells wheat to the miller for <b>1,000</b> (the grower has no purchases)',
    'Miller sells flour to the baker for <b>2,500</b>',
    'Baker sells bread to consumers for <b>4,000</b>',
  ]),
  req: 'Calculate the VAT each business pays to the authority, and the total.',
  steps: [
    { d: 'Grower: output 20% × 1,000 = 200; input 0 → pays <b>200</b>', w: 'VAT payable = output tax (charged on sales) − input tax (paid on purchases). The grower bought nothing.' },
    { d: 'Miller: output 20% × 2,500 = 500; input (200) → pays <b>300</b>', w: 'The miller’s input tax is the 200 the grower charged it.' },
    { d: 'Baker: output 20% × 4,000 = 800; input (500) → pays <b>300</b>', w: 'The baker’s input tax is the 500 the miller charged it.' },
    { d: 'Total = 200 + 300 + 300 = <b>800</b> = 20% × 4,000', w: 'Each business only pays on the value it added. Added up, the total equals VAT on the final price, so the consumer bears all of it.' },
  ],
  pattern: 'For each business: 20% × its sales − 20% × its purchases. The total always equals 20% × the final consumer price.',
},

'c1-c13': {
  title: 'VAT inside a $124 price',
  q: UL([
    'A product costs <b>$124</b>, and that price <b>includes</b> VAT',
    'VAT rate: <b>20%</b>',
  ]),
  req: 'Calculate the VAT included in the price.',
  steps: [
    { d: 'Gross = net × 1.20, so 124 = 120% of net', w: 'The 20% is charged on the net price. $124 is the net price plus the tax, so it is 120% of net, not 100%.' },
    { d: 'VAT = 124 × 20/120 = 124 ÷ 6 = <b>$20.67</b> (net $103.33)', w: 'The VAT is 20 parts out of 120. At 20% that is always gross ÷ 6.' },
  ],
  pattern: 'Price given excluding VAT: × r. Price given including VAT: × r/(1 + r), which is ÷ 6 at 20%.',
},

'c1-c17': {
  title: 'Avoidance or evasion?',
  q: UL([
    '(a) A company sets up a subsidiary in a low-tax country to cut its tax bill, following all the rules',
    '(b) A shop owner leaves cash sales off the tax return',
    '(c) A company claims a deduction for an expense it knows is not deductible',
  ]),
  req: 'Classify each as tax avoidance or tax evasion.',
  steps: [
    { d: '(a) <b>Avoidance</b>', w: 'It is within the law, so it’s avoidance. The risk is to reputation (“not paying a fair share”), not prosecution.' },
    { d: '(b) <b>Evasion</b>', w: 'Deliberately hiding income breaks the law.' },
    { d: '(c) <b>Evasion</b>', w: 'They <i>know</i> it isn’t deductible, so it’s a deliberate false claim. An honest mistake would not be evasion.' },
  ],
  pattern: 'Legal = avoidance (reputational risk). Deliberately illegal = evasion (prosecution, fines).',
},

'c1-c18': {
  title: 'Delta Co: tax on trading profit',
  q: UL([
    'Profit before tax (PBT): <b>$450,000</b>. This figure includes:' + UL(['<b>$25,000</b> dividends received, which are <b>exempt</b> from tax', '<b>$8,000</b> client entertaining, which is <b>not allowable</b> for tax', '<b>$60,000</b> accounting depreciation']),
    'Tax depreciation (allowed by the tax authority): <b>$72,000</b>',
    'Tax rate: <b>25%</b>',
  ]),
  req: 'Calculate Delta Co’s tax payable.',
  steps: [
    { d: 'Adjust PBT to taxable profit:' + T([['PBT', '450,000'], ['− exempt dividends', '(25,000)'], ['+ client entertaining', '8,000'], ['+ accounting depreciation', '60,000'], ['− tax depreciation', '(72,000)'], ['Taxable profit', '421,000']], { tot: true }),
      w: 'For each item, ask: did it make PBT too high or too low for tax? Exempt income is in PBT but isn’t taxed, so take it out. Entertaining was deducted but isn’t allowed, so add it back. Swap the company’s depreciation for the tax authority’s.' },
    { d: 'Tax = 421,000 × 25% = <b>$105,250</b>', w: 'The rate is applied to taxable profit, never to PBT.' },
  ],
  pattern: 'PBT → take out income that isn’t taxed → add back costs that aren’t allowed → swap book depreciation for tax depreciation → × rate.',
},

'c1-c19': {
  title: 'Warehouse: chargeable gain',
  q: UL([
    'Warehouse sold for <b>$900,000</b>; agents’ fees on the sale <b>$18,000</b>',
    'Originally bought for <b>$500,000</b> plus <b>$12,000</b> legal costs',
    'Later extension cost <b>$80,000</b>',
    'Indexation factor: <b>0.10</b>, applying to all allowable costs',
  ]),
  req: 'Calculate the chargeable gain.',
  steps: [
    { d: 'Net proceeds = 900,000 − 18,000 = <b>882,000</b>', w: 'Selling costs reduce what you actually got from the sale.' },
    { d: 'Allowable costs = 500,000 + 12,000 + 80,000 = <b>592,000</b>', w: 'Purchase price, the costs of buying, and enhancement spending (the extension) all count as cost.' },
    { d: 'Indexation = 10% × 592,000 = <b>59,200</b>', w: 'Indexation removes the part of the gain caused only by inflation. Here it applies to all allowable costs.' },
    { d: 'Gain = 882,000 − 592,000 − 59,200 = <b>$230,800</b>', w: 'Net proceeds less costs less indexation.' },
  ],
  pattern: 'Net proceeds − (cost + buying costs + enhancement) − indexation = gain.',
},

/* ---------------- Chapter 2 ---------------- */
'c2-c05': {
  title: 'Orbit Co, tax payable for 20X2',
  q: UL([
    'Machine bought March 20X1 for <b>$80,000</b>',
    '<b>Company’s accounts:</b> depreciated at <b>12.5% straight line</b> on cost',
    '<b>Tax rules:</b> tax depreciation at <b>25% reducing balance</b>, with a full year given in the year of purchase',
    '<b>20X2 profit before tax (PBT): $240,000</b>. This figure includes:' + UL(['<b>$12,000</b> interest received, which is <b>exempt</b> from tax', '<b>$6,000</b> political donations, which are <b>not allowable</b> for tax']),
    '<b>Tax rate: 25%</b>',
  ]),
  req: 'Calculate Orbit Co’s tax payable for 20X2.',
  steps: [
    { d: 'Tax depreciation for 20X1 = 25% × 80,000 = 20,000. TWDV left = <b>60,000</b>', w: 'Reducing balance charges 25% on what’s left, so you need 20X1 to get the 20X2 starting point.' },
    { d: 'Tax depreciation for 20X2 = 25% × 60,000 = <b>15,000</b>', w: '25% of the balance left, not of the original cost.' },
    { d: 'Book depreciation for 20X2 = 12.5% × 80,000 = <b>10,000</b>', w: 'Already deducted in PBT, so it has to be undone.' },
    { d: 'Adjust PBT to taxable profit:' + T([['PBT', '240,000'], ['− exempt interest', '(12,000)'], ['+ political donations', '6,000'], ['+ book depreciation', '10,000'], ['− tax depreciation', '(15,000)'], ['Taxable profit', '229,000']], { tot: true }),
      w: 'Interest isn’t taxed, so take it out. Donations aren’t allowable, so add them back. Swap the company’s depreciation for the tax authority’s.' },
    { d: 'Tax = 229,000 × 25% = <b>$57,250</b>', w: 'Rate × taxable profit.' },
  ],
  pattern: 'PBT → take out income that isn’t taxed → add back costs that aren’t allowed → swap book depreciation for tax depreciation → × rate.',
},

'c2-c06': {
  title: 'Tax rate change mid-year',
  q: UL([
    'Company’s accounting year: <b>1 October 20X1 to 30 September 20X2</b>',
    'Taxable profit for the year: <b>$600,000</b>, earned evenly through the year',
    'Tax rate: <b>20%</b> up to 31 March 20X2, then <b>22%</b> from 1 April 20X2',
  ]),
  req: 'Calculate the tax payable for the year.',
  steps: [
    { d: 'Months at 20%: October to March = <b>6</b>. Months at 22%: April to September = <b>6</b>', w: 'Count from the company’s own year start (1 October), not from January.' },
    { d: '600,000 × 6/12 × 20% = <b>60,000</b>', w: 'Profit is earned evenly, so 6/12 of it falls in the old-rate period.' },
    { d: '600,000 × 6/12 × 22% = <b>66,000</b>', w: 'The other 6/12 is taxed at the new rate.' },
    { d: 'Total = 60,000 + 66,000 = <b>$126,000</b>', w: 'Add the two parts.' },
  ],
  pattern: 'Split the company’s year at the change date, then taxable profit × (months/12) × rate for each part, and add.',
},

'c2-c08': {
  title: 'Orbit Co sells the machine',
  q: UL([
    'Machine cost <b>$80,000</b>. Two years of book depreciation at <b>$10,000</b> a year have been charged',
    'Tax written-down value (TWDV) at the date of sale: <b>$45,000</b>',
    'Sold on 1 January 20X3 for <b>$50,000</b> (no depreciation of either kind in 20X3)',
    '20X3 accounting profit, after the profit or loss on disposal: <b>$200,000</b>',
    'No other adjustments',
  ]),
  req: 'Calculate the taxable profit for 20X3.',
  steps: [
    { d: 'Carrying amount = 80,000 − 20,000 = 60,000. Accounting loss = 50,000 − 60,000 = <b>(10,000)</b> → add back', w: 'The accounting loss is the company’s version of the result on sale. Tax ignores it, so it is undone. It reduced profit, so add it back.' },
    { d: 'Balancing charge = 50,000 − 45,000 = <b>5,000</b> → add', w: 'The tax result on sale: proceeds above TWDV means too much tax depreciation was given over the years, so the excess is clawed back (taxed).' },
    { d: 'Taxable profit = 200,000 + 10,000 + 5,000 = <b>$215,000</b>', w: 'Swap the accounting result on disposal for the tax result.' },
    { d: 'Shortcut: 200,000 + carrying amount 60,000 − TWDV 45,000 = 215,000 ✓', w: 'The proceeds cancel out, so with no other items it’s just PBT + carrying amount − TWDV.' },
  ],
  pattern: 'Undo the accounting profit/loss on disposal, then apply the tax result: proceeds − TWDV (positive = balancing charge, add; negative = balancing allowance, deduct).',
},

'c2-c10': {
  title: 'Trading loss: back one year, then forward',
  q: UL([
    'Loss rules: a trading loss is carried back <b>one year</b> first, then any balance is carried <b>forward</b>. Relief must use the whole of a year’s profit',
    'Year 1 profit: <b>30,000</b>',
    'Year 2 loss: <b>(70,000)</b>',
    'Year 3 profit: <b>20,000</b>',
    'Year 4 profit: <b>50,000</b>',
  ]),
  req: 'Calculate the taxable profit for each year after loss relief.',
  steps: [
    { d: 'Year 1: use 30,000 → taxable <b>0</b>. Loss left: 70,000 − 30,000 = 40,000', w: 'Carry back first. Relief takes the whole year’s profit; you can’t keep some taxable.' },
    { d: 'Year 3: use 20,000 → taxable <b>0</b>. Loss left: 20,000', w: 'The remainder now goes forward, to the next year first.' },
    { d: 'Year 4: 50,000 − 20,000 → taxable <b>30,000</b>. Loss left: 0', w: 'The last of the loss is used here.' },
  ],
  pattern: 'Keep a running “loss left” balance. Wipe out each year’s profit in the order the rules allow until the balance hits zero.',
},

'c2-c11': {
  title: 'Terminal loss carried back',
  q: UL([
    'Trade ceases in 20X4 with a loss of <b>(60,000)</b>',
    'Rules: a terminal loss is carried back up to <b>3 years</b>, latest year first',
    'Earlier profits: 20X1 <b>40,000</b>; 20X2 <b>25,000</b>; 20X3 <b>15,000</b>',
  ]),
  req: 'Calculate the revised taxable profit for each year.',
  steps: [
    { d: '20X3: use 15,000 → <b>0</b>. Loss left 45,000', w: 'Terminal relief starts with the most recent year (LIFO).' },
    { d: '20X2: use 25,000 → <b>0</b>. Loss left 20,000', w: 'Then go back one year.' },
    { d: '20X1: 40,000 − 20,000 → <b>20,000</b>. Loss left 0', w: 'Only part of 20X1 is needed. If any loss were still left after 3 years, it would be lost.' },
  ],
  pattern: 'Start at the latest year, wipe it out, move back a year, and stop when the loss is used up or you hit the time limit.',
},

'c2-c13': {
  title: 'Delta Co building: gain with indexation',
  q: UL([
    'Building bought for <b>$400,000</b> plus <b>$8,000</b> legal fees',
    'Extension added later for <b>$60,000</b>',
    'Storm damage repair: <b>$15,000</b>',
    'Sold for <b>$900,000</b>, less agent’s fee of <b>$12,000</b>',
    'Indexation factors: purchase date → sale <b>25%</b>; extension date → sale <b>10%</b>',
    'Tax rate on gains: <b>25%</b>',
  ]),
  req: 'Calculate the tax on the gain.',
  steps: [
    { d: 'Net proceeds = 900,000 − 12,000 = <b>888,000</b>', w: 'The selling fee reduces proceeds.' },
    { d: 'Allowable costs = 408,000 (cost + legal) + 60,000 (extension) = <b>468,000</b>. Repair ignored', w: 'The extension improves the asset (enhancement), so it counts. A repair only restores it, so it’s a revenue cost, not a capital cost.' },
    { d: 'Indexation = 408,000 × 25% + 60,000 × 10% = 102,000 + 6,000 = <b>108,000</b>', w: 'Each cost is indexed from its own date. The legal fees share the purchase date.' },
    { d: 'Gain = 888,000 − 468,000 − 108,000 = <b>312,000</b>', w: 'Net proceeds less costs less indexation.' },
    { d: 'Tax = 312,000 × 25% = <b>$78,000</b>', w: 'Rate × gain.' },
  ],
  pattern: 'Net proceeds − capital costs (not repairs) − indexation (each cost × its own factor) = gain; × rate.',
},

'c2-c14': {
  title: 'Capital loss carried forward',
  q: UL([
    'Rules: capital losses can be used in the <b>same year</b> or carried <b>forward</b> only',
    'Year 1 gain: <b>10,000</b>',
    'Year 2 loss: <b>(15,000)</b>',
    'Year 3 gain: <b>6,000</b>',
    'Year 4 gain: <b>12,000</b>',
  ]),
  req: 'Calculate the taxable gain for each year.',
  steps: [
    { d: 'Year 1: <b>10,000</b> taxable, unchanged', w: 'A later loss can’t go back to an earlier year under these rules.' },
    { d: 'Year 3: use 6,000 → <b>0</b>. Loss left 9,000', w: 'Carry forward to the next gain first.' },
    { d: 'Year 4: 12,000 − 9,000 = <b>3,000</b>', w: 'The rest of the loss is used here.' },
  ],
  pattern: 'Capital losses only go forward (unless told otherwise). Use them against the next gains until they’re gone.',
},

'c2-c15': {
  title: 'Rollover relief: three reinvestment amounts',
  q: UL([
    'A business asset is sold for <b>$250,000</b>, making a gain of <b>$40,000</b>',
    'Rollover relief is available on reinvestment in a replacement business asset',
    'Three cases: the company reinvests (a) <b>$260,000</b>; (b) <b>$230,000</b>; (c) <b>$200,000</b>',
  ]),
  req: 'For each case, calculate the gain taxed now and the gain deferred.',
  steps: [
    { d: '(a) Kept back = 250,000 − 260,000 → none. Taxed now <b>0</b>; deferred <b>40,000</b>', w: 'All proceeds reinvested, so the whole gain is postponed.' },
    { d: '(b) Kept back = 250,000 − 230,000 = 20,000. Taxed now <b>20,000</b>; deferred <b>20,000</b>', w: 'Cash not reinvested is taxed now, up to the size of the gain.' },
    { d: '(c) Kept back = 50,000, but capped at the 40,000 gain. Taxed now <b>40,000</b>; deferred <b>0</b>', w: 'You can’t tax more than the gain itself.' },
  ],
  pattern: 'Taxed now = the lower of the gain and (proceeds − amount reinvested). Deferred = the rest of the gain, taken off the cost of the new asset.',
},

/* ---------------- Chapter 3 ---------------- */
'c3-c04': {
  title: 'Nova Ltd: where is it resident?',
  q: UL([
    'Nova Ltd is incorporated in <b>country P</b>',
    'Its factories and sales are in <b>country Q</b>',
    'Its board meets and makes strategic decisions in <b>country R</b>',
    'All three countries use OECD-model treaties, and more than one treats Nova as resident',
  ]),
  req: 'State Nova Ltd’s country of residence.',
  steps: [
    { d: 'P (incorporation) is <b>not decisive</b>', w: 'With dual residence, the OECD tie-breaker overrides incorporation.' },
    { d: 'Q (trading) is <b>not a residence test</b>', w: 'Where profits are made doesn’t decide residence.' },
    { d: 'Resident in <b>R</b>', w: 'The tie-breaker is place of effective management: where the board makes the key decisions.' },
  ],
  pattern: 'Two countries claim residence → look for where the board actually makes its decisions.',
},

'c3-c06': {
  title: 'Foreign income: the three reliefs compared',
  q: UL([
    'Foreign income: <b>100,000</b>',
    'Foreign tax rate: <b>20%</b>',
    'Home tax rate: <b>30%</b>',
  ]),
  req: 'Calculate the total tax under (a) exemption, (b) credit relief and (c) deduction relief.',
  steps: [
    { d: '(a) Exemption: foreign tax 20,000; home tax 0. Total <b>20,000</b>', w: 'The home country doesn’t tax the income at all.' },
    { d: '(b) Credit: home tax 30% × 100,000 = 30,000 − credit 20,000 = 10,000. Total <b>30,000</b>', w: 'Foreign tax is taken off the home tax bill, so the total ends up at the higher of the two rates.' },
    { d: '(c) Deduction: home tax 30% × (100,000 − 20,000) = 24,000. Total 20,000 + 24,000 = <b>44,000</b>', w: 'Foreign tax is treated like an expense: it only reduces the income home tax is charged on, so you pay tax on tax.' },
  ],
  pattern: 'Exemption = foreign tax only. Credit = higher rate × income. Deduction = foreign tax + home rate × (income − foreign tax).',
},

'c3-c09': {
  title: 'HomeCo’s dividend from OverCo',
  q: UL([
    'HomeCo owns <b>100%</b> of overseas subsidiary OverCo',
    'OverCo: PBT <b>500,000</b>; tax <b>125,000</b>; profit after tax (PAT) <b>375,000</b>',
    'OverCo pays a dividend of <b>150,000</b> to HomeCo',
    'Withholding tax (WHT) on the dividend: <b>10%</b>',
  ]),
  req: 'Calculate the WHT, the underlying tax (UT), the cash HomeCo receives, the total foreign tax suffered and the gross foreign income for home tax.',
  steps: [
    { d: 'WHT = 150,000 × 10% = <b>15,000</b>', w: 'Tax taken off the dividend as it leaves the country.' },
    { d: 'UT = 150,000 × 125,000 / 375,000 = <b>50,000</b>', w: 'The share of OverCo’s own tax that relates to the profit paid out. The dividend is paid from PAT, so divide by PAT, not PBT.' },
    { d: 'Cash received = 150,000 − 15,000 = <b>135,000</b>. Foreign tax suffered = 15,000 + 50,000 = <b>65,000</b>', w: 'WHT reduces the cash; UT was paid inside OverCo before the dividend.' },
    { d: 'Gross foreign income = 150,000 + 50,000 = <b>200,000</b>', w: 'Home tax is charged on the profit before foreign tax: dividend + UT. (WHT is already inside the 150,000.)' },
  ],
  pattern: 'WHT = dividend × w. UT = dividend × tax/PAT. Gross income = dividend + UT. Foreign tax = WHT + UT.',
},

'c3-c10': {
  title: 'HomeCo: credit relief on the dividend',
  q: UL([
    'Gross foreign income from OverCo: <b>200,000</b>',
    'Foreign tax suffered (WHT + underlying tax): <b>65,000</b>',
    'Case (a): HomeCo’s home tax rate is <b>30%</b>',
    'Case (b): HomeCo’s home tax rate is <b>40%</b>',
  ]),
  req: 'For each case, calculate the double tax relief (DTR) and the home tax payable.',
  steps: [
    { d: '(a) Home tax = 200,000 × 30% = 60,000. DTR = lower of 65,000 and 60,000 = 60,000. Payable <b>0</b>', w: 'Relief can’t exceed the home tax bill. The extra 5,000 of foreign tax is unrelieved: it is simply lost.' },
    { d: '(b) Home tax = 200,000 × 40% = 80,000. DTR = 65,000. Payable = <b>15,000</b>', w: 'Foreign tax is lower than home tax, so it’s fully relieved and HomeCo tops up to the home rate.' },
  ],
  pattern: 'Home tax = gross income × home rate. DTR = the lower of the foreign tax and the home tax. Payable = home tax − DTR.',
},

'c3-c11': {
  title: 'Alpha and Beta: transfer pricing adjustment',
  q: UL([
    'Alpha (tax rate <b>30%</b>) sells <b>10,000</b> units to its subsidiary Beta (tax rate <b>10%</b>)',
    'Transfer price: <b>$4</b> per unit',
    'Arm’s-length (market) price: <b>$9</b> per unit',
  ]),
  req: 'Calculate the transfer pricing adjustment and say which company it applies to.',
  steps: [
    { d: 'Profit shifted = 10,000 × (9 − 4) = <b>$50,000</b>', w: 'Selling below market moves profit from Alpha to Beta, where the tax rate is lower.' },
    { d: 'Increase <b>Alpha’s</b> taxable profit by $50,000', w: 'The authority adjusts the company that under-charged and so paid less tax than it should.' },
  ],
  pattern: 'Adjustment = quantity × (market price − transfer price), added to the company that under-charged.',
},

/* ---------------- Chapter 5 ---------------- */
'c5-c06': {
  title: 'Which threat?',
  q: UL([
    '(a) The MD tells a trainee that profit is “too low” and must rise by $300,000',
    '(b) A trainee compiles staff performance scores, including her own. The scores set bonuses',
    '(c) Sales staff hint that office life will get difficult unless Sam inflates the figures. Sam gets no bonus from the figures',
  ]),
  req: 'Identify the main threat to compliance with the code of ethics in each case.',
  steps: [
    { d: '(a) <b>Intimidation</b>', w: 'Pressure from a senior person.' },
    { d: '(b) <b>Self-interest</b>', w: 'Her own bonus depends on the figures she prepares.' },
    { d: '(c) <b>Intimidation</b>, not self-interest', w: 'He is under pressure but gains nothing personally. With no personal gain, it can’t be self-interest.' },
  ],
  pattern: 'Pressure → intimidation. Personal gain → self-interest. Checking your own work → self-review. Close relationship or gifts → familiarity. Arguing someone’s case → advocacy.',
},

'c5-c09': {
  title: 'Month-end pressure',
  q: UL([
    'You are a management accountant',
    'The operations director asks you to move <b>£60,000</b> of this month’s repair costs into next month “so the division hits budget”',
    'He says he will “remember who helped”',
  ]),
  req: 'Identify the principles at risk and the threats, and say what you should do.',
  steps: [
    { d: '<b>Principles at risk:</b> integrity; professional competence and due care; objectivity', w: 'Moving the costs makes the figures misleading (integrity) and breaks accruals accounting (competence and due care). His influence affects your judgement (objectivity).' },
    { d: '<b>Threats:</b> intimidation and self-interest', w: 'A senior person is pressuring you (intimidation), and “remember who helped” implies a reward (self-interest).' },
    { d: '<b>Action:</b> refuse, explain the accounting requirement, and record the request and your reply in writing', w: 'Deal with it yourself first, and keep evidence.' },
    { d: '<b>If the pressure continues:</b> escalate to the finance director or audit committee, or use whistleblowing. Go outside the company only after internal routes fail and after legal advice', w: 'Exhaust internal routes before external ones.' },
  ],
  pattern: 'Principles at risk → threats → refuse and document → escalate internally → external only as a last resort.',
},

/* ---------------- Chapter 6 ---------------- */
'c6-c16': {
  title: 'Halden plc: spot the governance weaknesses',
  q: UL([
    'Halden plc is a listed company',
    'The founder is both <b>chair and CEO</b>',
    'The board has <b>six executives</b> and <b>two non-executive directors (NEDs)</b>; both NEDs are his former business partners',
    'The CEO <b>sets his own bonus</b>',
    'There is <b>no audit committee</b>',
  ]),
  req: 'Identify each weakness and recommend how to fix it.',
  steps: [
    { d: 'Chair = CEO → appoint an <b>independent chair</b>', w: 'One person running both the board and the company has too much power.' },
    { d: '2 NEDs out of 8 → recruit more <b>independent NEDs</b> and a <b>senior independent director</b>', w: 'Good practice is at least half the board, excluding the chair, independent NEDs.' },
    { d: 'NEDs are ex-partners → replace them or add <b>genuinely independent</b> NEDs', w: 'A close past relationship (familiarity) means they aren’t independent.' },
    { d: 'CEO sets his own pay → <b>remuneration committee</b> of independent NEDs', w: 'No one should decide their own pay.' },
    { d: 'No audit committee → set one up (<b>3 independent NEDs, one with financial expertise</b>). Explain any remaining departures in the annual report', w: 'Without one, nobody independent oversees financial reporting or the auditors. “Comply or explain” covers anything not fixed.' },
  ],
  pattern: 'Check four things: chair/CEO split, board balance and independence, who sets pay, and whether the committees exist.',
},

/* ---------------- Chapter 7 ---------------- */
'c7-c07': {
  title: 'Sale or loan?',
  q: UL(['Marlow Co “sells” a warehouse to a bank for <b>$500,000</b>', 'It must buy the warehouse back in one year for <b>$540,000</b>', 'Marlow keeps using the warehouse all year']),
  req: 'How should Marlow report this, and what is the cost for the year?',
  steps: [
    { d: 'Legal form: a <b>sale</b>, then a purchase', w: 'That is what the contracts say.' },
    { d: 'Substance: a <b>secured loan</b> of $500,000', w: 'Marlow gets cash now, must pay it back and never stops using the building. The warehouse is just security.' },
    { d: 'Keep the warehouse as an asset; show a <b>$500,000 liability</b>', w: 'Faithful representation means reporting what really happened.' },
    { d: 'Interest = 540,000 − 500,000 = <b>$40,000</b> (8%)', w: 'The extra paid to get it back is the cost of borrowing.' },
  ],
  pattern: 'Ask “what does the contract say?” then “who uses it, and who bears the risk?” If the answers differ, report the second.',
},
'c7-c10': {
  title: 'Accruals: which year does the cost belong to?',
  q: UL(['Year end: <b>31 December 20X4</b>', 'On 1 October 20X4 a company pays <b>$12,000</b> for 12 months of insurance', 'It has used <b>$900</b> of electricity in December that hasn’t been billed']),
  req: 'What goes in 20X4 profit or loss, and what goes in the statement of financial position?',
  steps: [
    { d: 'Insurance expense = 12,000 × 3/12 = <b>$3,000</b>', w: 'Only October to December belongs to 20X4.' },
    { d: 'Prepayment (asset) = 12,000 − 3,000 = <b>$9,000</b>', w: 'Nine months of cover are still owed to the company.' },
    { d: 'Electricity expense and accrual (liability) = <b>$900</b>', w: 'It was used in 20X4, so it is a 20X4 cost even without a bill.' },
    { d: 'Total 20X4 expense = <b>$3,900</b>', w: 'Cash paid was $12,000. The expense follows use, not payment.' },
  ],
  pattern: 'Expense = what was used this year. Paid but unused = asset. Used but unpaid = liability.',
},
'c7-c13': {
  title: 'Finding profit from the change in equity',
  q: UL(['Opening: assets <b>$300,000</b>, liabilities <b>$120,000</b>', 'Closing: assets <b>$390,000</b>, liabilities <b>$140,000</b>', 'During the year: shares issued for <b>$25,000</b>, dividends paid <b>$15,000</b>']),
  req: 'Calculate profit for the year (there is no other comprehensive income).',
  steps: [
    { d: 'Opening equity = 300 − 120 = <b>180</b>; closing = 390 − 140 = <b>250</b> ($000)', w: 'Equity is always the residual: assets − liabilities.' },
    { d: 'Change = <b>+70</b>', w: 'This mixes trading with dealings with the owners, so it isn’t profit yet.' },
    { d: 'Profit = 70 − 25 + 15 = <b>$60,000</b>', w: 'Take out money owners put in (not income). Add back money paid to them (not an expense).' },
  ],
  pattern: 'Profit = ΔEquity − contributions + distributions.',
},
'c7-c17': {
  title: 'Same machine, different profit',
  q: UL(['Firm A bought a machine in 20X1 for <b>$40,000</b>', 'Firm B bought an identical one in 20X4 for <b>$50,000</b>', 'Both last 10 years from purchase, with no residual value, straight line']),
  req: 'Compare annual depreciation, and carrying amounts at the end of 20X5 (A has had 5 years, B has had 2).',
  steps: [
    { d: 'A: 40,000 ÷ 10 = <b>4,000</b> a year. B: 50,000 ÷ 10 = <b>5,000</b> a year', w: 'The machines do identical work, but A reports $1,000 more profit each year.' },
    { d: 'A: 40,000 − 5 × 4,000 = <b>20,000</b>. B: 50,000 − 2 × 5,000 = <b>40,000</b>', w: 'A’s assets look much smaller, partly because it bought at an older, lower price.' },
    { d: 'A’s return on capital looks <b>better</b>', w: 'Higher profit over lower assets. A isn’t run better. It just bought earlier.' },
  ],
  pattern: 'In rising prices, older assets make profit look higher and capital lower. Be careful comparing ratios between firms.',
},
'c7-c19': {
  title: 'Mugs: two answers for profit',
  q: UL(['Start with <b>$2,000</b>; buy <b>200 mugs</b> at <b>$10</b>', 'Sell all of them for <b>$2,700</b>', 'Mugs now cost <b>$12</b> each to buy']),
  req: 'Calculate profit under financial and physical capital maintenance.',
  steps: [
    { d: 'Financial: 2,700 − 2,000 = <b>$700</b>', w: 'You keep your opening money intact. Everything above $2,000 is profit.' },
    { d: 'Physical: cost to restock = 200 × 12 = <b>$2,400</b>', w: 'You must be able to buy 200 mugs again before calling anything profit.' },
    { d: 'Physical: 2,700 − 2,400 = <b>$300</b>', w: 'The $400 difference is the rise in mug prices: 200 × $2.' },
  ],
  pattern: 'Financial: deduct what it cost. Physical: deduct what it costs to replace.',
},

/* ---------------- Chapter 8 ---------------- */
'c8-c06': {
  title: 'Splitting a loan',
  q: UL(['Year end: <b>31 March 20X5</b>', 'Bank loan outstanding: <b>$420,000</b>', 'Repayable <b>$35,000</b> every six months, next payment <b>30 June 20X5</b>']),
  req: 'Split the loan into current and non-current (ignore interest).',
  steps: [
    { d: 'Payments within 12 months: 30 June 20X5 and 31 December 20X5', w: 'Look only at the 12 months to 31 March 20X6. The one after falls on 30 June 20X6.' },
    { d: 'Current = 2 × 35,000 = <b>$70,000</b>', w: 'This is what must be paid soon.' },
    { d: 'Non-current = 420,000 − 70,000 = <b>$350,000</b>', w: 'Everything else.' },
  ],
  pattern: 'List the payment dates inside 12 months, add them up for current, and the rest is non-current.',
},
'c8-c09': {
  title: 'Build the IFRS 18 statement',
  q: UL(['Revenue <b>700</b>; cost of sales <b>410</b>; distribution and admin <b>150</b>', 'Loss on selling a van <b>6</b>', 'Dividends received from investments <b>14</b>', 'Loan interest <b>22</b>; lease interest <b>4</b>', 'Income tax <b>30</b> (all $000)']),
  req: 'Calculate the three required totals: operating profit, profit before financing and income taxes, and profit for the year.',
  steps: [
    { d: 'Operating profit = 700 − 410 − 150 − 6 = <b>134</b>', w: 'The van was used in the business, so the loss on it is operating.' },
    { d: 'Profit before financing and income taxes = 134 + 14 = <b>148</b>', w: 'Add investing items: returns earned separately from the main business.' },
    { d: 'Profit before tax = 148 − 22 − 4 = <b>122</b>', w: 'Both kinds of interest are the cost of raising finance.' },
    { d: 'Profit for the year = 122 − 30 = <b>92</b>', w: 'The same profit you’d have got under IAS 1. Only the stopping points are new.' },
  ],
  pattern: 'Sort every item into operating, investing, financing or tax first. Then add down.',
},
'c8-c16': {
  title: 'Pine Co: full statement of changes in equity',
  q: UL(['1 January 20X2: share capital <b>$200,000</b> ($0.50 shares), share premium <b>$30,000</b>, retained earnings <b>$410,000</b>', 'Issues <b>100,000</b> shares at <b>$1.30</b>', 'Profit after tax <b>$95,000</b>', 'Land revalued up by <b>$40,000</b>', 'Dividend of <b>$0.05</b> per share on all shares in issue at the year end']),
  req: 'Prepare the closing balance for each part of equity, and the total.',
  steps: [
    { d: 'Share capital: 200 + 100 × 0.50 = <b>250</b>', w: 'Only the nominal value goes here. ($000 throughout)' },
    { d: 'Share premium: 30 + 100 × 0.80 = <b>110</b>', w: 'The other $0.80 of each $1.30.' },
    { d: 'Revaluation surplus: 0 + 40 = <b>40</b>', w: 'The gain went through OCI, not profit.' },
    { d: 'Dividend: (200 ÷ 0.50 + 100) × 0.05 = 500 × 0.05 = <b>25</b>', w: 'There were 400,000 shares before the issue, not 200,000.' },
    { d: 'Retained earnings: 410 + 95 − 25 = <b>480</b>', w: 'Profit in, dividend out.' },
    { d: 'Total = 250 + 110 + 40 + 480 = <b>$880,000</b>', w: 'Check: opening 640 + shares 130 + profit 95 + gain 40 − dividend 25 = 880 ✓' },
  ],
  pattern: 'Work down one column at a time, then check the total using opening + issues + TCI − dividends.',
},

/* ---------------- Chapter 9 ---------------- */
'c9-c03': {
  title: 'Cost of a printing press',
  q: UL(['List price <b>$80,000</b>, less <b>10%</b> trade discount', 'Non-refundable import duty <b>$3,200</b>', 'Delivery <b>$1,800</b>; installation <b>$4,000</b>, including <b>$500</b> to repair damage the installers caused', 'Operator training <b>$2,500</b>', 'Recoverable VAT <b>$14,400</b>']),
  req: 'Calculate the cost to capitalise.',
  steps: [
    { d: 'Price: 80,000 × 90% = <b>72,000</b>', w: 'Cost is what was paid, so the trade discount comes off.' },
    { d: 'Add duty 3,200 and delivery 1,800', w: 'The press couldn’t be used without them.' },
    { d: 'Add installation: 4,000 − 500 = <b>3,500</b>', w: 'Repairing avoidable damage is abnormal waste: expense it.' },
    { d: 'Leave out training and VAT', w: 'Training is always an expense. The VAT will be refunded.' },
    { d: 'Cost = 72,000 + 3,200 + 1,800 + 3,500 = <b>$80,500</b>', w: 'The $3,000 of training and repairs goes to profit or loss.' },
  ],
  pattern: 'For each item ask: was it needed to get the asset in place and ready? If yes, and you can’t get it back, include it.',
},
'c9-c04': {
  title: 'Quarry plant with a clean-up duty',
  q: UL(['Plant cost <b>$2,000,000</b>, life <b>5 years</b>, straight line, no residual value', 'Legal duty to restore the site in 5 years: <b>$600,000</b>', 'Discount rate <b>8%</b>; year 5 factor <b>0.681</b>']),
  req: 'Calculate the initial cost, annual depreciation and year 1 finance cost.',
  steps: [
    { d: 'PV of restoration = 600,000 × 0.681 = <b>408,600</b>', w: 'It is paid in five years, so today’s value is lower.' },
    { d: 'Cost = 2,000,000 + 408,600 = <b>$2,408,600</b>', w: 'The duty is part of the price of having the plant. The other side is a provision of 408,600.' },
    { d: 'Depreciation = 2,408,600 ÷ 5 = <b>$481,720</b>', w: 'Spread the whole cost, restoration included.' },
    { d: 'Year 1 finance cost = 408,600 × 8% = <b>$32,688</b>', w: 'The provision grows towards 600,000 as payment gets closer. This doesn’t affect the asset.' },
  ],
  pattern: 'Discount, add to cost, depreciate the total. Interest on the provision is separate.',
},
'c9-c06': {
  title: 'One van, three methods',
  q: UL(['Van cost <b>$30,000</b>, residual value <b>$6,000</b>, life <b>4 years</b>', 'Reducing balance rate: <b>33%</b>', 'Expected total distance <b>120,000 km</b>; year 1 <b>40,000 km</b>']),
  req: 'Calculate year 1 depreciation under each method.',
  steps: [
    { d: 'Straight line: (30,000 − 6,000) ÷ 4 = <b>$6,000</b>', w: 'Same amount every year.' },
    { d: 'Reducing balance: 30,000 × 33% = <b>$9,900</b>', w: 'Don’t deduct residual value. The percentage was chosen to arrive near it.' },
    { d: 'Units: 24,000 × 40,000 ÷ 120,000 = <b>$8,000</b>', w: 'A third of the distance, so a third of the depreciable amount.' },
  ],
  pattern: 'Residual value comes off for straight line and units of production, never for reducing balance.',
},
'c9-c07': {
  title: 'Shorter life than expected',
  q: UL(['Bought 1 January 20X1 for <b>$90,000</b>, residual value <b>$6,000</b>, life <b>12 years</b>, straight line', 'On 1 January 20X5 the <b>remaining</b> life is reassessed as <b>5 years</b>', 'Residual value is unchanged']),
  req: 'Calculate the annual charge from 20X5.',
  steps: [
    { d: 'Old charge = (90,000 − 6,000) ÷ 12 = <b>7,000</b>', w: 'Needed to find where the asset stands today.' },
    { d: 'CA at 1 January 20X5 = 90,000 − 4 × 7,000 = <b>62,000</b>', w: 'Four full years: 20X1 to 20X4. These years are not changed.' },
    { d: 'New charge = (62,000 − 6,000) ÷ 5 = <b>$11,200</b>', w: 'Spread what’s left over what’s left.' },
  ],
  pattern: 'CA at the change − residual, ÷ remaining life. The same steps work for a change of method.',
},
'c9-c09': {
  title: 'Building revalued upwards',
  q: UL(['Building cost <b>$400,000</b> on 1 January 20X1, life <b>40 years</b>, no residual value', 'Revalued to <b>$468,000</b> on 31 December 20X4', 'Life unchanged']),
  req: 'Calculate the surplus, give the journal and find the new depreciation.',
  steps: [
    { d: 'Depreciation to date = 400,000 ÷ 40 × 4 = <b>40,000</b>; CA = <b>360,000</b>', w: '20X1 to 20X4 is four years.' },
    { d: 'Surplus = 468,000 − 360,000 = <b>$108,000</b>', w: 'Measured from carrying amount, not cost. It goes to OCI.' },
    { d: 'Dr Building 68,000; Dr Accumulated depreciation 40,000; Cr Revaluation surplus 108,000', w: 'Cost goes up to the new value, old depreciation is wiped out, and the two add up to the surplus.' },
    { d: 'New depreciation = 468,000 ÷ 36 = <b>$13,000</b> a year', w: '36 years are left, not 40.' },
  ],
  pattern: 'CA first, then new value − CA, then new value ÷ remaining life.',
},
'c9-c10': {
  title: 'How much to transfer each year?',
  q: UL(['Building cost <b>$400,000</b>, originally depreciated at <b>$10,000</b> a year', 'After revaluation to $468,000 with 36 years left, depreciation is <b>$13,000</b> a year', 'Revaluation surplus <b>$108,000</b>', 'The company makes the annual transfer']),
  req: 'Calculate the surplus four years after the revaluation.',
  steps: [
    { d: 'Excess = 13,000 − 10,000 = <b>3,000</b> a year', w: 'The extra depreciation caused by revaluing. Check: 108,000 ÷ 36 = 3,000 ✓' },
    { d: 'Four years = <b>12,000</b>', w: 'Moved to retained earnings through the SOCIE.' },
    { d: 'Surplus = 108,000 − 12,000 = <b>$96,000</b>', w: 'After all 36 years it would reach zero, at the same time as the building.' },
  ],
  pattern: 'Excess = new − old depreciation = surplus ÷ remaining life. Multiply by the number of years.',
},
'c9-c11': {
  title: 'The same building falls in value',
  q: UL(['Carrying amount now <b>$416,000</b>', 'Revaluation surplus on this building <b>$96,000</b>', 'New valuation <b>$300,000</b>']),
  req: 'Where does the fall go?',
  steps: [
    { d: 'Fall = 416,000 − 300,000 = <b>116,000</b>', w: 'Always from carrying amount on the date.' },
    { d: 'First <b>$96,000</b> → revaluation surplus (OCI)', w: 'Use up this asset’s cushion. The surplus is now zero.' },
    { d: 'Remaining <b>$20,000</b> → profit or loss', w: 'There is no surplus left, so the rest is an expense.' },
  ],
  pattern: 'min(fall, surplus) to OCI. Anything left over to profit or loss.',
},
'c9-c12': {
  title: 'Selling a revalued building',
  q: UL(['Carrying amount at the date of sale <b>$416,000</b>', 'Revaluation surplus <b>$96,000</b>', 'Sold for <b>$450,000</b>, with selling costs of <b>$9,000</b>']),
  req: 'Calculate the gain in profit or loss, and say what happens to the surplus.',
  steps: [
    { d: 'Net proceeds = 450,000 − 9,000 = <b>441,000</b>', w: 'Selling costs reduce what you get.' },
    { d: 'Gain = 441,000 − 416,000 = <b>$25,000</b> → profit or loss', w: 'Compare with the revalued carrying amount, not original cost.' },
    { d: '<b>$96,000</b> → retained earnings, in the SOCIE', w: 'It’s now realised, but it was already reported in OCI. Putting it in profit would report it twice.' },
  ],
  pattern: 'Gain = net proceeds − CA. The surplus goes straight to retained earnings.',
},
'c9-c14': {
  title: 'Damaged machine',
  q: UL(['Carrying amount <b>$120,000</b>', 'Could be sold for <b>$78,000</b>, with disposal costs of <b>$3,000</b>', 'If kept, it will bring in <b>$40,000</b> at the end of each of the next two years, then nothing', 'Discount rate <b>10%</b>; factors <b>0.909</b> and <b>0.826</b>']),
  req: 'Calculate the impairment loss.',
  steps: [
    { d: 'FVLCD = 78,000 − 3,000 = <b>75,000</b>', w: 'What you’d clear by selling.' },
    { d: 'VIU = 40,000 × (0.909 + 0.826) = <b>69,400</b>', w: 'What keeping it is worth today.' },
    { d: 'RA = higher = <b>75,000</b>', w: 'A sensible owner would sell.' },
    { d: 'Loss = 120,000 − 75,000 = <b>$45,000</b>', w: 'CA can’t be more than you can recover.' },
  ],
  pattern: 'Work out both values, take the higher, compare with CA.',
},
'c9-c17': {
  title: 'Bakery: sharing out the loss',
  q: UL(['Unit contains goodwill <b>$30,000</b>, shop <b>$180,000</b>, ovens <b>$60,000</b>', 'Recoverable amount of the unit <b>$200,000</b>']),
  req: 'Allocate the impairment loss.',
  steps: [
    { d: 'CA = 30 + 180 + 60 = 270. Loss = 270 − 200 = <b>70</b> ($000)', w: 'Test the unit as a whole.' },
    { d: 'Goodwill: <b>−30</b>, now 0. Left to share: 40', w: 'Goodwill always goes first.' },
    { d: 'Shop: 40 × 180/240 = <b>−30</b>, now 150', w: 'Share by carrying amount, without goodwill.' },
    { d: 'Ovens: 40 × 60/240 = <b>−10</b>, now 50', w: 'Check: 0 + 150 + 50 = 200 ✓' },
  ],
  pattern: 'Total loss → goodwill → the rest pro rata. The new total must equal the recoverable amount.',
},

/* ---------------- Chapter 10 ---------------- */
'c10-c02': {
  title: 'Delivery vans up for sale',
  q: UL(['Two vans meet all the held-for-sale criteria today', 'Van 1: carrying amount <b>$18,000</b>, fair value <b>$15,000</b>, costs to sell <b>$600</b>, value in use <b>$16,000</b>', 'Van 2: carrying amount <b>$9,000</b>, fair value <b>$12,000</b>, costs to sell <b>$600</b>']),
  req: 'At what value is each van held, and what goes to profit or loss?',
  steps: [
    { d: 'Van 1: FVLCS = 15,000 − 600 = <b>14,400</b>', w: 'What you’d clear from the sale. Ignore value in use: you aren’t keeping it.' },
    { d: 'Lower of 18,000 and 14,400 = <b>$14,400</b>. Loss <b>$3,600</b> to profit or loss', w: 'It can’t be worth more to you than you’ll get for it.' },
    { d: 'Van 2: FVLCS = 12,000 − 600 = <b>11,400</b>', w: 'Higher than carrying amount this time.' },
    { d: 'Lower of 9,000 and 11,400 = <b>$9,000</b>. No gain', w: 'The $2,400 gain is recorded only when the van is sold.' },
  ],
  pattern: 'Work out FV − costs, compare with CA, take the lower. Losses now, gains later.',
},
'c10-c03': {
  title: 'Office sold part-way through its life',
  q: UL(['Office cost <b>$600,000</b> on 1 January 20X1; life <b>25 years</b>; no residual value; straight line', 'All held-for-sale criteria met on <b>1 October 20X3</b>', 'Fair value then <b>$520,000</b>; costs to sell <b>$15,000</b>', 'Year end 31 December 20X3; not yet sold']),
  req: 'Calculate 20X3 depreciation, the impairment loss and the year-end value.',
  steps: [
    { d: 'Yearly depreciation = 600,000 ÷ 25 = <b>24,000</b>', w: 'The normal charge while it is in use.' },
    { d: '20X3 depreciation = 24,000 × 9/12 = <b>$18,000</b>', w: 'January to September only. It stops on 1 October.' },
    { d: 'CA at 1 October = 600,000 − 48,000 − 18,000 = <b>534,000</b>', w: 'Two full years plus nine months.' },
    { d: 'FVLCS = 520,000 − 15,000 = <b>505,000</b>', w: 'Lower than CA, so use it.' },
    { d: 'Impairment loss = 534,000 − 505,000 = <b>$29,000</b>', w: 'Profit or loss.' },
    { d: 'At 31 December: held for sale <b>$505,000</b>', w: 'No depreciation for October to December.' },
  ],
  pattern: 'Depreciate to the date → CA → compare with FVLCS → write down → stop.',
},
'c10-c05': {
  title: 'Revalued land about to be sold',
  q: UL(['Land held under the revaluation model; carrying amount <b>$250,000</b>', 'Revaluation surplus on this land <b>$40,000</b>', 'Now held for sale: fair value <b>$235,000</b>, costs to sell <b>$5,000</b>']),
  req: 'What happens to the asset, the surplus and profit?',
  steps: [
    { d: 'Step 1: 250,000 → 235,000. Fall of <b>15,000</b> to the surplus (OCI)', w: 'Bring it up to date under IAS 16 first. The surplus covers it: 40,000 − 15,000 = 25,000 left.' },
    { d: 'Step 2: 235,000 → <b>230,000</b>. Loss of <b>5,000</b> to profit or loss', w: 'Costs to sell come from IFRS 5, not from a change in value, so they miss the surplus.' },
    { d: 'Asset <b>$230,000</b>, surplus <b>$25,000</b>, profit down <b>$5,000</b>', w: 'Check: 250,000 − 230,000 = 20,000 = 15,000 + 5,000 ✓' },
  ],
  pattern: 'Change in fair value → surplus. Costs to sell → profit or loss.',
},

'c10-c08': {
  title: 'Hotels and a mine',
  q: UL(['Company total for the year ($000): revenue <b>5,000</b>, operating expenses <b>3,800</b>', 'These include the mine, a separate major line sold during the year: revenue <b>1,000</b>, expenses <b>900</b>', 'Loss on selling the mine: <b>300</b> before tax', 'Tax is <b>25%</b> of everything; no interest or investment income']),
  req: 'Prepare the statement of profit or loss from revenue down.',
  steps: [
    { d: 'Revenue = 5,000 − 1,000 = <b>4,000</b>. Expenses = 3,800 − 900 = <b>2,900</b>', w: 'Take the mine out of every line first.' },
    { d: 'Operating profit = <b>1,100</b>; tax 275; continuing profit = <b>825</b>', w: 'This is what the hotels earn.' },
    { d: 'Mine before tax: 1,000 − 900 − 300 = <b>(200)</b>', w: 'Its trading profit and the loss on sale go together.' },
    { d: 'After tax: (200) × 75% = <b>(150)</b>', w: 'The tax saved belongs with the mine, not with the hotels.' },
    { d: 'Profit for the year = 825 − 150 = <b>675</b>', w: 'Check: (5,000 − 3,800 − 300) × 75% = 675 ✓ Same total, split more usefully.' },
  ],
  pattern: 'Strip it out of every line → one post-tax figure → the total is unchanged.',
},

/* ---------------- Chapter 11 ---------------- */
'c11-c03': {
  title: 'Day one for a coffee roaster',
  q: UL(['Lease of a roasting machine for 5 years', 'Payments: <b>$10,000</b> a year in advance, first one paid today', 'Present value of the other four payments: <b>$34,651</b>', 'Legal fees <b>$900</b>; the lessor gives <b>$400</b> cash back', 'Must be removed at the end: present value of the cost <b>$1,500</b>']),
  req: 'Calculate the lease liability and the right-of-use asset.',
  steps: [
    { d: 'Liability = <b>$34,651</b>', w: 'Only payments not yet made. Today’s $10,000 is gone.' },
    { d: 'Asset starts at 34,651', w: 'Dr asset, Cr lease liability.' },
    { d: '+ 10,000 paid today + 900 legal fees', w: 'Also part of the price of getting the right to use it.' },
    { d: '+ 1,500 removal cost', w: 'Cr provision, not lease liability. Same as dismantling in Chapter 9.' },
    { d: '− 400 cash back', w: 'An incentive makes it cheaper.' },
    { d: 'Asset = <b>$46,651</b>', w: 'The asset and the liability are different numbers from day one.' },
  ],
  pattern: 'Liability = PV of what’s unpaid. Asset = liability + already paid + direct costs + removal − incentives.',
},
'c11-c05': {
  title: 'Kite Co: a van, paid in arrears',
  q: UL(['4-year lease from 1 January 20X1, <b>$20,000</b> each 31 December', 'Rate <b>6%</b>; present value of the payments <b>$69,302</b>']),
  req: 'Build the liability for the first two years.',
  steps: [
    { d: '20X1 interest: 69,302 × 6% = <b>4,158</b>', w: 'You owed the full amount all year.' },
    { d: '31 Dec 20X1: 69,302 + 4,158 − 20,000 = <b>53,460</b>', w: 'Of the 20,000, only 15,842 reduced the debt.' },
    { d: '20X2 interest: 53,460 × 6% = <b>3,208</b>', w: 'Lower, because you owe less.' },
    { d: '31 Dec 20X2: 53,460 + 3,208 − 20,000 = <b>36,668</b>', w: 'On the calculator: × 1.06 − 20,000 each year. After four years it reaches zero.' },
  ],
  pattern: 'Arrears: × (1 + r), then − payment.',
},
'c11-c06': {
  title: 'A shop, paid in advance',
  q: UL(['5-year lease from 1 January 20X1, <b>$12,000</b> each 1 January, starting on day one', 'Rate <b>7%</b>; present value of the four remaining payments <b>$40,647</b>']),
  req: 'Calculate the finance cost for 20X1 and 20X2.',
  steps: [
    { d: 'Liability on day one = <b>40,647</b>', w: 'The first 12,000 has been paid, so it isn’t owed.' },
    { d: '20X1 interest: 40,647 × 7% = <b>$2,845</b>. Closing 43,492', w: 'No other payment this year, so the debt grows.' },
    { d: '1 Jan 20X2: 43,492 − 12,000 = <b>31,492</b>', w: 'Pay first.' },
    { d: '20X2 interest: 31,492 × 7% = <b>$2,204</b>', w: 'Interest only on what’s left after paying.' },
  ],
  pattern: 'Advance: − payment, then × (1 + r).',
},
'c11-c07': {
  title: 'Splitting two liabilities',
  q: UL(['Lease K (arrears): liability at 31 December 20X1 <b>$53,460</b>; <b>$20,000</b> due each 31 December; 6%; three payments left', 'Lease S (advance): liability at 31 December 20X1 <b>$43,492</b>; <b>$12,000</b> due each 1 January; 7%']),
  req: 'Split each liability into current and non-current.',
  steps: [
    { d: 'K, next year’s closing: 53,460 × 1.06 − 20,000 = <b>36,668</b> → non-current', w: 'This is what will still be owed in a year’s time.' },
    { d: 'K, current: 53,460 − 36,668 = <b>16,792</b>', w: 'Shortcut check: 20,000 ÷ 1.06³ = 16,792 ✓' },
    { d: 'S, current: <b>12,000</b>', w: 'It’s paid tomorrow. No time for interest to build up, so it’s all debt you owe today.' },
    { d: 'S, non-current: 43,492 − 12,000 = <b>31,492</b>', w: 'Stop here. Don’t add another year’s interest.' },
  ],
  pattern: 'Arrears: roll forward a year to get non-current. Advance: current is just the next payment.',
},
'c11-c11': {
  title: 'Digger hire with a free month',
  q: UL(['10-month hire from 1 April 20X1 to 31 January 20X2; short-term exemption used', 'April is free, then <b>$1,500</b> at each month end', 'Year end 31 December 20X1']),
  req: 'Calculate the expense for 20X1 and the year-end balance.',
  steps: [
    { d: 'Total = 9 × 1,500 = <b>13,500</b>', w: 'Only nine months are paid for.' },
    { d: 'Per month = 13,500 ÷ 10 = <b>1,350</b>', w: 'Spread over all ten months: you have the digger in April too.' },
    { d: '20X1 expense = 9 × 1,350 = <b>$12,150</b>', w: 'April to December.' },
    { d: 'Paid = 8 × 1,500 = <b>12,000</b>', w: 'May to December.' },
    { d: 'Accrual = 12,150 − 12,000 = <b>$150</b>', w: 'Used more than you’ve paid for → liability.' },
  ],
  pattern: 'Total ÷ whole term, × months so far. Compare with cash paid so far.',
},

/* ---------------- Chapter 12 ---------------- */
'c12-c04': {
  title: 'Three lines of stock',
  q: UL(['A: cost <b>$8,000</b>, will sell for <b>$12,000</b>, selling costs <b>$1,000</b>', 'B (damaged): cost <b>$5,000</b>, will sell for <b>$4,500</b>, selling costs <b>$700</b>', 'C: cost so far <b>$15,000</b>, will sell for <b>$19,000</b>, <b>$5,500</b> to complete and sell']),
  req: 'Calculate the inventory value.',
  steps: [
    { d: 'A: NRV = 11,000. Lower is cost: <b>8,000</b>', w: 'Don’t record the profit until it’s sold.' },
    { d: 'B: NRV = 3,800. Lower is NRV: <b>3,800</b>', w: 'A loss of 1,200 now.' },
    { d: 'C: NRV = 13,500. Lower is NRV: <b>13,500</b>', w: 'Costs to finish count as well as costs to sell.' },
    { d: 'Total = <b>$25,300</b>', w: 'In totals, cost is 28,000 and NRV 28,300, which would give 28,000. A’s gain would have hidden the losses on B and C.' },
  ],
  pattern: 'NRV for each line, lower for each line, then add up.',
},
'c12-c05': {
  title: 'Same purchases, three answers',
  q: UL(['No opening inventory', 'Day 1: buy <b>300</b> at <b>$10</b>', 'Day 2: buy <b>200</b> at <b>$12</b>', 'Day 3: sell <b>350</b>', 'Day 4: buy <b>250</b> at <b>$14</b>']),
  req: 'Calculate closing inventory under FIFO, periodic AVCO and continuous AVCO.',
  steps: [
    { d: 'Units left = 750 − 350 = <b>400</b>', w: 'The same whichever method you use.' },
    { d: 'FIFO: 250 × 14 + 150 × 12 = <b>$5,300</b>', w: 'Count back from the newest until you have 400.' },
    { d: 'Periodic: 8,900 ÷ 750 = 11.867; × 400 = <b>$4,747</b>', w: 'One average for everything bought: 3,000 + 2,400 + 3,500 = 8,900.' },
    { d: 'Continuous, before the sale: 5,400 ÷ 500 = <b>$10.80</b>', w: 'Only purchases made so far.' },
    { d: 'After the sale: 150 × 10.80 = 1,620; + 3,500 = <b>$5,120</b>', w: 'The day 4 purchase joins what’s left.' },
  ],
  pattern: 'Units left first. FIFO: newest layers. Periodic: one average. Continuous: average before each sale.',
},
'c12-c06': {
  title: 'Stock lost in a fire: how much was there?',
  q: UL(['Sales <b>$240,000</b>', 'Opening inventory <b>$30,000</b>; purchases <b>$190,000</b>', 'Case (a): prices are cost <b>plus 20%</b>', 'Case (b): gross profit <b>margin of 20%</b>']),
  req: 'Calculate closing inventory in each case.',
  steps: [
    { d: '(a) Cost of sales = 240,000 ÷ 1.2 = <b>200,000</b>', w: 'Sales are 120% of cost.' },
    { d: '(a) Closing = 30,000 + 190,000 − 200,000 = <b>$20,000</b>', w: 'What was available less what was sold.' },
    { d: '(b) Cost of sales = 240,000 × 0.8 = <b>192,000</b>', w: 'Cost is 80% of sales.' },
    { d: '(b) Closing = 220,000 − 192,000 = <b>$28,000</b>', w: 'Same data, different word, different answer.' },
  ],
  pattern: 'Mark-up → divide by (1 + m). Margin → multiply by (1 − g).',
},
};
