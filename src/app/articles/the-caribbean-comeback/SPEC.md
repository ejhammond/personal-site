# Spec — "The Caribbean Comeback"

The grading contract for this article. Graders (human or agent) work from this document and the article alone: intent, definitions, ground truth, and the checks live here, not in anyone's memory of the drafting process. The iteration loop: draft a change → run the gates (JUDGE.md §1–§4) → run the signals (JUDGE.md §5–§6) blind → accept the change only if all gates pass and the signals do not regress → log results and soft spots in §8. The author of a change never grades it. Open feedback (JUDGE.md §7) runs alongside the loop and is advisory only — it feeds the writer, never the acceptance decision.

Status: adopted Nov 29, 2026 (EJ). Metrics set chosen by EJ the same day. Format follows `src/app/articles/SPEC-TEMPLATE.md`.

## 1. Intent

- **What it is:** a light, informational, one-page essay for ayhota.com, written from Aruba. Personal observation (lots of visitors from MA) opens into federal flight data.
- **Audience:** general readers, Boston-flavored. No assumed knowledge — any industry term the piece relies on (e.g. "charter") is explained in-line.
- **Through-line (one sentence):** Florida owned Boston's beach traffic; the Caribbean's share collapsed when the travel-agency/charter model died after 9/11 and online booking replaced it; scheduled airlines (JetBlue, then Delta) rebuilt the routes from ~2009; San Juan is the exception, dropped by American Airlines and picked up again by others.
- **The lede:** is Aruba becoming more popular? **The payoff:** yes — and it's an interesting comeback story, not a new arrival.

## 2. Outline

1. **Lede (from Aruba):** a beach full of Massachusetts visitors prompts the question — is Aruba becoming more popular? The data pull (BTS T-100, every nonstop passenger out of Logan back to 2000) widens it: the whole Caribbean is surging, and Florida has nearly stopped growing.
2. **The share shift:** 2018 → 2025 — Florida 69% → 60.5% of Logan's beach traffic; the Caribbean and Mexico 11% → 18.6%.
3. **The longer build (growth chart):** the growth runs from 2009, not 2018 — Punta Cana and Santo Domingo up more than fivefold, Cancún nearly fourfold, Aruba threefold; Florida's 1.9× came almost all before 2020 (record 2024, slipped 2025) while the Caribbean sets a new record every year since 2022.
4. **The puzzle (traffic chart, San Juan in):** add it all up, though, and the Caribbean's total barely moves for over a decade — 828,721 passengers in 2005, 950,423 in 2018. JetBlue had been adding Caribbean flights since the mid-2000s. So why is the line flat until 2018?
5. **The reveal (traffic chart, San Juan out):** one market was hiding the growth. Without San Juan, the Caribbean climbs almost every year from 2009 — off a flat plateau of ~430–445K a year through 2008, to 720,587 by 2018 (+66% from 2005) — while San Juan itself fell 394,744 → 229,836, canceling it out. San Juan is a different beast; its story is told last.
6. **"So what's going on here?" — the old world:** in 2000 the Caribbean already held 19.5% of the beach traffic. Trips were agency-sold charter packages — half the Caribbean's passengers on charters, near-total to Aruba, Cancún, and Punta Cana, and exactly 985 scheduled Boston–Aruba passengers in all of 2000.
7. **The collapse:** 9/11 kills the travel agencies; online booking is why the model never returns. Florida is immune — its trips were always ordinary bookable flights. The Caribbean's share sags into the low teens for over a decade.
8. **The rebuild:** JetBlue builds the routes from the mid-2000s, Delta follows much later — the scheduled airlines replace the charter market. That is the 2009 growth from beat 5, the growth San Juan spent a decade hiding.
9. **"San Juan is a different story" (San Juan chart):** never a charter route — American's scheduled market (448K in 2000). Retrenchment and exit ~2011, a JetBlue plateau, Maria knocks it to 230K in 2018; then Spirit (2020), Frontier (2022), and Delta (2023) bust the monopoly — departures nearly double, all-time high 635K in 2024. Domestic ease: no passport, no currency exchange.
10. **Close / payoff:** the share has climbed back to 18.6%, within a point of its 2000 mark, on more than double the volume — yes, Aruba is becoming more popular, and it's a comeback, not a new arrival.

## 3. Intended summary

What a cold reader's two-sentence summary should amount to. The summary check (JUDGE.md §5) grades against this text.

> Boston's beach traffic is shifting from Florida to the Caribbean: Florida's share of Logan's beach traffic fell from 69% to 60.5% between 2018 and 2025 while the Caribbean's rose from 11% to 18.6%. It's a revival, not a new trend — the Caribbean held a fifth of the market in 2000, lost it when the travel-agency charter model collapsed after 9/11, and won it back as scheduled airlines rebuilt the routes from 2009, a comeback San Juan's long decline hid in the totals until 2018; San Juan is the exception, booming after it was dropped by American Airlines and picked up later by others.

## 4. Facts, definitions, and ground truth

