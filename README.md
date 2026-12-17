# AI phone receptionist and scheduling for home services

Calls came in after hours and during jobs, and missed calls became lost work. The receptionist answers, qualifies the caller, books a slot, updates the CRM and texts a confirmation.

**What it changes:** Calls get answered day and night, and appointments book themselves.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/hvac-voice)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Call arrives"] --> S1
  S1["Transcribe"] --> S2
  S2["Find the need"] --> S3
  S3["Safety check"] --> S4
  S4["Book or hand off"] --> S5
  S5["CRM and text"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Book without a person at or above" set to 75% confidence:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| C-201 | "AC is blowing warm air, can someone come tomorrow morning?" | Done | Slot booked, CRM updated, text sent | 93% meets the 75% bar |
| C-202 | Same call event delivered a second time | Done | Ignored as a duplicate | Event a1 was already handled |
| C-203 | "I smell gas near the furnace" | Stopped | No booking. Caller told to leave and call the gas company | Safety words always stop the booking flow |
| C-204 | "It is making that noise again, like last time" | Needs a person | Callback task with transcript | 58% is under the 75% bar |
| C-205 | "Water heater is leaking, I am home until five" | Done | Slot booked, CRM updated, text sent | 84% meets the 75% bar |

Move the slider on the page and the results change.

## Rules it never breaks

- Gas, smoke or carbon monoxide never becomes a booking
- One call event can only book once
- Only real open slots are offered

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Amazon Connect, AWS Lambda, Amazon Bedrock, API Gateway, DynamoDB, S3, CloudWatch. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
