# Service calls architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Calls came in after hours and during jobs, and missed calls became lost work. The receptionist answers, qualifies the caller, books a slot, updates the CRM and texts a confirmation.

```mermaid
flowchart LR
  S0["Call arrives"] --> S1
  S1["Transcribe"] --> S2
  S2["Find the need"] --> S3
  S3["Safety check"] --> S4
  S4["Book or hand off"] --> S5
  S5["CRM and text"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **call confidence** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Gas, smoke or carbon monoxide never becomes a booking
- One call event can only book once
- Only real open slots are offered

## Integration boundary

The broader architecture involves Amazon Connect, AWS Lambda, Amazon Bedrock, API Gateway, DynamoDB, S3, CloudWatch. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
