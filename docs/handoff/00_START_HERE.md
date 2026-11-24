# Four-person web app handoff

This replaces the Streamlit plan and the original fixed-four-sector strategy. One lead coordinates three module owners. The current app is a working starting implementation; checked-in code is not evidence that a teammate has reviewed it. Every checklist starts unchecked for team verification.

| Person | Ownership | Branch | Reports to |
|---|---|---|---|
| Member 1 | Integration, system/acceptance tests, deployment, report assembly | feature/integration | Team/instructor |
| Member 2 | CSV, metadata, cleaning, returns and covariance | feature/data-analysis | Lead |
| Member 3 | Three strategies, allocation, comparison and scenario | feature/portfolio-engine | Lead |
| Member 4 | HTML/CSS, browser events, UI tests, slides and demo | feature/ui | Lead |

## Completion strategy

| Gate | Work | Dependency | Exit evidence |
|---|---|---|---|
| M0: agree | Assign names/dates; read ARCHITECTURE and STRATEGY; freeze APIs | None | All four members can explain their inputs/outputs |
| M1: parallel review | Data owner validates provenance; engine owner checks formulas; UI owner tests upload/errors; lead tests build | M0 | Each owner opens a focused PR with tests |
| M2: integration | Integrate dataset, logic and interface; run all profiles on uploaded files | Reviewed PRs | Full input-to-output flow works |
| M3: verification | Run unit, integration, system and acceptance tests; fix defects; deploy preview | M2 | Test log and deployment evidence; required features pass |
| M4: submission | Finish report/slides, rehearse, record Loom, check repo links | M3 | All deliverables uploaded before presentation |

Each task update contains task ID, status, evidence/PR, blocker and next action. Use TODO / IN PROGRESS / BLOCKED / TESTING / DONE. DONE requires tests and reviewer acceptance. Lead reviews member changes; Member 2 reviews lead changes. Authors fix their own defects. Never change shared API shapes without telling the other owners.

## Report and presentation split

- Lead: ~700 words on problem, requirements, architecture diagram/APIs, acceptance/testing, risks and combined reflection; slides on problem and architecture.
- Data: ~350 words on source, period, assumptions and cleaning/calculations; data facts for strategy slide.
- Portfolio: ~400 words on strategy, allocation and Strategy pattern trade-offs; strategy/design-decision slides.
- UI: ~300 words on interaction, ethics and limits; workflow and testing/limitations slides; assembles deck.
- Everyone contributes actual AI use, changes made, test evidence and personal reflection. Lead edits to 1,500–2,000 words, without duplication.

Use up to six slides. Original written limit is five minutes; later class notes say seven minutes. Lead confirms the governing limit. Include implementation and deployment, four testing types and the two-design comparison. Record Loom separately, no more than one minute.

## Risks and responses

| Risk | Owner | Response |
|---|---|---|
| Missing/incorrect sector metadata | Data | Reject unknown symbols; require documented provider labels |
| Misleading in-sample performance | Portfolio + UI | Explain selection bias and historical-only results |
| Interface mismatch or merge conflict | Lead | Shared contracts, narrow ownership, early integration |
| Rounding / covariance errors | Portfolio | Hand fixtures, exact cents, correlation tests |
| Deployment or file-upload failure | UI + Lead | Test deployed preview and actual file picker before recording |
| Missing final artifacts | Lead | Keep README status honest; gate submission on completed links |

Unknown dates and names must be filled by the team, not invented. Optional charts and extra features wait until all minimum acceptance checks pass.
