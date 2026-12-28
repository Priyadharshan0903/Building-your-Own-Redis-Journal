# Redis study handoff

Use this file to resume across assistants. The [roadmap](content/roadmap.mdx) gives the full sequence. This file tracks what I can demonstrate.

## Resume here

- **Revision** 0 · 28 December 2026
- **Current question** What happens to a key when the client that wrote it disconnects?
- **Evidence** No study result recorded yet. The [walkthrough](content/starting-out.mdx) is ready.
- **Next action** Ask me what client B will read with `GET journal:name` after client A runs `SET journal:name Ada`, receives `OK` and quits. Both use the same database on the same running server. Wait for my prediction.
- **Done when** I record my prediction and the actual reply from a second client on a disposable Redis instance, then explain in my own words where the value lives.
- **If blocked** Reason through the walkthrough and leave the live check pending.

## 30-day goal · 28 December 2026 to 26 January 2027

Trace one Redis write from the client to memory and back. Explain what changes after a disconnect or a restart. Collect the evidence in one short journal entry.

| Review window | Evidence to collect |
| --- | --- |
| 28 Dec–3 Jan | A two-client transcript. Then predict and check how `SET` and `INCR` affect [expiration](content/expiration.mdx). |
| 4–10 Jan | A RESP2 request split across two TCP reads. Mark the byte where the command becomes complete. |
| 11–17 Jan | A diagram connecting the event loop, parser, command handler, keyspace and reply to a specific Redis source version. |
| 18–24 Jan | A controlled restart on a disposable instance, with the persistence settings and observed result. |
| 25–26 Jan | A journal entry, a walkthrough from memory and one question I still cannot answer. |

If I miss a day, resume the same question. Save Rust implementation, separate TCP projects and journal redesigns for later.

## Session rules for any assistant

1. Start with the next action. Ask one question at a time and let me reason first. Aim for 25 minutes.
2. If I suggest a detour, ask how it helps answer the current question. Park unrelated ideas in one line and return to the experiment.
3. Label predictions, simulations and live observations separately. Only advance when I demonstrate the result. A generated explanation or a passing website build does not count.
4. When I say **checkpoint**, update **Resume here** with the date, evidence, any blocker, one next action and its completion test. Increment the revision and append one dated log line. Keep the roadmap unchanged.
5. Check for a newer revision before saving. If authorized, commit only this file and verify the update on GitHub. Otherwise return the replacement block and log line to paste, stating which revision they update. Never overwrite a newer session.

## Session log

_Replace this line with the first date, observation and evidence link or brief transcript._

## Parked ideas

_None yet. Review after 26 January._
