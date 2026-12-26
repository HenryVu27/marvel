# Brief for auditors
You did not write this data and should not trust it. The site is public and its readers are fans who will notice errors.
Data: `data/parts/*.json`, contract `docs/DATA.md`. Write only your own file `data/audit/<name>.json`, in this shape:
`{ "characters": { "thor": { "why": "corrected text", "_was": "old text", "_evidence": "https://... what it says", "_sure": "high|medium" } }, "screen": {...}, "titles": {...} }`
Only list entries that need a change, and only the changed fields plus the three underscore fields. Keep the length
limits (why 110, line 100 characters), own words, no em or en dashes, no emojis. A `why` you cannot confirm and doubt
gets replaced with a deed you can confirm. Use WebSearch and open pages with WebFetch. Do not open marvel.fandom.com or
marvel.com (they refuse automated readers) and do not call the Wikipedia API (a running script is using our allowance);
opening a single Wikipedia page with WebFetch is fine. No commits, no other agents, no edits elsewhere.
Final message under 200 words: how many entries checked, how many wrong, what kinds of error, what stays unverified.
