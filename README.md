# NESB Math Cram

Stats-first cram site for math competition prep. Statistics and probability come first, with calculus (AP Calc BC and Analysis combined) as well.

- **Practice**: multiple-choice questions with instant feedback. Every wrong answer choice has its own explanation of the mistake, followed by a step-by-step solution and a link to the lesson. Missed questions come back later in the session, and progress is saved in the browser.
- **Learn**: 19 Khan-Academy-style lessons (big idea, formulas, worked example, common mistakes, competition tips) plus printable formula sheets.
- **Jeopardy**: group game mode with boards for Probability, Statistics, Stats Mix, Calculus, and Grand Mix. Includes teams, a timer, a Daily Double, and Final Jeopardy.

156 questions: 101 stats/probability across 12 topics and 55 calculus across 7 topics. Difficulty runs from 1 (warm-up) to 5 (competition).

## Editing questions

- `js/q-stats.js` and `js/q-calc.js` hold the questions:
  ```js
  Q('topic', difficulty, r`Question`, [r`correct`, [r`wrong`, r`why it's wrong`], ...], r`Hint`, r`Step 1`, r`Step 2`)
  ```
- `js/topics.js` holds the topic list and lesson text.
- Math is LaTeX inside `\( ... \)`. Inside math, write `\lt` instead of `<`.

## Deploying

Static site with no build step. On Netlify, import this repo and leave the build command empty. `netlify.toml` sets the publish directory to the repo root.
