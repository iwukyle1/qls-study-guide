/* Multimillionaire Journey Final: interactive study guide.
   Parts 1-6 vocabulary, Part 7 concept practice (matches the multiple-choice
   questions on the final), Part 8 calculation practice (matches the 12 calculation questions),
   Part 9 budget plan. A 📐 Formula sheet button opens the formulas. Students can check every answer. */
(function () {
  "use strict";
  // numbers that change by law come from the exam's data.js (updated every July 1): payroll (FICA) tax, tax brackets
  const XD = window.EXAM_DATA || {}, XP = XD.payroll || {}, XT = XD.tax || {}, inR = (x, lo, hi, d) => (Number(x) >= lo && Number(x) <= hi ? Number(x) : d);
  const FICA_SS = inR(XP.ss, 3, 10, 6.2), FICA_MED = inR(XP.medicare, 0.5, 4, 1.45), FICA = Math.round((FICA_SS + FICA_MED) * 100) / 100, FICA_DEC = Math.round(FICA * 100) / 10000;
  const TAXOK = Array.isArray(XT.BR) && Number(XT.STD) > 0, TAXYEAR = TAXOK ? XT.year : 2026;
  const STD = TAXOK ? Number(XT.STD) : 16100, BR = TAXOK ? XT.BR.map(([hi, r]) => [hi == null ? Infinity : Number(hi), Number(r)]) : [[12400, 10], [50400, 12], [105700, 22], [201775, 24], [256225, 32], [640600, 35], [Infinity, 37]];
  const STD$ = "$" + STD.toLocaleString("en-US");
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (x, d) => Number(x).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = (x) => (x < 0 ? "−$" : "$") + fmt(Math.abs(x), 2);
  const money0 = (x) => (x < 0 ? "−$" : "$") + fmt(Math.abs(x), 0);
  const r2 = (x) => Math.round(x * 100) / 100;
  const KEY = "qls-study-guide";
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { S = {}; }
  S.a = S.a || {}; S.ok = S.ok || {}; S.seed = S.seed || {}; S.rev = S.rev || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  // Dec 2026: Unit 7 days 7-10 (funds, diversification, fees, 401(k)) came off the study guide; move saved answers to the new numbering
  if (!S.v2) {
    const move = (pre, gone, letters) => { const A = {}, O = {}; let n = 0;
      for (let k = 0; k < 40; k++) { const id = `${pre}-${k}`; if (gone.includes(k)) continue; const nid = `${pre}-${n++}`;
        if (S.a[id] != null) A[nid] = letters ? (letters[S.a[id]] || "") : S.a[id]; if (S.ok[id] != null && (!letters || letters[S.a[id]])) O[nid] = S.ok[id]; }
      Object.keys(S.a).filter((x) => x.startsWith(pre + "-")).forEach((x) => delete S.a[x]); Object.keys(S.ok).filter((x) => x.startsWith(pre + "-")).forEach((x) => delete S.ok[x]);
      Object.assign(S.a, A); Object.assign(S.ok, O); };
    move("p5", [6, 7, 8, 10], { B: "A", C: "B", D: "C", E: "D", F: "E", G: "F", I: "G", K: "H", M: "I", N: "J" });
    move("p6", [8, 9]); move("p8", [18]);
    S.v2 = 1; save();
  }

  // ---------- Parts 1-5: matching ----------
  const MATCH = [
    { id: "p1", title: "Part 1: Paychecks and budgets", rows: [
      ["Gross pay", "B"], ["Net pay (take-home pay)", "E"], ["Budget", "G"], ["50/30/20 rule", "C"], ["Needs", "A"], ["Wants", "F"], ["Student loan", "H"], ["Principal", "D"]],
      defs: { A: "Expenses you must pay to live and work, like rent, food, transportation and health care", B: "Your total pay before any taxes or deductions come out", C: "A plan that splits take-home pay: 50% needs, 30% wants, 20% savings and debt", D: "The amount of money borrowed or invested, before any interest", E: "The pay left after taxes and deductions (like health insurance); the money you build a budget with", F: "Extras you could live without, like streaming services and eating out", G: "A plan that gives every dollar of your income a job", H: "Money borrowed to pay for school that you pay back with interest" } },
    { id: "p2", title: "Part 2: Taxes", rows: [
      ["Payroll (FICA) taxes", "C"], ["Progressive tax", "E"], ["Tax bracket", "G"], ["Marginal tax rate", "A"], ["Standard deduction", "F"], ["Itemized deductions", "D"], ["Sales tax", "B"], ["Effective tax rate", "H"]],
      defs: { A: "The tax rate on the next dollar you earn, in your highest bracket", B: "A tax added to the price of things you buy", C: `The ${FICA}% taken from each paycheck: ${FICA_SS}% Social Security plus ${FICA_MED}% Medicare`, D: "Listing your actual deductible expenses one by one", E: "A tax where people with higher incomes pay a higher percent", F: "A set amount you can subtract from your income before tax, with no receipts needed", G: `A slice of income taxed at one rate (like the ${BR[1][1]}% bracket: $${(BR[0][0] + 1).toLocaleString("en-US")}–$${BR[1][0].toLocaleString("en-US")})`, H: "The average percent of your income you actually pay in tax (your total tax ÷ your income)" } },
    { id: "p3", title: "Part 3: Loans, credit and interest", rows: [
      ["Interest", "G"], ["Interest rate", "D"], ["Simple interest", "C"], ["Compound interest", "F"], ["APR (annual percentage rate)", "A"], ["Secured loan", "H"], ["Collateral", "B"], ["Term (of a loan)", "E"]],
      defs: { A: "The yearly cost of a loan, including the interest rate plus fees", B: "Something of value, like a car, that backs a loan", C: "Interest charged only on the principal: I = Prt", D: "Interest written as a percent of the principal per year", E: "How long you have to pay a loan back", F: "Interest earned on the principal and on earlier interest (\"interest on interest\")", G: "The cost of borrowing money, or the money you earn for saving or investing", H: "A loan backed by collateral that the lender can take if you don't pay" } },
    { id: "p4", title: "Part 4: Statistics and data", rows: [
      ["Quantitative variable", "G"], ["Categorical variable", "D"], ["Mean", "B"], ["Standard deviation", "J"], ["Normal distribution", "F"], ["z-score", "I"], ["p-value", "C"], ["Correlation (r)", "H"], ["Slope", "E"], ["Residual", "A"], ["normalcdf", "K"]],
      defs: { A: "The actual value minus the predicted value", B: "The average: add up the values and divide by how many there are", C: "The chance of getting a result at least this extreme by luck alone", D: "A variable that sorts items into groups, like job title or department", E: "In ŷ = a + bx, the predicted change in y for each 1-unit increase in x", F: "A symmetric, bell-shaped distribution that follows the 68–95–99.7 rule", G: "A variable that is a number where finding an average makes sense", H: "A number from −1 to 1 that shows the strength and direction of a linear relationship", I: "How many standard deviations a value is above or below the mean", J: "How far the values typically are from the mean", K: "The calculator command that finds the area (the share of values) between a lower and upper bound in a Normal distribution" } },
    { id: "p5", title: "Part 5: Investing and benefits", rows: [
      ["Saving", "D"], ["Investing", "G"], ["Inflation", "A"], ["Growth factor", "F"], ["Exponential growth", "H"], ["Stock", "B"], ["ROI (return on investment)", "E"], ["Future value", "C"], ["Health insurance premium", "I"], ["Union contract", "J"]],
      defs: { A: "Prices rising over time, so each dollar buys less", B: "A small piece of ownership in one company", C: "What money or regular deposits will be worth later, after compound growth", D: "Keeping money safe and easy to reach, like in a savings account, with little growth", E: "Your gain or loss as a percent of what you paid", F: "The number you multiply by each period in exponential growth (1 + the rate)", G: "Buying things like stocks that can grow more over time but carry risk", H: "Growth by the same percent each period, so it speeds up over time", I: "The amount taken out of each paycheck to pay for your health insurance plan", J: "A written agreement between workers and an employer that sets pay, raises and benefits" } },
  ];

  // ---------- Part 6: fill in the blank ----------
  const BANK = ["take-home pay", "marginal tax rate", "standard deduction", "collateral", "inflation", "compound interest", "residual", "z-score"];
  const BLANKS = [
    ["Build your budget with your ____, not your gross pay.", "take-home pay"],
    ["A raise never lowers your total pay, because your ____ applies only to the dollars in your highest tax bracket.", "marginal tax rate"],
    ["If your itemized deductions add up to less than the ____, take it instead of itemizing.", "standard deduction"],
    ["If you stop paying your car loan, the lender can take the car, because the car is the ____ for the loan.", "collateral"],
    ["Because of ____, money in a savings account earning 1% loses buying power when prices rise 2% a year.", "inflation"],
    ["____ helps your investments grow but makes credit card debt worse, because interest is added on top of interest.", "compound interest"],
    ["A coworker earns $3,000 more than the regression line predicts, so the ____ is +$3,000.", "residual"],
    ["A test score 2 standard deviations above the mean has a ____ of 2.", "z-score"],
  ];

  // ---------- Part 8: concept practice (same order as the final) ----------
  const MC = [
    ["Your pay stub shows two amounts. Which one should you use to make a budget?", ["Gross pay", "Net (take-home) pay", "Your hourly wage", "Your yearly salary"], 1, "Net (take-home) pay is what's left after taxes and deductions like health insurance: the money you actually have to spend, save and invest."],
    ["In a 50/30/20 budget, which expense is a need?", ["Concert tickets", "New sneakers", "Your share of the rent", "A streaming subscription"], 2, "Rent is a need. The others are wants (the 30%)."],
    ["In the federal income tax, people with higher incomes pay a higher percent of their income. What kind of tax is this?", ["Flat tax", "Sales tax", "Progressive tax", "Payroll tax"], 2, "A tax where higher incomes pay a higher percent is progressive."],
    ["A coworker turns down a raise because it would “put him in a higher tax bracket.” Which statement is true?", ["All of his income would be taxed at the higher rate", "Only the dollars above the bracket line are taxed at the higher rate, so he would still take home more", "A raise can lower your take-home pay", "Tax brackets only apply to sales tax"], 1, "Only the dollars in the higher bracket are taxed at the higher rate, so a raise always means more take-home pay."],
    [`Your itemized deductions add up to $11,200. The standard deduction for a single filer is ${STD$}. What should you do?`, ["Itemize", "Take both deductions", "Take the standard deduction", "Take neither"], 2, `${STD$} is bigger than $11,200, so the standard deduction lowers your taxes more. You can only take one.`],
    ["What are the three basic parts of a loan?", ["Principal, interest rate and term", "Principal, credit score and down payment", "Lender, borrower and bank", "APR, fees and insurance"], 0, "Every loan has a principal (amount borrowed), an interest rate and a term (how long)."],
    ["Why is a secured loan, like a car loan, less risky for the lender?", ["Secured loans have no interest", "The borrower must have perfect credit", "The government pays it back", "The lender can take the collateral if you don't pay"], 3, "The collateral (the car) backs the loan."],
    ["A dealer offers a 5.9% interest rate, but the paperwork shows a 6.4% APR. Why is the APR higher?", ["The APR includes fees as well as interest", "The APR is a mistake", "The APR is a monthly rate", "APR is only for credit cards"], 0, "APR adds the loan's fees to the interest rate, so it shows the true yearly cost."],
    ["When do you want compound interest?", ["When you carry a credit card balance", "When you save and invest", "When you take out a car loan", "Never"], 1, "Compound interest works for you when you save and invest, and against you when you borrow."],
    ["You're comparing job offers in a spreadsheet. Which column is a quantitative variable?", ["Office zip code", "Company name", "Starting salary", "Job title"], 2, "Starting salary is a number where an average makes sense. Zip codes, company names and job titles are labels."],
    ["An online “crypto expert” predicted the market correctly on 7 of 10 days. A simulation of someone just guessing gives a p-value of about 0.24. What should you conclude?", ["He can definitely predict the market", "He is definitely guessing", "Someone guessing could easily do this well, so there is no convincing evidence he has a skill", "The p-value proves he cheated"], 2, "A p-value of 0.24 is large: a guesser does this well about 24% of the time."],
    ["Your monthly electric bill is approximately Normal with a mean of $120 and a standard deviation of $15. About what percent of months is your bill between $90 and $150?", ["68%", "95%", "99.7%", "50%"], 1, "$90 and $150 are 2 standard deviations below and above the mean, so about 95% (the 68–95–99.7 rule)."],
    ["For 25 cities, the correlation between hours of TV watched per week and average savings is r = −0.72. Which statement is correct?", ["There is a strong positive relationship", "Watching TV causes people to save less", "There is no relationship", "There is a fairly strong negative relationship, but it does not prove TV causes lower savings"], 3, "r = −0.72 is a fairly strong negative relationship. Correlation does not prove causation."],
    ["A company predicts salary from years of experience with ŷ = 32,000 + 1,800x. What does the slope mean?", ["Each extra year of experience predicts $1,800 more in salary", "The starting salary is $1,800", "Everyone earns $32,000", "Salary goes up 1,800% each year"], 0, "The slope, 1,800, is the predicted change in salary for each extra year."],
    ["Which describes investing rather than saving?", ["Keeping cash in a checking account", "Putting money in a savings account at 0.5%", "Buying shares of stock for long-term growth", "Keeping cash in a drawer"], 2, "Buying stock puts money at some risk for more long-term growth."],
    ["A savings account earns 1% a year and inflation is 3% a year. Over time, the money in the account will…", ["Gain buying power", "Lose buying power", "Keep the same buying power", "Double"], 1, "Prices rise 3% while the money grows 1%, so it buys less over time."],
    ["The stock market has dropped more than 20% from its high, and investors are worried. What is this called?", ["A bull market", "A bear market", "A pay raise", "A bond fund"], 1, "A bear market is when stock prices fall 20% or more and investors are pessimistic. A bull market is the opposite: rising prices and optimism. Bear markets end, so keep investing."],
    ["Which choice grows exponentially?", ["An investment that grows 10% every year", "Adding $50 to a jar every year", "The same $100 deposit each month with no interest", "A side job that pays $500 a month"], 0, "Growing by the same percent each year is exponential; adding the same amount each time is linear."],
    ["You own a bond that pays 4%. Interest rates fall, and new bonds now pay only 2%. What usually happens to the price of your 4% bond?", ["It goes down", "It goes up, because it pays more than new bonds", "It stays the same", "It drops to zero"], 1, "Bond prices and interest rates move in opposite directions. When rates fall, older bonds that pay more are worth more, so their prices rise."],
    // college-ready extras: skills from the Unit 1 and Unit 2 notes that MTH-120 and MTH-139 build on (not on the final)
    ["At one high school, 90 of 300 seniors took a personal finance class. At another, 60 of 120 seniors did. A student says, “More seniors took finance at the first school, so it's more popular there.” What's the better comparison?", ["Compare the counts: 90 is more than 60", "Compare the percents: 30% at the first school and 50% at the second, so it's more popular at the second", "You can't compare schools of different sizes", "Add the counts: 150 seniors took finance"], 1, "When groups are different sizes, compare percents (conditional distributions), not counts. 90 ÷ 300 = 30% and 60 ÷ 120 = 50%."],
    ["Five students applied to 2, 3, 3, 4 and 5 colleges. A sixth student applied to 20. What happens when you add her to the data?", ["The median changes a lot, but the mean barely changes", "Neither one changes", "The mean jumps a lot, but the median barely changes", "Both change by the same amount"], 2, "An outlier pulls the mean toward it. The mean goes from 3.4 to about 6.2, but the median only moves from 3 to 3.5. The median is resistant to outliers."],
    ["Monthly phone bills for a group of students have Q₁ = $40 and Q₃ = $60. Using the 1.5 × IQR rule, which bill is an outlier?", ["$25", "$85", "$65", "$95"], 3, "IQR = Q₃ − Q₁ = $20. Outliers are above Q₃ + 1.5 × IQR = 60 + 30 = $90 or below Q₁ − 1.5 × IQR = 40 − 30 = $10. Only $95 is outside that range."],
    ["Most seniors own 5 to 10 pairs of shoes, but a few own 40 or more. A histogram of the data has a long tail on the right side. What is its shape?", ["Skewed to the right", "Skewed to the left", "Roughly symmetric", "Uniform"], 0, "When the right side (the larger values) stretches out much longer than the left, the distribution is skewed to the right."],
    ["Your friend claims she can tell name-brand soda from store-brand by taste. You test her with 12 cups. What is the null hypothesis?", ["She can tell them apart", "She is just guessing", "She will get all 12 right", "Name-brand soda tastes better"], 1, "The null hypothesis is the claim you're looking for evidence against: she's just guessing. The alternative is that she really can tell them apart."],
    ["In that taste test, a simulation of guessing gives a p-value of 0.02. What should you conclude?", ["The result is statistically significant: there is pretty strong evidence she can tell them apart", "She is definitely guessing", "The p-value is too big to mean anything", "The p-value proves she will always be right"], 0, "A p-value below 0.05 is pretty strong evidence against the null hypothesis, so the result is statistically significant. It is strong evidence, not proof."],
    ["Based on a random sample of 45 app users, a researcher estimates an average of 8,000 steps a day. In her simulation, about 95% of the sample averages are between 7,600 and 8,400 steps. What is the margin of error?", ["8,000 steps", "800 steps", "45 steps", "400 steps"], 3, "The margin of error is how far the values are from the center: 8,400 − 8,000 = 400 steps. Because it comes from a sample, not every user, the estimate has a margin of error."],
  ];
  const MC_FINAL = 19; // the first 19 concept questions match the final; the rest are college-ready extras

  // ---------- Part 9: calculation practice (same order as the final) ----------
  // federal brackets for a single filer (STD and BR at the top of this file, from data.js)
  const erf = (x) => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); };
  const Phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const R = (rand) => ({ int: (a, b) => a + Math.floor(rand() * (b - a + 1)), pick: (arr) => arr[Math.floor(rand() * arr.length)], step: (a, b, s) => a + s * Math.floor(rand() * (Math.floor((b - a) / s) + 1)) });

  // each gen(r) returns { q, ans, unit, dec, tol, work[] }; r is null for the printed study guide numbers
  const NCDF_HOW = `<details class="howto"><summary>❓ How do I use normalcdf on the calculator?</summary>
        <ol>
          <li>Open the <strong>🧮 Calculator</strong> and press <strong>normalcdf(</strong> (under the number keys).</li>
          <li>Type the <b>lower</b> number (the smaller one) and the <b>upper</b> number (the bigger one). Every normalcdf question gives you both. A loss of up to 10% means between <code>−10</code> and <code>0</code>.</li>
          <li>Type the mean in <b>μ</b> and the standard deviation in <b>σ</b>. Leave off the % sign: 12% is <code>12</code>.</li>
          <li>Press <strong>Paste</strong>. You get a decimal, like <code>0.4512</code>. Multiply by 100 for the percent: <strong>45.12%</strong>. The calculator shows the percent too.</li>
        </ol>
        <button class="btn ghost small" type="button" data-ncdfhelp>Open the calculator's step-by-step guide</button></details>`;
  // the formula for each calculation problem, shown on the problem only for students with an IEP or 504 plan
  const FM = ["Gross pay = hours per week × pay per hour × number of weeks", `Payroll tax = gross pay × tax rate (change the percent to a decimal: ${FICA}% = ${FICA_DEC})`, "50/30/20 budget: needs = 50%, wants = 30%, savings & debt = 20% of take-home pay",
    "Total paid = monthly payment × number of payments (10 years = 120 payments). Interest = total paid − amount borrowed", "Taxable income = salary − standard deduction. Tax each slice at its bracket's rate, then add the slices.", "Simple interest: I = P × r × t",
    "Compound interest: A = P(1 + r/n)^(nt) (n = 12 for monthly)", "normalcdf(lower, upper, μ, σ) × 100. lower = the smaller number, upper = the bigger number.", "Residual = actual value − predicted value (ŷ)", "z-score: z = (value − mean) ÷ standard deviation", "ROI = (current value − amount paid) ÷ amount paid × 100",
    "Total money invested = amount going in each month × 12 × years. Growth from compounding = net worth − total money invested"];
  const CALC = [
    { title: "Gross pay", gen(r) {
      const h = r ? r.int(12, 30) : 22, w = r ? r.step(15, 24, 0.25) : 18.5, ans = r2(h * w * 2);
      return { q: `You work <strong>${h} hours per week</strong> at <strong>${money(w)} per hour</strong>, and you get paid every 2 weeks. What is your gross pay on one paycheck?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: ["Gross pay = hours per week × pay per hour × number of weeks", `One week: ${h} × ${money(w)} = ${money(h * w)}`, `Two weeks: ${money(h * w)} × 2 = <strong>${money(ans)}</strong>`] }; } },
    { title: "Payroll (FICA) tax", gen(r) {
      const g = r ? r2(r.int(12, 30) * r.step(15, 24, 0.25) * 2) : 814, ans = r2(g * FICA_DEC);
      return { q: `Your gross pay on one paycheck is <strong>${money(g)}</strong>. Payroll (FICA) taxes are ${FICA}% of your pay. How much is taken out for payroll taxes?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: [`FICA = ${FICA_SS}% Social Security + ${FICA_MED}% Medicare = ${FICA}% = ${FICA_DEC}`, `${money(g)} × ${FICA_DEC} = ${fmt(g * FICA_DEC, 4)}`, `Round to the nearest cent: <strong>${money(ans)}</strong>`] }; } },
    { title: "50/30/20 budget", gen(r) {
      const m = r ? r.step(2400, 5200, 10) : 3450, ans = r2(m * 0.2);
      return { q: `Your take-home pay is <strong>${money(m)}</strong> per month. Using a 50/30/20 budget, how much should go toward savings and paying off debt each month?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: ["50% needs, 30% wants, 20% savings & debt", `20% of ${money(m)} = 0.20 × ${money(m)} = <strong>${money(ans)}</strong>`] }; } },
    { title: "Student loan interest", gen(r) {
      const P = r ? r.pick([5000, 10000, 15000, 20000, 29500]) : 15000, rate = r ? r.pick([5.5, 6.08, 6.52, 7.05]) : 6.52, i = rate / 1200;
      const pay = r ? r2((P * i) / (1 - Math.pow(1 + i, -120))) : 170.47, tot = r2(pay * 120), ans = r2(tot - P);
      return { q: `You borrowed <strong>${money0(P)}</strong> in student loans at ${rate}% interest. On the 10-year plan your payment is <strong>${money(pay)} per month</strong>. If you make every payment for 10 years, how much interest will you pay in total?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: ["Number of payments: 10 years × 12 = 120", `Total paid: ${money(pay)} × 120 = ${money(tot)}`, `Interest = total paid − amount borrowed = ${money(tot)} − ${money0(P)} = <strong>${money(ans)}</strong>`] }; } },
    { title: "Federal income tax with brackets", gen(r) {
      const s = r ? r.step(36000, 98000, 500) : 52000, ti = s - STD;
      let lo = 0, t = 0; const rows = [];
      for (const [hi, rate] of BR) { if (ti <= lo) break; const slice = Math.min(ti, hi) - lo, tax = slice * rate / 100; t += tax; rows.push(`${rate}% of ${money0(slice)} (the dollars from ${money0(lo)} to ${money0(Math.min(ti, hi))}) = ${money(tax)}`); lo = hi; }
      const ans = r2(t);
      return { q: `You earn <strong>${money0(s)}</strong> a year. First subtract the ${STD$} standard deduction. Then use the ${TAXYEAR} brackets to find your federal income tax.<table class="tax-table"><tr><th>Rate</th><th>Taxable income</th></tr>${BR.slice(0, 3).map(([hi, rt], k) => `<tr><td>${rt}%</td><td>${money0(k ? BR[k - 1][0] : 0)} to ${money0(hi)}</td></tr>`).join("")}</table>`, ans, unit: "$", dec: 2, tol: 0.011,
        work: [`Taxable income: ${money0(s)} − ${STD$} = ${money0(ti)}`, ...rows, `Add the slices: <strong>${money(ans)}</strong>`, `Your average tax rate is ${fmt(ans / s * 100, 1)}% of your pay, even though your top bracket is ${rows.length > 1 ? BR[rows.length - 1][1] : 10}%.`] }; } },
    { title: "Simple interest", gen(r) {
      const P = r ? r.step(6000, 18000, 100) : 9200, rate = r ? r.pick([4.9, 5.8, 6.4, 7.5, 8.9, 9.3]) : 5.8, t = r ? r.int(2, 5) : 3, ans = r2(P * rate / 100 * t);
      return { q: `You borrow <strong>${money0(P)}</strong> for a used car at a simple interest rate of <strong>${rate}%</strong> for <strong>${t} years</strong>. How much interest will you pay?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: ["I = P × r × t (change the percent to a decimal)", `I = ${fmt(P, 0)} × ${rate / 100} × ${t}`, `I = <strong>${money(ans)}</strong>`] }; } },
    { title: "Compound interest", gen(r) {
      const P = r ? r.step(6000, 20000, 500) : 12000, rate = r ? r.pick([3.8, 4.2, 4.5, 5.0, 5.5, 6.5]) : 4.5, t = r ? r.int(2, 5) : 4;
      const g = 1 + rate / 1200, A = P * Math.pow(g, 12 * t), ans = r2(A);
      return { q: `You have <strong>${money0(P)}</strong> in student loans at <strong>${rate}%</strong> interest, compounded monthly. If you make no payments, how much will you owe in <strong>${t} years</strong>?`, ans, unit: "$", dec: 2, tol: 1,
        work: ["A = P(1 + r/n)^(nt), with n = 12 for monthly", `A = ${fmt(P, 0)}(1 + ${rate / 100}/12)^(12 × ${t})`, `A = ${fmt(P, 0)}(${fmt(g, 6)})^${12 * t}`, `A ≈ <strong>${money(ans)}</strong> (answers within $1 count on the final)`] }; } },
    { title: "normalcdf", how: NCDF_HOW, gen(r) {
      const mu = 12, sd = r ? r.pick([18, 19, 20]) : 19;
      // always a lower and an upper bound: the share of years with a return between two numbers
      const [lo, hi, what] = r ? r.pick([[-10, 0, "a loss of up to 10%"], [-20, 0, "a loss of up to 20%"], [0, 20, "a gain of up to 20%"], [10, 30, "a gain of 10% to 30%"], [-10, 10, "between a 10% loss and a 10% gain"]]) : [-10, 0, "a loss of up to 10%"];
      const p = Phi((hi - mu) / sd) - Phi((lo - mu) / sd);
      const ans = r2(p * 100);
      return { q: `Since 1928, the S&P 500's yearly return has been roughly <strong>Normal</strong> with a mean of <strong>${mu}%</strong> and a standard deviation of <strong>${sd}%</strong>. In what percent of years would the return be <strong>between ${lo}% and ${hi}%</strong> (${what})? Round to the nearest hundredth of a percent.`, ans, unit: "%", dec: 2, tol: 0.05,
        work: ["On the calculator: normalcdf(lower, upper, μ, σ). lower = the smaller number, upper = the bigger number.", `lower = ${lo}, upper = ${hi}, μ = ${mu}, σ = ${sd}`, `normalcdf(${lo}, ${hi}, ${mu}, ${sd}) = ${p.toFixed(4)}`, `As a percent: ${p.toFixed(4)} × 100 = <strong>${fmt(ans, 2)}%</strong>`] }; } },
    { title: "Residual", gen(r) {
      const a = r ? r.step(30000, 42000, 1000) : 38000, b = r ? r.step(1500, 2800, 50) : 2150, x = r ? r.int(2, 12) : 6, pred = a + b * x;
      const act = r ? pred + r.step(-4000, 4000, 100) : 48200, ans = act - pred;
      return { q: `Using <strong>ŷ = ${fmt(a, 0)} + ${fmt(b, 0)}x</strong> (x = years of experience), a coworker has <strong>${x} years</strong> of experience and an actual salary of <strong>${money0(act)}</strong>. What is the residual?`, ans, unit: "$", dec: 2, tol: 0.011,
        work: [`Predicted salary: ŷ = ${fmt(a, 0)} + ${fmt(b, 0)}(${x}) = ${money0(pred)}`, "Residual = actual − predicted", `${money0(act)} − ${money0(pred)} = <strong>${money(ans)}</strong>`, ans < 0 ? "Negative: the coworker earns less than the line predicts." : "Positive: the coworker earns more than the line predicts."] }; } },
    { title: "z-score", gen(r) {
      const m = r ? r.int(65, 82) : 72, s = r ? r.pick([4, 5, 6, 8, 10]) : 8, x = r ? m + r.pick([-2, -1, 1, 2, 3]) * s / 2 + r.int(-2, 2) : 86, ans = r2((x - m) / s);
      return { q: `Scores on a certification exam have a mean of <strong>${m}</strong> and a standard deviation of <strong>${s}</strong>. You scored <strong>${x}</strong>. What is your z-score? Round to the nearest hundredth.`, ans, unit: "", dec: 2, tol: 0.011,
        work: ["z = (value − mean) ÷ standard deviation", `z = (${x} − ${m}) ÷ ${s} = ${x - m} ÷ ${s}`, `z = <strong>${fmt(ans, 2)}</strong>`] }; } },
    { title: "ROI", gen(r) {
      const C = r ? r.pick([1200, 1250, 1500, 2000, 2400]) : 1250, V = r ? r2(C * (1 + r.step(-30, 120, 0.5) / 100)) : 1610, ans = r2((V - C) / C * 100);
      return { q: `You paid <strong>${money(C)}</strong> for shares of a stock. They are now worth <strong>${money(V)}</strong>. What is your return on investment (ROI) as a percent? Round to the nearest hundredth.`, ans, unit: "%", dec: 2, tol: 0.011,
        work: ["ROI = (current value − amount paid) ÷ amount paid × 100", `Gain: ${money(V)} − ${money(C)} = ${money(V - C)}`, `${money(V - C)} ÷ ${money(C)} = ${fmt((V - C) / C, 4)}`, `× 100 = <strong>${fmt(ans, 2)}%</strong>`] }; } },
    { title: "How it all adds up (compound growth)", gen(r) {
      const S20 = r ? r.step(500, 900, 10) : 690, E = r ? r.pick([100, 125, 150, 175, 200]) : 150, P = r ? r.pick([56.82, 170.47, 335.27]) : 170.47;
      const start = r ? r.pick([22, 23, 24]) : 22, free = start + 10, R0 = r ? r.pick([62, 65, 67]) : 65;
      const ST = [["Suze Orman", 0.0995], ["Warren Buffett", 0.0928], ["Dave Ramsey", 0.0898], ["Ric Edelman", 0.0838]], st = r ? r.pick(ST) : ST[0], g = st[1], gTxt = Math.round(g * 10000) / 100 + "%";
      const yrs = R0 - free, M = S20 + E, i = g / 12, ann = (y) => (Math.pow(1 + i, 12 * y) - 1) / i;
      const left = Math.round((S20 - P) * 100) / 100, matchL = Math.min(left, E), L1 = Math.round((left + matchL) * 100) / 100;
      const FV = Math.round(L1 * ann(10) * Math.pow(1 + i, 12 * yrs) + M * ann(yrs));
      const put1 = Math.round(L1 * 120 * 100) / 100, put2 = M * 12 * yrs, put = Math.round((put1 + put2) * 100) / 100, ans = Math.round((FV - put) * 100) / 100;
      return { q: `Your 20% for savings and debt is <strong>${money0(S20)}</strong> a month. For the first 10 years after training (age ${start} to ${free}), it pays your student loans (<strong>${money(P)}</strong> a month), and you invest the <strong>${money(left)}</strong> left over in your 401(k). Your employer matches it with <strong>${money(matchL)}</strong> a month. Once you're debt-free, you invest the full ${money0(S20)} every month, and your employer adds a <strong>${money0(E)} match</strong>. You picked <strong>${st[0]}'s</strong> investment style, so it all grows about <strong>${gTxt}</strong> a year (that style's expected rate after fees) until you retire at <strong>${R0}</strong>, when your net worth is <strong>${money0(FV)}</strong>. How much of your net worth came from compound growth? (Total invested = what went in each month × 12 × the years, for both parts.) Round to the nearest dollar.`, ans, unit: "$", dec: 0, tol: 1,
        work: [`While paying your loans: ${money(left)} + ${money(matchL)} match = ${money(L1)} a month for 10 years: ${money(L1)} × 12 × 10 = ${money(put1)}`, `Once debt-free: ${money0(S20)} + ${money0(E)} match = ${money0(M)} a month for ${R0} − ${free} = ${yrs} years: ${money0(M)} × 12 × ${yrs} = ${money0(put2)}`, `Total invested: ${money(put1)} + ${money0(put2)} = ${money(put)}`, `Growth = net worth − total invested = ${money0(FV)} − ${money(put)} = <strong>${money(ans)}</strong>`, `Your own money was only ${money(Math.round((left * 10 + S20 * yrs) * 12 * 100) / 100)}; the match and compounding did the rest.`] }; } },
  ];

  // ---------- Part 10: budget ----------
  const BUD = { take: 3200, loan: 170.47, mins: { rent: 1000, food: 350, transport: 150, insurance: 140, phone: 80, health: 130 }, saveMin: 320, efMin: 160 };
  const BUDF = [["rent", "🏠 Rent and utilities"], ["food", "🛒 Food"], ["transport", "🚗 Transportation (gas, upkeep, fares)"], ["insurance", "🛡️ Car & renters insurance"], ["phone", "📱 Phone and internet"], ["health", "🩺 Health & dental care (copays, prescriptions, dentist)"], ["loan", "🎓 Student loan"], ["save", "📈 Savings and investing"], ["ef", "🛟 Emergency fund"], ["fun", "🎉 Wants (fun, eating out, streaming)"]];

  // ---------- answer checking ----------
  const parseNum = (s) => { if (s == null) return NaN; s = String(s).replace(/[−–]/g, "-").replace(/[$,%\s]/g, ""); if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN; return parseFloat(s); };

  // ---------- render ----------
  let n = 0;
  const parts = [];
  function matchHTML(P) {
    const letters = Object.keys(P.defs);
    const rows = P.rows.map(([term], k) => { n++; const id = `${P.id}-${k}`; const v = S.a[id] || ""; return `<tr id="row-${id}" class="${S.ok[id] === true ? "right" : S.ok[id] === false ? "wrong" : ""}"><td><strong>${n}.</strong> ${esc(term)}</td><td><select data-id="${id}" aria-label="Definition letter for ${esc(term)}"><option value="">–</option>${letters.map((L) => `<option${v === L ? " selected" : ""}>${L}</option>`).join("")}</select><span class="mark" id="mk-${id}"></span></td></tr>`; }).join("");
    return `<section class="card" id="${P.id}"><h2>${esc(P.title)}</h2><p class="muted">Pick the letter of the matching definition for each term.</p>
      <ul class="defs">${letters.map((L) => `<li><b>${L}.</b> ${esc(P.defs[L])}</li>`).join("")}</ul>
      <table class="match"><thead><tr><th>Term</th><th>Letter</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="row-actions"><button class="btn" type="button" data-checkpart="${P.id}">Check ${esc(P.title.split(":")[0])}</button><button class="btn ghost small" type="button" data-showpart="${P.id}">Show answers</button><span id="res-${P.id}" class="small"></span></div></section>`;
  }
  function blanksHTML() {
    const rows = BLANKS.map(([s], k) => { n++; const id = `p6-${k}`; const v = S.a[id] || ""; const [a, b] = s.split("____");
      return `<div class="q" id="row-${id}"><span class="q-num">${n}.</span>${esc(a)}<select data-id="${id}" aria-label="Blank ${n}"><option value="">–</option>${BANK.map((w) => `<option${v === w ? " selected" : ""}>${esc(w)}</option>`).join("")}</select>${esc(b)} <span class="mark" id="mk-${id}"></span></div>`; }).join("");
    return `<section class="card" id="p6"><h2>Part 6: Fill in the blank</h2><div class="wordbank"><strong>Word bank:</strong> ${BANK.map(esc).join(" · ")}</div>${rows}
      <div class="row-actions"><button class="btn" type="button" data-checkpart="p6">Check Part 6</button><button class="btn ghost small" type="button" data-showpart="p6">Show answers</button><span id="res-p6" class="small"></span></div></section>`;
  }
  const FBTN = `<button class="btn ghost small" type="button" data-fsheet>📐 Formula sheet</button>`;
  // 📐 Formula sheet pop-up (the same formulas students get on the final)
  function showFsheet() {
    let m = $("fsModal");
    if (!m) {
      m = document.createElement("div"); m.id = "fsModal"; m.className = "fs-modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Formula sheet");
      m.innerHTML = `<div class="fs-box"><div class="fs-head"><h2>📐 Formula sheet</h2><button class="btn small" type="button" data-fclose>✕ Close</button></div>
        <p class="muted small">Round to the nearest hundredth unless a problem says otherwise. Change a percent to a decimal first (10% = 0.10), n = 12 for monthly, and t = years.</p>
        <table class="formulas">${FLIST.map(([a, b]) => `<tr><td>${esc(a)}</td><td><code>${esc(b)}</code></td></tr>`).join("")}</table>
        <p class="small">Total money invested = what goes in each month × 12 × years (add up each stretch, like while paying your loans and once you're debt-free).</p>${NCDF_HOW}</div>`;
      document.body.appendChild(m);
    }
    m.hidden = false;
  }
  const FLIST = [["Gross pay", "hours per week × pay per hour × number of weeks"], ["Payroll (FICA) tax", `gross pay × ${FICA_DEC} (${FICA_SS}% Social Security + ${FICA_MED}% Medicare = ${FICA}%)`], ["50/30/20 savings and debt", "take-home pay × 0.20"], ["Total interest on a loan", "(monthly payment × number of payments) − amount borrowed"],
      ["Federal income tax", `taxable income = salary − standard deduction (${STD$} in ${TAXYEAR}); then tax each slice at its bracket's rate and add the slices`], ["Simple interest", "I = P × r × t"], ["Compound interest", "A = P(1 + r/n)^(nt)"],
      ["Percent of a Normal distribution", "normalcdf(lower, upper, μ, σ) × 100 (lower = the smaller number, upper = the bigger number)"], ["Residual", "actual value − predicted value (ŷ)"], ["z-score", "z = (value − mean) ÷ standard deviation"], ["ROI (as a percent)", "(current value − amount paid) ÷ amount paid × 100"], ["Future value of monthly deposits", "FV = P × [(1 + r/n)^(nt) − 1] ÷ (r/n)"], ["68–95–99.7 rule", "in a Normal distribution, about 68% of values are within 1 SD of the mean, 95% within 2 SD, 99.7% within 3 SD"]];
  const MC_FORMULA = new Set(MC.map((m, k) => (/Normal with a mean/.test(m[0]) ? k : -1)).filter((k) => k >= 0)); // concept questions that use a formula
  function mcHTML() {
    const qs = MC.map(([q, ch, ans, why], k) => { n++; const id = `p8-${k}`, v = S.a[id];
      return `${k === MC_FINAL ? `<h3 class="extras-head">🎓 College-ready extras</h3><p class="muted">These skills from your Unit 1 and Unit 2 notes aren't on this final, but MTH-120 and MTH-139 build on them. They count toward completion like everything else.</p>` : ""}<div class="q" id="row-${id}"><div><span class="q-num">${n}.</span>${esc(q)}</div><ul class="choices">${ch.map((c, j) => `<li><label id="lab-${id}-${j}"><input type="radio" name="${id}" value="${j}" data-id="${id}"${String(v) === String(j) ? " checked" : ""}> ${"ABCD"[j]}) ${esc(c)}</label></li>`).join("")}</ul>
        <div class="row-actions"><button class="btn small" type="button" data-checkmc="${k}">Check</button>${MC_FORMULA.has(k) ? FBTN : ""}</div><div id="fb-${id}"></div></div>`; }).join("");
    return `<section class="card" id="p8"><h2>Part 7: Concept practice</h2><p class="muted">Practice for the multiple-choice questions on the final, in the same order.</p>${qs}</section>`;
  }
  function calcBlock(k) {
    const C = CALC[k], id = `p9-${k}`, seed = S.seed[id];
    const g = C.gen(seed ? R(rng(seed)) : null); C.cur = g;
    const v = S.a[id] || "";
    const iep = !!S.iep;
    return `<span class="q-num">${C.num}.</span>${iep ? `<strong>${esc(C.title)}.</strong> ` : ""}${g.q}${iep ? `<p class="fm-line">📐 ${esc(FM[k])}</p>` : ""}
      <div class="row-actions">${g.unit === "$" ? "$" : ""}<input class="ans" type="text" inputmode="decimal" data-id="${id}" value="${esc(v)}" aria-label="Answer to problem ${C.num}">${g.unit === "%" ? "%" : ""}
        <button class="btn small" type="button" data-checkcalc="${k}">Check</button>${FBTN}<button class="btn ghost small" type="button" data-howcalc="${k}">💡 Show me how</button><button class="btn ghost small" type="button" data-newcalc="${k}">🔄 New numbers</button>${seed ? `<button class="btn ghost small" type="button" data-resetcalc="${k}">Study guide numbers</button>` : ""}</div>${iep && C.how ? C.how : ""}<div id="fb-${id}"></div>`;
  }
  function calcHTML() {
    const qs = CALC.map((C, k) => { n++; C.num = n; return `${k === 6 ? dayHTML(DAYS[3]) : ""}<div class="q" id="row-p9-${k}">${calcBlock(k)}</div>`; }).join("");
    return `<section class="card" id="p9"><h2>Part 8: Calculation practice</h2><p class="muted">These match the 12 calculation problems on the final, in the same order. Use the 🧮 calculator, open the 📐 Formula sheet, and decide which formula fits each problem, just like on the final. When you check an answer, you'll see how to get it. Press <strong>🔄 New numbers</strong> to practice again with different numbers.</p>
      <label class="iep-toggle"><input type="checkbox" id="iepFm"${S.iep ? " checked" : ""}> I have an IEP or 504 plan that gives me formulas: show the formula on each problem.</label>${qs}</section>`;
  }
  function budHTML() {
    n++; const m = BUD.mins;
    return `<section class="card" id="p10"><h2>Part 9: Budget plan practice</h2><p><span class="q-num">${n}.</span>This matches the budget plan question on the final. Your take-home pay (after taxes and health &amp; dental insurance) is <strong>${money(BUD.take)}</strong> a month, and your student loan payment is <strong>${money(BUD.loan)}</strong>. Fill in a budget that follows all four rules:</p>
      <ol><li><strong>Every dollar has a job:</strong> the total is exactly ${money(BUD.take)}.</li><li><strong>Loan:</strong> at least ${money(BUD.loan)}.</li><li><strong>Needs:</strong> rent and utilities at least ${money0(m.rent)}, food ${money0(m.food)}, transportation ${money0(m.transport)}, car &amp; renters insurance ${money0(m.insurance)}, phone and internet ${money0(m.phone)}, health &amp; dental care ${money0(m.health)}.</li><li><strong>Save:</strong> savings and investing at least ${money0(BUD.saveMin)} (10% of take-home pay), and your emergency fund at least ${money0(BUD.efMin)} (5%).</li></ol><p class="small">🧭 On the final, your budget becomes your plan for life: your loan payment, savings, emergency fund, and needs + wants are used in all of your Retirement Day numbers.</p>
      <table class="bud">${BUDF.map(([k, lab]) => `<tr><td>${lab}</td><td>$<input class="ans" type="text" inputmode="decimal" data-bud="${k}" value="${esc((S.bud || {})[k] || "")}"></td></tr>`).join("")}<tr><td><strong>Total</strong></td><td><strong id="budTotal">$0.00</strong></td></tr></table>
      <div class="row-actions"><button class="btn" type="button" id="budCheck">Check my budget</button><button class="btn ghost small" type="button" id="budShow">Show one that works</button>${FBTN}</div><div id="budFb"></div></section>`;
  }

  // accommodations: on the study guide every student may choose them (not fewer questions or fewer answer choices)
  const applyBig = () => document.body.classList.toggle("big-text", !!S.big);
  function accHTML() {
    return `<section class="card acc-box" id="acc"><h2>♿ Accommodations for the study guide</h2>
      <p>On the study guide, <strong>anyone</strong> can turn these on:</p>
      <label class="acc-opt"><input type="checkbox" id="accFm"${S.iep ? " checked" : ""}> Show the formula on each calculation problem</label>
      <label class="acc-opt"><input type="checkbox" id="accBig"${S.big ? " checked" : ""}> Bigger text</label>
      <p class="small muted">The study guide has no time limit and unlimited checks, so extra time, breaks and extra checks are already built in.</p>
      <div class="notice"><p><strong>On the final exam, only students with an IEP or 504 plan get accommodations.</strong> If you want them, tell your teacher ahead of time.</p>
      <p><strong>Want to take the final in a separate room or setting?</strong> Tell your teacher right away, in person or by email.</p></div></section>`;
  }
  // the four experts from the final: a short video or sound bite of each one's general philosophy
  const EXPERTS = [
    ["Warren Buffett", "Video, about 2 minutes (CNBC, 2020 Berkshire Hathaway meeting)", "For most people, the best thing is to own a low-cost S&P 500 index fund and hold it for the long run.", "https://www.cnbc.com/video/2020/05/04/warren-buffett-investing-advice.html", "https://www.youtube.com/watch?v=VB76mPokgmM"],
    ["Dave Ramsey", "Video, about 8 minutes (The Ramsey Show)", "The 7 Baby Steps: live on a budget, get out of debt, build an emergency fund, then invest 15% for retirement.", "https://www.youtube.com/watch?v=OO25TrVo_dU"],
    ["Suze Orman", "Podcast audio (Suze Orman's Women & Money)", "Build an emergency fund of 8 to 12 months before anything else: it's security and peace of mind.", "https://www.suzeorman.com/blog/podcast-episode-the-greatest-financial-lesson-of-life/"],
    ["Ric Edelman", "Short article, about 3 minutes to read (his own column, 2016)", "Spread your money across many kinds of investments (asset allocation), then every so often sell a little of what went up and buy more of what went down to get back to your plan (rebalancing).", "https://www.rismedia.com/2016/02/27/key-essentials-to-long-term-investing-strategies"]];
  // a cautionary tale (not one of the experts on the final)
  const CAUTION = ["Carl Icahn", "Short article, about 2 minutes to read (Business Insider on Yahoo Finance, 2023)", "A famous billionaire investor bet that the stock market would crash. It kept going up, and the bet lost his company about $9 billion over six years. Even he admits nobody can time the market.", "https://finance.yahoo.com/news/carl-icahn-lost-9-billion-035348749.html"];
  function expertsHTML() {
    return `<section class="card experts" id="experts"><h2>🎧 Meet the money experts</h2>
      <p>Before you start, watch, listen to, or read the four experts from the final explain how they think about money. Then read one cautionary tale about what can happen when you try to outguess the market.</p>
      <ul class="expert-list">${EXPERTS.map(([who, kind, idea, url, alt]) => `<li><a href="${url}" target="_blank" rel="noopener"><strong>${who}</strong></a> <span class="muted small">${kind}</span><br>${idea}${alt ? `<br><span class="small">Won't play on your device? <a href="${alt}" target="_blank" rel="noopener">Try this YouTube clip instead</a> (Berkshire 2021 meeting).</span>` : ""}</li>`).join("")}<li class="caution" style="list-style: none; margin-left: -18px; padding: 6px 10px; border-left: 4px solid #c0392b;">⚠️ <strong>A cautionary tale:</strong> <a href="${CAUTION[3]}" target="_blank" rel="noopener"><strong>${CAUTION[0]}</strong></a> <span class="muted small">${CAUTION[1]}</span><br>${CAUTION[2]}</li></ul>
      <p class="small muted">Links open in a new tab. If one is blocked on your school device, ask your teacher.</p></section>`;
  }
  // four class periods (about 50, 50, 37 and 50 minutes): where to stop each day
  // a day can take whole parts, or only some problems of a part (from/to are problem positions in that part)
  const DAYS = [{ n: 1, parts: [["p1"], ["p2"], ["p3"], ["p4"], ["p5"]], label: "Meet the money experts, then Parts 1–5 (vocabulary) · about 50 minutes", min: 50, short: "Money experts + Parts 1–5", show: ["#day-1", "#experts", "#p1", "#p2", "#p3", "#p4", "#p5"] },
    { n: 2, parts: [["p6"], ["p8"]], label: "Parts 6–7 (fill in the blanks and concept practice) · about 50 minutes", min: 50, short: "Parts 6–7", show: ["#day-2", "#p6", "#p8"] },
    { n: 3, parts: [["p9", 0, 6]], label: "Part 8, problems 1–6 (paychecks, budget, loans, taxes, simple interest) · about 37 minutes", min: 37, short: "Part 8, problems 1–6", show: ["#day-3", "#p9"], hide: ["#day-4", ...[6, 7, 8, 9, 10, 11].map((k) => `#row-p9-${k}`)] },
    { n: 4, parts: [["p9", 6, 12], ["p10"]], label: "Part 8, problems 7–12, then Part 9 (the budget plan), then print · about 50 minutes", min: 50, short: "Part 8, problems 7–12 + Part 9, then print", show: ["#p9", "#p10", "#p11"], hide: [...[0, 1, 2, 3, 4, 5].map((k) => `#row-p9-${k}`)] }];
  const dayHTML = (d) => `<div class="day-bar" id="day-${d.n}"><strong>📅 Day ${d.n} of 4:</strong> ${d.label} <span class="day-count" id="dayc-${d.n}"></span></div>`;
  function dayCounts() {
    if (typeof renderFinMiss === "function") renderFinMiss();
    const P = partList(), isDone = (id) => (id === "p10" ? BUDF.some(([k]) => filled((S.bud || {})[k])) : filled(S.a[id]));
    DAYS.forEach((d) => { const ids = d.parts.flatMap(([pid, a, b]) => { const x = P.find((q) => q.id === pid); return x ? x.ids.slice(a || 0, b == null ? undefined : b) : []; });
      const tot = ids.length, done = ids.filter(isDone).length;
      const el = $(`dayc-${d.n}`); if (el) el.innerHTML = done >= tot ? `· ✅ all ${tot} done` : `· ${done} of ${tot} done`;
      const pk = $(`pickc-${d.n}`); if (pk) pk.textContent = done >= tot ? `✅ all ${tot} done` : `${done} of ${tot} done`;
      const bar = $(`day-${d.n}`); if (bar) bar.classList.toggle("done", done >= tot); });
  }
  // ---------- one page per day: the main page has the day picker; #day1 … #day4 show only that day's work ----------
  const dayOfPart = (pid) => { const d = DAYS.find((x) => x.parts.some(([p]) => p === pid)); return d ? d.n : 1; };
  const viewNow = () => { if (location.hash === "#missing") return "m"; const m = /^#day([1-4])$/.exec(location.hash || ""); return m ? Number(m[1]) : 0; };
  // what's still blank, part by part (the budget plan counts as one)
  const isDoneId = (id) => (id === "p10" ? BUDF.some(([k]) => filled((S.bud || {})[k])) : filled(S.a[id]));
  const missingByPart = () => partList().map((x) => ({ id: x.id, title: x.title, ids: x.ids.filter((id) => !isDoneId(id)) })).filter((x) => x.ids.length);
  function renderFinMiss() {
    const el = $("finMiss"); if (!el) return;
    const M = missingByPart(), n = M.reduce((t, x) => t + x.ids.length, 0);
    el.innerHTML = viewNow() === "m" ? `<p>🔎 <strong>Showing only your missing problems.</strong> Fill them in, then go back to everything.</p><a class="btn" href="#day4">Show everything</a>`
      : !n ? `<p>✅ <strong>Every problem has an answer.</strong> You're ready to print.</p>`
      : `<p>⚠️ <strong>${n} problem${n === 1 ? " is" : "s are"} still blank:</strong> ${M.map((x) => `${esc(x.title.split(":")[0])} (${x.ids.length})`).join(", ")}.</p><a class="btn primary" href="#missing">➡️ Show only my missing problems</a>`;
  }
  function renderPicker() {
    const v = viewNow(), el = $("dayPick"); if (!el) return;
    el.innerHTML = `<p class="day-pick-h">📅 <strong>Which day are you working on?</strong> Pick your day to open its page.</p><div class="day-pick-row">
      <a class="day-pick-btn home${v === 0 ? " on" : ""}" href="#"><strong>🏠 Start here</strong><span>Directions, accommodations, what's next after QLS</span></a>
      ${DAYS.map((d) => `<a class="day-pick-btn${v === d.n ? " on" : ""}" href="#day${d.n}"><strong>Day ${d.n}</strong><span>${esc(d.short)}</span><span class="muted">about ${d.min} minutes</span><span class="pick-count" id="pickc-${d.n}"></span></a>`).join("")}</div>`;
  }
  function applyView(scroll) {
    const v = viewNow(), D = DAYS[v - 1];
    let st = $("dayStyle"); if (!st) { st = document.createElement("style"); st.id = "dayStyle"; document.head.appendChild(st); }
    if (v === "m") { // one page with only the blank problems from every day, then the Finish section
      const M = missingByPart(), cards = M.map((x) => `#${x.id}`).concat("#p11"), done = partList().flatMap((x) => x.ids.filter((id) => id !== "p10" && isDoneId(id)));
      st.textContent = `#intro,.day-bar,.extras-head,.extras-head + p{display:none!important}#guide > :not(${cards.join(",")}){display:none!important}${done.length ? `${done.map((id) => `#row-${id}`).join(",")}{display:none!important}` : ""}`;
      renderPicker(); dayCounts(); renderFinMiss();
      const nx = $("dayNext"); if (nx) nx.innerHTML = `<a class="btn" href="#day4">← Back to Day 4</a> <a class="btn ghost" href="#top-of-page" data-top>↑ Back to top</a>`;
      document.title = "Missing problems · Multimillionaire Journey Final: Study Guide";
      if (scroll) window.scrollTo({ top: 0 });
      return;
    }
    st.textContent = !D ? `#guide > :not(#acc){display:none!important}`
      : `#intro{display:none!important}#guide > :not(${D.show.join(",")}){display:none!important}${(D.hide || []).length ? `${D.hide.join(",")}{display:none!important}` : ""}@media print{#intro{display:block!important}}`;
    renderPicker(); dayCounts();
    const nx = $("dayNext");
    if (nx) nx.innerHTML = !D ? `<a class="btn primary" href="#day1">Start Day 1 →</a>`
      : `${D.n === 4 ? "" : submitBox(`🖨️ Print Day ${D.n}`, `your Day ${D.n} work`, `<div class="day-print"><div class="id-row"><label>Student ID <input id="sgIdD" type="text" inputmode="numeric" value="${esc(S.sgId || "")}"></label><label>Period <input id="sgPeriodD" type="text" value="${esc(S.sgPeriod || "")}" size="4"></label></div><button class="btn primary" type="button" data-printday="${D.n}">🖨️ Print Day ${D.n}</button></div>`)}
        ${D.n > 1 ? `<a class="btn" href="#day${D.n - 1}">← Day ${D.n - 1}</a>` : `<a class="btn" href="#">← Start here</a>`} ${D.n < 4 ? `<a class="btn primary" href="#day${D.n + 1}">Go to Day ${D.n + 1} →</a>` : ""} <a class="btn ghost" href="#top-of-page" data-top>↑ Back to top</a>`;
    document.title = (D ? `Day ${D.n} · ` : "") + "Multimillionaire Journey Final: Study Guide";
    if (scroll) window.scrollTo({ top: 0 });
  }
  window.addEventListener("hashchange", () => { if (/^#day[1-4]$|^#?$|^#missing$/.test(location.hash)) applyView(true); });
  document.addEventListener("click", (e) => {
    const top = e.target.closest("[data-top]"); if (top) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    // a part link on the main page opens that part's day, then jumps to the part
    const a = e.target.closest("#toc a[href^='#p']"); if (!a) return;
    e.preventDefault(); const pid = a.getAttribute("href").slice(1), d = dayOfPart(pid);
    if (viewNow() !== d) location.hash = `#day${d}`;
    setTimeout(() => { const el = $(pid); if (el) el.scrollIntoView({ block: "start" }); }, 60);
  });
  // read-aloud: a 🔊 button on every problem (Spanish voice when the page is in Spanish)
  const canSpeak = () => "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  if (canSpeak()) speechSynthesis.getVoices();
  function sayText(el) {
    const c = el.cloneNode(true);
    c.querySelectorAll("select").forEach((x) => x.replaceWith(" blank "));
    c.querySelectorAll("button, .row-actions, .fb, [id^='fb-'], .speak-btn, input").forEach((x) => x.remove());
    return (c.innerText || c.textContent || "").replace(/\s+/g, " ").trim();
  }
  function speak(el, btn) {
    if (!canSpeak() || !el) return;
    const was = btn.classList.contains("on");
    speechSynthesis.cancel(); document.querySelectorAll(".speak-btn.on").forEach((b) => b.classList.remove("on"));
    if (was) return;
    const u = new SpeechSynthesisUtterance(sayText(el)), es = !!(window.QLSLang && window.QLSLang.es);
    const vs = speechSynthesis.getVoices().filter((v) => (es ? /^es/i.test(v.lang) : /^en[-_]US/i.test(v.lang)));
    const v = vs.find((x) => x.default) || vs[0]; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = es ? "es-US" : "en-US";
    u.rate = 0.95; btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on");
    speechSynthesis.speak(u);
  }
  function addSpeak() {
    if (!canSpeak()) return;
    document.querySelectorAll('#guide [id^="row-"], #p10 > p:first-of-type').forEach((r) => {
      const host = r.tagName === "TR" ? r.querySelector("td") : r;
      if (!host || host.querySelector(":scope > .speak-btn")) return;
      host.insertAdjacentHTML("afterbegin", `<button type="button" class="speak-btn" data-speak aria-label="Read this out loud" title="Read this out loud" translate="no">🔊</button>`);
    });
  }
  function finCount() {
    const P = partList(), tot = P.reduce((t, x) => t + x.ids.length, 0), done = P.reduce((t, x) => t + x.done, 0);
    return `<strong>${done} of ${tot}</strong> problems done.${done < tot ? ` Problems left: ${P.filter((x) => x.done < x.ids.length).map((x) => `${esc(x.title.replace(/:.*/, ""))} (${x.ids.length - x.done})`).join(", ")}.` : " 🎉 Every problem is done!"}`;
  }
  // required: save today's work as a PDF and submit it in Canvas (shown at the end of every day)
  const submitBox = (btn, what, inner) => `<div class="sg-submit no-print" style="margin:14px 0;padding:12px 16px;border-radius:10px;background:#fff7ed;border:2px solid #ea580c;text-align:left">
      <h3 style="margin:0 0 6px">📄 Required: save ${what} as a PDF and submit it in Canvas</h3>
      <p style="margin:0 0 8px">The <strong>${btn}</strong> button makes a printout of ${what}. You <strong>must save it as a PDF and submit it in Canvas</strong> before you leave.</p>
      <ol style="margin:0 0 10px 18px">
        <li>Type your student ID and period, then tap <strong>${btn}</strong>.</li>
        <li>In the print window, change <strong>Destination</strong> (or Printer) to <strong>Save as PDF</strong>, then tap <strong>Save</strong>. On an iPad, tap <strong>Share</strong> (or pinch out on the preview), then <strong>Save to Files</strong>.</li>
        <li><strong>Submit the PDF in Canvas:</strong> open the study guide assignment, tap <strong>Start Assignment</strong> (or <strong>Submit Assignment</strong>), upload your PDF, and tap <strong>Submit</strong>.</li>
      </ol>${inner}</div>`;
  function finishHTML() {
    return `<section class="card" id="p11"><h2>Finish: print your study guide</h2>
      <p>The study guide is graded on <strong>completion, not accuracy</strong>: try every problem. When you're finished, save the whole study guide as a PDF and submit it in Canvas, just like the final.</p>
      <p id="finCount">${finCount()}</p>
      <div id="finMiss" class="fin-miss"></div>
      ${submitBox("🖨️ Print my study guide", "your whole study guide", `<div class="id-row"><label>Student ID <input id="sgId" type="text" inputmode="numeric" value="${esc(S.sgId || "")}"></label><label>Period <input id="sgPeriod" type="text" value="${esc(S.sgPeriod || "")}" size="4"></label></div>
      <div class="row-actions"><button class="btn primary" type="button" id="printGuide">🖨️ Print my study guide</button></div>`)}
      <p>Please ask your teacher if you have any questions.</p>
      <p class="wish">🍀 Best wishes on your final exam!</p></section>`;
  }
  function printGuide(day) {
    if (!S.sgId) { const el = $(day ? "sgIdD" : "sgId"); if (el) { el.focus(); el.classList.add("need"); } alert("Type your student ID first."); return; }
    const isDoneId = (id) => (id === "p10" ? BUDF.some(([k]) => filled((S.bud || {})[k])) : filled(S.a[id]));
    const D = day ? DAYS[day - 1] : null, ALL = partList();
    // one day: only that day's parts (Day 3 and Day 4 split Part 8 between them)
    const P = !D ? ALL : D.parts.map(([pid, a, b]) => { const x = ALL.find((y) => y.id === pid); if (!x) return null; const ids = x.ids.slice(a || 0, b == null ? undefined : b);
      return { id: x.id, title: x.title + (a != null && (a > 0 || b < x.ids.length) ? ` (problems ${a + 1}–${b})` : ""), ids, done: ids.filter(isDoneId).length, right: ids.filter((id) => S.ok[id] === true).length }; }).filter(Boolean);
    const tot = P.reduce((t, x) => t + x.ids.length, 0), done = P.reduce((t, x) => t + x.done, 0), right = P.reduce((t, x) => t + x.right, 0);
    const shown = Object.keys(S.rev || {});
    const ans = (id) => {
      if (id === "p10") { const v = budVals(); return BUDF.some(([k]) => filled((S.bud || {})[k])) ? BUDF.map(([k, lab]) => `${esc(lab.replace(/^\S+\s/, ""))} ${money(v[k])}`).join(" · ") + ` (total ${money(r2(Object.values(v).reduce((a, b) => a + b, 0)))})` : "<em>blank</em>"; }
      const v = S.a[id]; if (!filled(v)) return "<em>blank</em>";
      if (id.startsWith("p8-")) { const m = MC[Number(id.split("-")[1])]; return `${"ABCD"[Number(v)]}) ${esc(m[1][Number(v)])}`; }
      const pid = id.split("-")[0], P2 = MATCH.find((x) => x.id === pid);
      if (P2) return `${esc(v)}: ${esc(P2.defs[v] || "")}`;
      return esc(v);
    };
    const q = (id) => {
      const [pid, k] = id.split("-"); const P2 = MATCH.find((x) => x.id === pid);
      if (P2) return esc(P2.rows[Number(k)][0]);
      if (pid === "p6") return esc(BLANKS[Number(k)][0]);
      if (pid === "p8") return esc(MC[Number(k)][0]);
      if (pid === "p9") return esc(CALC[Number(k)].title);
      return "Budget plan";
    };
    let n = 0;
    const h = `<div class="ps-head"><h1>The Multimillionaire Journey: Study Guide${D ? ` · Day ${D.n} of 4` : ""}</h1>${D ? `<p><strong>${esc(D.short)}</strong></p>` : ""}
      <p><strong>Student ID:</strong> ${esc(S.sgId)} · <strong>Period:</strong> ${esc(S.sgPeriod || "____")} · <strong>Printed:</strong> ${new Date().toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</p>
      <p class="ps-big"><strong>${D ? `Day ${D.n} completion` : "Completion"}: ${done} of ${tot} problems (${Math.round(done / tot * 100)}%)</strong> · graded on completion, not accuracy · ${right} checked correct</p>
      ${shown.length ? `<p class="small"><strong>Answers shown:</strong> ${shown.length} time${shown.length === 1 ? "" : "s"} (Show answers, Show me how, or Show one that works)</p>` : ""}
      ${S.iep || S.big ? `<p class="small"><strong>Accommodations used:</strong> ${[S.iep ? "formula on each problem" : "", S.big ? "bigger text" : ""].filter(Boolean).join(", ")}</p>` : ""}</div>
      <table class="ps-sum"><tr><th>Part</th><th>Done</th></tr>${P.map((x) => `<tr><td>${esc(x.title)}</td><td>${x.done} of ${x.ids.length}</td></tr>`).join("")}</table>
      ${P.map((x) => `<h3>${esc(x.title)}</h3><table class="ps-table">${x.ids.map((id) => `<tr><td class="ps-n">${++n}.</td><td>${q(id)}</td><td>${ans(id)}</td></tr>`).join("")}</table>`).join("")}`;
    let ps = $("printSheet"); if (!ps) { ps = document.createElement("div"); ps.id = "printSheet"; ps.className = "notranslate"; ps.setAttribute("translate", "no"); document.body.appendChild(ps); } // never sent to Google Translate (it has the student ID)
    ps.innerHTML = h; document.body.classList.add("printing-sheet");
    const done2 = () => { document.body.classList.remove("printing-sheet"); window.removeEventListener("afterprint", done2); };
    window.addEventListener("afterprint", done2); window.print(); setTimeout(done2, 1500);
  }
  function render() {
    n = 0;
    const html = accHTML() + dayHTML(DAYS[0]) + expertsHTML() + MATCH.map(matchHTML).join("") + dayHTML(DAYS[1]) + blanksHTML() + mcHTML() + dayHTML(DAYS[2]) + calcHTML() + budHTML() + finishHTML();
    $("guide").innerHTML = html;
    $("toc").innerHTML = [["p1", "1 Paychecks"], ["p2", "2 Taxes"], ["p3", "3 Loans"], ["p4", "4 Stats"], ["p5", "5 Investing"], ["p6", "6 Blanks"], ["p8", "7 Concepts"], ["p9", "8 Calculations"], ["p10", "9 Budget"]].map(([id, t]) => `<a href="#${id}" id="toc-${id}">${t}</a>`).join("");
    budTotal(); progress();
    MATCH.forEach((P) => P.rows.forEach((_, k) => paint(`${P.id}-${k}`)));
    BLANKS.forEach((_, k) => paint(`p6-${k}`));
  }
  function paint(id) {
    const mk = $(`mk-${id}`), row = $(`row-${id}`); if (!mk) return;
    const st = S.ok[id];
    mk.innerHTML = st === true ? '<span class="ok">✓</span>' : st === false ? '<span class="no">✗</span>' : "";
    if (row && row.tagName === "TR") row.className = st === true ? "right" : st === false ? "wrong" : "";
  }
  // graded on completion: every problem the student tried (any answer), part by part
  const filled = (v) => v != null && String(v).trim() !== "";
  function partList() {
    const L = MATCH.map((P) => ({ id: P.id, title: P.title, ids: P.rows.map((_, k) => `${P.id}-${k}`) }));
    L.push({ id: "p6", title: "Part 6: Fill in the blanks", ids: BLANKS.map((_, k) => `p6-${k}`) });
    L.push({ id: "p8", title: "Part 7: Concept practice", ids: MC.map((_, k) => `p8-${k}`) });
    L.push({ id: "p9", title: "Part 8: Calculation practice", ids: CALC.map((_, k) => `p9-${k}`) });
    L.push({ id: "p10", title: "Part 9: Budget plan practice", ids: ["p10"] });
    L.forEach((x) => { x.done = x.ids.filter((id) => (id === "p10" ? BUDF.some(([k]) => filled((S.bud || {})[k])) : filled(S.a[id]))).length; x.right = x.ids.filter((id) => S.ok[id] === true).length; });
    return L;
  }
  function progress() {
    const total = MATCH.reduce((t, P) => t + P.rows.length, 0) + BLANKS.length + MC.length + CALC.length + 1;
    const got = Object.values(S.ok).filter((x) => x === true).length, tried = partList().reduce((t, x) => t + x.done, 0);
    $("progText").textContent = `${tried} of ${total} done · ${got} correct`;
    $("progBar").style.width = `${Math.round(tried / total * 100)}%`;
    if ($("finCount")) $("finCount").innerHTML = finCount();
    dayCounts();
    const doneP = (pre, cnt) => { let c = 0; for (let k = 0; k < cnt; k++) if (S.ok[`${pre}-${k}`] === true) c++; return c === cnt; };
    MATCH.forEach((P) => { const a = $(`toc-${P.id}`); if (a) a.classList.toggle("done", doneP(P.id, P.rows.length)); });
    [["p6", BLANKS.length], ["p8", MC.length], ["p9", CALC.length]].forEach(([p, c]) => { const a = $(`toc-${p}`); if (a) a.classList.toggle("done", doneP(p, c)); });
    const b = $("toc-p10"); if (b) b.classList.toggle("done", S.ok["p10"] === true);
  }

  function checkPart(pid, reveal) {
    let ok = 0, tot = 0;
    if (pid === "p6") {
      BLANKS.forEach(([, ans], k) => { const id = `p6-${k}`; tot++; if (reveal) { S.a[id] = ans; const sel = document.querySelector(`select[data-id="${id}"]`); if (sel) sel.value = ans; }
        const v = S.a[id] || ""; S.ok[id] = v ? v === ans : undefined; if (S.ok[id]) ok++; paint(id); });
    } else {
      const P = MATCH.find((x) => x.id === pid);
      P.rows.forEach(([, ans], k) => { const id = `${pid}-${k}`; tot++; if (reveal) { S.a[id] = ans; const sel = document.querySelector(`select[data-id="${id}"]`); if (sel) sel.value = ans; }
        const v = S.a[id] || ""; S.ok[id] = v ? v === ans : undefined; if (S.ok[id]) ok++; paint(id); });
    }
    if (reveal) S.rev[pid] = Date.now();
    $(`res-${pid}`).innerHTML = reveal ? "Answers filled in. Cover them up and try again!" : `<strong>${ok} of ${tot}</strong> correct.${ok < tot ? " Fix the ✗ rows and check again." : " 🎉 All correct!"}`;
    save(); progress();
  }
  function checkMC(k) {
    const [, ch, ans, why] = MC[k], id = `p8-${k}`, v = S.a[id];
    if (v == null || v === "") { $(`fb-${id}`).innerHTML = '<div class="fb bad">Pick an answer first.</div>'; return; }
    const right = Number(v) === ans; S.ok[id] = right;
    ch.forEach((_, j) => { const l = $(`lab-${id}-${j}`); l.classList.toggle("right", right && j === ans); l.classList.toggle("wrong", !right && j === Number(v)); });
    $(`fb-${id}`).innerHTML = right ? `<div class="fb good"><strong>✓ Correct!</strong> ${esc(why)}</div>` : `<div class="fb bad"><strong>✗ Not quite.</strong> Think it through and try another answer.</div>`;
    save(); progress();
  }
  // "Show me how": the steps to the correct answer, without checking an answer first
  function howCalc(k) {
    const g = CALC[k].cur, id = `p9-${k}`;
    $(`fb-${id}`).innerHTML = `<div class="fb how"><strong>💡 How to get the correct answer:</strong><ol class="work">${g.work.map((w) => `<li>${w}</li>`).join("")}</ol><p class="small muted">Now try 🔄 New numbers and solve one on your own.</p></div>`;
  }
  function checkCalc(k) {
    const C = CALC[k], g = C.cur, id = `p9-${k}`, v = parseNum(S.a[id]);
    if (isNaN(v)) { $(`fb-${id}`).innerHTML = '<div class="fb bad">Type a number first (like 814.00).</div>'; return; }
    let right = Math.abs(v - g.ans) <= g.tol;
    const steps = `<p class="work-h">How to get it:</p><ol class="work">${g.work.map((w) => `<li>${w}</li>`).join("")}</ol>`;
    let msg;
    if (right) msg = `<div class="fb good"><strong>✓ Correct!</strong> The answer is ${g.unit === "$" ? (g.dec ? money(g.ans) : money0(g.ans)) : fmt(g.ans, g.dec) + (g.unit === "%" ? "%" : "")}.${steps}</div>`;
    else {
      let hint = "";
      if (g.unit === "%" && Math.abs(v - g.ans / 100) < 0.001) hint = " That's a decimal: multiply by 100 to make it a percent.";
      else if (Math.abs(Math.abs(v) - Math.abs(g.ans)) <= g.tol && Math.sign(v) !== Math.sign(g.ans)) hint = " Check the sign (+ or −).";
      else if (g.dec === 2 && Math.abs(v - g.ans) <= 0.06 && Math.abs(v - g.ans) > g.tol) hint = " Very close: check your rounding.";
      msg = `<div class="fb bad"><strong>✗ Not quite.</strong>${hint} Compare your work to the steps below, then try the 🔄 New numbers to practice again.${steps}</div>`;
    }
    S.ok[id] = right; $(`fb-${id}`).innerHTML = msg; save(); progress();
  }
  const budVals = () => { const o = {}; BUDF.forEach(([k]) => { const x = parseNum((S.bud || {})[k]); o[k] = isNaN(x) ? 0 : x; }); return o; };
  function budTotal() { const v = budVals(), t = Object.values(v).reduce((a, b) => a + b, 0); const el = $("budTotal"); if (el) el.textContent = money(t); return t; }
  function checkBud() {
    const v = budVals(), t = r2(budTotal()), m = BUD.mins;
    const rules = [
      [Math.abs(t - BUD.take) < 0.01, `Every dollar has a job: the total is ${money(t)}${Math.abs(t - BUD.take) < 0.01 ? "" : t < BUD.take ? ` (${money(BUD.take - t)} still needs a job)` : ` (${money(t - BUD.take)} too much)`}`],
      [v.loan >= BUD.loan - 0.005, `Student loan is at least ${money(BUD.loan)}`],
      [Object.keys(m).every((k) => v[k] >= m[k]), "Each need meets its minimum" + (Object.keys(m).some((k) => v[k] < m[k]) ? ": check " + Object.keys(m).filter((k) => v[k] < m[k]).map((k) => BUDF.find((b) => b[0] === k)[1].replace(/^\S+\s/, "")).join(", ") : "")],
      [v.save >= BUD.saveMin - 0.005, `Savings is at least ${money0(BUD.saveMin)}`],
      [v.ef >= BUD.efMin - 0.005, `Emergency fund is at least ${money0(BUD.efMin)}`],
    ];
    const all = rules.every((r) => r[0]); S.ok["p10"] = all;
    const sp = v.loan + v.save + v.ef, pct = (x) => (x / BUD.take * 100).toFixed(1) + "%";
    $("budFb").innerHTML = `<div class="fb ${all ? "good" : "bad"}"><ul class="rules">${rules.map(([ok, t]) => `<li>${ok ? "✓" : "✗"} ${t}</li>`).join("")}</ul>${all ? `<p>🎉 Your budget works! Needs ${pct(v.rent + v.food + v.transport + v.insurance + v.phone + v.health)}, wants ${pct(v.fun)}, savings &amp; debt ${pct(sp)} (the 50/30/20 guide is 50% / 30% / 20%). Moving money from wants into savings or extra loan payments makes you debt-free and rich sooner.</p>` : ""}</div>`;
    save(); progress();
  }
  function showBud() {
    const m = BUD.mins, fun = r2(BUD.take - (m.rent + m.food + m.transport + m.insurance + m.phone + m.health + BUD.loan + BUD.saveMin + BUD.efMin));
    S.bud = { rent: m.rent, food: m.food, transport: m.transport, insurance: m.insurance, phone: m.phone, health: m.health, loan: BUD.loan, save: BUD.saveMin, ef: BUD.efMin, fun };
    BUDF.forEach(([k]) => { const el = document.querySelector(`input[data-bud="${k}"]`); if (el) el.value = S.bud[k]; });
    budTotal(); checkBud();
  }

  document.addEventListener("change", (e) => {
    if (e.target.id === "iepFm" || e.target.id === "accFm") { S.iep = e.target.checked; save(); const y = window.scrollY; render(); window.scrollTo(0, y); return; }
    if (e.target.id === "accBig") { S.big = e.target.checked; save(); applyBig(); return; }
    if (e.target.id === "sgId" || e.target.id === "sgPeriod") { S[e.target.id] = e.target.value.trim(); save(); return; }
    if (e.target.id === "sgIdD" || e.target.id === "sgPeriodD") { const k = e.target.id.slice(0, -1); S[k] = e.target.value.trim(); save(); if ($(k)) $(k).value = S[k]; return; }
    const id = e.target.dataset.id; if (!id) return;
    S.a[id] = e.target.value; if (!id.startsWith("p8") && !id.startsWith("p9")) { S.ok[id] = undefined; paint(id); }
    save(); progress();
  });
  document.addEventListener("input", (e) => {
    const id = e.target.dataset.id;
    if (id && id.startsWith("p9")) { S.a[id] = e.target.value; save(); progress(); }
    const b = e.target.dataset.bud; if (b) { S.bud = S.bud || {}; S.bud[b] = e.target.value; save(); budTotal(); progress(); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("fsModal") && !$("fsModal").hidden) $("fsModal").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.dataset && e.target.dataset.id && e.target.dataset.id.startsWith("p9")) checkCalc(Number(e.target.dataset.id.split("-")[1])); });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-ncdfhelp]") && window.QLSCalc && QLSCalc.ncdfHelp) { QLSCalc.ncdfHelp(); return; }
    if (e.target.closest("[data-fsheet]")) { showFsheet(); return; }
    const sp = e.target.closest("[data-speak]"); if (sp) { speak(sp.closest('[id^="row-"], #p10 > p'), sp); return; }
    if (e.target.closest("[data-fclose]") || e.target.id === "fsModal") { $("fsModal").hidden = true; return; }
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.checkpart) checkPart(t.dataset.checkpart, false);
    else if (t.dataset.showpart) checkPart(t.dataset.showpart, true);
    else if (t.dataset.checkmc) checkMC(Number(t.dataset.checkmc));
    else if (t.dataset.checkcalc) checkCalc(Number(t.dataset.checkcalc));
    else if (t.dataset.howcalc) { S.rev[`p9-${t.dataset.howcalc}`] = Date.now(); save(); howCalc(Number(t.dataset.howcalc)); }
    else if (t.dataset.newcalc || t.dataset.resetcalc) {
      const k = Number(t.dataset.newcalc || t.dataset.resetcalc), id = `p9-${k}`;
      S.seed[id] = t.dataset.newcalc ? Math.floor(Math.random() * 1e9) + 1 : 0; S.a[id] = ""; delete S.ok[id];
      $(`row-${id}`).innerHTML = calcBlock(k); save(); progress();
      const inp = document.querySelector(`input[data-id="${id}"]`); if (inp) inp.focus();
    }
    else if (t.id === "budCheck") checkBud();
    else if (t.id === "budShow") { S.rev.p10 = Date.now(); showBud(); }
    else if (t.id === "printGuide") printGuide();
    else if (t.dataset && t.dataset.printday) printGuide(Number(t.dataset.printday));
    else if (t.id === "resetAll") { if (confirm("Clear all your answers and start over?")) { S = { a: {}, ok: {}, seed: {} }; save(); render(); } }
  });

  // save code: answers live only in this browser, so a code moves them to another device
  {
    const b64 = (u8) => { let s = ""; u8.forEach((c) => { s += String.fromCharCode(c); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
    const unb64 = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); };
    const pipe = async (u8, tr) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(tr)).arrayBuffer());
    const makeCode = async () => { const j = new TextEncoder().encode(JSON.stringify(S)); return window.CompressionStream ? "QLSG2-" + b64(await pipe(j, new CompressionStream("deflate-raw"))) : "QLSG1-" + b64(j); };
    const readCode = async (code) => {
      const m = String(code || "").replace(/\s+/g, "").match(/^QLSG([12])-(.+)$/); if (!m) throw new Error("bad");
      let u = unb64(m[2]); if (m[1] === "2") u = await pipe(u, new DecompressionStream("deflate-raw"));
      const o = JSON.parse(new TextDecoder().decode(u)); if (!o || typeof o !== "object" || !o.a) throw new Error("bad"); return o; };
    const box = $("sgCode"), msg = $("sgMsg"), lmsg = $("sgLoadMsg");
    const fill = async () => { try { if (box) box.value = await makeCode(); } catch (e) { /* ignore */ } };
    const det = $("sgCodeBox"); if (det) det.addEventListener("toggle", () => { if (det.open) fill(); });
    if ($("sgCopy")) $("sgCopy").addEventListener("click", async () => {
      await fill();
      try { await navigator.clipboard.writeText(box.value); } catch (e) { box.select(); try { document.execCommand("copy"); } catch (x) { /* ignore */ } }
      if (msg) msg.textContent = "Copied! Now paste it into an email to yourself.";
    });
    if ($("sgLoadBtn")) $("sgLoadBtn").addEventListener("click", async () => {
      try {
        const o = await readCode($("sgLoad").value);
        localStorage.setItem(KEY, JSON.stringify(o)); lmsg.textContent = "✅ Your answers are loaded."; lmsg.className = "small ok";
        setTimeout(() => location.reload(), 600);
      } catch (e) { lmsg.textContent = "That code didn't work. Copy the whole code and paste it again."; lmsg.className = "small error"; }
    });
  }
  render(); applyBig(); applyView(false);
  { let t = 0; addSpeak(); new MutationObserver(() => { clearTimeout(t); t = setTimeout(addSpeak, 120); }).observe($("guide"), { childList: true, subtree: true }); }
  // the TI-84-style calculator from the final exam
  if (window.QLSCalc) window.QLSCalc.setAvailable(true);
})();

