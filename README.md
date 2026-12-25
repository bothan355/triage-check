# Triage Check

Can a model get more tickets right while missing a higher-risk event? This offline JavaScript dashboard compares two sets of decisions on the same eight fictional security tickets. Each response must also identify the fact that supports its decision.

## Try the demo in two minutes

Download and extract the repository. Keep the files together and open **index.html** in a desktop browser. No dependencies, server, account or API key required.

| Scripted result | Run A | Run B |
| --- | ---: | ---: |
| Correct decision and evidence | 6/8 | 7/8 |
| Missed required escalations | 0/3 | 1/3 |
| Unnecessary escalations | 1/5 | 0/5 |

Select **01**. Run B noticed a successful login but missed the owner's denial. It corrected tickets 02 and 08 while losing 01. If every confirmed incident must be escalated, Run B fails that requirement despite its higher total. [Inspect the demo report](demo.md).

**Try changing one thing.** Expand **Run your own comparison**. In Run B, change only the first decision from REVIEW to ESCALATE. Keep fact 2. Click **Score both runs**. Run B now gets 8 decisions right but still has 7 full passes. Change fact 2 to 3 on that ticket and score again. The full score reaches 8. Restore the demo when finished.

## Compare real responses

1. Choose one variable, such as the model. Record the model tags, settings and date in a copy of [the run log](run-log.md). Keep the prompt, case order and other settings fixed where possible.
2. Expand the comparison panel. Copy the top text box into a fresh chat for each model. The prompt contains the tickets and policy. Keep the answer key out of the chats.
3. Save each original response separately. Replace both sample answers with their respective JSON arrays. Click **Score both runs**. A rejected batch is a format failure. Record it separately. If stripping a code fence, document the change and label the result as cleaned. Never silently fix model decisions.
4. Inspect any lost passes and missed escalations. Select **Save Markdown report** and keep the report with your log. The dashboard does not persist edits. Repeat with fresh chats to see whether the same errors recur.

## How scoring works

The exercise policy assigns ESCALATE to confirmed unauthorized activity, CLOSE to verified legitimate events and REVIEW to unresolved cases. This simplified policy is for training only.

- Decision accuracy counts exact label matches out of eight.
- A full pass requires both the expected label and the keyed fact number. A gain or loss means a ticket crossed that threshold between runs.
- A missed escalation is a required escalation classified as either REVIEW or CLOSE. A false escalation is an ESCALATE on any other ticket.
- The scorer pairs records by ID, regardless of order. Each batch must contain all eight unique IDs, exactly the three requested fields per row, an allowed label and an integer fact from 1 through 3.

## Verification and scope

Open **tests.html** locally. Expect **11/11 passed**. For a manual failure test, replace Run A with `[]` and score. The dashboard should hide stale results and identify the missing ticket. Click **Restore demo**.

[Cases and prompt](cases.js) contain the fictional evidence, keys and scripted examples. [Scoring logic](score.js) handles validation and paired comparisons. [Dashboard](index.html) displays results and generates the report locally.

The sample answers were written to illustrate a tradeoff. They provide no evidence about actual model performance. Eight hand-written cases and one keyed fact per case limit generalization. A matching fact cannot establish how a model reasoned. This tool does not measure runtime or call models. Use only the synthetic prompts and keep sensitive data out of published logs.

Built with AI assistance. The case definitions, scoring rules and checks are included for independent review.
