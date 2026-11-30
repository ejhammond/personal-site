# Judge — how to grade an article

The standing grading method for every article on ayhota.com. It lives here once, so article specs don't clone it.

## Inputs and rules of engagement

- A judge receives exactly four things: **this file, STYLE.md (standing voice and constraints), the article's SPEC.md, and the article.** Nothing else — no drafting history, no author commentary, no earlier versions (pairwise excepted: both versions are provided, blind).
- **The author of a change never grades it.** If you wrote or edited the text in front of you, hand the grading to a fresh judge.
- Gates run first, in order (§1–§4). Signals (§5–§6) run only on versions that pass all gates.
- Findings quote exact phrases. The report gives verdicts and evidence; it never rewrites the article. Editors and EJ act on the report.
- New borderline items discovered while grading are proposed as additions to the spec's §8 (known soft spots); graders keep flagging §8 items until EJ rules on them.

## 1. Fact / claim checking — gate

Build a **claim inventory**: every number, multiple, date, named event, and causal assertion in the text, including claims made by charts and their text alternatives. Check each against the spec's §4 (sources of record, definitions, known defects, conventions — grade against those definitions, not your own assumptions).

Verdict per claim: **supported** / **unsupported** / **overreads** (directionally right but reads stronger than the evidence — counts as unsupported).

**Bar: every claim supported.** Output: the full inventory with verdicts; failures quoted exactly.

## 2. Internal consistency — gate

List every quantity that appears more than once — across prose, charts, captions, and text alternatives — and compare the values. Check every category label against the spec's §4 definitions (one bucket, one name, defined once). Check statements against each other for contradiction.

**Bar: no mismatches, no contradictions.**

## 3. Grammar / structure — gate

**Grammar:** a mechanical pass (grammar/spelling). Bar: zero errors.

**Structure:** for each section, name the work it does for the through-line (spec §1). A section the argument doesn't use downstream is a finding. (Whether the piece adheres to the spec — hook and payoff included — is graded in §4.)

**Bar: zero mechanical errors, no orphan sections.**

## 4. Spec adherence — gate

Walk the article's SPEC.md section by section and verify the writing adheres to it **directly** — not approximately, and not only where another check happens to look. Build an adherence checklist: one line per spec element, each with a verdict — **honored / violated / absent** — quoting the article for every non-honored item (or noting the absence).

- **Spec §1 (intent):** every clause of the through-line is actually made by the article's argument. The lede poses the question §1 specifies and the closing delivers the payoff §1 specifies — flag it when the article answers a differently-framed question than the spec poses, even if the answer would satisfy both. The piece also matches §1's "what it is" and audience (a spec that calls for a light one-pager fails a text that reads as a technical brief).
- **Spec §2 (outline):** the article's structure follows the outline — every plot point present, in the outline's order, and nothing structural the outline doesn't call for. A missing beat is absent; an unlisted section is violated.
- **Spec §3 (intended summary):** every clause has a textual basis in the article — stated or unmistakably implied. A clause a reader could only learn from the spec itself is absent.
- **Spec §4 (definitions):** buckets, terms, and anchors are used exactly as defined — no label doing double duty, no figure computed on a different basis than the spec's.
- **Spec §5 (constraints) and STYLE.md:** length within the stated budget; every per-article must and must-not honored; STYLE.md's standing rules checked as a list, not by impression.

**Bar: no violated and no absent elements.**

## 5. Comprehension / summary check — signal

Protocol, in this order:

1. Read **only the article**. Do not open the spec yet.
2. Write a two-sentence summary of the piece, in your own words.
3. Answer the spec's §7 quiz from the article alone. (You may be given the questions without the answers at this stage.)
4. Only then open the spec: score the quiz against §7's answers (score = fraction correct), and grade your summary against §3 clause by clause — which intended clauses survived, which are missing, and any claim you took away that §3 does not intend (a **distortion** — report it verbatim).

**Output: quiz score, clauses present / missing, distortions.**

## 6. Pairwise comparison — signal

Two versions of the piece, labeled A and B with the assignment randomized per judgment, and no indication of which is newer. Judge against the spec's §1 (through-line, payoff), the spec's §5 (per-article constraints), and STYLE.md (standing voice): which version better lands the intended message, in the intended voice, at the intended length?

Run at least three independent judgments and report the split (e.g. 3–0, 2–1). A one-judgment margin is within the noise band and counts as a tie.

**Output: the split, and the deciding reasons quoted from both versions.**

## 7. Open feedback — advisory, never scored

The checks above can only reject regressions; by themselves they make a piece *correct*, never better than correct. This phase is the forward driver.

**Protocol:** same inputs and blindness as the other phases (this file, STYLE.md, the spec, the article — nothing else, no drafting history). Run it on a version that passes the gates. Read the piece as a reader, for general quality, style, and readability: pacing, rhythm, prose working harder than it needs to, passages that gesture instead of say, anything a good reader would stumble on that no rule names yet.

**Output:** a short list of observations, each quoting the passage and naming the cost to the reader. **No scores, no verdicts, no pass/fail — and no effect on the acceptance rule.** The list goes to the writer for consideration; the writer decides what to act on, and any resulting edit re-enters the normal loop (gates, signals, pairwise) like any other change.

**Graduation:** when the same observation recurs across drafts or pieces, propose it to EJ as a STYLE.md rule. That is how taste becomes criteria: this phase finds it, EJ rules on it, and from then on the gates enforce it.

## Acceptance rule

A change is accepted if and only if: all four gates pass on the new version, **and** the comprehension/summary check does not regress against the incumbent, **and** pairwise prefers the new version outside the noise band. Ties keep the incumbent. Open feedback (§7) never accepts or rejects a change.

## Reporting

One report per grading run: per-check verdicts, the claim inventory, the adherence checklist, findings with exact quotes, signal scores, and proposed §8 additions. The §7 open-feedback list is reported in its own section, clearly marked advisory. File it where the spec's process says (default: alongside the article's working notes); EJ sees the verdicts and any gate failures.