// on-page zoom: − / + buttons (browser zoom and pinch-zoom also work)
(function () {
  const KEY = "qls-zoom", MIN = 0.7, MAX = 2, STEP = 0.1;
  let z = 1;
  try { z = Math.min(MAX, Math.max(MIN, parseFloat(localStorage.getItem(KEY)) || 1)); } catch (e) {}
  const box = document.createElement("div");
  box.className = "zoom-ctl";
  box.setAttribute("role", "group"); box.setAttribute("aria-label", "Zoom");
  box.innerHTML = '<button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="0" class="zoom-pct" title="Reset zoom to 100%">100%</button><button type="button" data-z="1" aria-label="Zoom in">+</button>';
  document.body.appendChild(box);
  const pct = box.querySelector(".zoom-pct");
  const apply = () => { document.documentElement.style.setProperty("--page-zoom", z); document.body.classList.toggle("zoomed", z !== 1); pct.textContent = Math.round(z * 100) + "%"; box.querySelector('[data-z="-1"]').disabled = z <= MIN + 0.001; box.querySelector('[data-z="1"]').disabled = z >= MAX - 0.001; try { localStorage.setItem(KEY, z); } catch (e) {} };
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (!b) return; const d = +b.dataset.z; z = d === 0 ? 1 : Math.round(Math.min(MAX, Math.max(MIN, z + d * STEP)) * 10) / 10; apply(); });
  apply();
})();
