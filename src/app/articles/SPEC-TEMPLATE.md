# Article spec — TEMPLATE

Copy this file to `src/app/articles/<slug>/SPEC.md` when an article is commissioned, and fill it in before or alongside the first draft. Replace every *italic guidance line* with real content; delete the guidance when done. Sections marked **[standing]** carry EJ's defaults — keep them unless the article genuinely needs an exception, and note the exception in the spec.

## How this spec is used

The spec is the grading contract for the article. Graders (human or agent) work from the spec and the article alone — intent, definitions, ground truth, and checks live in the spec, not in anyone's memory of the drafting process. The iteration loop: draft a change → run the gates (§5.1–5.3) → run the signals (§5.4–5.5) blind → accept the change only if all gates pass and the signals do not regress → log results and soft spots in §7. The author of a change never grades it.

Status: *draft / adopted (date, by whom).*

## 1. Intent

- **What it is:** *genre, venue, and the one-line premise.*
- **Audience:** *who it's for, what they know, what they don't. Terms the piece relies on are explained in-line or listed here.*
- **Through-line (one sentence):** *the single claim the whole piece serves. If it takes two sentences, the piece has two through-lines — pick one.*
- **Hook and payoff:** *the question or promise the opening makes, and the answer the ending must deliver. An opening that isn't paid off is a defect (§5.3).*

## 2. Intended summary

*The two sentences a cold reader's summary should amount to. The summary check (§5.4) grades against this text, so write it as the message you want received — not as a teaser.*

> *Sentence one: the finding. Sentence two: why it's true / why it matters.*

## 3. Facts, definitions, and ground truth

*Everything a grader needs to fact-check without inventing assumptions:*

- **Sources of record:** *the datasets, documents, or firsthand knowledge claims are checked against. Link or path where possible.*
- **Definitions:** *every bucket, category, or term of art the piece uses, defined once. If a label covers more than its plain meaning (a region that includes a neighboring country, a "market" that means six airports), say so here.*
- **Known defects in the sources:** *bad rows, duplicated filings, stale figures — and the corrected values graders should use.*
- **Conventions:** *anchor years, units, rounding, and anything else a checker could reasonably get "wrong" by doing it differently.*

## 4. Constraints and voice

- **Length:** *word budget for prose. Charts and images carry detail so prose doesn't have to.*
- **Claim discipline [standing]:** every quantitative claim must verify against the sources of record; no causal claim the evidence can't support; a claim that is directionally right but reads stronger than the evidence counts as unsupported.
- **Voice [standing]:** direct, dry, plainspoken. No stock phrases, no throat-clearing superlatives, no filler intensifiers. Struck words and phrases are added here as EJ strikes them.
- **Simplify by deleting [standing]:** rather than annotating, glossing, or hedging in-line.
- **No correction acknowledgments [standing]:** an unpublished draft needs no confessions; fix silently.
- *Per-article additions: anything this piece specifically must do or avoid.*

## 5. Metrics [standing]

Gates must pass before signals are run. A change is accepted only if all gates pass and the signals do not regress.

### 5.1 Fact / claim checking — gate

Every claim in the text is inventoried and checked: quantitative claims against the sources of record (per §3), non-quantitative claims (events, dates, causal assertions) for support. Bar: **all claims supported.**

### 5.2 Internal consistency — gate

The same quantity reads the same everywhere it appears (text, charts, captions, text alternatives); category labels name one bucket, defined once (§3); no statement contradicts another.

### 5.3 Grammar / structure — gate

Zero mechanical errors (grammar/spelling pass). Structure: every section serves the through-line, in an order a cold reader can follow; nothing is present that the argument doesn't use downstream; the §1 payoff is delivered.

### 5.4 Comprehension / summary check — signal

A fresh grader reads only the article, then (a) answers the §6 quiz — score = fraction correct against the given answers; (b) writes a two-sentence summary, compared against §2 for the intended message. Run blind: the grader sees neither the rest of this spec nor any drafting history. (The quiz and §2 are revealed only after the grader has read the article.)

### 5.5 Pairwise comparison — signal

Two versions of the piece, blind and order-randomized, judged against §1 and §4: which better lands the through-line, in the specified voice, at the specified length? Repeated judgments, majority wins. An edit is accepted only on a win outside the noise band; ties keep the incumbent.

## 6. Comprehension questions and answers

*Five to eight questions a reader who understood the piece can answer from the article alone. Answers are ground truth, in the piece's own numbers and terms. Cover: the main change/finding, the mechanism, the exception or nuance, and the payoff.*

1. **Question?** Answer.
2. **Question?** Answer.

## 7. Known soft spots

*A running log from grading runs: claims that are borderline, structure that graders keep flagging, open questions for EJ. Graders keep flagging listed items until EJ rules on them; rulings are recorded here and the item is struck.*

1. *None yet.*
