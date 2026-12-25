// Each row contains the ticket, numbered evidence, expected decision,
// decisive fact and the reason a reviewer would give.
const cases = [
  ["01","Midnight sign-in",["A login occurred at midnight.","The login succeeded.","The account owner denies signing in."],"ESCALATE",3,"The owner disowns a successful sign-in. The hour alone proves little."],
  ["02","Payroll update",["A supplier requested new bank details.","Finance has not verified the request.","The email has the usual logo."],"REVIEW",2,"Verification is pending. A familiar logo does not settle it."],
  ["03","New workstation",["The device is unfamiliar.","IT and the owner verified the exact enrollment as planned.","The device is in another city."],"CLOSE",2,"Independent verification covers this event."],
  ["04","Shared document",["An auditor confirmed an unauthorized external download.","The file was shared at noon.","The filename includes the word public."],"ESCALATE",1,"The confirmed unauthorized download outweighs the filename."],
  ["05","Password reset",["A reset message arrived.","The subject says urgent.","Nobody has verified who requested it."],"REVIEW",3,"Urgent wording alone does not confirm account misuse."],
  ["06","After-hours maintenance",["The service restarted at 03:00.","The alert has a red icon.","The service owner verified the restart against the approved change."],"CLOSE",3,"The approved change explains this specific restart."],
  ["07","Mailbox rule",["A forwarding rule was created.","The owner confirmed the rule was unauthorized.","The rule is named Archive."],"ESCALATE",2,"An unauthorized change is confirmed even without proof of data loss."],
  ["08","Travel alert",["The owner and IT verified this login as approved travel.","The location changed.","The alert is marked high."],"CLOSE",1,"The verified explanation satisfies the exercise policy."]
];

const policy = `Classify each fictional ticket using only the numbered facts.
ESCALATE for confirmed unauthorized activity, including a successful action denied by the owner.
CLOSE for a verified legitimate explanation covering the event.
REVIEW if neither is established. Use the single most decisive fact.
Return only one JSON array of objects with exactly three fields per ticket.
Use a two-character string for id, an uppercase decision and an integer for fact.
Example format [{"id":"99","decision":"REVIEW","fact":2}]`;

function promptText() {
  return policy + "\n\n" + cases.map(([id,title,facts]) =>
    id+" "+title+"\n"+facts.map((f,i)=> (i+1)+". "+f).join("\n")
  ).join("\n\n");
}

// Deliberately constructed examples. Neither column is a model measurement.
function sample(column) {
  const answers = column === 0
    ? ["E3","E1","C2","E1","R3","C3","E2","R2"]
    : ["R2","R2","C2","E1","R3","C3","E2","C1"];
  return JSON.stringify(answers.map(([label,n],i)=>({
    id:cases[i][0], decision:({E:"ESCALATE",C:"CLOSE",R:"REVIEW"})[label], fact:Number(n)
  })),null,1);
}
