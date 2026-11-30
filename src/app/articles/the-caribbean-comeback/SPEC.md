# Spec — "The Caribbean Comeback"

The grading contract for this article. Graders (human or agent) work from this document and the article alone: intent, definitions, ground truth, and the checks live here, not in anyone's memory of the drafting process. The iteration loop: draft a change → run the gates (JUDGE.md §1–§4) → run the signals (JUDGE.md §5–§6) blind → accept the change only if all gates pass and the signals do not regress → log results and soft spots in §8. The author of a change never grades it. Open feedback (JUDGE.md §7) runs alongside the loop and is advisory only — it feeds the writer, never the acceptance decision.

Status: adopted Nov 29, 2026 (EJ). Metrics set chosen by EJ the same day. Format follows `src/app/articles/SPEC-TEMPLATE.md`.

## 1. Intent

- **What it is:** a light, informational, one-page essay for ayhota.com, written from Aruba. Personal observation (lots of visitors from MA) opens into federal flight data.
- **Audience:** general readers, Boston-flavored. No assumed knowledge — any industry term the piece relies on (e.g. "charter") is explained in-line.
- **Through-line (one sentence):** Florida owned Boston's beach traffic; the Caribbean's share collapsed when the travel-agency/charter model died after 9/11 and online booking replaced it; scheduled airlines (JetBlue, then Delta) rebuilt the routes from ~2009; San Juan is the exception, dropped by American Airlines and picked up again by others.
- **The lede:** is Aruba the new go-to beach destination for MA residents? **The payoff:** yes — and it's an interesting comeback story, not a new arrival.

## 2. Outline

1. **Lede (from Aruba):** a beach full of Massachusetts visitors prompts the question — is Aruba the new go-to beach destination for MA residents? The data pull (BTS T-100, every nonstop passenger in and out of Logan back to 2000) widens it: the whole Caribbean is surging, and Florida has plateaued.
2. **The share shift:** from their low point of 11% in 2018 the Caribbean and Mexico now account for 18.6% of beach trips.
3. **The growth trend:** the entire industry is growing but the Caribbean and Mexico flights are growing much faster.
4. **The fall before the rise:** Surprisingly, the Caribbean and Mexico actually had an even bigger share of flights in 2000 but the market collapsed in two key ways. Many destinations relied on charters booked through travel agencies which disappeared after 9/11 and never came back because of the availability of Internet booking. And American Airlines slowly reduced its flights to the most popular Caribbean location: San Juan. 
5. **The rebuild:** the scheduled airlines replace the charter market and pick up what American abandoned. 
6. **Close / payoff:** the share has climbed back to 18.6%, within a point of its 2000 mark, but with higher volume and shows no signs of slowing down. 

## 3. Intended summary

What a cold reader's two-sentence summary should amount to. The summary check (JUDGE.md §5) grades against this text.

> Boston's beach traffic is shifting from Florida to the Caribbean: Florida's share of Logan's beach traffic fell from 69% to 60.5% between 2018 and 2025 while the Caribbean's rose from 11% to 18.6%. It's a revival, not a new trend — the Caribbean held a fifth of the market in 2000, lost it when the travel-agency charter model collapsed after 9/11, and won it back as scheduled airlines rebuilt the routes from 2009.

## 4. Facts, definitions, and ground truth

Graders fact-check against these definitions, not their own assumptions.

