/*
  STATISTICS & PROBABILITY question bank.
  Q(topic, difficulty 1-5, question, choices, hint, ...solutionSteps)
  choices = [ correctAnswer, [wrong, whyItsWrong], [wrong, why], [wrong, why] ]
  Choices are shuffled when shown. Inside math, write \lt instead of <.
*/
(function () {
  const r = String.raw;
  const QB = (window.QB = window.QB || []);
  const Q = (topic, diff, q, choices, hint, ...sol) => QB.push({ topic, diff, q, choices, hint, sol });

  /* ============================ COUNTING ============================ */
  Q('count', 1, r`How many ways can a 3-person committee be chosen from 10 people?`,
    [r`\(120\)`,
     [r`\(720\)`, r`720 is \(10\cdot9\cdot8\), which counts <b>ordered</b> lists (first pick, second pick, third pick). A committee has no order, so each group got counted \(3!=6\) times. Divide: \(720/6=120\).`],
     [r`\(30\)`, r`\(10\times3\) isn't a counting rule. Think "choose 3 of 10": \(\binom{10}{3}\).`],
     [r`\(1000\)`, r`\(10^3\) lets the same person be picked three times AND counts order. Neither is allowed here.`]],
    r`Does the order of selection matter for a committee?`,
    r`Order doesn't matter, so use combinations.`,
    r`\(\dbinom{10}{3}=\dfrac{10\cdot9\cdot8}{3\cdot2\cdot1}=120\).`);

  Q('count', 2, r`How many distinct arrangements are there of the letters in STATS?`,
    [r`\(30\)`,
     [r`\(120\)`, r`\(5!=120\) treats the two S's (and two T's) as different. Swapping the two S's gives the same word, so divide by \(2!\) for the S's and \(2!\) for the T's.`],
     [r`\(60\)`, r`You divided by \(2!\) for one repeated letter, but both S and T appear twice.`],
     [r`\(20\)`, r`\(\frac{5!}{3!}=20\) would be right if one letter appeared 3 times. Here S appears twice and T appears twice: \(\frac{5!}{2!\,2!}\).`]],
    r`Divide \(5!\) by the factorial of how many times each letter repeats.`,
    r`S appears 2 times, T appears 2 times, A once.`,
    r`\(\dfrac{5!}{2!\,2!}=\dfrac{120}{4}=30\).`);

  Q('count', 2, r`In how many ways can 5 people sit around a circular table, if rotations of the same seating count as identical?`,
    [r`\(24\)`,
     [r`\(120\)`, r`\(5!\) counts rotations as different. Each circular seating appears 5 times (once per rotation), so divide by 5.`],
     [r`\(12\)`, r`You also divided by 2 for reflections. Mirror images only count as the same if the problem says so (like beads on a necklace).`],
     [r`\(5\)`, r`That's the number of rotations, not the number of seatings.`]],
    r`Fix one person's seat to remove rotational symmetry, then arrange the rest.`,
    r`Seat one person anywhere. The rotations are now "used up."`,
    r`Arrange the other 4 in order around them: \(4!=24\). In general, \((n-1)!\).`);

  Q('count', 3, r`How many ordered triples of <b>nonnegative</b> integers \((a,b,c)\) satisfy \(a+b+c=10\)?`,
    [r`\(66\)`,
     [r`\(55\)`, r`Off by one: \(\binom{11}{2}=55\). With 10 stars and 2 bars there are 12 positions, so it's \(\binom{12}{2}\).`],
     [r`\(36\)`, r`\(\binom92=36\) counts <b>positive</b> solutions (each at least 1). Here 0 is allowed.`],
     [r`\(1000\)`, r`\(10^3\) counts all triples of digits, not the ones that sum to 10.`]],
    r`Stars and bars: line up 10 stars and 2 dividers.`,
    r`Represent a solution as 10 stars split into 3 groups by 2 bars, e.g. ★★|★★★★★|★★★ means (2,5,3).`,
    r`Choose which 2 of the 12 positions are bars: \(\binom{12}{2}=66\).`,
    r`General rule: \(x_1+\cdots+x_k=n\) has \(\binom{n+k-1}{k-1}\) nonnegative solutions.`);

  Q('count', 3, r`How many 5-card poker hands are a full house (three cards of one rank and two of another)?`,
    [r`\(3744\)`,
     [r`\(1872\)`, r`You probably chose the 2 ranks with \(\binom{13}{2}\). That loses which rank is the triple: kings-over-fives differs from fives-over-kings. Use \(13\cdot12\) for an ordered choice of ranks.`],
     [r`\(156\)`, r`\(13\cdot12\) only picks the ranks. You still need to pick suits: \(\binom43\) for the triple and \(\binom42\) for the pair.`],
     [r`\(22464\)`, r`A hand is an unordered set of cards, so don't multiply by arrangements of the cards.`]],
    r`Rank of triple × its suits × rank of pair × its suits.`,
    r`Triple rank: 13 choices. Suits: \(\binom43=4\).`,
    r`Pair rank (different): 12 choices. Suits: \(\binom42=6\).`,
    r`\(13\cdot4\cdot12\cdot6=3744\).`);

  Q('count', 4, r`How many 4-digit numbers have digits that are strictly increasing from left to right (like 1357)?`,
    [r`\(126\)`,
     [r`\(210\)`, r`\(\binom{10}{4}=210\) includes sets containing 0. In an increasing number, 0 would have to be the first digit, which isn't allowed.`],
     [r`\(3024\)`, r`\(9\cdot8\cdot7\cdot6\) counts every ordering of 4 distinct digits, but only ONE ordering of any set is increasing.`],
     [r`\(504\)`, r`Choose the set of digits; the order is then forced. You don't need to multiply by anything.`]],
    r`Once you pick which 4 digits appear, how many increasing orders are there?`,
    r`Any set of 4 distinct digits can be arranged in increasing order in exactly one way.`,
    r`0 can't appear (it would be the leading digit), so choose from 1–9: \(\binom94=126\).`);

  Q('count', 4, r`Four people check their hats. The hats are returned at random. In how many ways can it happen that <b>nobody</b> gets their own hat?`,
    [r`\(9\)`,
     [r`\(15\)`, r`15 is the number of ways that <b>at least one</b> person gets their own hat (\(24-9\)).`],
     [r`\(24\)`, r`\(4!\) counts all possible returns, including ones where someone gets their own hat.`],
     [r`\(6\)`, r`Try listing: for person A's hat going to B, there are 3 valid completions, and A's hat can go to B, C, or D, so \(3\cdot3=9\).`]],
    r`These are "derangements." Use inclusion–exclusion or the recursion \(D_n=(n-1)(D_{n-1}+D_{n-2})\).`,
    r`Inclusion–exclusion: \(4!-\binom41 3!+\binom42 2!-\binom43 1!+\binom44 0!\).`,
    r`\(=24-24+12-4+1=9\).`,
    r`Check with the recursion: \(D_2=1,\ D_3=2\), so \(D_4=3(2+1)=9\).`);

  Q('count', 5, r`How many integers from 1 to 1000 are divisible by 3, 5, or 7?`,
    [r`\(543\)`,
     [r`\(675\)`, r`\(333+200+142=675\) double-counts numbers divisible by two of them (like 15). Subtract the pairwise overlaps.`],
     [r`\(534\)`, r`After subtracting the pairwise overlaps, numbers divisible by all three (105, 210, …) were removed too many times. Add back \(\lfloor1000/105\rfloor=9\).`],
     [r`\(457\)`, r`457 is the count divisible by NONE of them, which is the complement: \(1000-543\).`]],
    r`Inclusion–exclusion with \(\lfloor 1000/k\rfloor\) for \(k=3,5,7,15,21,35,105\).`,
    r`Singles: \(333+200+142=675\).`,
    r`Pairs: \(\lfloor1000/15\rfloor+\lfloor1000/21\rfloor+\lfloor1000/35\rfloor=66+47+28=141\).`,
    r`Triple: \(\lfloor1000/105\rfloor=9\).`,
    r`\(675-141+9=543\).`);

  /* ============================ PROBABILITY RULES ============================ */
  Q('prob', 1, r`Two fair dice are rolled. What is the probability that the sum is 7?`,
    [r`\(\tfrac16\)`,
     [r`\(\tfrac1{11}\)`, r`There are 11 possible sums (2 through 12), but they are NOT equally likely. A sum of 7 can happen 6 ways; a sum of 2 only 1 way.`],
     [r`\(\tfrac{7}{36}\)`, r`Count the ordered pairs that sum to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1). That's 6, not 7.`],
     [r`\(\tfrac1{12}\)`, r`You may have counted unordered pairs ({1,6}, {2,5}, {3,4}). But (1,6) and (6,1) are different outcomes out of 36.`]],
    r`List all 36 equally likely ordered outcomes.`,
    r`Outcomes summing to 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1), so 6 of them.`,
    r`\(\frac{6}{36}=\frac16\).`);

  Q('prob', 1, r`Three fair coins are flipped. What is the probability of getting at least one head?`,
    [r`\(\tfrac78\)`,
     [r`\(\tfrac18\)`, r`That's the probability of NO heads (TTT). "At least one" is its complement.`],
     [r`\(\tfrac38\)`, r`That's the probability of exactly one head. "At least one" also includes 2 or 3 heads.`],
     [r`\(\tfrac32\)`, r`Adding \(\frac12+\frac12+\frac12\) double-counts outcomes with several heads. A probability can't exceed 1!`]],
    r`Use the complement: \(1-P(\text{no heads})\).`,
    r`\(P(\text{TTT})=\left(\frac12\right)^3=\frac18\).`,
    r`\(P(\text{at least one H})=1-\frac18=\frac78\).`);

  Q('prob', 2, r`\(P(A)=0.5\), \(P(B)=0.4\), and \(P(A\cup B)=0.7\). What is \(P(A\cap B)\), and are \(A\) and \(B\) independent?`,
    [r`\(0.2\); independent`,
     [r`\(0.2\); not independent`, r`Check: \(P(A)P(B)=0.5\times0.4=0.2=P(A\cap B)\). That's exactly the definition of independence.`],
     [r`\(0\); mutually exclusive`, r`Mutually exclusive would need \(P(A\cup B)=P(A)+P(B)=0.9\), but it's 0.7, so they overlap.`],
     [r`\(0.9\); not independent`, r`0.9 is \(P(A)+P(B)\). Use the addition rule to solve for the overlap.`]],
    r`Addition rule: \(P(A\cup B)=P(A)+P(B)-P(A\cap B)\).`,
    r`\(0.7=0.5+0.4-P(A\cap B)\Rightarrow P(A\cap B)=0.2\).`,
    r`Independence test: \(P(A)P(B)=0.2\). It matches, so they're independent.`);

  Q('prob', 2, r`Two cards are drawn <b>without replacement</b> from a standard 52-card deck. What is the probability both are aces?`,
    [r`\(\tfrac1{221}\)`,
     [r`\(\tfrac1{169}\)`, r`\(\left(\frac4{52}\right)^2=\frac1{169}\) assumes replacement. After one ace is drawn, only 3 aces remain among 51 cards.`],
     [r`\(\tfrac2{221}\)`, r`You multiplied by 2 for order, but "first is an ace AND second is an ace" already covers the only way.`],
     [r`\(\tfrac2{13}\)`, r`\(\frac4{52}+\frac4{52}\) adds probabilities. For "both," you multiply.`]],
    r`\(P(\text{1st ace})\times P(\text{2nd ace}\mid\text{1st ace})\).`,
    r`\(\frac4{52}\cdot\frac3{51}=\frac{12}{2652}=\frac1{221}\).`,
    r`Same answer by counting: \(\binom42/\binom{52}2=6/1326\).`);

  Q('prob', 3, r`Three people each have a birthday month chosen uniformly at random from 12 months. What is the probability that at least two share a month?`,
    [r`\(\tfrac{17}{72}\)`,
     [r`\(\tfrac{55}{72}\)`, r`That's the probability that all three months are DIFFERENT. Subtract it from 1.`],
     [r`\(\tfrac14\)`, r`\(\frac3{12}\) isn't based on a correct count. Count the complement carefully: \(\frac{12\cdot11\cdot10}{12^3}\).`],
     [r`\(\tfrac1{144}\)`, r`\(\frac1{144}\) is the chance that all three share the same month.`]],
    r`Find P(all different) first.`,
    r`\(P(\text{all different})=\frac{12}{12}\cdot\frac{11}{12}\cdot\frac{10}{12}=\frac{55}{72}\).`,
    r`\(P(\text{some match})=1-\frac{55}{72}=\frac{17}{72}\approx0.236\).`);

  Q('prob', 3, r`Events \(A\) and \(B\) are mutually exclusive, with \(P(A)=0.3\) and \(P(B)=0.5\). Which statement is true?`,
    [r`\(A\) and \(B\) are not independent`,
     [r`\(A\) and \(B\) are independent`, r`Independent would require \(P(A\cap B)=0.3\cdot0.5=0.15\). Mutually exclusive means \(P(A\cap B)=0\). Not equal, so NOT independent.`],
     [r`\(P(A\cup B)=0.65\)`, r`For mutually exclusive events, \(P(A\cup B)=0.3+0.5=0.8\). You subtracted \(P(A)P(B)\), which is only the overlap for independent events.`],
     [r`\(P(A\cap B)=0.15\)`, r`That assumes independence. Mutually exclusive events can't happen together: \(P(A\cap B)=0\).`]],
    r`What is \(P(A\cap B)\) for mutually exclusive events? Compare to \(P(A)P(B)\).`,
    r`Mutually exclusive: \(P(A\cap B)=0\).`,
    r`\(P(A)P(B)=0.15\ne0\), so they're dependent: knowing \(A\) happened tells you \(B\) didn't.`);

  Q('prob', 3, r`You roll a fair die repeatedly. What is the probability that it takes <b>more than 3 rolls</b> to get the first 6?`,
    [r`\(\tfrac{125}{216}\)`,
     [r`\(\tfrac{91}{216}\)`, r`That's the probability of getting a 6 within the first 3 rolls, the complement.`],
     [r`\(\tfrac{25}{216}\)`, r`\(\left(\frac56\right)^2\frac16\) is the chance the first 6 comes exactly on roll 3.`],
     [r`\(\tfrac12\)`, r`"More than 3 rolls" means the first 3 rolls are all non-sixes.`]],
    r`"More than 3 rolls" ⇔ no 6 in the first 3 rolls.`,
    r`Each roll misses with probability \(\frac56\), independently.`,
    r`\(\left(\frac56\right)^3=\frac{125}{216}\approx0.579\).`);

  Q('prob', 4, r`Alice and Bob take turns flipping a fair coin, Alice first. The first person to flip heads wins. What is the probability Alice wins?`,
    [r`\(\tfrac23\)`,
     [r`\(\tfrac12\)`, r`Going first is an advantage: Alice gets a chance before Bob ever flips.`],
     [r`\(\tfrac34\)`, r`Alice wins immediately with \(\frac12\), but you can't just add \(\frac14\). If both miss, the game resets and she wins with probability \(p\) again.`],
     [r`\(\tfrac13\)`, r`That's Bob's probability.`]],
    r`Let \(p=P(\text{Alice wins})\). Either she wins now, or both miss and the game starts over.`,
    r`\(p=\frac12+\frac12\cdot\frac12\cdot p\) (Alice H; or Alice T, Bob T, and restart).`,
    r`\(p-\frac14p=\frac12\Rightarrow \frac34p=\frac12\Rightarrow p=\frac23\).`);

  Q('prob', 4, r`A 5-card hand is dealt from a standard deck. Approximately what is the probability it contains at least one ace?`,
    [r`\(\approx0.341\)`,
     [r`\(\approx0.385\)`, r`\(5\cdot\frac4{52}\) adds the chance for each card, which double-counts hands with 2+ aces.`],
     [r`\(\approx0.299\)`, r`That's the probability of EXACTLY one ace: \(\frac{4\binom{48}{4}}{\binom{52}5}\). "At least one" includes more.`],
     [r`\(\approx0.077\)`, r`\(\frac4{52}\) is only for a single card.`]],
    r`Complement: count hands with no aces using the 48 non-aces.`,
    r`\(P(\text{no aces})=\dfrac{\binom{48}5}{\binom{52}5}=\dfrac{1{,}712{,}304}{2{,}598{,}960}\approx0.659\).`,
    r`\(P(\text{at least one})\approx1-0.659=0.341\).`);

  Q('prob', 5, r`A fair coin is flipped 10 times. What is the probability that no two consecutive flips are both heads?`,
    [r`\(\tfrac{9}{64}\)`,
     [r`\(\tfrac{89}{1024}\)`, r`Off by one in the Fibonacci pattern. Check small cases: length 1 has 2 good strings, length 2 has 3 (TT, TH, HT), length 3 has 5. Length 10 gives 144, not 89.`],
     [r`\(\tfrac{11}{1024}\)`, r`That only counts strings with at most one head. Many strings with several separated heads also work (like HTHTH…).`],
     [r`\(\tfrac{1}{2}\)`, r`Long runs make HH very likely. Count the good strings with a recursion.`]],
    r`Let \(a_n\) = number of good strings of length \(n\). A good string ends in T (any good string of length n−1 before it) or in TH.`,
    r`\(a_n=a_{n-1}+a_{n-2}\) with \(a_1=2,\ a_2=3\).`,
    r`Sequence: 2, 3, 5, 8, 13, 21, 34, 55, 89, 144. So \(a_{10}=144\).`,
    r`\(P=\frac{144}{1024}=\frac9{64}\).`);

  /* ============================ CONDITIONAL & BAYES ============================ */
  Q('cond', 1, r`A fair die is rolled. Given that the result is even, what is the probability it is a 6?`,
    [r`\(\tfrac13\)`,
     [r`\(\tfrac16\)`, r`That ignores the information. Knowing it's even shrinks the possibilities to {2, 4, 6}.`],
     [r`\(\tfrac12\)`, r`\(\frac12\) is P(even), not P(6 | even).`],
     [r`\(\tfrac1{12}\)`, r`\(\frac16\cdot\frac12\) multiplies, but for conditional probability you DIVIDE by P(even).`]],
    r`Conditioning shrinks the sample space.`,
    r`Given even: outcomes {2, 4, 6}, equally likely.`,
    r`\(P(6\mid\text{even})=\frac{1/6}{1/2}=\frac13\).`);

  Q('cond', 2, r`A family has two children. Given that <b>at least one</b> is a boy, what is the probability that both are boys?`,
    [r`\(\tfrac13\)`,
     [r`\(\tfrac12\)`, r`\(\frac12\) is the answer if you know a SPECIFIC child (say the older one) is a boy. "At least one" leaves three equally likely cases: BB, BG, GB.`],
     [r`\(\tfrac14\)`, r`\(\frac14\) is P(BB) before you know anything. The condition removes GG.`],
     [r`\(\tfrac23\)`, r`\(\frac23\) is the chance of exactly one boy given at least one.`]],
    r`List BB, BG, GB, GG and cross out the ones that don't fit.`,
    r`"At least one boy" leaves BB, BG, GB.`,
    r`Only BB has two boys: \(\frac13\).`);

  Q('cond', 2, r`At a school of 200 students, 120 take calculus, 80 take statistics, and 50 take both. A randomly chosen student takes calculus. What is the probability they also take statistics?`,
    [r`\(\tfrac{5}{12}\)`,
     [r`\(\tfrac58\)`, r`\(\frac{50}{80}\) is P(calculus | statistics), the reverse condition. We're given calculus, so divide by 120.`],
     [r`\(\tfrac14\)`, r`\(\frac{50}{200}\) is P(both) for a random student, not conditioned on taking calculus.`],
     [r`\(\tfrac25\)`, r`\(\frac{80}{200}\) is P(statistics) overall. The condition changes the denominator to the 120 calculus students.`]],
    r`Restrict to the 120 calculus students.`,
    r`Of the 120 calculus students, 50 also take stats.`,
    r`\(P(\text{stats}\mid\text{calc})=\frac{50}{120}=\frac5{12}\).`);

  Q('cond', 3, r`Machine A makes 60% of a factory's parts (2% of them defective). Machine B makes 40% (5% defective). What fraction of all parts are defective?`,
    [r`\(0.032\)`,
     [r`\(0.035\)`, r`That's the simple average of 2% and 5%. Machine A makes more parts, so weight by 0.6 and 0.4.`],
     [r`\(0.07\)`, r`Adding 2% + 5% isn't valid. Each machine's defect rate only applies to its share of parts.`],
     [r`\(0.001\)`, r`Multiplying the defect rates gives the chance of two defects together, not this.`]],
    r`Law of total probability: add the two "defective" branches of the tree.`,
    r`A-branch: \(0.6\times0.02=0.012\). B-branch: \(0.4\times0.05=0.020\).`,
    r`\(P(D)=0.012+0.020=0.032\).`);

  Q('cond', 3, r`Same factory: A makes 60% (2% defective), B makes 40% (5% defective). A randomly chosen part is defective. What is the probability it came from machine B?`,
    [r`\(\tfrac58\)`,
     [r`\(0.4\)`, r`0.4 is the prior P(B). The defect is evidence: B is much more likely to make defective parts, so the probability goes up.`],
     [r`\(0.05\)`, r`That's \(P(D\mid B)\), the reverse direction. You want \(P(B\mid D)\).`],
     [r`\(\tfrac38\)`, r`That's \(P(A\mid D)\), the other machine.`]],
    r`Bayes: \(P(B\mid D)=\frac{P(B\cap D)}{P(D)}\).`,
    r`\(P(B\cap D)=0.4\times0.05=0.02\); \(P(D)=0.032\).`,
    r`\(\frac{0.02}{0.032}=\frac58=0.625\).`);

  Q('cond', 4, r`A disease affects 1% of people. A test catches 95% of sick people, but also gives a positive result for 10% of healthy people. You test positive. What is the probability you have the disease?`,
    [r`\(\approx8.8\%\)`,
     [r`\(95\%\)`, r`95% is \(P(+\mid\text{sick})\). You want \(P(\text{sick}\mid+)\). Flipping the condition is the most common Bayes mistake.`],
     [r`\(90\%\)`, r`90% is the chance a healthy person tests negative. It doesn't answer the question.`],
     [r`\(1\%\)`, r`1% is the prior. A positive test is evidence, so the probability should rise.`]],
    r`Imagine 10,000 people. How many true positives and false positives?`,
    r`Sick: 100 people, 95 test positive. Healthy: 9,900 people, 990 test positive.`,
    r`\(P(\text{sick}\mid+)=\frac{95}{95+990}=\frac{95}{1085}\approx0.088\).`,
    r`Most positives are false positives because healthy people vastly outnumber sick people.`);

  Q('cond', 4, r`Box 1 has 2 red and 1 blue ball. Box 2 has 1 red and 3 blue. You pick a box at random and draw a red ball. What is the probability you picked Box 1?`,
    [r`\(\tfrac8{11}\)`,
     [r`\(\tfrac23\)`, r`\(\frac23\) is P(red | Box 1). You want P(Box 1 | red). Reverse it with Bayes.`],
     [r`\(\tfrac12\)`, r`That's the prior. Drawing red is evidence for Box 1, which is redder.`],
     [r`\(\tfrac{11}{24}\)`, r`That's P(red), the denominator. Divide the Box-1 branch by it.`]],
    r`Tree: \(\frac12\cdot\frac23\) for Box 1 & red, \(\frac12\cdot\frac14\) for Box 2 & red.`,
    r`\(P(\text{B1}\cap\text{red})=\frac13\). \(P(\text{B2}\cap\text{red})=\frac18\).`,
    r`\(P(\text{red})=\frac13+\frac18=\frac{11}{24}\).`,
    r`\(P(\text{B1}\mid\text{red})=\frac{1/3}{11/24}=\frac8{11}\).`);

  Q('cond', 4, r`Monty Hall: a car is behind one of 3 doors. You pick door 1. The host, who knows where the car is, opens a different door showing a goat and offers a switch. What is your probability of winning if you switch?`,
    [r`\(\tfrac23\)`,
     [r`\(\tfrac12\)`, r`Two doors remain, but they aren't equally likely. The host's choice depends on where the car is. Your first door keeps its \(\frac13\); the remaining \(\frac23\) moves to the other closed door.`],
     [r`\(\tfrac13\)`, r`\(\frac13\) is the chance if you STAY.`],
     [r`\(1\)`, r`Switching loses whenever your first pick was the car (probability \(\frac13\)).`]],
    r`Switching wins exactly when your first pick was wrong.`,
    r`Your first pick is the car with probability \(\frac13\). Then switching loses.`,
    r`With probability \(\frac23\) you picked a goat; the host must reveal the other goat, so switching wins.`);

  Q('cond', 5, r`Disease: 1% prevalence. Test: positive for 95% of sick people and 10% of healthy people. You take the test <b>twice</b> (independent results) and get positive both times. Approximately what's the probability you're sick?`,
    [r`\(\approx48\%\)`,
     [r`\(\approx99.8\%\)`, r`\(1-0.05^2\) doesn't use the base rate at all. Use Bayes with two positive results.`],
     [r`\(\approx17.6\%\)`, r`Doubling 8.8% isn't how evidence combines. Update the probability (or odds) twice.`],
     [r`\(\approx8.8\%\)`, r`That's after just ONE positive test. The second positive is more evidence.`]],
    r`Odds form: posterior odds = prior odds × (likelihood ratio) for each positive test.`,
    r`Prior odds: \(1:99\). Each positive multiplies the odds by \(\frac{0.95}{0.10}=9.5\).`,
    r`After two: odds \(=\frac{1\cdot9.5^2}{99}=\frac{90.25}{99}\).`,
    r`\(P=\frac{90.25}{90.25+99}\approx0.477\). Check: \(\frac{0.01(0.95)^2}{0.01(0.95)^2+0.99(0.1)^2}=\frac{0.009025}{0.018925}\).`);

  /* ============================ EXPECTED VALUE ============================ */
  Q('ev', 1, r`What is the expected value of one roll of a fair six-sided die?`,
    [r`\(3.5\)`,
     [r`\(3\)`, r`The average of 1 through 6 is \(\frac{21}{6}=3.5\). An expected value doesn't have to be a possible outcome.`],
     [r`\(21\)`, r`21 is the sum of the faces. Each face has probability \(\frac16\), so multiply by \(\frac16\).`],
     [r`\(\tfrac16\)`, r`\(\frac16\) is the probability of each face, not the average value.`]],
    r`\(E(X)=\sum x\,P(x)\).`,
    r`\(E=\frac16(1+2+3+4+5+6)=\frac{21}6=3.5\).`);

  Q('ev', 2, r`You pay $2 to play: roll a die, and if it shows 6 you win $6 (otherwise nothing). What is your expected <b>net</b> gain per game?`,
    [r`\(-\$1\)`,
     [r`\(\$1\)`, r`$1 is your expected WINNINGS. Subtract the $2 cost to get the net.`],
     [r`\(\$0\)`, r`You'd break even only if you won $12 on a 6.`],
     [r`\(\$4\)`, r`$6 − $2 is your net only when you win, which happens just \(\frac16\) of the time.`]],
    r`Expected net = expected winnings − cost.`,
    r`Expected winnings: \(6\cdot\frac16=\$1\).`,
    r`Net: \(1-2=-\$1\) per game.`);

  Q('ev', 2, r`\(X\) takes values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find \(E(X)\) and \(\text{Var}(X)\).`,
    [r`\(E=1.1,\ \text{Var}=0.49\)`,
     [r`\(E=1.1,\ \text{Var}=1.7\)`, r`1.7 is \(E(X^2)\). Variance is \(E(X^2)-[E(X)]^2=1.7-1.21\).`],
     [r`\(E=1.1,\ \text{Var}=0.7\)`, r`0.7 is the standard deviation, the square root of the variance.`],
     [r`\(E=1,\ \text{Var}=\tfrac23\)`, r`You treated 0, 1, 2 as equally likely. Weight each value by its probability.`]],
    r`\(\text{Var}(X)=E(X^2)-[E(X)]^2\).`,
    r`\(E(X)=0(0.2)+1(0.5)+2(0.3)=1.1\).`,
    r`\(E(X^2)=0+1(0.5)+4(0.3)=1.7\).`,
    r`\(\text{Var}=1.7-1.21=0.49\).`);

  Q('ev', 3, r`\(E(X)=4\) and \(\text{Var}(X)=9\). Find the mean and standard deviation of \(Y=2X+3\).`,
    [r`Mean 11, SD 6`,
     [r`Mean 11, SD 9`, r`The SD scales by \(|a|=2\): \(\text{SD}(Y)=2\cdot3=6\). (The +3 doesn't affect spread.)`],
     [r`Mean 11, SD 36`, r`36 is the variance of \(Y\) (\(2^2\cdot9\)). Take its square root for the SD.`],
     [r`Mean 8, SD 6`, r`The +3 shifts the mean: \(2(4)+3=11\).`]],
    r`\(E(aX+b)=aE(X)+b\); \(\text{SD}(aX+b)=|a|\,\text{SD}(X)\).`,
    r`\(E(Y)=2(4)+3=11\).`,
    r`\(\text{SD}(X)=\sqrt9=3\), so \(\text{SD}(Y)=2\cdot3=6\).`);

  Q('ev', 3, r`10 people throw their hats in a pile and each grabs one at random. What is the expected number of people who get their own hat?`,
    [r`\(1\)`,
     [r`\(0.1\)`, r`0.1 is the chance that ONE particular person gets their hat. Add it up over all 10 people.`],
     [r`\(\approx0.368\)`, r`\(\frac1e\approx0.368\) is (roughly) the probability that NOBODY gets their own hat, a different question.`],
     [r`\(5\)`, r`Each person has only a \(\frac1{10}\) chance, not \(\frac12\).`]],
    r`Linearity of expectation with indicator variables.`,
    r`Let \(I_k=1\) if person \(k\) gets their own hat. \(E(I_k)=\frac1{10}\).`,
    r`\(E(\sum I_k)=\sum E(I_k)=10\cdot\frac1{10}=1\). Dependence doesn't matter for linearity!`);

  Q('ev', 3, r`You roll a fair die until you get a 6. What is the expected number of rolls (including the 6)?`,
    [r`\(6\)`,
     [r`\(5\)`, r`5 is the expected number of FAILURES before the first 6. Add the successful roll.`],
     [r`\(3.5\)`, r`3.5 is the expected value of one roll's face, not a waiting time.`],
     [r`\(\tfrac16\)`, r`\(\frac16\) is the success probability. The expected wait is its reciprocal.`]],
    r`Geometric distribution: \(E=\frac1p\).`,
    r`Success probability \(p=\frac16\).`,
    r`\(E=\frac1p=6\). Or: \(E=1+\frac56E\Rightarrow E=6\).`);

  Q('ev', 4, r`A fair coin is flipped until two heads appear <b>in a row</b>. What is the expected number of flips?`,
    [r`\(6\)`,
     [r`\(4\)`, r`4 is the expected wait for H followed by T. For HH, a T after an H sends you all the way back to start, so it takes longer.`],
     [r`\(2\)`, r`2 is the minimum, not the average.`],
     [r`\(3\)`, r`Set up states: \(E_0\) (start) and \(E_1\) (last flip H). Solve the equations.`]],
    r`Let \(E_0\) = expected flips from scratch, \(E_1\) = expected flips if the last flip was H.`,
    r`\(E_0=1+\frac12E_1+\frac12E_0\), \(E_1=1+\frac12\cdot0+\frac12E_0\).`,
    r`First gives \(E_0=2+E_1\). Substituting: \(E_1=1+1+\frac12E_1\Rightarrow E_1=4\).`,
    r`\(E_0=6\).`);

  Q('ev', 4, r`A fair die is rolled 6 times. What is the expected number of <b>distinct</b> faces that appear?`,
    [r`\(6\left(1-(5/6)^6\right)\approx3.99\)`,
     [r`\(6\)`, r`Seeing all 6 faces in 6 rolls is rare (\(\frac{6!}{6^6}\approx1.5\%\)). Repeats are common.`],
     [r`\(3.5\)`, r`That's the expected face value of one roll, unrelated to counting distinct faces.`],
     [r`\(6\cdot\tfrac16=1\)`, r`Each face appears at least once with probability \(1-(5/6)^6\approx0.665\), not \(\frac16\).`]],
    r`Indicator for each face: \(I_k=1\) if face \(k\) appears at least once.`,
    r`\(P(\text{face }k\text{ appears})=1-\left(\frac56\right)^6\approx0.665\).`,
    r`\(E=6\left(1-(5/6)^6\right)\approx3.99\).`);

  Q('ev', 5, r`On average, how many rolls of a fair die does it take to see all six faces at least once?`,
    [r`\(14.7\)`,
     [r`\(6\)`, r`You need at least 6, but repeats waste rolls, especially near the end.`],
     [r`\(21\)`, r`\(1+2+\cdots+6=21\) isn't the right sum. The wait for the k-th new face is \(\frac{6}{7-k}\) rolls.`],
     [r`\(36\)`, r`\(6^2\) overestimates. Add the geometric waiting times.`]],
    r`Break into stages: waiting for the 1st new face, 2nd new face, … Each stage is geometric.`,
    r`After \(k\) distinct faces, a new face has probability \(\frac{6-k}{6}\), so the expected wait is \(\frac6{6-k}\).`,
    r`\(E=\frac66+\frac65+\frac64+\frac63+\frac62+\frac61=6\left(1+\frac12+\frac13+\frac14+\frac15+\frac16\right)\).`,
    r`\(=6\cdot2.45=14.7\).`);

  /* ============================ DISCRETE DISTRIBUTIONS ============================ */
  Q('binom', 1, r`\(X\sim\text{Binomial}(n=10,\ p=0.3)\). Find the mean and standard deviation.`,
    [r`Mean 3, SD \(\approx1.45\)`,
     [r`Mean 3, SD 2.1`, r`2.1 is the VARIANCE \(np(1-p)\). The SD is \(\sqrt{2.1}\approx1.45\).`],
     [r`Mean 3, SD 0.46`, r`\(\sqrt{p(1-p)}\) is for one trial. Multiply inside the root by \(n\).`],
     [r`Mean 0.3, SD 1.45`, r`The mean count of successes is \(np=3\), not \(p\).`]],
    r`\(\mu=np\), \(\sigma=\sqrt{np(1-p)}\).`,
    r`\(\mu=10(0.3)=3\).`,
    r`\(\sigma=\sqrt{10(0.3)(0.7)}=\sqrt{2.1}\approx1.45\).`);

  Q('binom', 2, r`A fair coin is flipped 5 times. What is the probability of exactly 2 heads?`,
    [r`\(\tfrac5{16}\)`,
     [r`\(\tfrac1{32}\)`, r`\(\left(\frac12\right)^5\) is the chance of ONE specific sequence like HHTTT. There are \(\binom52=10\) such sequences.`],
     [r`\(\tfrac25\)`, r`Probability isn't (successes ÷ trials). Use the binomial formula.`],
     [r`\(\tfrac12\)`, r`Multiply \(\binom52\) by \(\frac1{32}\) to find it.`]],
    r`\(P(X=k)=\binom nk p^k(1-p)^{n-k}\).`,
    r`\(\binom52\left(\frac12\right)^2\left(\frac12\right)^3=\frac{10}{32}=\frac5{16}\).`);

  Q('binom', 2, r`Which situation is <b>NOT</b> well modeled by a binomial distribution?`,
    [r`Number of hearts when drawing 5 cards from a deck without replacement`,
     [r`Number of heads in 20 coin flips`, r`That IS binomial: fixed n = 20, independent flips, same p = 0.5.`],
     [r`Number of 6s in 10 rolls of a die`, r`That IS binomial: n = 10, p = 1/6, independent rolls.`],
     [r`Number of "yes" answers from 50 random people in a city of 1 million`, r`Technically without replacement, but the population is huge (the 10% rule), so the trials are nearly independent. Binomial is fine.`]],
    r`Check BINS: Binary, Independent, fixed Number, Same probability.`,
    r`Drawing cards without replacement from 52 changes the probability of a heart after each draw.`,
    r`So trials aren't independent with the same p. That's hypergeometric, not binomial.`);

  Q('binom', 3, r`Each of 8 independent trials succeeds with probability 0.1. What is the probability of <b>at least one</b> success?`,
    [r`\(\approx0.570\)`,
     [r`\(0.8\)`, r`\(8\times0.1\) is the expected number of successes, not a probability. Adding probabilities double-counts.`],
     [r`\(\approx0.383\)`, r`That's P(exactly 1 success) = \(8(0.1)(0.9)^7\).`],
     [r`\(\approx0.430\)`, r`That's \(0.9^8\), the probability of NO successes. Subtract from 1.`]],
    r`Complement: \(1-P(\text{no successes})\).`,
    r`\(P(\text{none})=0.9^8\approx0.430\).`,
    r`\(1-0.430=0.570\).`);

  Q('binom', 3, r`A basketball player makes 70% of free throws, independently. What is the probability that her <b>first miss</b> is on her 3rd shot?`,
    [r`\(0.147\)`,
     [r`\(0.063\)`, r`You swapped them: \(0.3^2\cdot0.7\) is miss, miss, make. You need make, make, miss.`],
     [r`\(0.343\)`, r`\(0.7^3\) is making all three. The 3rd shot must be a miss.`],
     [r`\(0.3\)`, r`That's the chance of missing any single shot, ignoring that the first two must be makes.`]],
    r`Geometric: (k−1) successes in a row, then the "event."`,
    r`Make, make, miss: \(0.7\cdot0.7\cdot0.3\).`,
    r`\(=0.147\).`);

  Q('binom', 4, r`A committee of 4 is chosen at random from 6 seniors and 4 juniors. What is the probability the committee has exactly 2 juniors?`,
    [r`\(\tfrac37\)`,
     [r`\(\approx0.346\)`, r`That's the binomial \(\binom42(0.4)^2(0.6)^2\). Choosing people without replacement from a small group changes the odds each pick, so use hypergeometric.`],
     [r`\(\tfrac25\)`, r`\(\frac4{10}\) is the fraction of juniors, not this probability.`],
     [r`\(\tfrac17\)`, r`Recount: \(\binom42\binom62=6\cdot15=90\) favorable committees out of \(\binom{10}4=210\).`]],
    r`Hypergeometric: \(\frac{\binom{4}{2}\binom{6}{2}}{\binom{10}{4}}\).`,
    r`Choose 2 of 4 juniors: 6 ways. Choose 2 of 6 seniors: 15 ways.`,
    r`Total committees: \(\binom{10}4=210\). \(P=\frac{90}{210}=\frac37\).`);

  Q('binom', 4, r`A help desk gets an average of 3 emails per hour (Poisson). What is the probability it gets no emails in a given hour?`,
    [r`\(e^{-3}\approx0.050\)`,
     [r`\(3e^{-3}\approx0.149\)`, r`That's P(exactly 1). For \(k=0\): \(\frac{e^{-3}3^0}{0!}=e^{-3}\).`],
     [r`\(0\)`, r`An average of 3 doesn't guarantee at least one. Quiet hours happen.`],
     [r`\(\tfrac13\)`, r`Use the Poisson formula, not a reciprocal.`]],
    r`Poisson: \(P(X=k)=\frac{e^{-\lambda}\lambda^k}{k!}\).`,
    r`\(\lambda=3,\ k=0\): \(e^{-3}\cdot\frac{3^0}{0!}=e^{-3}\approx0.0498\).`);

  Q('binom', 4, r`A fair coin is flipped 6 times. Given that there are at least 3 heads, what is the probability of exactly 3 heads?`,
    [r`\(\tfrac{10}{21}\)`,
     [r`\(\tfrac5{16}\)`, r`That's P(exactly 3) = 20/64 without the condition. Divide by P(at least 3).`],
     [r`\(\tfrac14\)`, r`There are 4 possible counts (3, 4, 5, 6), but they aren't equally likely.`],
     [r`\(\tfrac12\)`, r`\(P(\ge3)=\frac{42}{64}\), not \(\frac12\). Use the binomial counts.`]],
    r`\(P(3\mid\ge3)=\frac{P(3)}{P(\ge3)}\). Use \(\binom6k\).`,
    r`\(\binom63=20,\ \binom64=15,\ \binom65=6,\ \binom66=1\).`,
    r`\(P=\frac{20}{20+15+6+1}=\frac{20}{42}=\frac{10}{21}\).`);

  Q('binom', 5, r`A fair coin is flipped repeatedly. What is the probability that the 3rd head occurs on exactly the 5th flip?`,
    [r`\(\tfrac3{16}\)`,
     [r`\(\tfrac5{16}\)`, r`\(\binom53/32\) counts sequences with 3 heads in 5 flips, including ones where flip 5 is tails. The 5th flip must be the 3rd head.`],
     [r`\(\tfrac1{32}\)`, r`That's a single specific sequence. Multiply by the number of ways to place the first 2 heads.`],
     [r`\(\tfrac18\)`, r`\(\left(\frac12\right)^3\) is three heads in a row, ignoring the other flips.`]],
    r`Negative binomial: exactly 2 heads in the first 4 flips, then a head.`,
    r`P(2 heads in first 4) \(=\binom42/16=\frac6{16}\).`,
    r`Then flip 5 is heads: \(\frac6{16}\cdot\frac12=\frac3{16}\).`);

  /* ============================ GEOMETRIC PROBABILITY & TRICKS ============================ */
  Q('geo', 1, r`\(x\) and \(y\) are chosen uniformly at random from \([0,1]\). What is \(P(x+y\lt1)\)?`,
    [r`\(\tfrac12\)`,
     [r`\(\tfrac14\)`, r`The region below \(x+y=1\) in the unit square is a triangle with legs 1 and 1, so its area is \(\frac12\).`],
     [r`\(\tfrac{\pi}{4}\)`, r`\(\frac\pi4\) is for \(x^2+y^2\lt1\) (a quarter circle), not a line.`],
     [r`\(1\)`, r`Points near (1,1) have \(x+y\) close to 2.`]],
    r`Draw the unit square and shade where \(x+y\lt1\).`,
    r`The line \(x+y=1\) cuts the square along its diagonal.`,
    r`The region below is a right triangle with area \(\frac12\).`);

  Q('geo', 2, r`Three numbers \(x,y,z\) are chosen independently and uniformly from \([0,1]\). What is \(P(x\lt y\lt z)\)?`,
    [r`\(\tfrac16\)`,
     [r`\(\tfrac13\)`, r`There are \(3!=6\) possible orderings, not 3.`],
     [r`\(\tfrac18\)`, r`\(\frac12\cdot\frac12\cdot\frac12\) treats \(x\lt y\) and \(y\lt z\) as independent coin flips, but they're not.`],
     [r`\(\tfrac12\)`, r`That's \(P(x\lt y)\) alone.`]],
    r`Symmetry: every ordering is equally likely.`,
    r`Ties have probability 0, so there are \(3!=6\) equally likely orderings.`,
    r`\(P(x\lt y\lt z)=\frac16\).`);

  Q('geo', 3, r`\(x\) and \(y\) are uniform on \([0,1]\). What is \(P\!\left(|x-y|\lt\tfrac12\right)\)?`,
    [r`\(\tfrac34\)`,
     [r`\(\tfrac12\)`, r`Shade the band between \(y=x-\frac12\) and \(y=x+\frac12\). The two corner triangles outside it have total area \(2\cdot\frac18=\frac14\).`],
     [r`\(\tfrac14\)`, r`\(\frac14\) is the area OUTSIDE the band (the two corners).`],
     [r`\(\tfrac78\)`, r`You subtracted only one corner triangle. There are two, one on each side of the diagonal.`]],
    r`Find the area of the "far apart" corners and subtract from 1.`,
    r`\(|x-y|\ge\frac12\) gives two right triangles with legs \(\frac12\): area \(\frac18\) each.`,
    r`\(P=1-\frac14=\frac34\).`);

  Q('geo', 3, r`Two friends each arrive at a random time between 12:00 and 1:00. Each waits 15 minutes for the other, then leaves. What is the probability they meet?`,
    [r`\(\tfrac7{16}\)`,
     [r`\(\tfrac9{16}\)`, r`That's the probability they DON'T meet (the two corners, \(\left(\frac34\right)^2\)).`],
     [r`\(\tfrac14\)`, r`15 min is \(\frac14\) hour, but either person can arrive first. Use the area of the band \(|x-y|\le\frac14\).`],
     [r`\(\tfrac12\)`, r`Compute it: \(1-\left(\frac34\right)^2\).`]],
    r`They meet if \(|x-y|\le\frac14\) (in hours).`,
    r`The "miss" corners are two triangles with legs \(\frac34\): total area \(\left(\frac34\right)^2=\frac9{16}\).`,
    r`\(P(\text{meet})=1-\frac9{16}=\frac7{16}\).`);

  Q('geo', 4, r`A stick is broken at two points chosen uniformly at random. What is the probability the three pieces can form a triangle?`,
    [r`\(\tfrac14\)`,
     [r`\(\tfrac12\)`, r`The condition is strong: EVERY piece must be shorter than half the stick. Draw the region in the unit square.`],
     [r`\(\tfrac18\)`, r`\(\frac18\) is just the case where the first break point is to the left of the second. The other order gives another \(\frac18\).`],
     [r`\(\tfrac13\)`, r`Use the area method rather than guessing from "3 pieces."`]],
    r`Triangle inequality ⇔ all pieces \(\lt\frac12\). Model break points as \((X,Y)\) in the unit square.`,
    r`If \(X\lt Y\), pieces are \(X,\ Y-X,\ 1-Y\). Need \(X\lt\frac12,\ Y>\frac12,\ Y-X\lt\frac12\).`,
    r`That region is a triangle with area \(\frac18\). The case \(Y\lt X\) gives another \(\frac18\).`,
    r`Total \(\frac14\).`);

  Q('geo', 4, r`You have $2 and bet $1 at a time on fair coin flips, stopping when you reach $0 or $5. What is the probability you reach $5?`,
    [r`\(\tfrac25\)`,
     [r`\(\tfrac12\)`, r`You're closer to $0 than to $5, so it's less than \(\frac12\). In a fair game, P(reach N) = start ÷ N.`],
     [r`\(\tfrac35\)`, r`\(\frac35\) is the probability of going broke.`],
     [r`\(\tfrac14\)`, r`Use the fair gambler's-ruin result: \(\frac{i}{N}\).`]],
    r`In a fair game your expected fortune stays constant: \(2=5p+0(1-p)\).`,
    r`Fair game ⇒ expected final money = starting money.`,
    r`\(5p=2\Rightarrow p=\frac25\).`);

  Q('geo', 5, r`Three points are chosen uniformly at random on a circle. What is the probability that the triangle they form contains the center?`,
    [r`\(\tfrac14\)`,
     [r`\(\tfrac34\)`, r`\(\frac34\) is the probability all three points lie in some semicircle, which is exactly when the center is NOT inside.`],
     [r`\(\tfrac12\)`, r`Use the semicircle argument: for each point, P(the others lie in the semicircle clockwise from it) \(=\frac14\).`],
     [r`\(\tfrac13\)`, r`Count the semicircle cases carefully: 3 disjoint cases of probability \(\frac14\) each.`]],
    r`The center is inside ⇔ the points are NOT all in one semicircle.`,
    r`For each point \(P_i\), the other two lie in the semicircle starting at \(P_i\) going clockwise with probability \(\left(\frac12\right)^2=\frac14\).`,
    r`These 3 events are disjoint, so P(all in some semicircle) \(=\frac34\).`,
    r`P(contains center) \(=1-\frac34=\frac14\).`);

  /* ============================ DESCRIBING DATA ============================ */
  Q('desc', 1, r`Find the median of \(3,\ 8,\ 1,\ 9,\ 4,\ 7\).`,
    [r`\(5.5\)`,
     [r`\(5\)`, r`You averaged the middle two of the UNSORTED list (1 and 9). Sort first: 1, 3, 4, 7, 8, 9.`],
     [r`\(\approx5.33\)`, r`That's the mean (\(32/6\)), not the median.`],
     [r`\(4\)`, r`With 6 values there are two middle values (4 and 7). Average them.`]],
    r`Sort, then average the two middle values.`,
    r`Sorted: 1, 3, 4, 7, 8, 9.`,
    r`Median \(=\frac{4+7}{2}=5.5\).`);

  Q('desc', 1, r`Class A has 20 students averaging 80 on a test. Class B has 30 students averaging 70. What is the combined average?`,
    [r`\(74\)`,
     [r`\(75\)`, r`75 averages the two class means equally, but Class B has more students, so the combined mean leans toward 70.`],
     [r`\(76\)`, r`That leans the wrong way. Class B (the lower average) is bigger.`],
     [r`\(150\)`, r`You added the means. Combine the totals and divide by the total number of students.`]],
    r`Combined mean = total of all scores ÷ total students.`,
    r`Totals: \(20\cdot80=1600\) and \(30\cdot70=2100\).`,
    r`\(\frac{3700}{50}=74\).`);

  Q('desc', 2, r`A distribution of household incomes is strongly skewed to the right. How do the mean and median compare?`,
    [r`Mean > median`,
     [r`Mean \(\lt\) median`, r`That happens with LEFT skew. A long right tail of very high incomes pulls the mean up.`],
     [r`Mean = median`, r`Mean ≈ median for symmetric distributions, not skewed ones.`],
     [r`Can't tell`, r`Skew direction tells you: the mean is pulled toward the tail.`]],
    r`The mean is pulled toward the long tail; the median is resistant.`,
    r`A few huge incomes increase the mean a lot but barely move the median.`,
    r`So mean > median.`);

  Q('desc', 2, r`Find the <b>population</b> standard deviation of \(2,\ 4,\ 4,\ 4,\ 5,\ 5,\ 7,\ 9\).`,
    [r`\(2\)`,
     [r`\(4\)`, r`4 is the variance. Take the square root.`],
     [r`\(\approx2.14\)`, r`You divided by \(n-1=7\), which gives the SAMPLE SD. The population SD divides by \(n=8\).`],
     [r`\(5\)`, r`5 is the mean.`]],
    r`Mean, squared deviations, average them (÷n), square root.`,
    r`Mean \(=40/8=5\).`,
    r`Squared deviations: 9, 1, 1, 1, 0, 0, 4, 16, sum 32.`,
    r`\(\sigma^2=32/8=4\), so \(\sigma=2\).`);

  Q('desc', 3, r`A data set has \(Q_1=10\) and \(Q_3=18\). By the \(1.5\times\text{IQR}\) rule, which values are outliers?`,
    [r`Below \(-2\) or above \(30\)`,
     [r`Below \(-14\) or above \(42\)`, r`You used \(3\times\text{IQR}\) (\(=24\)). The standard rule is \(1.5\times\text{IQR}=12\).`],
     [r`Below \(10\) or above \(18\)`, r`Those are just the quartiles. Half the data lies outside them; they aren't all outliers.`],
     [r`Below \(-8\) or above \(36\)`, r`You may have added 1.5 × 18. Use the IQR: \(18-10=8\).`]],
    r`Fences: \(Q_1-1.5\,\text{IQR}\) and \(Q_3+1.5\,\text{IQR}\).`,
    r`\(\text{IQR}=8\), \(1.5\cdot8=12\).`,
    r`Fences: \(10-12=-2\) and \(18+12=30\).`);

  Q('desc', 3, r`A data set has mean 10, SD 3, and IQR 4. Every value is doubled and then 5 is added. What are the new mean, SD, and IQR?`,
    [r`Mean 25, SD 6, IQR 8`,
     [r`Mean 25, SD 11, IQR 13`, r`Adding 5 shifts every value equally, so it does NOT change spread. SD and IQR only get multiplied by 2.`],
     [r`Mean 20, SD 6, IQR 8`, r`Don't forget to add 5 to the mean.`],
     [r`Mean 25, SD 36, IQR 8`, r`Multiplying by 2 multiplies the SD by 2 (the VARIANCE by 4).`]],
    r`Center: \(a\cdot\text{old}+b\). Spread: \(|a|\cdot\text{old}\).`,
    r`Mean: \(2(10)+5=25\).`,
    r`SD: \(2(3)=6\). IQR: \(2(4)=8\).`);

  Q('desc', 4, r`Five values have mean 4 and population variance 2. What is the sum of their squares, \(\sum x_i^2\)?`,
    [r`\(90\)`,
     [r`\(80\)`, r`\(80=5\cdot16\) is \(n\mu^2\). You also need the variance part: \(\sum x^2=n(\sigma^2+\mu^2)\).`],
     [r`\(18\)`, r`18 is \(\sigma^2+\mu^2\), the mean of the squares. Multiply by \(n=5\).`],
     [r`\(10\)`, r`That's \(n\sigma^2\), the sum of squared DEVIATIONS.`]],
    r`\(\sigma^2=\frac{\sum x^2}{n}-\mu^2\).`,
    r`\(2=\frac{\sum x^2}{5}-16\).`,
    r`\(\sum x^2=5(18)=90\).`);

  Q('desc', 4, r`Five positive integers have mean 6, median 7, and a unique mode of 8. What is the largest possible range?`,
    [r`\(7\)`,
     [r`\(8\)`, r`The largest value is 8 (more would break the sum), but the smallest must be at least 1, so range ≤ 7.`],
     [r`\(6\)`, r`Try 1, 6, 7, 8, 8: sum 30, median 7, unique mode 8. Range = 7.`],
     [r`\(5\)`, r`You can make the smallest value 1. Check: 1, 6, 7, 8, 8.`]],
    r`Sum is 30. The sorted list looks like \(a,b,7,d,e\). Where must the 8s go?`,
    r`The unique mode 8 must appear at least twice, above the median: \(d=e=8\).`,
    r`Then \(a+b=30-7-16=7\), with \(a\ne b\) so 8 stays the unique mode.`,
    r`Smallest \(a=1\) (with \(b=6\)). Range \(=8-1=7\).`);

  Q('desc', 5, r`What is the <b>population</b> variance of the numbers \(1,2,3,\dots,9\)?`,
    [r`\(\tfrac{20}{3}\)`,
     [r`\(7.5\)`, r`7.5 is the SAMPLE variance (dividing by \(n-1=8\)).`],
     [r`\(\sqrt{20/3}\)`, r`That's the standard deviation. Variance is its square.`],
     [r`\(25\)`, r`25 is the mean squared. Use \(\frac{\sum x^2}{n}-\mu^2\).`]],
    r`Use \(\sigma^2=\frac{\sum x^2}{n}-\mu^2\), or the formula \(\frac{n^2-1}{12}\).`,
    r`Mean \(=5\). \(\sum x^2=\frac{9\cdot10\cdot19}{6}=285\).`,
    r`\(\sigma^2=\frac{285}{9}-25=\frac{285-225}{9}=\frac{60}{9}=\frac{20}3\).`,
    r`Matches \(\frac{n^2-1}{12}=\frac{80}{12}=\frac{20}{3}\).`);

  /* ============================ NORMAL ============================ */
  Q('normal', 1, r`In a normal distribution, about what percent of values lie within 2 standard deviations of the mean?`,
    [r`About 95%`,
     [r`About 68%`, r`68% is within 1 SD.`],
     [r`About 99.7%`, r`99.7% is within 3 SD.`],
     [r`About 47.5%`, r`47.5% is from the mean to +2 SD (one side only).`]],
    r`68–95–99.7 rule.`,
    r`1 SD: 68%. 2 SD: 95%. 3 SD: 99.7%.`);

  Q('normal', 2, r`Test scores are normal with mean 70 and SD 10. About what percent of students score <b>above 90</b>?`,
    [r`About 2.5%`,
     [r`About 5%`, r`5% is outside ±2 SD on BOTH sides. "Above 90" is just the upper tail: half of that.`],
     [r`About 47.5%`, r`47.5% is between 70 and 90.`],
     [r`About 16%`, r`16% is above \(z=1\) (score 80). 90 is \(z=2\).`]],
    r`Find the z-score and use symmetry.`,
    r`\(z=\frac{90-70}{10}=2\).`,
    r`95% lie within ±2, so 5% outside, split evenly: 2.5% above.`);

  Q('normal', 2, r`Heights are normal with mean 64 in and SD 3 in. About what height is the 84th percentile?`,
    [r`67 in`,
     [r`61 in`, r`61 is 1 SD BELOW the mean, the 16th percentile.`],
     [r`70 in`, r`70 is 2 SD above, about the 97.5th percentile.`],
     [r`66.5 in`, r`Use the 68–95 rule: 50% + 34% = 84% at exactly \(z=1\).`]],
    r`50% are below the mean; 34% more are between the mean and +1 SD.`,
    r`84% = 50% + 34% ⇒ \(z=1\).`,
    r`Height \(=64+1(3)=67\) in.`);

  Q('normal', 3, r`Amy scores 85 on a test with mean 70, SD 10. Ben scores 32 on a test with mean 25, SD 4. Who did relatively better?`,
    [r`Ben (z = 1.75)`,
     [r`Amy (z = 1.5)`, r`Amy's z is 1.5, but Ben's is \(\frac{32-25}{4}=1.75\), higher.`],
     [r`Amy, because 85 > 32`, r`Raw scores on different tests can't be compared directly. Use z-scores.`],
     [r`They did equally well`, r`Compute both z-scores: 1.5 vs 1.75.`]],
    r`Compare z-scores.`,
    r`Amy: \(z=\frac{85-70}{10}=1.5\). Ben: \(z=\frac{32-25}{4}=1.75\).`,
    r`Ben is further above his mean (in SD units).`);

  Q('normal', 3, r`Scores are normal with mean 70 and SD 10. About what percent lie between 60 and 90?`,
    [r`About 81.5%`,
     [r`About 68%`, r`68% is between 60 and 80 (±1 SD). The interval goes up to +2 SD.`],
     [r`About 95%`, r`95% is ±2 SD (50 to 90). The lower end here is only −1 SD.`],
     [r`About 47.5%`, r`That's only the part from 70 to 90.`]],
    r`\(z\) from −1 to 2. Add the pieces.`,
    r`−1 to 0: 34%. 0 to 2: 47.5%.`,
    r`Total: 81.5%.`);

  Q('normal', 4, r`\(X\) is normal with mean 50, SD 3. \(Y\) is independent and normal with mean 40, SD 4. About what is \(P(X+Y>100)\)?`,
    [r`About 2.5%`,
     [r`About 8%`, r`You added the SDs (\(3+4=7\)). For independent variables, VARIANCES add: \(\sqrt{9+16}=5\).`],
     [r`About 16%`, r`That would be \(z=1\). With SD 5, \(z=\frac{100-90}{5}=2\).`],
     [r`About 50%`, r`The mean of \(X+Y\) is 90, so 100 is well above center.`]],
    r`\(X+Y\) is normal: mean \(\mu_X+\mu_Y\), variance \(\sigma_X^2+\sigma_Y^2\).`,
    r`Mean 90, variance \(9+16=25\), SD 5.`,
    r`\(z=\frac{100-90}{5}=2\Rightarrow\) about 2.5%.`);

  Q('normal', 4, r`A fair coin is flipped 100 times. Using a normal approximation, about what is \(P(\text{at least 60 heads})\)?`,
    [r`About 2–3%`,
     [r`About 16%`, r`The SD of the number of heads is \(\sqrt{100\cdot0.5\cdot0.5}=5\), so 60 is 2 SDs above 50, not 1.`],
     [r`About 40%`, r`60% heads sounds close to 50%, but with 100 flips the SD is only 5 heads.`],
     [r`About 0.1%`, r`That'd be about 3 SDs out. 60 is about 2 SDs above 50.`]],
    r`Binomial ≈ normal with mean \(np\), SD \(\sqrt{np(1-p)}\).`,
    r`Mean 50, SD 5.`,
    r`With continuity correction: \(z=\frac{59.5-50}{5}=1.9\Rightarrow\approx2.9\%\). Without: \(z=2\Rightarrow\approx2.3\%\).`);

  Q('normal', 5, r`Men's heights are normal with mean 70 in, SD 3 in. Women's heights are normal with mean 65 in, SD 2.5 in. For a randomly chosen man and woman, about what is P(the woman is taller)?`,
    [r`About 10%`,
     [r`About 0%`, r`You probably used SD \(=3-2.5=0.5\). Variances ADD even for a difference: \(\sqrt{9+6.25}\approx3.9\).`],
     [r`About 18%`, r`You used SD \(=3+2.5=5.5\). Add variances, not SDs: \(\sqrt{15.25}\approx3.9\).`],
     [r`About 50%`, r`The man's mean is 5 inches higher, so the woman being taller is less likely than a coin flip.`]],
    r`Let \(D=M-W\). Find its mean and SD, then \(P(D\lt0)\).`,
    r`Mean of \(D\): \(70-65=5\). Variance: \(9+6.25=15.25\), SD \(\approx3.905\).`,
    r`\(z=\frac{0-5}{3.905}\approx-1.28\).`,
    r`\(P(Z\lt-1.28)\approx0.10\).`);

  /* ============================ REGRESSION ============================ */
  Q('reg', 1, r`The correlation between two variables is \(r=0.8\). What percent of the variation in \(y\) is explained by the linear regression on \(x\)?`,
    [r`64%`,
     [r`80%`, r`The percent explained is \(r^2\), not \(r\).`],
     [r`89%`, r`That's \(\sqrt{0.8}\). Square \(r\) instead.`],
     [r`36%`, r`36% is the UNexplained part, \(1-r^2\).`]],
    r`Coefficient of determination: \(r^2\).`,
    r`\(r^2=0.8^2=0.64\), so 64%.`);

  Q('reg', 2, r`\(\bar x=10,\ \bar y=20,\ s_x=2,\ s_y=5,\ r=0.6\). Find the least-squares regression line.`,
    [r`\(\hat y=5+1.5x\)`,
     [r`\(\hat y=17.6+0.24x\)`, r`You flipped the ratio: slope is \(r\frac{s_y}{s_x}=0.6\cdot\frac52=1.5\), not \(r\frac{s_x}{s_y}\).`],
     [r`\(\hat y=20+1.5x\)`, r`The intercept isn't \(\bar y\). The line passes through \((\bar x,\bar y)\): \(20=a+1.5(10)\).`],
     [r`\(\hat y=-5+2.5x\)`, r`You forgot \(r\) in the slope: \(b=r\frac{s_y}{s_x}\).`]],
    r`\(b=r\frac{s_y}{s_x}\); the line passes through \((\bar x,\bar y)\).`,
    r`\(b=0.6\cdot\frac52=1.5\).`,
    r`\(20=a+1.5(10)\Rightarrow a=5\).`);

  Q('reg', 2, r`The regression line is \(\hat y=5+1.5x\). One data point is \((8,\ 15)\). What is its residual?`,
    [r`\(-2\)`,
     [r`\(2\)`, r`Residual = observed − predicted = \(15-17\). You computed predicted − observed.`],
     [r`\(17\)`, r`17 is the predicted value \(\hat y\).`],
     [r`\(15\)`, r`15 is the observed value.`]],
    r`Residual \(=y-\hat y\).`,
    r`\(\hat y=5+1.5(8)=17\).`,
    r`Residual \(=15-17=-2\) (the point is below the line).`);

  Q('reg', 3, r`A regression of test score on hours studied gives \(\hat y=12+3.5x\). Which is the correct interpretation of the slope?`,
    [r`Each additional hour studied is associated with a 3.5-point increase in predicted score`,
     [r`Each additional hour studied causes a 3.5-point increase in score`, r`Regression on observational data shows association, not causation. Also it's the PREDICTED score.`],
     [r`A student who studies 0 hours is predicted to score 3.5`, r`That would be the intercept, which is 12.`],
     [r`3.5% of the variation in scores is explained by hours`, r`That would be \(r^2\), which isn't given.`]],
    r`Slope = change in predicted \(y\) per one-unit increase in \(x\).`,
    r`For each extra hour, the predicted score rises by 3.5 points.`,
    r`Use "predicted" and "associated with," never "causes."`);

  Q('reg', 3, r`Which change would most likely change the correlation \(r\) of a scatterplot?`,
    [r`Adding one point far from the overall pattern`,
     [r`Converting \(x\) from inches to centimeters`, r`\(r\) has no units, so changing units doesn't affect it.`],
     [r`Swapping the roles of \(x\) and \(y\)`, r`\(r\) is symmetric: \(r_{xy}=r_{yx}\).`],
     [r`Adding 10 to every \(y\)-value`, r`Shifting all values doesn't change how tightly they follow a line.`]],
    r`Correlation isn't resistant.`,
    r`\(r\) is unaffected by linear changes of units or swapping axes.`,
    r`But a single outlier can change it a lot.`);

  Q('reg', 4, r`For a regression with \(r=-0.5\), a student's \(x\)-value is 2 SDs above \(\bar x\). Their predicted \(y\) is…`,
    [r`1 SD below \(\bar y\)`,
     [r`2 SDs below \(\bar y\)`, r`Predictions regress toward the mean: \(z_{\hat y}=r\cdot z_x=-0.5\cdot2=-1\).`],
     [r`1 SD above \(\bar y\)`, r`\(r\) is negative, so above-average \(x\) predicts below-average \(y\).`],
     [r`0.5 SD below \(\bar y\)`, r`Multiply \(r\) by the \(z\)-score of \(x\), which is 2.`]],
    r`In standard units, \(z_{\hat y}=r\,z_x\).`,
    r`\(z_{\hat y}=(-0.5)(2)=-1\).`,
    r`Predicted \(y\) is 1 SD below its mean.`);

  Q('reg', 4, r`What does the least-squares regression line minimize?`,
    [r`The sum of the squared vertical residuals`,
     [r`The sum of the residuals`, r`The residuals always sum to 0 for the LSRL, and many lines have that property. Squaring makes the minimum unique.`],
     [r`The sum of squared perpendicular distances to the line`, r`Least squares uses vertical distances (errors in predicting \(y\)), not perpendicular ones.`],
     [r`The correlation \(r\)`, r`\(r\) describes the data; the line doesn't change it.`]],
    r`"Least squares" — of what?`,
    r`It minimizes \(\sum(y_i-\hat y_i)^2\).`);

  Q('reg', 5, r`The regression slope of \(y\) on \(x\) is 2, and the regression slope of \(x\) on \(y\) is 0.32. What is \(r\)?`,
    [r`\(0.8\)`,
     [r`\(0.64\)`, r`0.64 is \(r^2\) (the product of the two slopes). Take the square root.`],
     [r`\(-0.8\)`, r`Both slopes are positive, so \(r\) is positive.`],
     [r`\(0.16\)`, r`Multiply the slopes: \(2\times0.32=0.64=r^2\).`]],
    r`\(b_{y|x}=r\frac{s_y}{s_x}\) and \(b_{x|y}=r\frac{s_x}{s_y}\). Multiply them.`,
    r`\(b_{y|x}\cdot b_{x|y}=r^2\).`,
    r`\(r^2=2\cdot0.32=0.64\Rightarrow r=0.8\) (positive, like the slopes).`);

  /* ============================ SAMPLING DISTRIBUTIONS ============================ */
  Q('samp', 1, r`A population has SD \(\sigma=12\). What is the standard deviation of \(\bar x\) for samples of size 36?`,
    [r`\(2\)`,
     [r`\(12\)`, r`12 is the SD of individual values. Averages vary less: divide by \(\sqrt n\).`],
     [r`\(\tfrac13\)`, r`You divided by \(n=36\). Divide by \(\sqrt{36}=6\).`],
     [r`\(4\)`, r`\(\sqrt{36}=6\), so \(\frac{12}6=2\).`]],
    r`Standard error \(=\frac{\sigma}{\sqrt n}\).`,
    r`\(\frac{12}{\sqrt{36}}=\frac{12}6=2\).`);

  Q('samp', 2, r`As the sample size increases, what happens to the sampling distribution of \(\bar x\)?`,
    [r`Its spread decreases, and its center stays at \(\mu\)`,
     [r`The population becomes more normal`, r`The population doesn't change. The CLT is about the distribution of \(\bar x\).`],
     [r`Its spread increases`, r`Averages of more values are MORE stable: SD \(=\sigma/\sqrt n\) shrinks.`],
     [r`Its center moves toward the sample mean`, r`\(\bar x\) is unbiased: its sampling distribution is always centered at \(\mu\).`]],
    r`Think about \(\sigma/\sqrt n\).`,
    r`Center: always \(\mu\) (unbiased).`,
    r`Spread: \(\sigma/\sqrt n\), which shrinks as \(n\) grows. Shape: closer to normal (CLT).`);

  Q('samp', 2, r`A population is strongly right-skewed. You take random samples of size \(n=50\). What is the shape of the sampling distribution of \(\bar x\)?`,
    [r`Approximately normal`,
     [r`Right-skewed, like the population`, r`For large \(n\) (≥ 30), the Central Limit Theorem makes \(\bar x\) approximately normal regardless of the population's shape.`],
     [r`Exactly normal`, r`Only approximately, since the population isn't normal.`],
     [r`Uniform`, r`No reason for uniform. The CLT says approximately normal.`]],
    r`Central Limit Theorem.`,
    r`\(n=50\) is large, so the CLT applies.`,
    r`\(\bar x\) is approximately normal, even though individual values are skewed.`);

  Q('samp', 3, r`IQ scores have mean 100 and SD 15. For a random sample of 25 people, about what is \(P(\bar x>106)\)?`,
    [r`About 2.5%`,
     [r`About 34%`, r`You used \(\sigma=15\) for one person (\(z=0.4\)). For a mean of 25 people, the SD is \(15/5=3\).`],
     [r`About 16%`, r`That's \(z=1\). With SE = 3, \(z=\frac{6}{3}=2\).`],
     [r`About 47.5%`, r`That's the area from 100 to 106, not above 106.`]],
    r`Standard error \(=\sigma/\sqrt n\).`,
    r`SE \(=15/\sqrt{25}=3\).`,
    r`\(z=\frac{106-100}3=2\Rightarrow\) about 2.5%.`);

  Q('samp', 3, r`In a population, 40% support a policy. For random samples of 150, what is the standard deviation of \(\hat p\)?`,
    [r`\(0.04\)`,
     [r`\(0.0016\)`, r`That's the variance \(\frac{p(1-p)}{n}\). Take the square root.`],
     [r`\(0.49\)`, r`\(\sqrt{0.24}\approx0.49\) is for a single person. Divide by \(n\) inside the root.`],
     [r`\(0.24\)`, r`\(p(1-p)=0.24\). Divide by \(n\) and take the square root.`]],
    r`\(\sigma_{\hat p}=\sqrt{\frac{p(1-p)}n}\).`,
    r`\(\sqrt{\frac{0.4\cdot0.6}{150}}=\sqrt{0.0016}=0.04\).`);

  Q('samp', 4, r`To cut the standard error of \(\bar x\) in half, the sample size must be multiplied by…`,
    [r`4`,
     [r`2`, r`SE \(=\sigma/\sqrt n\). Doubling \(n\) only divides SE by \(\sqrt2\approx1.41\).`],
     [r`\(\sqrt2\)`, r`You need \(\sqrt n\) to double, so \(n\) must quadruple.`],
     [r`\(\tfrac12\)`, r`A smaller sample makes the SE bigger.`]],
    r`SE is proportional to \(1/\sqrt n\).`,
    r`Halving \(\frac{\sigma}{\sqrt n}\) requires doubling \(\sqrt n\).`,
    r`That means multiplying \(n\) by 4.`);

  Q('samp', 4, r`Why does the sample variance divide by \(n-1\) instead of \(n\)?`,
    [r`So that \(s^2\) is an unbiased estimator of \(\sigma^2\)`,
     [r`To make the variance smaller`, r`Dividing by \(n-1\) makes it slightly LARGER, correcting a tendency to underestimate.`],
     [r`Because one data value is always an outlier`, r`It's about bias from using \(\bar x\) in place of \(\mu\), not outliers.`],
     [r`So that the sample SD equals the population SD`, r`It makes the variance unbiased on average; any single sample's \(s\) still varies.`]],
    r`Deviations from \(\bar x\) are a bit smaller than deviations from \(\mu\).`,
    r`Using \(\bar x\) makes \(\sum(x-\bar x)^2\) systematically too small.`,
    r`Dividing by \(n-1\) corrects this, so \(E(s^2)=\sigma^2\).`);

  Q('samp', 5, r`A fair die is rolled 100 times. Using the CLT, about what is P(the sum exceeds 375)? (One roll has mean 3.5 and variance \(35/12\).)`,
    [r`About 7%`,
     [r`About 0%`, r`You used the SD of ONE roll (≈1.71). The sum of 100 rolls has SD \(\sqrt{100}\cdot1.71\approx17.1\).`],
     [r`About 16%`, r`That's \(z=1\). Here \(z=\frac{25}{17.1}\approx1.46\).`],
     [r`About 45%`, r`375 is 25 above the mean of 350, about 1.5 SDs, so less than 45% are above it.`]],
    r`Sum of \(n\) i.i.d.: mean \(n\mu\), SD \(\sigma\sqrt n\).`,
    r`Mean \(=350\). SD \(=\sqrt{100\cdot35/12}=\sqrt{291.7}\approx17.1\).`,
    r`\(z=\frac{375-350}{17.1}\approx1.46\Rightarrow P\approx7\%\).`);

  /* ============================ INFERENCE ============================ */
  Q('inf', 1, r`A 95% confidence interval for a mean is (42, 50). Which is the correct interpretation?`,
    [r`If we repeated this sampling many times, about 95% of intervals made this way would contain the true mean`,
     [r`There is a 95% probability the true mean is between 42 and 50`, r`The true mean is fixed; this specific interval either contains it or not. The 95% describes the METHOD's success rate.`],
     [r`95% of the data values are between 42 and 50`, r`A CI estimates the mean, not the spread of individual data.`],
     [r`95% of sample means will fall between 42 and 50`, r`Other samples give different intervals; this interval isn't a range for future sample means.`]],
    r`"Confidence" is about the procedure, in repeated sampling.`,
    r`About 95% of intervals built this way capture the true mean.`,
    r`We say "we're 95% confident the true mean is between 42 and 50."`);

  Q('inf', 2, r`A test gives p-value = 0.03. What does this mean?`,
    [r`If \(H_0\) were true, there'd be a 3% chance of results at least this extreme`,
     [r`There is a 3% chance \(H_0\) is true`, r`The p-value is computed ASSUMING \(H_0\) is true. It isn't the probability that \(H_0\) is true.`],
     [r`There is a 97% chance \(H_a\) is true`, r`P-values don't give probabilities of hypotheses.`],
     [r`The result has a 3% chance of being a mistake`, r`The Type I error rate is \(\alpha\), chosen in advance. The p-value is a different idea.`]],
    r`The p-value is a conditional probability: given \(H_0\).`,
    r`p-value = P(data this extreme or more | \(H_0\) true).`,
    r`Small p-value ⇒ data would be surprising if \(H_0\) were true ⇒ evidence against \(H_0\).`);

  Q('inf', 2, r`Changing from a 95% confidence interval to a 99% confidence interval (same data) makes the interval…`,
    [r`Wider`,
     [r`Narrower`, r`More confidence requires a bigger net: \(z^*\) grows from 1.96 to 2.576.`],
     [r`The same width`, r`The critical value changes, so the margin of error changes.`],
     [r`Shifted to the right`, r`The center (the estimate) stays the same. Only the width changes.`]],
    r`Compare \(z^*\) values.`,
    r`\(z^*=1.96\) for 95%; \(z^*=2.576\) for 99%.`,
    r`A larger \(z^*\) gives a larger margin of error, so the interval is wider.`);

  Q('inf', 3, r`In a random sample of 100, 60% say yes. Which is the 95% confidence interval for the true proportion?`,
    [r`\(0.60\pm0.096\)`,
     [r`\(0.60\pm0.049\)`, r`0.049 is the standard error. Multiply by \(z^*=1.96\).`],
     [r`\(0.60\pm0.0047\)`, r`You forgot the square root: SE \(=\sqrt{0.24/100}\), not \(0.24/100\).`],
     [r`\(0.60\pm0.196\)`, r`You divided by \(\sqrt n=10\) outside the root and lost a factor. SE \(=\sqrt{\frac{0.6\cdot0.4}{100}}\approx0.049\).`]],
    r`\(\hat p\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}}\).`,
    r`SE \(=\sqrt{\frac{0.6\cdot0.4}{100}}=\sqrt{0.0024}\approx0.049\).`,
    r`Margin \(=1.96\times0.049\approx0.096\). Interval ≈ (0.504, 0.696).`);

  Q('inf', 3, r`What is a Type I error?`,
    [r`Rejecting \(H_0\) when \(H_0\) is actually true`,
     [r`Failing to reject \(H_0\) when \(H_0\) is false`, r`That's a Type II error.`],
     [r`Rejecting \(H_0\) when \(H_0\) is false`, r`That's a correct decision (its probability is the power).`],
     [r`Computing the p-value incorrectly`, r`Type I/II errors are about wrong conclusions from correctly done tests.`]],
    r`Type I = "false alarm."`,
    r`Type I: reject a true \(H_0\). Probability \(=\alpha\).`,
    r`Type II: fail to reject a false \(H_0\). Probability \(=\beta\).`);

  Q('inf', 4, r`Which change increases the <b>power</b> of a significance test?`,
    [r`Increasing the sample size`,
     [r`Decreasing \(\alpha\) from 0.05 to 0.01`, r`A smaller \(\alpha\) makes it harder to reject \(H_0\), which LOWERS power.`],
     [r`Having a population with more variability`, r`More variability makes real effects harder to detect, which lowers power.`],
     [r`Testing for a smaller true effect`, r`Smaller effects are harder to detect, so power goes down.`]],
    r`Power = P(reject \(H_0\) | \(H_0\) false). What makes a real effect easier to detect?`,
    r`Larger \(n\) shrinks the standard error, making real differences stand out.`,
    r`Power also rises with larger \(\alpha\) and larger true effects.`);

  Q('inf', 4, r`What sample size is needed to estimate a proportion within a margin of error of 0.03 at 95% confidence (with no prior estimate of \(p\))?`,
    [r`\(1068\)`,
     [r`\(1067\)`, r`\(n=1067.1\). Always round UP for sample size, or the margin will be slightly too big.`],
     [r`\(33\)`, r`That's roughly \(1/0.03\). Use \(n=\left(\frac{z^*}{m}\right)^2p^*(1-p^*)\).`],
     [r`\(4269\)`, r`You forgot to multiply by \(p^*(1-p^*)=0.25\).`]],
    r`\(n=\left(\frac{z^*}{m}\right)^2p^*(1-p^*)\) with \(p^*=0.5\).`,
    r`\(\left(\frac{1.96}{0.03}\right)^2(0.25)=(65.33)^2(0.25)\approx1067.1\).`,
    r`Round up: 1068.`);

  Q('inf', 5, r`A claim says \(\mu=50\). With \(\sigma=8\) known, a sample of \(n=64\) gives \(\bar x=52\). Two-sided test at \(\alpha=0.05\)?`,
    [r`\(z=2\), p ≈ 0.046, reject \(H_0\)`,
     [r`\(z=0.25\), p ≈ 0.80, fail to reject`, r`You divided by \(\sigma=8\). Use the standard error \(8/\sqrt{64}=1\).`],
     [r`\(z=2\), p ≈ 0.023, reject \(H_0\)`, r`0.023 is the one-tail area. For a two-sided test, double it: p ≈ 0.046.`],
     [r`\(z=2\), p ≈ 0.046, fail to reject \(H_0\)`, r`0.046 \(\lt\) 0.05, so you DO reject.`]],
    r`\(z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}\); two-sided p-value doubles the tail.`,
    r`SE \(=8/8=1\). \(z=\frac{52-50}{1}=2\).`,
    r`Two-sided p-value \(\approx2(0.0228)=0.046\lt0.05\) ⇒ reject \(H_0\).`);

  Q('inf', 5, r`A die is rolled 60 times with counts 5, 8, 9, 8, 10, 20 for faces 1–6. For a goodness-of-fit test of fairness, what are \(\chi^2\) and the degrees of freedom?`,
    [r`\(\chi^2=13.4\), df = 5`,
     [r`\(\chi^2=13.4\), df = 6`, r`df = (number of categories) − 1 = 5.`],
     [r`\(\chi^2=134\), df = 5`, r`You forgot to divide each \((O-E)^2\) by \(E=10\).`],
     [r`\(\chi^2=0\), df = 5`, r`You may have summed \(O-E\) (which is always 0). Square the differences first.`]],
    r`\(\chi^2=\sum\frac{(O-E)^2}{E}\) with \(E=10\) for each face.`,
    r`\((O-E)^2\): 25, 4, 1, 4, 0, 100, sum 134.`,
    r`\(\chi^2=134/10=13.4\), df \(=6-1=5\). (Critical value at \(\alpha=0.05\) is 11.07, so this is significant.)`);

  /* ============================ SAMPLING & EXPERIMENTS ============================ */
  Q('design', 1, r`Which type of study can establish that one variable <b>causes</b> changes in another?`,
    [r`A randomized controlled experiment`,
     [r`A large observational study`, r`Even huge observational studies can't rule out confounding variables. Randomization is what allows causal conclusions.`],
     [r`A survey with a high response rate`, r`Surveys describe; they don't assign treatments.`],
     [r`Any study with a strong correlation`, r`Correlation doesn't imply causation.`]],
    r`Who decides which treatment each subject gets?`,
    r`Only random assignment balances out lurking variables between groups.`,
    r`So only a randomized experiment supports cause-and-effect.`);

  Q('design', 2, r`A principal splits students by grade (9–12) and randomly selects 25 students from <b>each</b> grade. What sampling method is this?`,
    [r`Stratified random sample`,
     [r`Cluster sample`, r`A cluster sample would randomly pick some WHOLE groups (e.g., entire homerooms). Here every grade is sampled.`],
     [r`Simple random sample`, r`In an SRS every group of 100 is equally likely. Here a sample of, say, all 9th graders is impossible.`],
     [r`Systematic sample`, r`Systematic means every k-th person from a list.`]],
    r`Sampling from EVERY group = ?`,
    r`Groups (strata) are formed first, then an SRS is taken within each.`,
    r`That's stratified random sampling.`);

  Q('design', 2, r`A news website posts an online poll: "Should the school day be shorter?" Which bias is the biggest concern?`,
    [r`Voluntary response bias`,
     [r`Nonresponse bias`, r`Nonresponse is when people who were SELECTED don't respond. Here nobody was selected: people chose themselves.`],
     [r`Response bias from a leading question`, r`The wording is fairly neutral. The bigger problem is who chooses to answer.`],
     [r`Undercoverage only`, r`Undercoverage exists, but self-selection is the main issue.`]],
    r`Who chooses to be in the sample?`,
    r`Participants select themselves, usually those with strong opinions.`,
    r`That's voluntary response bias.`);

  Q('design', 3, r`A study finds that students who drink more coffee have higher GPAs. What's the best explanation for why this doesn't prove coffee raises GPA?`,
    [r`A confounding variable (like studying late) may be related to both`,
     [r`The sample size might be too small`, r`Even with a huge sample, an observational study can't rule out confounding.`],
     [r`Coffee has no effect on the brain`, r`That's not a statistical argument, and it might be false.`],
     [r`The correlation must be negative`, r`The correlation described is positive.`]],
    r`Observational study ⇒ lurking variables.`,
    r`Students who study more may both drink more coffee and earn higher grades.`,
    r`Without random assignment, we can't separate the effects.`);

  Q('design', 3, r`In an experiment comparing two diets, subjects are first divided into men and women, and then randomly assigned to diets within each group. What is the purpose of grouping by sex?`,
    [r`To reduce variability from a known factor (blocking)`,
     [r`To make the sample representative of the population`, r`That's the goal of random sampling. Blocking is about reducing variability in comparisons.`],
     [r`To eliminate the need for randomization`, r`Randomization still happens within each block.`],
     [r`To create a placebo group`, r`Placebos are about control, not grouping by a characteristic.`]],
    r`Block design.`,
    r`Men and women may respond differently to diets.`,
    r`Comparing treatments within each sex removes that variability (blocking).`);

  Q('design', 4, r`In a "double-blind" experiment…`,
    [r`Neither the subjects nor the people evaluating the results know who received which treatment`,
     [r`Subjects are randomly assigned twice`, r`"Double" refers to two groups of people being unaware, not to repeated randomization.`],
     [r`Two placebos are used`, r`One placebo is enough. Blinding is about who knows the assignments.`],
     [r`The subjects don't know which treatment they got, but the evaluators do`, r`That's single-blind.`]],
    r`Who is "blind"?`,
    r`Both the subjects AND those measuring the response are unaware of assignments.`,
    r`This prevents both the placebo effect and evaluator bias.`);

  Q('design', 5, r`Each of 20 students takes a test before and after a tutoring program. Which analysis is most appropriate for whether scores improved?`,
    [r`A one-sample t-test on the 20 differences (after − before)`,
     [r`A two-sample t-test comparing the before and after groups`, r`The two sets of scores come from the SAME students, so they aren't independent. Analyze the paired differences.`],
     [r`A chi-square goodness-of-fit test`, r`Chi-square tests are for categorical counts, not paired numerical data.`],
     [r`A regression of after-scores on before-scores`, r`Regression describes the relationship; it doesn't directly test the mean improvement.`]],
    r`Matched pairs ⇒ work with differences.`,
    r`Compute each student's difference (after − before).`,
    r`Test whether the mean difference is greater than 0 with a one-sample t procedure.`);
})();
