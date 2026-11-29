# Spec — "The Caribbean Comeback"

The grading contract for this article. Graders (human or agent) work from this document and the article alone: intent, definitions, ground truth, and the checks live here, not in anyone's memory of the drafting process. The iteration loop: draft a change → run the gates (§5.1–5.3) → run the signals (§5.4–5.5) blind → accept the change only if all gates pass and the signals do not regress → log results and soft spots in §7. The author of a change never grades it.

Status: adopted Nov 29, 2026 (EJ). Metrics set chosen by EJ the same day. Format follows `src/app/articles/SPEC-TEMPLATE.md`.

## 1. Intent

- **What it is:** a light, informational, one-page essay for ayhota.com, written from Aruba. Personal observation (a beach full of Massachusetts plates) opens into federal flight data.
- **Audience:** general readers, Boston-flavored. No assumed knowledge — any industry term the piece relies on (e.g. "charter") is explained in-line.
- **Through-line (one sentence):** Florida owned Boston's beach traffic; the Caribbean's share collapsed when the travel-agency/charter model died after 9/11 and online booking replaced it; scheduled airlines (JetBlue, then Delta) rebuilt the routes from ~2009; San Juan is the exception, revived by a monopoly bust rather than charter replacement.
- **The lede's question** — is Aruba Boston's new top destination, or is the author late to the party? — must be paid off by the end. (Answer: late; the scene is a revival.)

## 2. Intended summary

What a cold reader's two-sentence summary should amount to. The summary check (§5.4) grades against this text.

> Boston's beach traffic is shifting from Florida to the Caribbean: Florida's share of Logan's beach traffic fell from 69% to 60.5% between 2018 and 2025 while the Caribbean's rose from 11% to 18.6%. It's a revival, not a new trend — the Caribbean held a fifth of the market in 2000, lost it when the travel-agency charter model collapsed after 9/11, and won it back as scheduled airlines rebuilt the routes from 2009; San Juan is the exception, booming on new-carrier competition instead of charter replacement.

## 3. Facts, definitions, and ground truth

Graders fact-check against these definitions, not their own assumptions.

- **Dataset of record:** BTS T-100 Segment (all carriers), nonstop passengers between Boston Logan (BOS) and each destination, both directions combined, calendar years 2000–2025.
- **Florida** = Orlando (MCO), Miami (MIA), Fort Lauderdale (FLL), Tampa (TPA), Fort Myers (RSW), West Palm Beach (PBI).
- **Beach-traffic denominator** (share figures) = 23 warm-weather destinations: the Florida six, the Caribbean eleven below, plus San Diego, Jacksonville, Charleston, Savannah, Sarasota, Santiago (STI).
- **"The Caribbean" in share figures** = San Juan, Aruba, Cancún, Punta Cana, Santo Domingo (the five substantial markets) over that denominator. First mention in the article names the bucket "the Caribbean and Mexico" (Cancún is in it); later references say "the Caribbean" or "theirs."
- **Traffic and growth figures** cover all eleven Caribbean destinations: the five above plus Bermuda, Nassau, Montego Bay, Providenciales, St. Thomas, St. Maarten.
- **Known data defect:** Omni Air International's 2000 Boston–Aruba filing duplicates one month four times. Use the corrected figure (142,411) wherever 2000 Aruba or Caribbean totals are checked.
- **Anchors:** destination growth is measured from 2009 (the region's post-charter bottom); share change is measured from 2018 (the share's trough). San Juan is excluded from the growth chart on purpose — its mechanism differs and it has its own section.

## 4. Constraints and voice

- **Length:** one page, roughly 600 words of prose. Charts carry detail so prose doesn't have to.
- **Every quantitative claim** must verify against the dataset of record. **No causal claim the data can't support.**
- **Voice:** direct, dry, plainspoken. No stock phrases ("zoom out…"), no throat-clearing superlatives, no filler intensifiers.
- **Simplify by deleting** rather than annotating or glossing.
- **No correction acknowledgments** — the piece was never published in any earlier form, so nothing needs confessing.

## 5. Metrics (EJ's set, Nov 29, 2026)

Gates must pass before signals are run. A change is accepted only if all gates pass and the signals do not regress.

### 5.1 Fact / claim checking — gate

Every claim in the text is inventoried and checked: quantitative claims against the dataset of record (per §3 definitions), non-quantitative claims (events, dates, causal assertions) for support. Bar: **all claims supported**; a claim that is directionally right but reads stronger than the data counts as a failure to fix or soften.

### 5.2 Internal consistency — gate

The same quantity reads the same everywhere it appears (text and charts); category labels name one bucket, defined once (§3); no statement contradicts another, including the charts' text alternatives.

### 5.3 Grammar / structure — gate

Zero mechanical errors (grammar/spelling pass). Structure: every section serves the through-line, in an order a cold reader can follow; nothing is present that the argument doesn't use downstream.

### 5.4 Comprehension / summary check — signal

A fresh grader reads only the article, then (a) answers the §6 quiz — score = fraction correct against the given answers; (b) writes a two-sentence summary, compared against §2 for the intended message. Run blind: the grader sees neither this spec's other sections nor any drafting history. (The quiz and §2 are shown to the grader only after it has read the article.)

### 5.5 Pairwise comparison — signal

Two versions of the piece, blind and order-randomized, judged against §1 and §4: which better lands the through-line, in the specified voice, at the specified length? Repeated judgments, majority wins. An edit is accepted only on a win outside the noise band; ties keep the incumbent.

## 6. Comprehension questions and answers

1. **What changed between Florida and the Caribbean in Boston's beach traffic, and over what period?** Florida's share fell 69% → 60.5% (2018–2025); the Caribbean's rose 11% → 18.6%.
2. **Since when has the Caribbean been growing, and roughly how fast vs. Florida?** Since ~2009. Big markets up 3–5.6× (Punta Cana and Santo Domingo more than fivefold); Florida 1.9×, nearly all of it before 2020.
3. **Why did the Caribbean collapse after 2000?** Trips were agency-sold charter packages; 9/11 killed the agencies, online booking made the model obsolete, and almost no scheduled service existed underneath.
4. **Why didn't Florida collapse the same way?** Its trips were always ordinary bookable scheduled flights — its sales model never broke.
5. **Why is San Juan's story different?** Never a charter route — American's scheduled market. It fell via American's retrenchment/exit and Hurricane Maria, and boomed via new-carrier competition (Spirit 2020, Frontier 2022, Delta 2023), peaking in 2024.
6. **Is the Caribbean's current share a record?** No — 18.6% is still about a point below 2000's 19.5%, though volume is more than double.
7. **The lede asks whether the author is late to the party. What does the piece conclude?** Yes — the Aruba scene is a revival of the pre-2000 pattern, not a new trend.

## 7. Known soft spots (open as of adoption)

From the first claim-check run against this spec (19 of 21 quantitative claims verify exactly):

1. *"The Caribbean's traffic bottomed out in 2009"* — the trough was a flat 2002–2008 plateau (ex-San Juan ~428–445K/yr); 2009 is the first growth year, and the all-destination total bottomed in 2011–12. Precise version: "the slide ended around 2009."
2. *"Share sagged into the low teens for over a decade"* — the series runs 11.2–16.0% (median ~13%); fits most years, 2010 is an outlier. Defensible, borderline.

Graders should keep flagging these until EJ rules on them.
