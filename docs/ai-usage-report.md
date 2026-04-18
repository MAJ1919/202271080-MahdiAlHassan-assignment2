# AI Usage Report – Assignment 3

## Tools Used & Use Cases

### Claude (via Antigravity IDE)
This was my main AI tool throughout the assignment. I didn't use it to just "write my code" and paste it in — I used it more like a QA reviewing my work and suggesting improvements.

- **Weather API integration**: I described the requirement (live weather for KFUPM in Dhahran, dd/mm/yyyy dates, current + tomorrow's forecast, real-feel temperature) and asked the AI to suggest a suitable free API. It pointed me to Open-Meteo, which I then looked up myself on their documentation site to confirm the fields I needed (`apparent_temperature`, `weather_code`, etc.) actually existed. I reviewed the URL I was building before I accepted it.

- **WMO weather-code mapping**: The AI produced an initial emoji-to-code lookup table. I cross-checked the code numbers against the Open-Meteo documentation to make sure the mappings were correct — some of the less common codes (fog variants, hail) were ones I went and verified myself.

- **Weather widget layout**: I had the design direction in my head (big temperature number, detail pills, a "tomorrow" forecast card below). The AI helped me turn that idea into HTML and CSS. I read through every selector and property, renamed a few things for clarity, and adjusted the colour choices to match the existing design tokens in `styles.css` rather than accepting hardcoded values.

- **Date formatting (dd/mm/yyyy)**: The AI wrote the `formatDate` helper. It's simple enough that I understood it immediately — the key detail was passing a `T00:00:00` suffix when constructing a `Date` from a date-only string, which avoids timezone-offset bugs. That was something I specifically asked about after noticing the potential issue.

- **Documentation**: AI helped me restructure this report and the technical documentation. I then went back and rewrote the parts that didn't sound like me, removed sentences that were too generic, and made sure both documents accurately reflected what I actually did.

---

## Benefits & Challenges

### Benefits
- **Speed on boilerplate**: Setting up the fetch block, the three UI states (loading / error / data), and the retry button would have taken me a lot longer on my own. Having a starting point let me focus faster on the interesting parts — the data mapping and the layout.
- **API discovery**: I wouldn't have known about Open-Meteo immediately. The AI suggested it and explained why it was suitable (no key, generous rate limit, reliable). I validated that by checking their site.
- **Catching edge cases early**: When I described my plan, the AI flagged the timezone issue before I even ran the code. That saved me a debugging session.

### Challenges
- **Over-verbose output**: The AI tends to produce more code than I need. I spent time trimming it down — removing fallback patterns that didn't fit my style, cutting comments that stated the obvious, and simplifying variable names.
- **Generic tone in docs**: The first draft of the documentation the AI produced read like it was written for any project, not mine specifically. I had to rewrite quite a bit to make it accurate and personal.
- **Trusting but verifying**: Every function required me to trace through what it actually does, not just what the comment says it does. That took discipline but I think it's the right approach.

---

## Learning Outcomes

1. **Open-Meteo API & WMO codes**: I'd never worked with a meteorological API before. Going through the documentation to understand what each field means (WMO weather codes, apparent vs. actual temperature) was genuinely interesting.
2. **`async/await` with proper error handling**: I've used `fetch` before but this time I paid more attention to the `try/catch` pattern and what `response.ok` actually checks — it's not just about network failures, the API can reply with a non-200 even when the connection is fine.
3. **Date parsing quirks in JavaScript**: The `T00:00:00` timezone trick was new to me. Date strings without a time component are parsed as UTC by default, which causes a one-day shift in certain timezones. I now know to always specify a time when constructing dates from strings.
4. **CSS token discipline**: I got more comfortable making sure new UI components reach into the existing `--clr-*` and `--spacing-*` variables instead of introducing hardcoded values. It pays off when you flip to dark mode.

---

## Responsible Use & Modifications

- **I read everything**: No code went into the project without me reading it and being able to explain what each line does. There were a few patterns I had to look up separately (the nullish-coalescing fallback on `rainChance`, the `padStart` for zero-padded time strings), but I understood them before keeping them.
- **I made real changes**: The initial AI-generated weather layout had the details in a different order, used inline styles instead of CSS classes, and had the forecast section inside the current block. I restructured all of that.
- **The content is mine**: The section copy, section title, location description, error messages, and the overall page narrative are written by me. The AI only helped with code and document structure.
- **Transparent documentation**: This report is an honest account of where AI helped and where it fell short. I didn't use it to write code I couldn't explain, and I didn't submit anything I hadn't reviewed.
