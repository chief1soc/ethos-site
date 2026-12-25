# Ethos Creative Works: Cross-Exam Review (Grok → Gemini → Claude)

Reviewer #3 notes on the public GitHub and LinkedIn snapshot. Checked against `ethos-site` at `main` commit `246b962` (V10e), 2026-12-25. No files were rewritten as part of this review.

## Confirmed
- `ethos-site` contains `README.md`, `OUTLINE.md` and `index.html`.
- `noindex` is on, direct merch checkout is paused, and the launch target is January 1, 2027.
- The three core lanes and the separated IP (Ironwood Timber Co., 1746 Shipping Co., Orbital Hive) match the repo. No "Long Beach".

## Conflict / drift
- **Version:** `README.md` says the freeze is pending verification of the V10c build. `main` has been V10e since Dec 23, 2026.
- **Name:** `README.md` and `OUTLINE.md` say "1746 Maritime Shipping / 1746 Shipping Co." The site uses only "1746 Shipping Co."
- **Freeze wording:** The README says updates are "held", but V10e was published.

## Challenges
- **Grok:** The snapshot flattens "pre-launch, noindex" into a finished-looking portfolio, and mixes verified facts with claims that could not be checked.
- **Gemini:** It was too soft on the two-name problem and did not notice the README's freeze line was out of date.
- **Buyer lens:** A small-business buyer wants automation, but `ethos-site` reads as a publishing and concept-brand site. Pin `delivery-auditor-pow` first and add one line saying what Evan does for businesses.

## Unverified (needs a local check)
- Contents of `delivery-auditor-pow` and `blitz-scrimmage`, including "5/5 evals passing".
- The LinkedIn profile and the 8 Claude Academy certificates.
- Whether `Cowboy From the Stars Ranch` appears in the docs. A search of `README.md` and `OUTLINE.md` for "cowboy" found nothing.

## Checks to run before January 1, 2027
1. `git log --oneline -3` and `git status` in `ethos-site`. Confirm `main` is `246b962` or later and the README matches the live build.
2. `grep -n -i "maritime shipping" README.md OUTLINE.md`. Make the docs match the site's name.
3. `grep -n -i "cowboy\|blitz" README.md OUTLINE.md`. Decide what belongs in the public snapshot.
