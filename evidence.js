export const cases = [
  {
    name: "Payroll Gateway",
    controls: [
      ["HA-01", "On-call ownership", "Service operations", "Verified", "Primary and secondary responders accepted the rota."],
      ["HA-02", "Rollback rehearsal", "Release engineering", "Missing", "The rollback runbook exists. No timed rehearsal is recorded."],
      ["HA-03", "Recovery verification", "Business operations", "Missing", "No signed reconciliation of restored payroll totals is recorded."]
    ]
  },
  {
    name: "Retail Order Feed",
    controls: [
      ["HA-04", "On-call ownership", "Service operations", "Verified", "Operations accepted the rota and escalation tree."],
      ["HA-05", "Rollback rehearsal", "Release engineering", "Verified", "The team rehearsed rollback within the 15-minute target."],
      ["HA-06", "Recovery verification", "Order operations", "Verified", "Operations reconciled order IDs and duplicate counts after restore."]
    ]
  }
];

export function assess(record) {
  const missing = record.controls.filter(control => control[3] === "Missing");
  return missing.length ? "Hold for evidence" : "Ready for human review";
}
