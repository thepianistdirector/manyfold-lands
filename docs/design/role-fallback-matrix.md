# When a job goes quiet

These are independent paper routes using the [session rules](riverside-first-session.md). Each line gives one action per named seat. Camp switches take that seat’s turn. Cues are proposed copy. A complete first span leaves 2 stone, 2 planks and 1 rope at the Bridgehead. The next span costs 2 stone, 4 planks and 2 rope.

## No Builder · fresh piles

> The first load is ready. Switch to Builder at camp.

- T1 — The Courier switches to Builder. The Fabricator weaves one timber.
- T2 — The new Builder fits 2 stone, 2 planks and 1 rope from the Bridgehead. Span one stands.

## No Courier · fresh piles

> Two planks and a rope are waiting. Take the cart at camp.

- T1 — The Builder completes span one. The Fabricator weaves once, leaving 3 timber, 2 planks and 2 rope at the Workshop.
- T2 — The Fabricator switches to Courier. The Builder fits the bank’s remaining stock to span two.
- T3 — The Courier delivers 2 planks and 1 rope. The Builder fits those pieces after delivery. Span two stands.

## No Fabricator · fresh piles

> The next span needs rope. Switch at camp and weave one timber.

- T1 — The Builder completes span one. The Courier switches to Fabricator.
- T2 — The Fabricator weaves once. The Builder switches to Courier.
- T3 — The Courier takes 2 planks and 1 rope to the Bridgehead. The Fabricator switches to Builder.
- T4 — The new Builder fits all 2 stone, 4 planks and 2 rope. Span two stands.

## A Courier drops mid-transfer · fresh piles

> The cart went quiet. Check West Yard after the grace period.

- T1 — The Courier picks up 4 timber and disconnects. The Builder switches to Courier at camp. Keep the rest of the stock untouched for this check.
- After 120 seconds without a return, move the load back to West Yard once. Replay the timeout. An empty cart returns nothing. If the original Courier rejoins in time, cancel the return instead.
- T2 — The remaining Courier switches back to Builder.
- T3 — The Builder spends the starter cost on span one. Count the installed pieces as well as the loose stock.

| Moment | Yard timber | Cart timber | Workshop timber | World totals, timber / stone / planks / rope |
| --- | ---: | ---: | ---: | --- |
| Before pickup | 24 | 0 | 4 | 28 / 28 / 6 / 2 |
| Offline | 20 | 4 | 4 | 28 / 28 / 6 / 2 |
| Timeout | 24 | 0 | 4 | 28 / 28 / 6 / 2 |
| Repeated timeout | 24 | 0 | 4 | 28 / 28 / 6 / 2 |
| Span one fitted | 24 | 0 | 4 | 28 / 28 / 6 / 2 |