Graders fact-check against these definitions, not their own assumptions.

- **Dataset of record:** BTS T-100 Segment (all carriers), nonstop passengers between Boston Logan (BOS) and each destination, both directions combined, calendar years 2000–2025.
- **Florida** = Orlando (MCO), Miami (MIA), Fort Lauderdale (FLL), Tampa (TPA), Fort Myers (RSW), West Palm Beach (PBI).
- **Beach-traffic denominator** (share figures) = 23 warm-weather destinations: the Florida six, the Caribbean eleven below, plus San Diego, Jacksonville, Charleston, Savannah, Sarasota, Santiago (STI).
- **"The Caribbean" in share figures** = San Juan, Aruba, Cancún, Punta Cana, Santo Domingo (the five substantial markets) over that denominator. First mention in the article names the bucket "the Caribbean and Mexico" (Cancún is in it); later references say "the Caribbean" or "theirs."
- **Traffic and growth figures** cover all eleven Caribbean destinations: the five above plus Bermuda, Nassau, Montego Bay, Providenciales, St. Thomas, St. Maarten.
- **Known data defect:** Omni Air International's 2000 Boston–Aruba filing duplicates one month four times. Use the corrected figure (142,411) wherever 2000 Aruba or Caribbean totals are checked.
- **Anchors:** destination growth is measured from 2009 (the region's post-charter bottom); share change is measured from 2018 (the share's trough). Charts: the growth chart (destination multiples since 2009) excludes San Juan; the two traffic charts show the eleven-destination total with San Juan (flat 2005–2018: 828,721 → 950,423) and without it (plateau ~430–445K/yr through 2008, then growth from 2009: 496,070 → 720,587 by 2018). San Juan's own masking figures: 394,744 (2005) → 229,836 (2018).
- **Ground-truth figures graders may need:** in 2000, ~50% of the Caribbean's Boston passengers flew charters (service class L); to Aruba, Cancún, and Punta Cana the charter share was near-total; scheduled (class F) Boston–Aruba passengers in 2000 totaled exactly 985; Boston–San Juan departures were 2,135 in 2019 and 4,039 in 2024 (nearly double).

## 5. Constraints and voice

Standing voice and constraint rules live in `src/app/articles/STYLE.md` and apply in full. What is unique to this piece:

- **Length:** one page, roughly 800 words of prose. Charts carry detail so prose doesn't have to.

## 6. Grading

Grading follows `src/app/articles/JUDGE.md` — the judge receives JUDGE.md, this spec, and the article, and runs its six checks (fact/claim checking, internal consistency, grammar/structure, and spec adherence as gates; comprehension/summary and pairwise comparison as signals). This spec supplies the inputs those checks need: §1 intent, §2 outline, §3 intended summary, §4 ground truth, §5 constraints, §7 quiz. No per-article exceptions. Soft spots from grading runs live in §8.

## 7. Comprehension questions and answers

1. **What changed between Florida and the Caribbean in Boston's beach traffic, and over what period?** Florida's share fell 69% → 60.5% (2018–2025); the Caribbean's rose 11% → 18.6%.
2. **Since when has the Caribbean been growing, and roughly how fast vs. Florida?** Since 2009 — everywhere except San Juan. Ex-San Juan traffic grew almost every year from 2009 (plateau ~430–445K before; 721K by 2018); the combined total looks flat until 2018 only because San Juan's fall (395K → 230K) masked the growth. Big markets up 3–5.5× since 2009; Florida 1.9×, nearly all of it before 2020.
3. **Why did the Caribbean collapse after 2000?** Trips were agency-sold charter packages; 9/11 killed the agencies, online booking made the model obsolete, and almost no scheduled service existed underneath.
4. **Why didn't Florida collapse the same way?** Its trips were always ordinary bookable scheduled flights — its sales model never broke.
5. **Why is San Juan's story different?** Never a charter route — American's scheduled market. It fell via American's retrenchment/exit and Hurricane Maria, and boomed via new-carrier competition (Spirit 2020, Frontier 2022, Delta 2023), peaking in 2024.
6. **Is the Caribbean's current share a record?** No — 18.6% is still about a point below 2000's 19.5%, though volume is more than double.
7. **Is Aruba becoming more popular?** Yes — and it's a comeback story, not a new arrival: Aruba was a major Boston market in 2000, lost that when the charter model collapsed, and has rebuilt to near its old share on more than double the volume.

## 8. Known soft spots (open as of adoption)

From the first claim-check run against this spec (19 of 21 quantitative claims verify exactly):

1. *"The Caribbean's traffic bottomed out in 2009"* — the trough was a flat 2002–2008 plateau (ex-San Juan ~428–445K/yr); 2009 is the first growth year, and the all-destination total bottomed in 2011–12. Precise version: "the slide ended around 2009."
2. *"Share sagged into the low teens for over a decade"* — the series runs 11.2–16.0% (median ~13%); fits most years, 2010 is an outlier. Defensible, borderline.

Graders should keep flagging these until EJ rules on them.
