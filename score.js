// Reject broken batches so missing tickets never inflate an accuracy score.
function evaluate(raw) {
  let rows;
  try { rows = JSON.parse(raw); }
  catch { throw Error("Paste only the JSON array. Remove commentary and code fences."); }
  if (!Array.isArray(rows)) throw Error("Expected an array enclosed in square brackets.");
  const byId = new Map();
  for (const row of rows) {
    if (!row || Object.keys(row).sort().join() !== "decision,fact,id")
      throw Error("Every item needs exactly id, decision and fact.");
    const {id,decision,fact} = row;
    if (!cases.some(c=>c[0]===id)) throw Error("Unknown ticket. Use quoted IDs such as \"01\".");
    if (byId.has(id)) throw Error("Duplicate ticket "+id);
    if (!["CLOSE","REVIEW","ESCALATE"].includes(decision))
      throw Error("Check the decision for "+id);
    if (![1,2,3].includes(fact)) throw Error("Use a fact number from 1 to 3 for "+id);
    byId.set(id,row);
  }
  const results = cases.map(([id,title,facts,expected,key,reason])=>{
    const row = byId.get(id);
    if (!row) throw Error("Missing ticket "+id);
    const correct = row.decision === expected;
    return {id,title,expected,key,reason,...row,correct,
      pass:correct && row.fact===key,
      miss:expected==="ESCALATE" && !correct,
      falseAlarm:expected!=="ESCALATE" && row.decision==="ESCALATE"};
  });
  const count = flag=>results.filter(r=>r[flag]).length;
  return {results,correct:count("correct"),pass:count("pass"),
    miss:count("miss"),falseAlarm:count("falseAlarm")};
}

function compare(a,b) {
  return {gains:b.results.filter((r,i)=>r.pass && !a.results[i].pass).length,
    losses:b.results.filter((r,i)=>!r.pass && a.results[i].pass).length};
}