- **Dataset of record:** BTS T-100 Segment (all carriers), nonstop passengers between Boston Logan (BOS) and each destination, both directions combined, calendar years 2000–2025.
- **Florida** = Orlando (MCO), Miami (MIA), Fort Lauderdale (FLL), Tampa (TPA), Fort Myers (RSW), West Palm Beach (PBI).
- **Beach-traffic denominator** (share figures) = 23 warm-weather destinations: the Florida six, the Caribbean eleven below, plus San Diego, Jacksonville, Charleston, Savannah, Sarasota, Santiago (STI).
- **"The Caribbean" in share figures** = San Juan, Aruba, Cancún, Punta Cana, Santo Domingo (the five substantial markets) over that denominator. First mention in the article names the bucket "the Caribbean and Mexico" (Cancún is in it); later references say "the Caribbean" or "theirs."
- **Traffic and growth figures** cover all eleven Caribbean destinations: the five above plus Bermuda, Nassau, Montego Bay, Providenciales, St. Thomas, St. Maarten.
- **Known data defect:** Omni Air International's 2000 Boston–Aruba filing duplicates one month four times. Use the corrected figure (142,411) wherever 2000 Aruba or Caribbean totals are checked.
- **Charts (EJ, Nov 30, 2026):** three — the growth chart (2009 anchor, San Juan excluded, footnote says so); an early share chart for the 2000-vs-now comparison, carrying a dashed reference line at the 2000 level (19.5%) and endpoint labels only; and a later share chart annotated with the turning points (2001, 2006, 2011, 2018).
- **Anchors:** destination growth is measured from 2009 (the region's post-charter bottom); share change is measured from 2018 (the share's trough). The growth chart (destination multiples since 2009) excludes San Juan — its mechanism differs (American's pullback, then a monopoly bust) and the text folds it into the fall and the rebuild. San Juan's key figures: 447,653 passengers (2000), 229,836 (2018 trough), 635,125 (2024 all-time high). After American's exit (~2011), San Juan plateaued at roughly 260–300K passengers a year under JetBlue (actual band 258–301K, 2012–2017). The Caribbean set a new all-time traffic record every year from 2022 through 2025 (true on both the five- and eleven-destination bases). American's exit year, verified: 2011 was its final, partial year on Boston–San Juan (183 departures, 30,500 passengers), with zero American service from 2012 — the article's "exited around 2011" is the grounded framing.
- **Ground-truth figures graders may need:** in 2000, charters (service class L) carried effectively all of the big leisure markets' Boston passengers — all but ~500 of 314,369 across Aruba, Cancún, Punta Cana, and Santo Domingo (San Juan excluded; it was an ordinary scheduled route, ~1% charter); charters were 72% of the Caribbean's passengers excluding San Juan and 39% overall; scheduled (class F) Boston–Aruba passengers in 2000 totaled exactly 985; in 2000 the scheduled carriers on Boston–Caribbean routes were American (370,789 passengers, mostly San Juan; 706 of the Aruba 985) and TWA (120,456; the other 279 to Aruba), plus Delta to Bermuda only (99,711); Boston–San Juan departures were 2,135 in 2019 and 4,039 in 2024 (nearly double); JetBlue's first Boston–Caribbean service appears in the data in 2006 (Nassau, San Juan), adding Aruba, Bermuda, and Cancún in 2007 and most remaining markets by 2011; Delta's Caribbean build from Boston starts with Aruba in 2018 (it had only token Bermuda/Nassau service in 2000–01).

## 5. Constraints and voice

Standing voice and constraint rules live in `src/app/articles/STYLE.md` and apply in full. What is unique to this piece:

- **Length:** one page, roughly 600 words of prose. Charts carry detail so prose doesn't have to.

## 6. Grading

Grading follows `src/app/articles/JUDGE.md` — the judge receives JUDGE.md, this spec, and the article, and runs its six checks (fact/claim checking, internal consistency, grammar/structure, and spec adherence as gates; comprehension/summary and pairwise comparison as signals). This spec supplies the inputs those checks need: §1 intent, §2 outline, §3 intended summary, §4 ground truth, §5 constraints, §7 quiz. No per-article exceptions. Soft spots from grading runs live in §8.

## 7. Comprehension questions and answers

1. **What changed between Florida and the Caribbean in Boston's beach traffic, and over what period?** Florida's share fell 69% → 60.5% (2018–2025); the Caribbean's rose 11% → 18.6%.
2. **Since when has the Caribbean been growing, and roughly how fast vs. Florida?** Since 2009. Big markets up 3–5.5× since 2009; Florida 1.9×, nearly all of it before 2020.
3. **Why did the Caribbean collapse after 2000?** Trips were agency-sold charter packages; 9/11 killed the agencies, online booking made the model obsolete, and almost no scheduled service existed underneath.
4. **Why didn't Florida collapse the same way?** Its trips were always ordinary bookable scheduled flights — its sales model never broke.
5. **Why is San Juan's story different?** Never a charter route — American's scheduled market. It fell via American's pullback and exit (~2011) and Hurricane Maria (trough 2018), not the charter collapse.
6. **Is the Caribbean's current share a record?** No — 18.6% is still about a point below 2000's 19.5%, though volume is more than double.
7. **Is Aruba the new go-to beach destination for Massachusetts?** It's a comeback story, not a new arrival: Aruba was a major Boston market in 2000, lost that when the charter model collapsed, and has since rebuilt to more than double its 2000 traffic.

## 8. Known soft spots

From the first claim-check run against this spec (19 of 21 quantitative claims verify exactly). **Both items were closed as moot on Nov 29, 2026 (EJ): the six-beat rewrite removed both sentences from the article.** If either phrasing returns in a future draft, graders should flag it again.

1. *"The Caribbean's traffic bottomed out in 2009"* — the trough was a flat 2002–2008 plateau (ex-San Juan ~428–445K/yr); 2009 is the first growth year, and the all-destination total bottomed in 2011–12. Precise version: "the slide ended around 2009." **Closed — the claim no longer appears.**
2. *"Share sagged into the low teens for over a decade"* — the series runs 11.2–16.0% (median ~13%); fits most years, 2010 is an outlier. Defensible, borderline. **Closed — the claim no longer appears.**

**Ruling — Nov 30, 2026 (EJ):** EJ's own line edits to the article stand as written, idioms included; STYLE.md's voice section was updated the same day to capture his voice rather than suppress it, so author-chosen idioms are no longer a §4 gate item. Victor's factual corrections to those edits stand as well: Maria dated 2017 with the trough in 2018, "every year" dropped from the market-growth claim (2020 fell), the 2000 scheduled-airline parenthetical corrected to the period-accurate carriers (American, TWA), the growth range corrected to 3–5.5×, and "all" dropped from the Florida sentence. EJ also confirmed the dropped absolute figures were intentional — relative figures drive the point for the intended audience — recorded as a standing rule in STYLE.md; the 230,000 trough figure Victor had restored was removed again on that principle. Two further borderline items from the closing judge round are ruled the same day (EJ): "(American, basically)" stands as written — TWA is glossed out of the parenthetical for recognizability, with the full carrier ground truth kept in §4 — and "Most Boston–Caribbean travel in 2000 was arranged through travel agencies" stands as written. Graders should not re-flag either wording. Later the same day EJ settled the parenthetical as "(American, Delta, etc.)": its job is to clarify for readers what a scheduled airline is (the sentence's "regular, bookable flight" carries the definition), not to enumerate who had 2000 Caribbean traffic. Delta is recognizable and did fly scheduled Boston–Bermuda in 2000 (99,711 passengers), inside the article's Caribbean set. JetBlue was considered and rejected — it did not serve Boston until 2004, which would contradict the article's own mid-2000s line. EJ's sector-wide rock-bottom line also stands, with "share" made explicit: the Caribbean's share of Boston's beach traffic bottomed in 2018 (11.2%, the series low); raw traffic did not (2012 and 2020 were lower). EJ also ruled (Nov 30, 2026) that the §3 summary's San Juan boom clause is dropped — the simpler second draft stands as written. The boom specifics (Spirit 2020, Frontier 2022, Delta 2023, the 2024 all-time high) remain verified ground truth in §4 but are no longer promised content, and quiz Q5 is graded on the fall only.
