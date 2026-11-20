/*
  Topics + learning guides.
  Math goes inside \( ... \) or \[ ... \]. Inside math, write \lt instead of <.
  Guide HTML uses: <div class="g-box"> for formulas, <div class="g-ex"> for worked examples,
  <ul class="g-warn"> for common mistakes, <ul class="g-tip"> for competition tips.
*/
(function () {
  const r = String.raw;

  window.TOPICS = [
    // ---------- STATISTICS & PROBABILITY ----------
    { id: 'count',  group: 'stats', name: 'Counting & Combinatorics' },
    { id: 'prob',   group: 'stats', name: 'Probability Rules' },
    { id: 'cond',   group: 'stats', name: 'Conditional Probability & Bayes' },
    { id: 'ev',     group: 'stats', name: 'Expected Value & Variance' },
    { id: 'binom',  group: 'stats', name: 'Discrete Distributions' },
    { id: 'geo',    group: 'stats', name: 'Geometric Probability & Tricks' },
    { id: 'desc',   group: 'stats', name: 'Describing Data' },
    { id: 'normal', group: 'stats', name: 'Normal Distribution' },
    { id: 'reg',    group: 'stats', name: 'Correlation & Regression' },
    { id: 'samp',   group: 'stats', name: 'Sampling Distributions & CLT' },
    { id: 'inf',    group: 'stats', name: 'Confidence Intervals & Tests' },
    { id: 'design', group: 'stats', name: 'Sampling & Experiments' },
    // ---------- CALCULUS ----------
    { id: 'lim',    group: 'calc', name: 'Limits & Continuity' },
    { id: 'deriv',  group: 'calc', name: 'Derivatives' },
    { id: 'dapp',   group: 'calc', name: 'Applications of Derivatives' },
    { id: 'integ',  group: 'calc', name: 'Integration Techniques' },
    { id: 'iapp',   group: 'calc', name: 'Area, Volume & Accumulation' },
    { id: 'series', group: 'calc', name: 'Sequences & Series' },
    { id: 'ppd',    group: 'calc', name: 'Parametric, Polar & DEs' },
  ];

  window.GUIDES = {
    /* ======================================================================= */
    count: r`
<p class="g-lead">Counting is the engine behind almost every probability problem. Before you compute anything, ask three questions: <b>Does order matter? Can things repeat? Are any objects identical?</b></p>
<h3>The multiplication principle</h3>
<p>If a task happens in stages with \(a\) choices, then \(b\) choices, then \(c\) choices, there are \(a\cdot b\cdot c\) outcomes. Everything else is built from this.</p>
<h3>Permutations vs. combinations</h3>
<div class="g-box">
\(n!\) ways to arrange \(n\) distinct objects in a row<br>
\(P(n,k)=\dfrac{n!}{(n-k)!}\) ordered selections (president, VP, treasurer…)<br>
\(\dbinom{n}{k}=\dfrac{n!}{k!\,(n-k)!}\) unordered selections (committees, hands of cards)
</div>
<p>The link: \(P(n,k)=\binom nk\cdot k!\). Every unordered group of \(k\) can be ordered \(k!\) ways, so if you counted ordered lists by mistake, divide by \(k!\).</p>
<h3>Repeated objects, circles, and "stars and bars"</h3>
<div class="g-box">
Arrangements with repeats: \(\dfrac{n!}{a!\,b!\,c!\cdots}\) (e.g. MISSISSIPPI)<br>
Circular arrangements of \(n\) people: \((n-1)!\)<br>
Nonnegative integer solutions of \(x_1+\cdots+x_k=n\): \(\dbinom{n+k-1}{k-1}\)<br>
Positive solutions (each \(x_i\ge1\)): \(\dbinom{n-1}{k-1}\)
</div>
<h3>Complements and inclusion–exclusion</h3>
<div class="g-box">
\(|A\cup B|=|A|+|B|-|A\cap B|\)<br>
\(|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|\)
</div>
<p>When "at least one" shows up, it's usually easier to count the complement ("none") and subtract.</p>
<div class="g-ex"><b>Worked example.</b> From 8 club members, choose a president, a vice-president, and a 2-person snack committee (no one holds two roles).
<ol><li>President: 8 choices. VP: 7 choices. Order matters here (different jobs).</li>
<li>Committee from the remaining 6: order doesn't matter, so \(\binom62=15\).</li>
<li>Total: \(8\cdot7\cdot15=840\).</li></ol></div>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Using \(P(n,k)\) for a committee. If swapping two people gives the same group, order doesn't matter.</li>
<li>Double counting: choosing "first the pair, then the triple" in a full house, but then also counting the reverse.</li>
<li>Forgetting that 0 can't be the leading digit of a number.</li>
<li>Stars and bars off-by-one: it's \(\binom{n+k-1}{k-1}\), with \(k-1\) bars.</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>Test your formula on a tiny case you can list by hand (n = 2 or 3).</li>
<li>Derangements of \(n\) objects (nobody gets their own): \(D_1=0, D_2=1, D_3=2, D_4=9, D_5=44\), with \(D_n=(n-1)(D_{n-1}+D_{n-2})\).</li>
<li>"Strictly increasing digits" means just choose the set: there's only one increasing order.</li>
</ul>`,

    /* ======================================================================= */
    prob: r`
<p class="g-lead">Probability measures how likely an event is, from 0 (impossible) to 1 (certain). When outcomes are <b>equally likely</b>, it's just counting: favorable ÷ total.</p>
<div class="g-box">
\(P(A)=\dfrac{\#\text{ favorable outcomes}}{\#\text{ total outcomes}}\) (equally likely outcomes only!)<br>
Complement: \(P(\text{not }A)=1-P(A)\)<br>
Addition rule: \(P(A\cup B)=P(A)+P(B)-P(A\cap B)\)<br>
Independent events: \(P(A\cap B)=P(A)\,P(B)\)
</div>
<h3>Mutually exclusive ≠ independent</h3>
<p><b>Mutually exclusive</b> means the events can't happen together: \(P(A\cap B)=0\). <b>Independent</b> means one happening doesn't change the other's probability. If two events each have positive probability and are mutually exclusive, they are definitely <i>not</i> independent, because knowing \(A\) happened tells you \(B\) didn't.</p>
<h3>"At least one" → use the complement</h3>
<p>\(P(\text{at least one})=1-P(\text{none})\). This avoids messy casework and double counting.</p>
<div class="g-ex"><b>Worked example.</b> Roll a die 4 times. What's the probability of at least one 6?
<ol><li>Complement: no 6 in any roll. Each roll avoids 6 with probability \(\frac56\).</li>
<li>Rolls are independent: \(P(\text{no 6})=\left(\frac56\right)^4=\frac{625}{1296}\).</li>
<li>\(P(\text{at least one 6})=1-\frac{625}{1296}=\frac{671}{1296}\approx0.518\).</li></ol></div>
<h3>Games that repeat: set up an equation</h3>
<p>If a game can "reset," let \(p\) be the probability you want and write an equation. Example: players alternate flipping a coin; the first head wins. Player 1 wins on flip 1 (prob \(\frac12\)), or both miss and the game restarts: \(p=\frac12+\frac14p\Rightarrow p=\frac23\).</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Assuming outcomes are equally likely when they aren't (the 11 possible sums of two dice are NOT equally likely).</li>
<li>Adding \(P(A)+P(B)\) without subtracting the overlap.</li>
<li>Multiplying probabilities of events that aren't independent (drawing without replacement changes the odds).</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>For two dice, list the 36 ordered outcomes as a 6×6 grid. Sums along diagonals.</li>
<li>Binary strings with no two consecutive 1s follow the Fibonacci numbers: length \(n\) gives \(F_{n+2}\).</li>
</ul>`,

    /* ======================================================================= */
    cond: r`
<p class="g-lead">Conditional probability answers: <b>"Given that B happened, how likely is A?"</b> Knowing B shrinks the world down to just the outcomes where B is true.</p>
<div class="g-box">
\(P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}\)<br>
Multiplication rule: \(P(A\cap B)=P(B)\,P(A\mid B)\)<br>
Total probability: \(P(D)=P(A)P(D\mid A)+P(B)P(D\mid B)\) (when A, B split everything)<br>
Bayes: \(P(A\mid D)=\dfrac{P(A)\,P(D\mid A)}{P(D)}\)
</div>
<h3>Tree diagrams</h3>
<p>Draw the first stage (which machine, which box, sick or healthy) and then the second stage (defective or not, red or blue, test + or −). Multiply along branches, then add the branches that match what you observed. For a Bayes question, divide the branch you care about by the total of all matching branches.</p>
<h3>The "imagine 10,000 people" trick</h3>
<p>Turn probabilities into counts. It makes Bayes questions almost automatic and kills the most common mistake.</p>
<div class="g-ex"><b>Worked example.</b> 2% of people have a condition. A test catches 90% of cases but also flags 5% of healthy people. You test positive. Probability you have it?
<ol><li>Imagine 10,000 people: 200 have it, 9,800 don't.</li>
<li>True positives: \(0.9\times200=180\). False positives: \(0.05\times9800=490\).</li>
<li>\(P(\text{has it}\mid +)=\frac{180}{180+490}=\frac{180}{670}\approx 26.9\%\).</li></ol>
Even with a "90% accurate" test, a positive result is usually wrong, because healthy people vastly outnumber sick ones.</div>
<h3>Sequential updating (odds form)</h3>
<p>Odds after evidence = odds before × likelihood ratio, where the likelihood ratio is \(\frac{P(\text{evidence}\mid A)}{P(\text{evidence}\mid \text{not }A)}\). Two independent positive tests? Multiply by the ratio twice.</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li><b>Flipping the condition:</b> \(P(+\mid\text{sick})\) is NOT \(P(\text{sick}\mid +)\).</li>
<li>Ignoring the base rate (how rare the condition is to start with).</li>
<li>Two-children puzzle: "at least one is a boy" (answer \(\frac13\)) differs from "the older one is a boy" (answer \(\frac12\)).</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>Independence check: \(A\) and \(B\) are independent exactly when \(P(A\mid B)=P(A)\).</li>
<li>Monty Hall: switching wins \(\frac23\) of the time. Your first pick is right only \(\frac13\) of the time, and the host never reveals the car.</li>
</ul>`,

    /* ======================================================================= */
    ev: r`
<p class="g-lead">The expected value is the long-run average of a random quantity. It's the single most useful tool in competition probability, mostly because of <b>linearity</b>.</p>
<div class="g-box">
\(E(X)=\sum x\,P(X=x)\)<br>
\(\text{Var}(X)=E(X^2)-[E(X)]^2,\quad \text{SD}=\sqrt{\text{Var}}\)<br>
\(E(aX+b)=aE(X)+b,\quad \text{Var}(aX+b)=a^2\,\text{Var}(X)\)<br>
\(E(X+Y)=E(X)+E(Y)\) <b>always</b>, even if dependent<br>
\(\text{Var}(X\pm Y)=\text{Var}(X)+\text{Var}(Y)\) if independent (variances add, even for a difference)
</div>
<h3>Linearity + indicators: the superpower</h3>
<p>To find the expected number of things that happen, write the count as a sum of indicators (1 if it happens, 0 if not). Then \(E(\text{count})=\sum P(\text{each thing happens})\). No need to know the full distribution!</p>
<div class="g-ex"><b>Worked example.</b> 10 people throw their hats in a pile and each grabs one at random. Expected number who get their own hat?
<ol><li>Let \(I_k=1\) if person \(k\) gets their own hat. \(P(I_k=1)=\frac1{10}\).</li>
<li>\(E(\text{matches})=\sum_{k=1}^{10}\frac1{10}=1\).</li>
<li>The answer is 1 for any number of people, even though the matches are dependent.</li></ol></div>
<h3>Waiting times</h3>
<div class="g-box">
Trials until first success (prob \(p\)): \(E=\dfrac1p\)<br>
Coupon collector (collect all \(n\) types): \(E=n\left(1+\frac12+\cdots+\frac1n\right)\)
</div>
<p>For patterns like "two heads in a row," use <b>states</b>: let \(E_s\) be the expected remaining flips from state \(s\), write one equation per state, and solve.</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Adding standard deviations. Only <b>variances</b> add (for independent variables).</li>
<li>\(\text{Var}(X-Y)=\text{Var}(X)-\text{Var}(Y)\)? NO. It's a plus.</li>
<li>Adding a constant doesn't change spread: \(\text{SD}(X+5)=\text{SD}(X)\).</li>
<li>Forgetting the cost of playing when finding expected net gain.</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>Expected value of a fair die: 3.5. Variance of one die: \(\frac{35}{12}\).</li>
<li>Expected distinct faces in \(k\) rolls: \(6\left(1-(5/6)^k\right)\) (indicators again).</li>
</ul>`,

    /* ======================================================================= */
    binom: r`
<p class="g-lead">Many random counts follow a few named distributions. Recognize the setup, and the formula does the rest.</p>
<h3>Binomial: count successes in n independent tries</h3>
<p>Conditions (<b>BINS</b>): <b>B</b>inary outcomes, <b>I</b>ndependent trials, fixed <b>N</b>umber of trials, <b>S</b>ame probability \(p\) each time.</p>
<div class="g-box">
\(P(X=k)=\dbinom nk p^k(1-p)^{n-k}\)<br>
\(\mu=np,\quad \sigma=\sqrt{np(1-p)}\)
</div>
<h3>Geometric: trials until the first success</h3>
<div class="g-box">
\(P(X=k)=(1-p)^{k-1}p\) (k−1 failures, then a success)<br>
\(E(X)=\dfrac1p,\quad P(X>k)=(1-p)^k\)
</div>
<h3>Negative binomial: trial on which the r-th success happens</h3>
<div class="g-box">\(P(X=k)=\dbinom{k-1}{r-1}p^r(1-p)^{k-r}\) (the last trial must be a success)</div>
<h3>Hypergeometric: sampling WITHOUT replacement</h3>
<div class="g-box">\(P(k\text{ successes})=\dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}\) (K successes among N items, draw n)</div>
<h3>Poisson: counts of rare events in a fixed time or space</h3>
<div class="g-box">\(P(X=k)=\dfrac{e^{-\lambda}\lambda^k}{k!},\quad \mu=\sigma^2=\lambda\)</div>
<div class="g-ex"><b>Worked example.</b> A shooter makes 80% of free throws. Probability she makes exactly 4 of 5?
<ol><li>Binomial with \(n=5,\ p=0.8,\ k=4\).</li>
<li>\(\binom54(0.8)^4(0.2)^1=5(0.4096)(0.2)=0.4096\).</li></ol></div>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Using binomial when drawing without replacement from a small group (use hypergeometric).</li>
<li>Forgetting the \(\binom nk\): it counts WHICH trials were the successes.</li>
<li>Negative binomial: using \(\binom{k}{r}\) instead of \(\binom{k-1}{r-1}\).</li>
<li>Reporting the variance \(np(1-p)\) when asked for the SD.</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>For a fair coin, \(P(k\text{ heads in }n)=\binom nk/2^n\). Rows of Pascal's triangle are your friend.</li>
<li>"At least one success in n tries" = \(1-(1-p)^n\).</li>
</ul>`,

    /* ======================================================================= */
    geo: r`
<p class="g-lead">When outcomes are points chosen uniformly from a region, <b>probability = favorable area ÷ total area</b> (or length, or volume). Two random numbers in [0,1]? That's one random point in the unit square.</p>
<div class="g-box">
\(P=\dfrac{\text{area of favorable region}}{\text{area of whole region}}\)<br>
Two uniform numbers \(x,y\in[0,1]\) ↔ a uniform point in the unit square
</div>
<h3>Recipe</h3>
<ol><li>Name your random variables and the region they live in.</li>
<li>Translate the condition into inequalities (e.g. \(|x-y|\lt\frac14\)).</li>
<li>Shade the region and find its area, often using complements (triangles in the corners).</li></ol>
<div class="g-ex"><b>Worked example.</b> Two friends each arrive at a random time between 12:00 and 1:00 and wait 15 minutes. Probability they meet?
<ol><li>Let \(x,y\in[0,60]\) minutes. They meet if \(|x-y|\le15\).</li>
<li>The "don't meet" region is two corner triangles, each with legs 45: total area \(45^2=2025\).</li>
<li>\(P(\text{meet})=1-\frac{2025}{3600}=1-\frac{9}{16}=\frac{7}{16}\).</li></ol></div>
<h3>Symmetry shortcuts</h3>
<ul class="g-tip">
<li>Three random numbers are equally likely to come in any of the \(3!=6\) orders, so \(P(x\lt y\lt z)=\frac16\).</li>
<li>Odd number of fair coin flips: \(P(\text{more heads})=\frac12\) exactly, by symmetry.</li>
<li>Fair gambler's ruin: starting with \(i\), stopping at 0 or \(N\), \(P(\text{reach }N)=\frac iN\).</li>
<li>Three random points on a circle: \(P(\text{all in some semicircle})=\frac34\), so \(P(\text{triangle contains the center})=\frac14\).</li>
</ul>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Forgetting to divide by the total area when the region isn't the unit square.</li>
<li>Only handling one case (e.g. \(x\lt y\)) and forgetting the symmetric case.</li>
</ul>`,

    /* ======================================================================= */
    desc: r`
<p class="g-lead">Describing data means measuring its <b>center</b> (mean, median), its <b>spread</b> (SD, IQR, range), and its <b>shape</b> (symmetric, skewed, outliers).</p>
<div class="g-box">
Mean \(\bar x=\dfrac{\sum x}{n}\); median = middle value of the <b>sorted</b> list<br>
Population SD: \(\sigma=\sqrt{\dfrac{\sum(x-\mu)^2}{n}}\); sample SD: \(s=\sqrt{\dfrac{\sum(x-\bar x)^2}{n-1}}\)<br>
Shortcut: \(\sigma^2=\dfrac{\sum x^2}{n}-\mu^2\), so \(\sum x^2=n(\sigma^2+\mu^2)\)<br>
\(\text{IQR}=Q_3-Q_1\); outliers beyond \(Q_1-1.5\,\text{IQR}\) or \(Q_3+1.5\,\text{IQR}\)
</div>
<h3>Resistant vs. non-resistant</h3>
<p>The median and IQR barely move when you add an extreme value; they're <b>resistant</b>. The mean, SD, and range get pulled hard. In a <b>right-skewed</b> distribution (long tail to the right, like incomes), mean > median.</p>
<h3>Transformations: \(y=ax+b\)</h3>
<div class="g-box">
Center (mean, median, quartiles): \(\to a\cdot(\text{old})+b\)<br>
Spread (SD, IQR, range): \(\to |a|\cdot(\text{old})\) (adding \(b\) does nothing to spread)<br>
Variance: \(\to a^2\cdot(\text{old})\)
</div>
<h3>Combining groups</h3>
<p>The combined mean is a <b>weighted</b> average: \(\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2}\). Work with totals (sums) whenever you can.</p>
<div class="g-ex"><b>Worked example.</b> The mean of 10 numbers is 20. One number is removed and the mean of the rest is 18. What was removed?
<ol><li>Original total: \(10\times20=200\).</li>
<li>New total: \(9\times18=162\).</li>
<li>Removed: \(200-162=38\).</li></ol></div>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Finding the median without sorting first.</li>
<li>Mixing up population SD (÷n) and sample SD (÷(n−1)).</li>
<li>Averaging two group means without weighting by group size.</li>
</ul>
<h3>Competition tips</h3>
<ul class="g-tip">
<li>Population variance of \(1,2,\dots,n\) is \(\frac{n^2-1}{12}\).</li>
<li>"Mean, median, mode" puzzles: write the sorted list with blanks and use the sum.</li>
</ul>`,

    /* ======================================================================= */
    normal: r`
<p class="g-lead">The normal distribution is the bell curve. Every normal is the standard normal \(Z\) in disguise: convert with a <b>z-score</b>.</p>
<div class="g-box">
\(z=\dfrac{x-\mu}{\sigma}\) (how many SDs above the mean)<br>
68–95–99.7 rule: within 1, 2, 3 SDs of the mean<br>
If \(X,Y\) are independent normals: \(X\pm Y\) is normal with mean \(\mu_X\pm\mu_Y\) and \(\sigma=\sqrt{\sigma_X^2+\sigma_Y^2}\)
</div>
<h3>Key z-values to memorize</h3>
<div class="g-box">
\(z=1\): 84th percentile · \(z=-1\): 16th<br>
\(z=1.28\): 90th · \(z=1.645\): 95th · \(z=1.96\): 97.5th · \(z=2\): ≈97.7th · \(z=2.576\): 99.5th<br>
Middle 90%: ±1.645 · Middle 95%: ±1.96 · Middle 99%: ±2.576
</div>
<h3>Using the 68–95–99.7 rule</h3>
<p>Split the curve into pieces: 34% between the mean and 1 SD, 13.5% between 1 and 2 SD, 2.35% between 2 and 3 SD, 0.15% beyond 3 SD (each side). Add pieces to answer "what percent between…".</p>
<div class="g-ex"><b>Worked example.</b> Heights are normal with mean 64 in, SD 3 in. What percent are between 61 and 70 inches?
<ol><li>\(z\)-scores: \(\frac{61-64}{3}=-1\), \(\frac{70-64}{3}=2\).</li>
<li>From \(-1\) to 0: 34%. From 0 to 2: \(34+13.5=47.5\%\).</li>
<li>Total: \(81.5\%\).</li></ol></div>
<h3>Normal approximation to the binomial</h3>
<p>If \(np\ge10\) and \(n(1-p)\ge10\), use mean \(np\) and SD \(\sqrt{np(1-p)}\). For extra accuracy, use a continuity correction: \(P(X\ge60)\approx P(Y\ge59.5)\).</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Adding SDs when combining variables (add variances, then take the square root).</li>
<li>Using both tails when the question asks about one ("above 90" is one tail).</li>
<li>Comparing raw scores from different tests instead of z-scores.</li>
</ul>`,

    /* ======================================================================= */
    reg: r`
<p class="g-lead">Correlation measures how tightly points hug a line. Regression finds that line and uses it to predict.</p>
<div class="g-box">
\(-1\le r\le1\); sign = direction, size = strength of the <b>linear</b> relationship<br>
Least-squares line \(\hat y=a+bx\) with \(b=r\dfrac{s_y}{s_x}\) and the line passes through \((\bar x,\bar y)\)<br>
Residual \(=y-\hat y\) (observed − predicted)<br>
\(r^2\) = fraction of the variation in \(y\) explained by the linear model
</div>
<h3>Facts about r</h3>
<ul>
<li>Unchanged by changing units (inches → cm) or by adding constants.</li>
<li>Unchanged if you swap \(x\) and \(y\).</li>
<li>NOT resistant: one outlier can change it a lot.</li>
<li>\(r=0\) means no <i>linear</i> relationship. There could still be a strong curve.</li>
</ul>
<h3>Regression to the mean</h3>
<p>In standardized units, \(z_{\hat y}=r\cdot z_x\). If \(x\) is 2 SDs above average and \(r=0.5\), the prediction for \(y\) is only 1 SD above average.</p>
<div class="g-ex"><b>Worked example.</b> \(\bar x=10,\ s_x=2,\ \bar y=50,\ s_y=6,\ r=0.8\). Find the line and predict \(y\) at \(x=13\).
<ol><li>\(b=0.8\cdot\frac62=2.4\).</li>
<li>\(50=a+2.4(10)\Rightarrow a=26\). Line: \(\hat y=26+2.4x\).</li>
<li>At \(x=13\): \(\hat y=26+31.2=57.2\).</li></ol></div>
<h3>Interpreting</h3>
<p>Slope: "For each additional unit of \(x\), the <b>predicted</b> \(y\) changes by \(b\)." Never say "causes," and be wary of predicting far outside the data (<b>extrapolation</b>).</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Flipping the slope ratio: it's \(s_y/s_x\), not \(s_x/s_y\).</li>
<li>Residual sign: observed minus predicted, not the reverse.</li>
<li>Saying \(r=0.8\) means "80% explained." That's \(r^2=0.64\).</li>
</ul>
<h3>Competition tip</h3>
<ul class="g-tip"><li>The slope of \(y\) on \(x\) times the slope of \(x\) on \(y\) equals \(r^2\).</li></ul>`,

    /* ======================================================================= */
    samp: r`
<p class="g-lead">A <b>statistic</b> (like \(\bar x\)) changes from sample to sample. Its distribution over all possible samples is the <b>sampling distribution</b>, and it's the foundation of inference.</p>
<div class="g-box">
Sample mean: center \(\mu\), SD \(\dfrac{\sigma}{\sqrt n}\) (the "standard error")<br>
Sample proportion: center \(p\), SD \(\sqrt{\dfrac{p(1-p)}{n}}\)<br>
Sum of \(n\) independent values: mean \(n\mu\), SD \(\sigma\sqrt n\)
</div>
<h3>The Central Limit Theorem</h3>
<p>No matter what shape the population has, the sampling distribution of \(\bar x\) is approximately <b>normal</b> when \(n\) is large (rule of thumb \(n\ge30\)). If the population is already normal, \(\bar x\) is normal for any \(n\).</p>
<h3>The √n law</h3>
<p>Spread shrinks like \(1/\sqrt n\). To cut the standard error in half, you need <b>4 times</b> the sample size. Ten times more precision needs 100 times the data.</p>
<div class="g-ex"><b>Worked example.</b> IQ scores have \(\mu=100,\ \sigma=15\). For a random sample of 25, what's \(P(\bar x>106)\)?
<ol><li>Standard error: \(\frac{15}{\sqrt{25}}=3\).</li>
<li>\(z=\frac{106-100}{3}=2\).</li>
<li>\(P(Z>2)\approx2.5\%\) (68–95–99.7 rule). Using \(\sigma=15\) instead of 3 would be the classic mistake.</li></ol></div>
<h3>Bias vs. variability</h3>
<p>An estimator is <b>unbiased</b> if its sampling distribution is centered at the true parameter. \(\bar x\) and \(\hat p\) are unbiased. Dividing by \(n-1\) in the sample variance makes \(s^2\) unbiased for \(\sigma^2\). Bigger samples reduce variability, but they <i>don't</i> fix bias from a bad sampling method.</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Using the population SD \(\sigma\) where you need the standard error \(\sigma/\sqrt n\).</li>
<li>Thinking the CLT makes the <i>population</i> (or one sample's data) normal. It's about the distribution of \(\bar x\).</li>
<li>Reporting the variance \(p(1-p)/n\) instead of its square root.</li>
</ul>`,

    /* ======================================================================= */
    inf: r`
<p class="g-lead">Inference uses a sample to draw conclusions about a population. The two big tools are <b>confidence intervals</b> (estimate a value) and <b>significance tests</b> (check a claim).</p>
<h3>Confidence intervals</h3>
<div class="g-box">
estimate ± (critical value) × (standard error)<br>
Proportion: \(\hat p\pm z^*\sqrt{\dfrac{\hat p(1-\hat p)}{n}}\) · Mean (σ known): \(\bar x\pm z^*\dfrac{\sigma}{\sqrt n}\)<br>
\(z^*\): 1.645 (90%), 1.96 (95%), 2.576 (99%)<br>
Sample size for margin \(m\): \(n=\left(\dfrac{z^*}{m}\right)^2p^*(1-p^*)\), with \(p^*=0.5\) if unknown, and <b>always round up</b>
</div>
<p><b>Interpretation:</b> "95% confident" means the <i>method</i> captures the true value in 95% of repeated samples. It does NOT mean there's a 95% probability the parameter is in this particular interval.</p>
<p>Wider interval: higher confidence or smaller \(n\). Narrower: lower confidence or larger \(n\).</p>
<h3>Significance tests</h3>
<ol><li>State \(H_0\) (no effect, "=") and \(H_a\) (what you suspect: \(\ne\), \(\lt\), or \(>\)).</li>
<li>Compute a test statistic: \(z=\dfrac{\text{statistic}-\text{null value}}{\text{SE}}\).</li>
<li>Find the <b>p-value</b>: the probability, <i>assuming \(H_0\) is true</i>, of results at least as extreme as yours.</li>
<li>If p-value \(\lt\alpha\), reject \(H_0\). Otherwise, fail to reject (never "accept").</li></ol>
<div class="g-box">
<b>Type I error</b>: reject \(H_0\) when it's true (probability \(=\alpha\))<br>
<b>Type II error</b>: fail to reject \(H_0\) when it's false (probability \(=\beta\))<br>
<b>Power</b> \(=1-\beta\) = chance of correctly rejecting a false \(H_0\). Increase it with larger \(n\), larger \(\alpha\), or a bigger true effect
</div>
<div class="g-ex"><b>Worked example.</b> A machine should fill bottles with mean 500 mL (\(\sigma=4\)). A sample of 16 has \(\bar x=498\). Test at \(\alpha=0.05\), two-sided.
<ol><li>\(H_0:\mu=500,\ H_a:\mu\ne500\). SE \(=4/\sqrt{16}=1\).</li>
<li>\(z=\frac{498-500}{1}=-2\).</li>
<li>Two-sided p-value \(\approx2(0.0228)=0.046\lt0.05\). Reject \(H_0\): evidence the mean isn't 500.</li></ol></div>
<h3>Chi-square goodness of fit</h3>
<div class="g-box">\(\chi^2=\sum\dfrac{(O-E)^2}{E}\), with df = (number of categories) − 1</div>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>"p = 0.03 means a 3% chance \(H_0\) is true." No: it's computed <i>assuming</i> \(H_0\) is true.</li>
<li>Using a one-sided p-value for a two-sided test (or vice versa).</li>
<li>Rounding the sample size down.</li>
</ul>`,

    /* ======================================================================= */
    design: r`
<p class="g-lead">How data is collected decides what conclusions you're allowed to draw. Bad design can't be fixed by fancy math.</p>
<h3>Observational study vs. experiment</h3>
<p>In an <b>observational study</b>, you just record what happens. In an <b>experiment</b>, you <i>assign</i> treatments. Only a randomized experiment can show cause and effect. Observational studies can be ruined by <b>confounding variables</b>, outside factors linked to both the explanatory and response variables.</p>
<h3>Sampling methods</h3>
<div class="g-box">
<b>SRS</b>: every group of n individuals is equally likely to be chosen<br>
<b>Stratified</b>: split into similar groups (strata), take an SRS from <i>each</i> group<br>
<b>Cluster</b>: split into groups, randomly pick some <i>whole</i> groups<br>
<b>Systematic</b>: every k-th individual from a random start<br>
<b>Convenience / voluntary response</b>: biased. Avoid!
</div>
<h3>Sources of bias</h3>
<ul>
<li><b>Undercoverage</b>: some groups can't be selected.</li>
<li><b>Nonresponse</b>: chosen people don't answer.</li>
<li><b>Voluntary response</b>: people choose themselves (usually those with strong opinions).</li>
<li><b>Response bias</b>: leading questions, lying, or interviewer effects.</li>
</ul>
<h3>Principles of experimental design</h3>
<div class="g-box">
<b>Control</b>: compare to a control/placebo group; keep other variables the same<br>
<b>Randomize</b>: assign treatments by chance to balance out lurking variables<br>
<b>Replicate</b>: use enough subjects<br>
<b>Block</b>: group similar subjects first, then randomize within blocks, to reduce variability
</div>
<p><b>Double-blind</b>: neither the subjects nor the people measuring the response know who got which treatment. <b>Matched pairs</b>: each subject gets both treatments (or pairs of similar subjects). Analyze the <i>differences</i>.</p>
<h3>Common mistakes</h3>
<ul class="g-warn">
<li>Mixing up stratified (sample from every group) and cluster (sample entire groups).</li>
<li>Claiming causation from an observational study.</li>
<li>Thinking a bigger sample fixes bias. It only reduces random variability.</li>
</ul>`,

    /* ============================== CALCULUS ============================== */
    lim: r`
<p class="g-lead">A limit asks what value \(f(x)\) <b>approaches</b> as \(x\) gets close to a point, regardless of what happens exactly at that point.</p>
<h3>Strategy order</h3>
<ol><li><b>Plug in.</b> If you get a number, done.</li>
<li>If you get \(\frac00\): factor and cancel, multiply by a conjugate, or use L'Hôpital.</li>
<li>If you get \(\frac{\text{nonzero}}{0}\): the limit is \(\pm\infty\) or doesn't exist. Check each side.</li>
<li>Forms \(1^\infty,\ 0^0,\ \infty^0\): take \(\ln\) first.</li></ol>
<div class="g-box">
\(\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1,\quad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12,\quad \lim_{x\to0}\frac{e^x-1}{x}=1\)<br>
\(\displaystyle\lim_{x\to\infty}\left(1+\frac kx\right)^x=e^k\)<br>
L'Hôpital: if \(\frac{f}{g}\to\frac00\) or \(\frac\infty\infty\), then \(\lim\frac fg=\lim\frac{f'}{g'}\)<br>
Continuous at \(a\): \(\lim_{x\to a}f(x)=f(a)\)
</div>
<h3>Limits at infinity (rational functions)</h3>
<p>Compare degrees: top smaller → 0; equal → ratio of leading coefficients; top bigger → \(\pm\infty\). For \(\sqrt{x^2+bx}-x\), multiply by the conjugate: the answer is \(\frac b2\).</p>
<h3>Squeeze theorem</h3>
<p>If \(g\le f\le h\) and \(g,h\to L\), then \(f\to L\). Classic: \(-x^2\le x^2\sin(1/x)\le x^2\), so the limit at 0 is 0.</p>
<ul class="g-warn"><li>\(\frac00\) and \(\infty-\infty\) are not answers. They mean "do more work."</li><li>A limit exists only if the left and right limits agree.</li></ul>`,

    deriv: r`
<p class="g-lead">The derivative is the instantaneous rate of change: the slope of the tangent line.</p>
<div class="g-box">
\(f'(x)=\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x)}{h}\)<br>
Product: \((fg)'=f'g+fg'\) · Quotient: \(\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\) · Chain: \(\frac{d}{dx}f(g(x))=f'(g(x))\,g'(x)\)<br>
\((e^x)'=e^x,\ (\ln x)'=\frac1x,\ (a^x)'=a^x\ln a\)<br>
\((\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2x\)<br>
\((\arcsin x)'=\frac1{\sqrt{1-x^2}},\ (\arctan x)'=\frac1{1+x^2}\)<br>
Inverse: \((f^{-1})'(b)=\dfrac1{f'(a)}\) where \(f(a)=b\)<br>
FTC: \(\dfrac{d}{dx}\displaystyle\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)\)
</div>
<h3>Implicit differentiation</h3>
<p>Differentiate both sides with respect to \(x\), treating \(y\) as a function of \(x\): every \(y\)-term picks up a \(\frac{dy}{dx}\). Then solve for \(\frac{dy}{dx}\).</p>
<h3>Logarithmic differentiation</h3>
<p>For \(x^x\) or messy products: take \(\ln\) of both sides, differentiate, multiply by \(y\).</p>
<ul class="g-warn"><li>The derivative of a product is NOT the product of the derivatives.</li><li>Forgetting the chain rule's inside derivative is the #1 error.</li><li>The power rule only works for a constant exponent; \(e^x\) rules only for a constant base.</li></ul>`,

    dapp: r`
<p class="g-lead">Derivatives describe how things change, so you can find tangent lines, motion, rates, and maximums and minimums.</p>
<div class="g-box">
Tangent line at \(a\): \(y=f(a)+f'(a)(x-a)\) (also the linear approximation)<br>
Motion: \(v=s'\), \(a=v'\); at rest when \(v=0\); speeding up when \(v,a\) have the same sign<br>
Critical points: \(f'=0\) or undefined. Inflection points: \(f''\) changes sign<br>
MVT: \(f'(c)=\dfrac{f(b)-f(a)}{b-a}\) for some \(c\) in \((a,b)\)
</div>
<h3>Optimization recipe</h3>
<ol><li>Write the quantity to maximize/minimize as a function of one variable (use the constraint).</li>
<li>Set the derivative to 0 and solve.</li>
<li>Check the critical points AND the endpoints.</li></ol>
<h3>Related rates recipe</h3>
<ol><li>Draw a picture; write an equation relating the quantities (Pythagoras, volume…).</li>
<li>Differentiate with respect to \(t\) <b>before</b> plugging in numbers.</li>
<li>Substitute the known values and solve.</li></ol>
<p>Linear approximation overestimates when the graph is concave down (tangent line above the curve), and underestimates when it's concave up.</p>
<ul class="g-warn"><li>Plugging in the specific value before differentiating in related rates (you'd get 0).</li><li>Confusing where \(f'=0\) with where \(f''=0\).</li></ul>`,

    integ: r`
<p class="g-lead">Integration undoes differentiation and adds up accumulated change. The technique depends on the shape of the integrand.</p>
<div class="g-box">
FTC: \(\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)\)<br>
u-substitution: look for a function and its derivative<br>
Parts: \(\displaystyle\int u\,dv=uv-\int v\,du\) (choose \(u\) by LIATE: Log, Inverse trig, Algebraic, Trig, Exponential)<br>
Partial fractions: \(\dfrac{1}{(x-a)(x-b)}=\dfrac{A}{x-a}+\dfrac{B}{x-b}\)<br>
\(\displaystyle\int\frac{dx}{x^2+a^2}=\frac1a\arctan\frac xa+C,\quad \int\ln x\,dx=x\ln x-x+C\)<br>
\(\sin^2x=\frac{1-\cos2x}{2},\ \cos^2x=\frac{1+\cos2x}{2}\)
</div>
<h3>Improper integrals</h3>
<p>Replace the bad endpoint with a variable and take a limit: \(\int_1^\infty=\lim_{b\to\infty}\int_1^b\). \(\int_1^\infty\frac{dx}{x^p}\) converges iff \(p>1\); \(\int_0^1\frac{dx}{x^p}\) converges iff \(p\lt1\).</p>
<ul class="g-warn"><li>Forgetting the constant factor from u-substitution (like the \(\frac12\) in \(\int xe^{x^2}dx\)).</li><li>Forgetting \(+C\) on indefinite integrals.</li><li>Check any antiderivative by differentiating it.</li></ul>`,

    iapp: r`
<p class="g-lead">Integrals add up tiny pieces: thin rectangles for area, thin slices for volume, tiny time intervals for accumulated change.</p>
<div class="g-box">
Area between curves: \(\displaystyle\int_a^b(\text{top}-\text{bottom})\,dx\)<br>
Average value: \(\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx\)<br>
Disk/washer (about x-axis): \(\pi\displaystyle\int(R^2-r^2)\,dx\) · Shell (about y-axis): \(2\pi\displaystyle\int x\,h(x)\,dx\)<br>
Known cross-sections: \(\displaystyle\int A(x)\,dx\) (squares: side²; no \(\pi\)!)<br>
Arc length: \(\displaystyle\int_a^b\sqrt{1+(f'(x))^2}\,dx\)<br>
Displacement \(=\int v\,dt\); distance \(=\int|v|\,dt\)<br>
Amount at time \(t\) = starting amount \(+\int(\text{rate in}-\text{rate out})\,dt\)
</div>
<ul class="g-warn"><li>Washers: \(R^2-r^2\), not \((R-r)^2\).</li><li>Total distance needs absolute value: split where \(v\) changes sign.</li><li>Accumulation problems: don't forget the initial amount.</li></ul>`,

    series: r`
<p class="g-lead">A series adds infinitely many terms. Convergence tests tell you whether the sum is finite; power series turn functions into infinite polynomials.</p>
<div class="g-box">
Geometric: \(\sum_{n=0}^\infty ar^n=\dfrac a{1-r}\) if \(|r|\lt1\)<br>
p-series \(\sum\frac1{n^p}\) converges iff \(p>1\) · Harmonic \(\sum\frac1n\) diverges<br>
nth-term test: if \(a_n\not\to0\), the series diverges (the converse is false!)<br>
Ratio test: \(\lim\left|\frac{a_{n+1}}{a_n}\right|\lt1\) converges<br>
Alternating series error: \(|S-S_n|\le|a_{n+1}|\)<br>
Lagrange error: \(|R_n|\le\dfrac{M|x-a|^{n+1}}{(n+1)!}\)
</div>
<div class="g-box">
\(e^x=\sum\frac{x^n}{n!}\), \(\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\), \(\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\)<br>
\(\frac1{1-x}=\sum x^n\ (|x|\lt1)\), \(\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots\)
</div>
<h3>Interval of convergence</h3>
<p>Use the ratio test to get the radius, then <b>test both endpoints separately</b> (they often behave differently).</p>
<ul class="g-warn"><li>Terms going to 0 does NOT mean the series converges (harmonic series).</li><li>For new series, substitute into known ones (e.g. \(\sin(x^2)\)) instead of differentiating.</li><li>Differentiate \(\sum x^n\) to get \(\sum nx^{n-1}=\frac1{(1-x)^2}\).</li></ul>`,

    ppd: r`
<p class="g-lead">Parametric and polar curves describe paths; differential equations describe how quantities change.</p>
<div class="g-box">
Parametric: \(\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt}\), \(\dfrac{d^2y}{dx^2}=\dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}\), speed \(=\sqrt{(x')^2+(y')^2}\)<br>
Polar: \(x=r\cos\theta,\ y=r\sin\theta\), area \(=\frac12\displaystyle\int r^2\,d\theta\)<br>
Polar slope: \(\dfrac{dy}{dx}=\dfrac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}\)<br>
Separable DE: \(\frac{dy}{dx}=g(x)h(y)\Rightarrow\int\frac{dy}{h(y)}=\int g(x)\,dx\)<br>
\(y'=ky\Rightarrow y=Ce^{kx}\) · Logistic \(P'=kP(1-\frac PM)\): carrying capacity \(M\), fastest growth at \(\frac M2\)<br>
Euler's method: \(y_{\text{new}}=y+h\cdot f(x,y)\)
</div>
<ul class="g-warn"><li>Second derivative of a parametric curve: divide by \(dx/dt\) a second time.</li><li>Polar area: find the \(\theta\)-interval that traces the curve exactly once.</li><li>Apply the initial condition after integrating (to find \(C\)).</li></ul>`,
  };
})();
