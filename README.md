# NESB Math Jeopardy

A Jeopardy-style review site for math competition prep, with three boards:

- **AP Calculus BC**: limits, derivatives, integrals, applications, series, polar/parametric/DEs
- **Analysis 1B**: trig, identities, polar & complex, sequences & series, limits, rates of change
- **Statistics & Probability**: counting, probability, conditional/Bayes, expected value, distributions, data & regression
- **Mixed**: 2 random categories from each subject

Every clue has a hint, the answer, and a worked solution. **Game mode** handles team scores, a timer, a Daily Double, and Final Jeopardy. **Study mode** turns each board into flashcards you can mark "Got it" or "Review again".

## Editing questions

All questions live in `js/questions.js`. Each clue is

```js
c(r`Question with math like \(x^2\)`, r`Answer`, r`Hint`, r`Solution step 1`, r`Solution step 2`, ...)
```

Math uses LaTeX inside `\( ... \)`. Inside math, write `\lt` instead of `<`.

## Running locally

Static site, no build step. Run `python -m http.server` in this folder and open http://localhost:8000.
