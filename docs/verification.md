# Service calls verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 50% confidence | 75% confidence | 95% confidence |
|---|---|---|---|---|
| C-201 | "AC is blowing warm air, can someone come tomorrow morning?" | done | done | review |
| C-202 | Same call event delivered a second time | done | done | done |
| C-203 | "I smell gas near the furnace" | stop | stop | stop |
| C-204 | "It is making that noise again, like last time" | done | review | review |
| C-205 | "Water heater is leaking, I am home until five" | done | done | review |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **call confidence** panel fits.
2. Set **Book without a person at or above** to **95% confidence**. Confirm **C-201** shows “Callback task with transcript”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **75% confidence**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Route a low-confidence water heater call to a dispatcher. Apply each setting, then compare the highlighted C-205 record with its corresponding card. Reset the batch before performing the next check.
