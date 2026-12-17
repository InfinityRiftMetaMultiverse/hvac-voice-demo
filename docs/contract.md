# Service calls contract

[Overview](../README.md) · [Rules](../rules.js)

## Book without a person at or above

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 50% confidence | 75% confidence | 95% confidence | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "C-201",
  "in": "\"AC is blowing warm air, can someone come tomorrow morning?\"",
  "c": 93,
  "e": "a1"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "C-201",
  "result": "done",
  "out": "Slot booked, CRM updated, text sent",
  "why": "93% meets the 75% bar"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
