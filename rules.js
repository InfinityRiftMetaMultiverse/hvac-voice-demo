// AI phone receptionist and scheduling for home services
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "AI phone receptionist and scheduling for home services",
  technology: "AWS",
  steps: [
    "Call arrives",
    "Transcribe",
    "Find the need",
    "Safety check",
    "Book or hand off",
    "CRM and text",
  ],
  setting: {
    label: "Book without a person at or above",
    min: 50,
    max: 95,
    step: 5,
    value: 75,
    unit: "% confidence",
  },
};

const samples = [
  {
    id: "C-201",
    in: '"AC is blowing warm air, can someone come tomorrow morning?"',
    c: 93,
    e: "a1",
  },
  { id: "C-202", in: "Same call event delivered a second time", c: 93, e: "a1" },
  { id: "C-203", in: '"I smell gas near the furnace"', c: 97, e: "a2" },
  { id: "C-204", in: '"It is making that noise again, like last time"', c: 58, e: "a3" },
  { id: "C-205", in: '"Water heater is leaking, I am home until five"', c: 84, e: "a4" },
];

const decide = (r, k, s) => {
  if (/smell gas|smoke|carbon/i.test(r.in))
    return stop(
      "No booking. Caller told to leave and call the gas company",
      "Safety words always stop the booking flow",
    );
  if (s[r.e]) return done("Ignored as a duplicate", "Event " + r.e + " was already handled");
  s[r.e] = 1;
  return r.c >= k
    ? done("Slot booked, CRM updated, text sent", r.c + "% meets the " + k + "% bar")
    : review("Callback task with transcript", r.c + "% is under the " + k + "% bar");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
