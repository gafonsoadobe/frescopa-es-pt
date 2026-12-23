---
id: quiz
version: 0.1.0
lifecycle: interim
---

# Coffee quiz

## 1. Requirements

## 2. Rules and reasons

Contract: design/components/quiz.json

Questions come from an AEM content fragment, fetched at load through the
AEM publish persisted query `frescopa/QuizByPath` (dynamic-features.md row
a-aem-graphql-offers: embed-passthrough, the same endpoint the source calls).

Authored structure (as the source authors it): one row, one cell holding a link to the
quiz content fragment, e.g. `/content/dam/frescopa/en/quiz/coffee-profile`.

State machine (source blocks/quiz/quiz-module.js): clicking an option advances one step;
a question whose options are all min/max pairs renders range sliders with a
"Get Your Results" CTA; after the last question the result panel (profile by the first
answer, a sign-in form that does not submit — the source's handleLogin is a TODO, and
"Restart Quiz") replaces the step. Regular questions are patched in place (container,
heading, option buttons by index), as the source's Preact diff does, so only buttons
beyond the previous count replay the fade-in.

@ew-exempt question, option and result texts are content-fragment data (edited in the
AEM content fragment editor), not document text; the only authored node is the CF link.
