# Service calls

**Infinity Rift**  ·  AI phone receptionist and scheduling for home services

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/hvac-voice) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/hvac-voice#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Call confidence at the default setting](docs/preview.png)

Compare the time request with a safety escalation.

## Try a decision

Set **Book without a person at or above** to **50% confidence**, then **95% confidence**. Follow **C-201** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 50% confidence | Slot booked, CRM updated, text sent | 93% meets the 50% bar |
| 95% confidence | Callback task with transcript | 93% is under the 95% bar |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. Recreated from a delivered client workflow. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
