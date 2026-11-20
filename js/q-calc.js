/*
  CALCULUS question bank (AP Calc BC + Analysis 1B combined, skewed toward challenge).
  Q(topic, difficulty 1-5, question, choices, hint, ...solutionSteps)
  choices = [ correctAnswer, [wrong, whyItsWrong], ... ]. Inside math, write \lt instead of <.
*/
(function () {
  const r = String.raw;
  const QB = (window.QB = window.QB || []);
  const Q = (topic, diff, q, choices, hint, ...sol) => QB.push({ topic, diff, q, choices, hint, sol });

  /* ============================ LIMITS ============================ */
  Q('lim', 1, r`Evaluate \(\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}\).`,
    [r`\(6\)`,
     [r`Undefined`, r`Plugging in gives \(\frac00\), which is indeterminate: it means "simplify," not "no answer." Factor and cancel.`],
     [r`\(0\)`, r`The numerator is 0 at \(x=3\), but so is the denominator. Factor: \(\frac{(x-3)(x+3)}{x-3}=x+3\).`],
     [r`\(3\)`, r`After canceling you get \(x+3\), which approaches \(3+3\).`]],
    r`Factor the numerator.`,
    r`\(\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3\) for \(x\ne3\).`,
    r`Limit \(=3+3=6\).`);

  Q('lim', 2, r`Evaluate \(\displaystyle\lim_{x\to0}\frac{\sin5x}{x}\).`,
    [r`\(5\)`,
     [r`\(1\)`, r`\(\frac{\sin u}{u}\to1\) needs the SAME thing inside the sine and in the denominator. Rewrite as \(5\cdot\frac{\sin5x}{5x}\).`],
     [r`\(\tfrac15\)`, r`You divided by 5 instead of multiplying. \(\frac{\sin5x}{x}=5\cdot\frac{\sin5x}{5x}\).`],
     [r`\(0\)`, r`\(\frac00\) form, not 0. Use the special limit.`]],
    r`Make it look like \(\frac{\sin u}{u}\).`,
    r`\(\frac{\sin5x}{x}=5\cdot\frac{\sin5x}{5x}\).`,
    r`As \(x\to0\), \(\frac{\sin5x}{5x}\to1\), so the limit is 5.`);

  Q('lim', 3, r`Evaluate \(\displaystyle\lim_{x\to0}x^2\sin\!\left(\frac1x\right)\).`,
    [r`\(0\)`,
     [r`Does not exist`, r`\(\sin(1/x)\) oscillates, but it's trapped between −1 and 1, and \(x^2\to0\) squeezes it to 0.`],
     [r`\(1\)`, r`This isn't the \(\frac{\sin u}{u}\) form. Use the squeeze theorem.`],
     [r`\(\infty\)`, r`The product is bounded by \(x^2\) in absolute value.`]],
    r`Squeeze theorem: \(-1\le\sin(1/x)\le1\).`,
    r`\(-x^2\le x^2\sin(1/x)\le x^2\).`,
    r`Both bounds \(\to0\), so the limit is 0.`);

  Q('lim', 3, r`Evaluate \(\displaystyle\lim_{x\to\infty}\left(1+\frac2x\right)^x\).`,
    [r`\(e^2\)`,
     [r`\(1\)`, r`\(1^\infty\) is indeterminate: the base approaches 1 while the exponent blows up. Take ln.`],
     [r`\(e\)`, r`\(\left(1+\frac kx\right)^x\to e^k\), here \(k=2\).`],
     [r`\(\infty\)`, r`The base approaches 1, so it doesn't blow up. It converges to \(e^2\).`]],
    r`Let \(L\) be the limit and find \(\ln L\).`,
    r`\(\ln L=\lim x\ln(1+2/x)=\lim\frac{\ln(1+2/x)}{1/x}\) (a \(\frac00\) form).`,
    r`L'Hôpital gives \(\lim\frac{2}{1+2/x}=2\). So \(L=e^2\).`);

  Q('lim', 4, r`Find \(k\) so that \(f(x)=\dfrac{x^2+kx-6}{x-2}\) for \(x\ne2\), and \(f(2)=5\), is continuous at \(x=2\).`,
    [r`\(k=1\)`,
     [r`\(k=5\)`, r`\(f(2)\) is 5, but \(k\) must make the numerator vanish at \(x=2\) so the limit exists: \(4+2k-6=0\).`],
     [r`\(k=-1\)`, r`Then the numerator at 2 is \(4-2-6=-4\ne0\), and the limit would be infinite.`],
     [r`No such \(k\)`, r`\(k=1\) works: \(\frac{(x+3)(x-2)}{x-2}=x+3\to5\).`]],
    r`For a finite limit, the numerator must also be 0 at \(x=2\).`,
    r`\(4+2k-6=0\Rightarrow k=1\).`,
    r`Then \(\frac{x^2+x-6}{x-2}=x+3\to5=f(2)\). ✓`);

  Q('lim', 4, r`Evaluate \(\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}\).`,
    [r`\(\tfrac12\)`,
     [r`\(1\)`, r`After one L'Hôpital you get \(\frac{e^x-1}{2x}\), still \(\frac00\). Apply again: \(\frac{e^x}{2}\to\frac12\).`],
     [r`\(0\)`, r`\(\frac00\) isn't 0. Use L'Hôpital twice or the series \(e^x=1+x+\frac{x^2}2+\cdots\).`],
     [r`\(\infty\)`, r`Numerator and denominator both shrink like \(x^2\), so the ratio stays finite.`]],
    r`Use the Taylor series of \(e^x\).`,
    r`\(e^x-1-x=\frac{x^2}{2}+\frac{x^3}{6}+\cdots\)`,
    r`Divide by \(x^2\): \(\frac12+\frac x6+\cdots\to\frac12\).`);

  Q('lim', 5, r`Evaluate \(\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+3x}-x\right)\).`,
    [r`\(\tfrac32\)`,
     [r`\(0\)`, r`\(\infty-\infty\) is indeterminate. Multiply by the conjugate.`],
     [r`\(3\)`, r`After the conjugate: \(\frac{3x}{\sqrt{x^2+3x}+x}\), and the denominator ≈ \(2x\).`],
     [r`\(\infty\)`, r`The two terms nearly cancel. Use the conjugate to see the leftover.`]],
    r`Multiply and divide by \(\sqrt{x^2+3x}+x\).`,
    r`\(\frac{(x^2+3x)-x^2}{\sqrt{x^2+3x}+x}=\frac{3x}{\sqrt{x^2+3x}+x}\).`,
    r`Divide by \(x\): \(\frac{3}{\sqrt{1+3/x}+1}\to\frac32\).`);

  /* ============================ DERIVATIVES ============================ */
  Q('deriv', 1, r`Find \(\dfrac{d}{dx}\left[x^3\sin x\right]\).`,
    [r`\(3x^2\sin x+x^3\cos x\)`,
     [r`\(3x^2\cos x\)`, r`The derivative of a product is NOT the product of the derivatives. Use \((fg)'=f'g+fg'\).`],
     [r`\(3x^2\sin x-x^3\cos x\)`, r`The derivative of \(\sin x\) is \(+\cos x\).`],
     [r`\(x^3\cos x\)`, r`You only differentiated the second factor. The product rule has two terms.`]],
    r`Product rule.`,
    r`\(f=x^3,\ f'=3x^2\); \(g=\sin x,\ g'=\cos x\).`,
    r`\(f'g+fg'=3x^2\sin x+x^3\cos x\).`);

  Q('deriv', 2, r`Find \(\dfrac{d}{dx}\left[e^{x^2}\right]\).`,
    [r`\(2x\,e^{x^2}\)`,
     [r`\(e^{x^2}\)`, r`\(e^u\) differentiates to \(e^u\cdot u'\). You forgot the chain rule factor \(2x\).`],
     [r`\(x^2e^{x^2-1}\)`, r`The power rule only applies when the exponent is a constant. Here the base \(e\) is constant.`],
     [r`\(2x\,e^{2x}\)`, r`The exponent stays \(x^2\). Only multiply by its derivative.`]],
    r`Chain rule.`,
    r`Outside \(e^u\to e^u\); inside \(u=x^2\to2x\).`,
    r`\(2x\,e^{x^2}\).`);

  Q('deriv', 2, r`If \(x^2+y^2=25\), find \(\dfrac{dy}{dx}\) at \((3,4)\).`,
    [r`\(-\tfrac34\)`,
     [r`\(-\tfrac43\)`, r`You got \(-\frac yx\). Correct implicit differentiation gives \(-\frac xy\).`],
     [r`\(\tfrac34\)`, r`Check the sign: \(2x+2yy'=0\Rightarrow y'=-\frac xy\).`],
     [r`\(-6\)`, r`Differentiating \(y^2\) gives \(2y\,y'\), not 0. Solve for \(y'\).`]],
    r`Differentiate both sides; \(\frac{d}{dx}[y^2]=2y\,y'\).`,
    r`\(2x+2y\,y'=0\Rightarrow y'=-\frac xy\).`,
    r`At (3,4): \(-\frac34\).`);

  Q('deriv', 3, r`Suppose \(f(2)=3\) and \(f'(2)=5\). If \(g=f^{-1}\), find \(g'(3)\).`,
    [r`\(\tfrac15\)`,
     [r`\(5\)`, r`Inverse functions have RECIPROCAL slopes at corresponding points.`],
     [r`\(\tfrac13\)`, r`\(\frac1{f(2)}\) uses the function value. You need \(\frac1{f'(2)}\).`],
     [r`Can't be determined`, r`Since \(f(2)=3\), \(g(3)=2\), and \(g'(3)=\frac1{f'(2)}\).`]],
    r`\((f^{-1})'(b)=\frac1{f'(a)}\) where \(f(a)=b\).`,
    r`\(f(2)=3\Rightarrow g(3)=2\).`,
    r`\(g'(3)=\frac1{f'(2)}=\frac15\).`);

  Q('deriv', 4, r`Find \(\dfrac{d}{dx}\left[x^x\right]\) for \(x>0\).`,
    [r`\(x^x(\ln x+1)\)`,
     [r`\(x\cdot x^{x-1}\)`, r`The power rule needs a constant exponent. Use logarithmic differentiation.`],
     [r`\(x^x\ln x\)`, r`The exponential rule \(a^x\ln a\) needs a constant base. Both parts vary here.`],
     [r`\(x^x\)`, r`Only \(e^x\) is its own derivative.`]],
    r`Let \(y=x^x\) and take \(\ln\) of both sides.`,
    r`\(\ln y=x\ln x\).`,
    r`\(\frac{y'}{y}=\ln x+1\Rightarrow y'=x^x(\ln x+1)\).`);

  Q('deriv', 4, r`If \(F(x)=\displaystyle\int_0^{x^2}\sin(t^2)\,dt\), find \(F'(x)\).`,
    [r`\(2x\sin(x^4)\)`,
     [r`\(\sin(x^4)\)`, r`FTC with a variable upper limit \(g(x)\): multiply by \(g'(x)=2x\) (chain rule).`],
     [r`\(\sin(x^2)\)`, r`Substitute the upper limit \(x^2\) for \(t\): \(\sin((x^2)^2)=\sin(x^4)\), then multiply by \(2x\).`],
     [r`\(2x\cos(x^4)\)`, r`Don't differentiate the integrand. FTC just plugs in the upper limit.`]],
    r`\(\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f(g(x))\,g'(x)\).`,
    r`\(f(t)=\sin(t^2)\), \(g(x)=x^2\).`,
    r`\(F'(x)=\sin(x^4)\cdot2x\).`);

  Q('deriv', 5, r`For the curve \(x^2+y^2=25\), find \(\dfrac{d^2y}{dx^2}\) at \((3,4)\).`,
    [r`\(-\tfrac{25}{64}\)`,
     [r`\(-\tfrac34\)`, r`That's \(\frac{dy}{dx}\). Differentiate \(-\frac xy\) again with the quotient rule.`],
     [r`\(-\tfrac14\)`, r`You treated \(y\) as constant: \(\frac{d}{dx}(-\frac xy)\ne-\frac1y\). \(y\) depends on \(x\).`],
     [r`\(\tfrac{25}{64}\)`, r`Check the sign: the upper half of a circle is concave down.`]],
    r`Differentiate \(y'=-\frac xy\) with the quotient rule, then substitute \(y'\).`,
    r`\(y''=-\frac{y-xy'}{y^2}=-\frac{y+x^2/y}{y^2}=-\frac{x^2+y^2}{y^3}\).`,
    r`\(=-\frac{25}{y^3}=-\frac{25}{64}\) at \(y=4\).`);

  /* ============================ APPLICATIONS OF DERIVATIVES ============================ */
  Q('dapp', 1, r`Find the equation of the tangent line to \(y=x^3\) at \(x=2\).`,
    [r`\(y=12x-16\)`,
     [r`\(y=12x+8\)`, r`Point-slope: \(y-8=12(x-2)\Rightarrow y=12x-24+8=12x-16\).`],
     [r`\(y=3x^2\)`, r`That's the derivative function, not a line.`],
     [r`\(y=4x\)`, r`The slope is \(f'(2)=3(2)^2=12\).`]],
    r`Slope = \(f'(2)\), point = \((2,f(2))\).`,
    r`\(f'(x)=3x^2\Rightarrow f'(2)=12\). Point (2, 8).`,
    r`\(y-8=12(x-2)\Rightarrow y=12x-16\).`);

  Q('dapp', 2, r`A particle's position is \(s(t)=t^3-6t^2+9t\). When is it at rest?`,
    [r`\(t=1\) and \(t=3\)`,
     [r`\(t=0\) and \(t=3\)`, r`Those are when the POSITION is 0. At rest means VELOCITY is 0.`],
     [r`\(t=2\)`, r`That's when acceleration \(s''(t)=6t-12\) is 0.`],
     [r`Never`, r`Solve \(v(t)=3t^2-12t+9=0\).`]],
    r`At rest ⇔ \(v(t)=s'(t)=0\).`,
    r`\(v=3t^2-12t+9=3(t-1)(t-3)\).`,
    r`\(v=0\) at \(t=1,3\).`);

  Q('dapp', 3, r`A spherical balloon's volume increases at 100 cm³/s. How fast is the radius increasing when \(r=5\) cm?`,
    [r`\(\tfrac1\pi\) cm/s`,
     [r`\(0\) cm/s`, r`You plugged in \(r=5\) BEFORE differentiating, turning \(r\) into a constant. Differentiate first.`],
     [r`\(\tfrac4\pi\) cm/s`, r`You dropped the 4 in \(4\pi r^2\): \(100=4\pi(25)r'\).`],
     [r`\(100\pi\) cm/s`, r`Solve for \(\frac{dr}{dt}\): divide 100 by \(4\pi r^2\).`]],
    r`\(V=\frac43\pi r^3\). Differentiate with respect to \(t\).`,
    r`\(\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}\).`,
    r`\(100=4\pi(25)\frac{dr}{dt}\Rightarrow\frac{dr}{dt}=\frac1\pi\).`);

  Q('dapp', 3, r`For \(f(x)=x^2\) on \([1,3]\), find the value \(c\) guaranteed by the Mean Value Theorem.`,
    [r`\(c=2\)`,
     [r`\(c=4\)`, r`4 is the average SLOPE \(\frac{9-1}{2}\). The MVT asks where \(f'(c)\) equals it: \(2c=4\).`],
     [r`\(c=\sqrt5\)`, r`\(\sqrt5\) makes \(f(c)\) equal to the average of \(f(1)\) and \(f(3)\). MVT is about slopes.`],
     [r`\(c=1\)`, r`\(c\) must be strictly inside \((1,3)\).`]],
    r`\(f'(c)=\frac{f(3)-f(1)}{3-1}\).`,
    r`Average slope \(=\frac{9-1}{2}=4\).`,
    r`\(f'(c)=2c=4\Rightarrow c=2\).`);

  Q('dapp', 4, r`An open box is made from a 12×12 sheet by cutting equal squares of side \(x\) from each corner and folding up the sides. What is the maximum volume?`,
    [r`\(128\)`,
     [r`\(108\)`, r`That's \(x=3\), which isn't a critical point. Solve \(V'(x)=0\).`],
     [r`\(144\)`, r`That's the sheet's area, not a volume.`],
     [r`\(0\)`, r`\(x=6\) gives volume 0 (the minimum). Find the interior critical point.`]],
    r`\(V(x)=x(12-2x)^2\) on \(0\lt x\lt6\).`,
    r`\(V'=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)\).`,
    r`Critical point in range: \(x=2\). \(V(2)=2\cdot8^2=128\).`);

  Q('dapp', 4, r`Where does \(f(x)=x^4-4x^3\) have inflection points?`,
    [r`\(x=0\) and \(x=2\)`,
     [r`\(x=0\) and \(x=3\)`, r`Those are critical points (\(f'=0\)). Inflection points come from \(f''\) changing sign.`],
     [r`\(x=2\) only`, r`\(f''=12x(x-2)\) also changes sign at \(x=0\).`],
     [r`\(x=3\) only`, r`That's where \(f\) has a local minimum.`]],
    r`Find where \(f''\) changes sign.`,
    r`\(f''=12x^2-24x=12x(x-2)\).`,
    r`Sign changes at \(x=0\) and \(x=2\).`);

  Q('dapp', 5, r`A 10-ft ladder leans against a wall. The bottom slides away at 2 ft/s. How fast is the top sliding down when the bottom is 6 ft from the wall?`,
    [r`1.5 ft/s`,
     [r`2 ft/s`, r`The top and bottom don't move at the same rate. Use \(x^2+y^2=100\).`],
     [r`\(\tfrac83\) ft/s`, r`You swapped \(x\) and \(y\). When \(x=6\), \(y=8\): \(6(2)+8y'=0\).`],
     [r`0.75 ft/s`, r`Check: \(2x\,x'+2y\,y'=0\Rightarrow y'=-\frac{x\,x'}{y}=-\frac{12}{8}\).`]],
    r`\(x^2+y^2=100\); differentiate with respect to \(t\).`,
    r`When \(x=6\), \(y=8\).`,
    r`\(2(6)(2)+2(8)y'=0\Rightarrow y'=-1.5\). The top slides down at 1.5 ft/s.`);

  Q('dapp', 5, r`Use the tangent line to \(f(x)=\sqrt x\) at \(x=25\) to approximate \(\sqrt{26}\). Is it an over- or underestimate?`,
    [r`5.1, an overestimate`,
     [r`5.1, an underestimate`, r`\(\sqrt x\) is concave down, so tangent lines lie ABOVE the curve. Overestimate.`],
     [r`5.2, an overestimate`, r`Slope is \(\frac1{2\sqrt{25}}=\frac1{10}\), so the estimate is \(5+0.1\).`],
     [r`5.02, an overestimate`, r`\(f'(25)=\frac1{10}\), and \(\Delta x=1\), so add 0.1.`]],
    r`\(L(x)=f(25)+f'(25)(x-25)\). Check concavity.`,
    r`\(f'(x)=\frac1{2\sqrt x}\Rightarrow f'(25)=\frac1{10}\). \(L(26)=5.1\).`,
    r`\(f''\lt0\) (concave down) ⇒ tangent above curve ⇒ overestimate.`);

  /* ============================ INTEGRATION ============================ */
  Q('integ', 1, r`Evaluate \(\displaystyle\int_0^2(3x^2+1)\,dx\).`,
    [r`\(10\)`,
     [r`\(8\)`, r`Don't forget the \(+x\) from integrating 1: \([x^3+x]_0^2=8+2\).`],
     [r`\(13\)`, r`That's \(3(2)^2+1\), the integrand at 2. Antidifferentiate first.`],
     [r`\(12\)`, r`\(\int3x^2dx=x^3\), not \(\frac{3x^3}{2}\) or similar. Recheck the antiderivative.`]],
    r`Antiderivative, then \(F(2)-F(0)\).`,
    r`\(F(x)=x^3+x\).`,
    r`\(F(2)-F(0)=10\).`);

  Q('integ', 2, r`Find \(\displaystyle\int x\,e^{x^2}\,dx\).`,
    [r`\(\tfrac12e^{x^2}+C\)`,
     [r`\(e^{x^2}+C\)`, r`Differentiate it to check: you'd get \(2xe^{x^2}\). You need a factor of \(\frac12\).`],
     [r`\(\tfrac{x^2}{2}e^{x^2}+C\)`, r`You can't integrate factors separately. Use \(u=x^2\).`],
     [r`\(2xe^{x^2}+C\)`, r`That's the derivative of \(e^{x^2}\), not an antiderivative.`]],
    r`\(u=x^2\), \(du=2x\,dx\).`,
    r`\(x\,dx=\frac12du\).`,
    r`\(\int\frac12e^u\,du=\frac12e^{x^2}+C\).`);

  Q('integ', 3, r`Find \(\displaystyle\int x\,e^x\,dx\).`,
    [r`\((x-1)e^x+C\)`,
     [r`\(xe^x+C\)`, r`Differentiate to check: \((xe^x)'=e^x+xe^x\). Too much by \(e^x\).`],
     [r`\(\tfrac{x^2}{2}e^x+C\)`, r`You can't integrate a product factor-by-factor. Use integration by parts.`],
     [r`\((x+1)e^x+C\)`, r`Sign error: \(uv-\int v\,du=xe^x-e^x\).`]],
    r`Parts with \(u=x\), \(dv=e^xdx\).`,
    r`\(\int xe^x\,dx=xe^x-\int e^x\,dx\).`,
    r`\(=xe^x-e^x+C=(x-1)e^x+C\).`);

  Q('integ', 3, r`Evaluate \(\displaystyle\int_0^{\pi/2}\sin^2x\,dx\).`,
    [r`\(\tfrac\pi4\)`,
     [r`\(\tfrac\pi2\)`, r`That's the length of the interval. \(\sin^2x\) averages \(\frac12\) over it.`],
     [r`\(\tfrac12\)`, r`Use \(\sin^2x=\frac{1-\cos2x}{2}\); the integral includes \(\frac x2\), giving \(\frac\pi4\).`],
     [r`\(1\)`, r`That's \(\int_0^{\pi/2}\sin x\,dx\).`]],
    r`Power-reduce: \(\sin^2x=\frac{1-\cos2x}2\).`,
    r`\(\int_0^{\pi/2}\frac{1-\cos2x}2dx=\left[\frac x2-\frac{\sin2x}4\right]_0^{\pi/2}\).`,
    r`\(=\frac\pi4-0=\frac\pi4\).`);

  Q('integ', 4, r`Find \(\displaystyle\int\frac{dx}{x^2-1}\).`,
    [r`\(\tfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C\)`,
     [r`\(\ln|x^2-1|+C\)`, r`That would need \(2x\) in the numerator. Use partial fractions.`],
     [r`\(\arctan x+C\)`, r`\(\arctan\) comes from \(\frac1{x^2+1}\) (a plus sign).`],
     [r`\(\tfrac12\ln\left|\dfrac{x+1}{x-1}\right|+C\)`, r`Sign flip: \(A=\frac12\) goes with \(x-1\), \(B=-\frac12\) with \(x+1\).`]],
    r`\(\frac1{(x-1)(x+1)}=\frac A{x-1}+\frac B{x+1}\).`,
    r`\(1=A(x+1)+B(x-1)\): \(A=\frac12,\ B=-\frac12\).`,
    r`\(\frac12\ln|x-1|-\frac12\ln|x+1|+C\).`);

  Q('integ', 4, r`Find \(\displaystyle\int\ln x\,dx\).`,
    [r`\(x\ln x-x+C\)`,
     [r`\(\tfrac1x+C\)`, r`\(\frac1x\) is the DERIVATIVE of \(\ln x\).`],
     [r`\(x\ln x+C\)`, r`Check: \((x\ln x)'=\ln x+1\). Subtract \(x\) to cancel the extra 1.`],
     [r`\(\tfrac{(\ln x)^2}2+C\)`, r`That's \(\int\frac{\ln x}{x}dx\).`]],
    r`Parts: \(u=\ln x\), \(dv=dx\).`,
    r`\(\int\ln x\,dx=x\ln x-\int x\cdot\frac1x\,dx\).`,
    r`\(=x\ln x-x+C\).`);

  Q('integ', 5, r`Evaluate \(\displaystyle\int_0^\infty xe^{-x}\,dx\).`,
    [r`\(1\)`,
     [r`Diverges`, r`\(e^{-x}\) decays much faster than \(x\) grows; \(\frac{b+1}{e^b}\to0\).`],
     [r`\(0\)`, r`The integrand is positive on \((0,\infty)\), so the integral is positive.`],
     [r`\(\infty\)`, r`Exponential decay beats linear growth.`]],
    r`Parts, then a limit as \(b\to\infty\).`,
    r`\(\int xe^{-x}dx=-(x+1)e^{-x}\).`,
    r`\(\lim_{b\to\infty}\left[-(b+1)e^{-b}+1\right]=1\).`);

  Q('integ', 5, r`Evaluate \(\displaystyle\int_0^1\ln x\,dx\).`,
    [r`\(-1\)`,
     [r`Diverges`, r`\(\ln x\to-\infty\) at 0, but slowly enough that the area is finite: \(x\ln x\to0\).`],
     [r`\(0\)`, r`\(\ln x\lt0\) on \((0,1)\), so the integral is negative.`],
     [r`\(1\)`, r`Sign: \(\ln x\) is negative here.`]],
    r`Use \(\int\ln x=x\ln x-x\) and a limit at 0.`,
    r`\(\lim_{a\to0^+}[x\ln x-x]_a^1=(0-1)-\lim(a\ln a-a)\).`,
    r`\(a\ln a\to0\), so the answer is \(-1\).`);

  /* ============================ AREA, VOLUME, ACCUMULATION ============================ */
  Q('iapp', 1, r`Find the area between \(y=x\) and \(y=x^2\) for \(0\le x\le1\).`,
    [r`\(\tfrac16\)`,
     [r`\(-\tfrac16\)`, r`Area is positive. On [0,1], \(x\ge x^2\), so top − bottom is \(x-x^2\).`],
     [r`\(\tfrac12\)`, r`That's the area under \(y=x\) alone. Subtract the area under \(x^2\).`],
     [r`\(\tfrac56\)`, r`You added the areas. Area between curves subtracts.`]],
    r`\(\int(\text{top}-\text{bottom})\,dx\).`,
    r`\(\int_0^1(x-x^2)dx=\frac12-\frac13\).`,
    r`\(=\frac16\).`);

  Q('iapp', 2, r`Find the average value of \(f(x)=x^2\) on \([0,3]\).`,
    [r`\(3\)`,
     [r`\(9\)`, r`9 is the integral. Divide by the interval length 3.`],
     [r`\(4.5\)`, r`That's \(\frac{f(0)+f(3)}2\), which only works for linear functions.`],
     [r`\(1.5\)`, r`That's the midpoint of the interval, not the average function value.`]],
    r`\(\frac1{b-a}\int_a^bf\).`,
    r`\(\int_0^3x^2dx=9\).`,
    r`\(\frac93=3\).`);

  Q('iapp', 3, r`A particle has velocity \(v(t)=t^2-4\). Find the <b>total distance</b> traveled from \(t=0\) to \(t=3\).`,
    [r`\(\tfrac{23}3\)`,
     [r`\(3\)`, r`\(\left|\int_0^3v\,dt\right|=3\) is the size of the displacement. Distance needs \(\int|v|\,dt\).`],
     [r`\(-3\)`, r`\(-3\) is the displacement. Distance can't be negative.`],
     [r`\(\tfrac73\)`, r`That's only the distance from \(t=2\) to 3. Add the \(\frac{16}3\) from 0 to 2.`]],
    r`Split where \(v\) changes sign (\(t=2\)).`,
    r`\(\int_0^2(4-t^2)dt=\frac{16}3\).`,
    r`\(\int_2^3(t^2-4)dt=\frac73\). Total \(\frac{23}3\).`);

  Q('iapp', 3, r`A tank holds 50 gal. Water flows in at \(6t\) gal/min and leaks out at 10 gal/min. How much is in the tank at \(t=5\) min?`,
    [r`75 gal`,
     [r`125 gal`, r`You forgot the leak: \(\int_0^5 10\,dt=50\) gal leaves.`],
     [r`25 gal`, r`You forgot the initial 50 gallons.`],
     [r`20 gal`, r`20 is the net inflow RATE at \(t=5\) (\(6\cdot5-10=20\) gal/min), not the amount. Integrate the net rate over the 5 minutes.`]],
    r`Amount = initial + \(\int(\text{in}-\text{out})\,dt\).`,
    r`\(\int_0^5(6t-10)\,dt=75-50=25\).`,
    r`\(50+25=75\) gal.`);

  Q('iapp', 4, r`The region between \(y=x\) and \(y=x^2\) (\(0\le x\le1\)) is revolved about the \(x\)-axis. Find the volume.`,
    [r`\(\tfrac{2\pi}{15}\)`,
     [r`\(\tfrac\pi{30}\)`, r`That uses \(\pi\int(R-r)^2dx\). Washers use \(\pi\int(R^2-r^2)\,dx\).`],
     [r`\(\tfrac\pi6\)`, r`That's \(\pi\) times the area. Volume needs squared radii.`],
     [r`\(\tfrac{2\pi}3\)`, r`Recheck: \(\int_0^1(x^2-x^4)dx=\frac13-\frac15=\frac2{15}\).`]],
    r`Washer: outer \(R=x\), inner \(r=x^2\).`,
    r`\(V=\pi\int_0^1(x^2-x^4)\,dx\).`,
    r`\(=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}\).`);

  Q('iapp', 4, r`The base of a solid is the region under \(y=\sqrt x\) for \(0\le x\le4\). Cross-sections perpendicular to the \(x\)-axis are squares. Find the volume.`,
    [r`\(8\)`,
     [r`\(8\pi\)`, r`That's the volume of revolution. Square cross-sections have area side², with no \(\pi\).`],
     [r`\(16\)`, r`\(\int_0^4x\,dx=8\), not 16.`],
     [r`\(\tfrac{16}3\)`, r`That's the base AREA \(\int_0^4\sqrt x\,dx\). Square the side length.`]],
    r`\(V=\int A(x)\,dx\), \(A=(\text{side})^2\).`,
    r`Side \(=\sqrt x\Rightarrow A=x\).`,
    r`\(\int_0^4x\,dx=8\).`);

  Q('iapp', 5, r`Find the arc length of \(y=\tfrac23x^{3/2}\) from \(x=0\) to \(x=3\).`,
    [r`\(\tfrac{14}3\)`,
     [r`\(2\sqrt3\)`, r`That's \(y(3)\), the height, not the length of the curve.`],
     [r`\(3\)`, r`That's the horizontal distance. The curve is longer.`],
     [r`\(\tfrac{16}3\)`, r`Don't forget the lower limit: \(\frac23(4^{3/2}-1^{3/2})=\frac23\cdot7\).`]],
    r`\(L=\int\sqrt{1+(y')^2}\,dx\).`,
    r`\(y'=\sqrt x\Rightarrow\sqrt{1+x}\).`,
    r`\(\int_0^3\sqrt{1+x}\,dx=\frac23(1+x)^{3/2}\Big|_0^3=\frac23(8-1)=\frac{14}3\).`);

  Q('iapp', 5, r`The region under \(y=x-x^2\) (above the \(x\)-axis) is revolved about the <b>\(y\)-axis</b>. Find the volume.`,
    [r`\(\tfrac\pi6\)`,
     [r`\(\tfrac\pi{30}\)`, r`That's the volume about the \(x\)-axis (disks). About the \(y\)-axis, use shells.`],
     [r`\(\tfrac\pi{12}\)`, r`Shells have a \(2\pi\): \(2\pi\int x\,h(x)\,dx\).`],
     [r`\(\tfrac1{12}\)`, r`You forgot the \(2\pi\) entirely.`]],
    r`Shell method: \(2\pi\int x\,h(x)\,dx\).`,
    r`\(2\pi\int_0^1x(x-x^2)\,dx=2\pi\left(\frac13-\frac14\right)\).`,
    r`\(=2\pi\cdot\frac1{12}=\frac\pi6\).`);

  /* ============================ SERIES ============================ */
  Q('series', 1, r`Find \(\displaystyle\sum_{n=0}^\infty\left(\frac13\right)^n\).`,
    [r`\(\tfrac32\)`,
     [r`\(\tfrac12\)`, r`\(\frac12\) is the sum starting at \(n=1\). Starting at \(n=0\) includes the first term 1.`],
     [r`\(\tfrac13\)`, r`\(\frac13\) is the ratio, not the sum.`],
     [r`Diverges`, r`\(|r|=\frac13\lt1\), so it converges.`]],
    r`\(\frac a{1-r}\).`,
    r`\(a=1,\ r=\frac13\).`,
    r`\(\frac1{2/3}=\frac32\).`);

  Q('series', 2, r`For which \(p\) does \(\displaystyle\sum_{n=1}^\infty\frac1{n^p}\) converge?`,
    [r`\(p>1\)`,
     [r`\(p\ge1\)`, r`\(p=1\) is the harmonic series, which diverges.`],
     [r`\(p>0\)`, r`Terms going to 0 isn't enough (harmonic again).`],
     [r`\(p\lt1\)`, r`Backwards: smaller \(p\) means larger terms.`]],
    r`Compare to \(\int_1^\infty x^{-p}dx\).`,
    r`The integral converges iff \(p>1\).`,
    r`So the p-series converges iff \(p>1\).`);

  Q('series', 3, r`Which statement is TRUE?`,
    [r`If \(\sum a_n\) converges, then \(a_n\to0\)`,
     [r`If \(a_n\to0\), then \(\sum a_n\) converges`, r`False: \(\frac1n\to0\) but \(\sum\frac1n\) diverges. The converse of the nth-term test fails.`],
     [r`If \(a_n\to0\), then \(\sum a_n\) diverges`, r`False: \(\sum\frac1{n^2}\) converges with \(a_n\to0\).`],
     [r`Every alternating series converges`, r`False: \(\sum(-1)^n\) doesn't converge since terms don't go to 0.`]],
    r`Think of the harmonic series.`,
    r`If the terms don't go to 0, the partial sums can't settle.`,
    r`But terms going to 0 doesn't guarantee convergence.`);

  Q('series', 3, r`Find the radius of convergence of \(\displaystyle\sum_{n=1}^\infty\frac{x^n}{n\cdot3^n}\).`,
    [r`\(3\)`,
     [r`\(\tfrac13\)`, r`The ratio test gives \(\frac{|x|}3\lt1\), so \(|x|\lt3\).`],
     [r`\(1\)`, r`The \(3^n\) changes the radius.`],
     [r`\(\infty\)`, r`That happens with factorials like \(n!\) in the denominator.`]],
    r`Ratio test.`,
    r`\(\left|\frac{a_{n+1}}{a_n}\right|\to\frac{|x|}3\).`,
    r`\(\frac{|x|}3\lt1\Rightarrow R=3\).`);

  Q('series', 4, r`Give the first three nonzero terms of the Maclaurin series of \(\sin(x^2)\).`,
    [r`\(x^2-\dfrac{x^6}6+\dfrac{x^{10}}{120}\)`,
     [r`\(x^2-\dfrac{x^6}3+\dfrac{x^{10}}5\)`, r`Use factorials: \(3!=6\) and \(5!=120\).`],
     [r`\(x-\dfrac{x^3}6+\dfrac{x^5}{120}\)`, r`That's \(\sin x\). Substitute \(u=x^2\).`],
     [r`\(x^2-\dfrac{x^4}2+\dfrac{x^6}{24}\)`, r`You substituted into the wrong series (cosine-like). \(\sin u=u-\frac{u^3}{6}+\cdots\)`]],
    r`Substitute \(u=x^2\) into \(\sin u\).`,
    r`\(\sin u=u-\frac{u^3}{3!}+\frac{u^5}{5!}-\cdots\)`,
    r`\(x^2-\frac{x^6}6+\frac{x^{10}}{120}\).`);

  Q('series', 4, r`Find the interval of convergence of \(\displaystyle\sum_{n=1}^\infty\frac{(x-2)^n}{n}\).`,
    [r`\([1,3)\)`,
     [r`\((1,3)\)`, r`Test the endpoints! At \(x=1\) you get the alternating harmonic series, which converges.`],
     [r`\([1,3]\)`, r`At \(x=3\) you get the harmonic series, which diverges.`],
     [r`\((1,3]\)`, r`Endpoints swapped: \(x=3\) gives \(\sum\frac1n\) (diverges); \(x=1\) gives \(\sum\frac{(-1)^n}n\) (converges).`]],
    r`Radius from the ratio test, then check \(x=1\) and \(x=3\).`,
    r`Ratio test: \(|x-2|\lt1\Rightarrow1\lt x\lt3\).`,
    r`\(x=3\): harmonic, diverges. \(x=1\): alternating harmonic, converges. So \([1,3)\).`);

  Q('series', 4, r`Find the exact sum \(\displaystyle\sum_{n=1}^\infty\frac{n}{2^n}\).`,
    [r`\(2\)`,
     [r`\(1\)`, r`\(\sum\frac1{2^n}=1\), but the extra factor \(n\) makes it bigger.`],
     [r`\(4\)`, r`Using \(\sum nx^n=\frac{x}{(1-x)^2}\) at \(x=\frac12\): \(\frac{1/2}{1/4}=2\).`],
     [r`Diverges`, r`The ratio test gives \(\frac12\lt1\): it converges.`]],
    r`Differentiate the geometric series.`,
    r`\(\sum x^n=\frac1{1-x}\Rightarrow\sum nx^{n-1}=\frac1{(1-x)^2}\Rightarrow\sum nx^n=\frac x{(1-x)^2}\).`,
    r`At \(x=\frac12\): \(2\).`);

  Q('series', 5, r`Which series converges?`,
    [r`\(\displaystyle\sum_{n=2}^\infty\frac1{n(\ln n)^2}\)`,
     [r`\(\displaystyle\sum_{n=2}^\infty\frac1{n\ln n}\)`, r`Integral test: \(\int\frac{dx}{x\ln x}=\ln(\ln x)\to\infty\). Diverges (barely).`],
     [r`\(\displaystyle\sum_{n=1}^\infty\frac1{\sqrt n}\)`, r`p-series with \(p=\frac12\le1\). Diverges.`],
     [r`\(\displaystyle\sum_{n=1}^\infty\frac{n}{n+1}\)`, r`The terms go to 1, not 0. Diverges by the nth-term test.`]],
    r`Integral test with \(u=\ln x\).`,
    r`\(\int_2^\infty\frac{dx}{x(\ln x)^2}=\left[-\frac1{\ln x}\right]_2^\infty=\frac1{\ln2}\), finite.`,
    r`So it converges.`);

  Q('series', 5, r`Using \(P_3(x)=1+x+\frac{x^2}2+\frac{x^3}6\) to approximate \(e^{0.5}\), the Lagrange error bound (using \(e^{0.5}\lt2\)) says the error is at most…`,
    [r`\(\tfrac1{192}\)`,
     [r`\(\tfrac1{48}\)`, r`You used \(3!\). The remainder after \(P_3\) uses the 4th derivative and \(4!=24\).`],
     [r`\(\tfrac1{384}\)`, r`You used \(M=1\). The 4th derivative \(e^x\) on \([0,0.5]\) is at most \(e^{0.5}\lt2\).`],
     [r`\(\tfrac1{16}\)`, r`Don't forget to divide by \(4!\).`]],
    r`\(|R_3|\le\frac{M|x|^4}{4!}\).`,
    r`\(M=2\), \(|x|^4=\frac1{16}\), \(4!=24\).`,
    r`\(\frac{2}{16\cdot24}=\frac1{192}\).`);

  /* ============================ PARAMETRIC, POLAR, DEs ============================ */
  Q('ppd', 1, r`Solve \(\dfrac{dy}{dx}=2y\) with \(y(0)=5\).`,
    [r`\(y=5e^{2x}\)`,
     [r`\(y=e^{2x}+4\)`, r`The constant multiplies: \(\ln|y|=2x+C\Rightarrow y=Ae^{2x}\).`],
     [r`\(y=5e^{x^2}\)`, r`\(\int2\,dx=2x\), not \(x^2\).`],
     [r`\(y=2y\)`, r`That restates the equation. Separate and integrate.`]],
    r`Separate: \(\frac{dy}y=2\,dx\).`,
    r`\(\ln|y|=2x+C\Rightarrow y=Ae^{2x}\).`,
    r`\(y(0)=5\Rightarrow A=5\).`);

  Q('ppd', 2, r`For \(x=t^2,\ y=t^3\), find \(\dfrac{dy}{dx}\) at \(t=2\).`,
    [r`\(3\)`,
     [r`\(\tfrac13\)`, r`You computed \(\frac{dx}{dy}\). It's \(\frac{dy/dt}{dx/dt}\).`],
     [r`\(12\)`, r`12 is \(\frac{dy}{dt}\) at \(t=2\). Divide by \(\frac{dx}{dt}=4\).`],
     [r`\(2\)`, r`\(\frac{3t^2}{2t}=\frac{3t}2=3\) at \(t=2\).`]],
    r`\(\frac{dy}{dx}=\frac{dy/dt}{dx/dt}\).`,
    r`\(\frac{3t^2}{2t}=\frac{3t}2\).`,
    r`At \(t=2\): 3.`);

  Q('ppd', 3, r`Find the area enclosed by the polar curve \(r=2\cos\theta\).`,
    [r`\(\pi\)`,
     [r`\(2\pi\)`, r`Integrating from 0 to \(2\pi\) traces this circle TWICE. Use \(-\frac\pi2\) to \(\frac\pi2\).`],
     [r`\(4\pi\)`, r`It's a circle of radius 1 (diameter 2), not radius 2.`],
     [r`\(\tfrac\pi2\)`, r`Don't forget the full \(\theta\) range \(-\frac\pi2\) to \(\frac\pi2\).`]],
    r`\(A=\frac12\int r^2\,d\theta\) over one tracing.`,
    r`\(\frac12\int_{-\pi/2}^{\pi/2}4\cos^2\theta\,d\theta=\int_{-\pi/2}^{\pi/2}(1+\cos2\theta)\,d\theta=\pi\).`,
    r`Check: \((x-1)^2+y^2=1\), area \(\pi\).`);

  Q('ppd', 3, r`\(\dfrac{dP}{dt}=0.4P\left(1-\dfrac P{500}\right)\). At what population is \(P\) growing fastest?`,
    [r`\(P=250\)`,
     [r`\(P=500\)`, r`At 500 (carrying capacity) growth STOPS: \(\frac{dP}{dt}=0\).`],
     [r`\(P=0.4\)`, r`0.4 is the growth constant \(k\).`],
     [r`\(P=200\)`, r`The growth rate is a downward parabola in \(P\) with roots 0 and 500; its max is at the midpoint.`]],
    r`Logistic growth is fastest at half the carrying capacity.`,
    r`Carrying capacity \(M=500\).`,
    r`Fastest growth at \(\frac M2=250\).`);

  Q('ppd', 4, r`For \(x=t^2,\ y=t^3-3t\), find \(\dfrac{d^2y}{dx^2}\) at \(t=1\).`,
    [r`\(\tfrac32\)`,
     [r`\(3\)`, r`That's \(\frac{d}{dt}\left(\frac{dy}{dx}\right)\). Divide by \(\frac{dx}{dt}=2\) again.`],
     [r`\(0\)`, r`\(\frac{dy}{dx}=0\) at \(t=1\), but the second derivative isn't.`],
     [r`\(6\)`, r`\(\frac{d^2y/dt^2}{d^2x/dt^2}\) is NOT the formula.`]],
    r`\(\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}(dy/dx)}{dx/dt}\).`,
    r`\(\frac{dy}{dx}=\frac{3t}2-\frac3{2t}\Rightarrow\frac{d}{dt}=\frac32+\frac3{2t^2}=3\) at \(t=1\).`,
    r`Divide by \(\frac{dx}{dt}=2\): \(\frac32\).`);

  Q('ppd', 4, r`Use Euler's method with step 0.5 to approximate \(y(1)\) for \(\frac{dy}{dx}=x+y\), \(y(0)=1\).`,
    [r`\(2.5\)`,
     [r`\(2\)`, r`That's one step of size 1. With step 0.5 you need two steps.`],
     [r`\(\approx3.44\)`, r`That's the exact solution \(2e-2\). Euler's method gives an approximation.`],
     [r`\(3\)`, r`Step 2 uses the slope at (0.5, 1.5), which is 2: \(1.5+0.5\cdot2=2.5\).`]],
    r`\(y_{\text{new}}=y+h\cdot f(x,y)\).`,
    r`Step 1: slope at (0, 1) is 1 ⇒ \(y(0.5)\approx1.5\).`,
    r`Step 2: slope at (0.5, 1.5) is 2 ⇒ \(y(1)\approx2.5\).`);

  Q('ppd', 5, r`A particle moves with \(x=3\cos t,\ y=4\sin t\). What is its speed at \(t=\frac\pi2\)?`,
    [r`\(3\)`,
     [r`\(4\)`, r`At \(t=\frac\pi2\), \(y'=4\cos t=0\) and \(x'=-3\sin t=-3\).`],
     [r`\(5\)`, r`\(\sqrt{3^2+4^2}\) mixes values from different times. Evaluate both derivatives at \(t=\frac\pi2\).`],
     [r`\(0\)`, r`The particle is moving: \(x'=-3\ne0\).`]],
    r`Speed \(=\sqrt{(x')^2+(y')^2}\).`,
    r`\(x'=-3\sin t=-3\), \(y'=4\cos t=0\) at \(t=\frac\pi2\).`,
    r`Speed \(=3\).`);

  Q('ppd', 5, r`Find the slope of the tangent line to the polar curve \(r=1+\cos\theta\) at \(\theta=\frac\pi2\).`,
    [r`\(1\)`,
     [r`\(-1\)`, r`\(-1\) is \(\frac{dr}{d\theta}\), not \(\frac{dy}{dx}\). Convert to \(x,y\).`],
     [r`\(0\)`, r`Compute both \(\frac{dy}{d\theta}=-1\) and \(\frac{dx}{d\theta}=-1\).`],
     [r`Undefined`, r`\(\frac{dx}{d\theta}=-1\ne0\), so the slope exists.`]],
    r`\(\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}\).`,
    r`At \(\frac\pi2\): \(r=1\), \(r'=-\sin\theta=-1\).`,
    r`Numerator: \(-1\cdot1+1\cdot0=-1\). Denominator: \(-1\cdot0-1\cdot1=-1\). Slope \(=1\).`);
})();
