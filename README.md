\# COMMS CLUTCH

\### Two Players. One Mission. Zero Room for Miscommunication.



\*\*A cooperative esports-inspired communication challenge built for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.\*\*



> The mission is simple: communicate clearly, make the right decisions, and execute under pressure.



\---



\## 1. Project Overview



COMMS CLUTCH is a fast-paced, cooperative mini-game in which two players must work together to complete tactical missions under time pressure.



Each player has a different role:



\- \*\*Caller:\*\* Receives mission information and communicates instructions.

\- \*\*Operator:\*\* Uses the available information and instructions to execute the mission.



Neither player has everything needed to succeed alone. They must communicate, understand each other, and coordinate their actions.



The objective is to complete a mission accurately before time runs out.



\*\*Core idea:\*\* Test teamwork and communication under pressure, rather than simply testing aim or reaction speed.



\## 2. The Problem



Competitive games require more than mechanical skill. Teams also need:



\- Clear communication.

\- Quick decision-making.

\- Accurate information sharing.

\- Team coordination.

\- Performance under pressure.



COMMS CLUTCH turns these important esports skills into a short, interactive experience that anyone can understand and play.



\## 3. Target Experience



The game is designed for:



\- Hackathon judges.

\- Esports fans.

\- Event and booth visitors.

\- Friends playing together.

\- People who enjoy short cooperative challenges.



A complete game session should take less than three minutes.



The experience should be easy to understand, fun to replay, and simple to reset for the next players.



\## 4. Core Gameplay



\### Role A: Caller



The Caller receives a tactical briefing containing information needed to complete the mission.



The Caller must communicate the relevant instructions to the Operator.



\### Role B: Operator



The Operator receives a separate operational interface.



The Operator must listen to the Caller, interpret the instructions, and select the correct actions.



\### Mission Completion



The team receives a result based on its performance.



The scoring system is intended to consider:



\- Correct actions.

\- Mission completion.

\- Time taken.

\- Communication-related mistakes.

\- Overall team performance.



The current scoring formula is **250 points per correct action, +10 points per second remaining, and −75 points per mistake**, with a minimum score of zero.



\## 5. Planned Features



| Feature | Purpose | Status |

|---|---|---|

| Main menu | Start and navigate the game | Implemented |

| Caller role | Display mission briefing | Implemented |

| Operator role | Provide action interface | Implemented |

| Mission system | Deliver different challenges | Partial — one mission, BLACKOUT PROTOCOL |

| Timer | Create time pressure | Implemented — 60 seconds |

| Scoring system | Evaluate team performance | Implemented |

| Difficulty progression | Increase challenge | Planned |

| Results screen | Show team performance | Implemented |

| Local leaderboard | Track scores on the device | Planned |

| Spectator screen | Let visitors observe gameplay | Planned |

| One-player practice | Learn the gameplay alone | Planned |

| Offline operation | Play without internet | Implemented — manually verified offline |

| Replay/reset | Start another session quickly | Implemented |



Features will only be marked complete after they work and have been tested.



\## 6. Technology Plan



The initial technology direction is:



\- \*\*Language:\*\* JavaScript

\- \*\*Frontend:\*\* React

\- \*\*Build tool:\*\* Vite

\- \*\*Game framework:\*\* Phaser, subject to validating that it fits the final gameplay

\- \*\*Styling:\*\* CSS

\- \*\*Local data:\*\* Browser LocalStorage, if suitable

\- \*\*Audio:\*\* Web Audio API or original audio assets

\- \*\*Development IDE:\*\* JetBrains WebStorm

\- \*\*AI-assisted development:\*\* JetBrains Junie or JetBrains Air, depending on availability and actual use



We will keep the architecture as simple as possible while ensuring the game is reliable.



The current playable milestone uses React, Vite, JavaScript, and CSS, without a separate game framework or additional dependencies. LocalStorage and audio remain unimplemented plans.



\## 7. Development Principles



We will follow these rules throughout development:



1\. No fake features.

2\. No buttons that pretend to work.

3\. No fake AI functionality or unsupported AI claims.

4\. No copied game assets or copyrighted artwork.

5\. No unnecessary backend or internet dependency.

6\. No claiming a feature is complete before testing it.

7\. Keep the gameplay understandable for first-time players.

8\. Prioritize a complete playable experience over a large number of unfinished features.

9\. Keep the project easy to install, run, and demonstrate.

10\. Document actual limitations honestly.



\## 8. Proposed Project Structure



The structure below is a starting plan. We may adjust it when implementation requirements become clear.



```text

comms-clutch/

│

├── public/

│   ├── assets/

│   │   ├── images/

│   │   └── audio/

│   │

│   └── favicon.ico

│

├── src/

│   ├── components/

│   │   ├── common/

│   │   ├── game/

│   │   └── ui/

│   │

│   ├── pages/

│   │   ├── Home.jsx

│   │   ├── GameSetup.jsx

│   │   ├── CallerScreen.jsx

│   │   ├── OperatorScreen.jsx

│   │   └── Results.jsx

│   │

│   ├── game/

│   │   ├── missions/

│   │   ├── systems/

│   │   ├── scoring/

│   │   └── config/

│   │

│   ├── hooks/

│   ├── utils/

│   ├── styles/

│   ├── App.jsx

│   └── main.jsx

│

├── docs/

│   ├── GAME\_DESIGN.md

│   ├── TESTING.md

│   └── AI\_WORKFLOW.md

│

├── README.md

├── LICENSE

├── package.json

└── .gitignore

```



\## 9. Development Roadmap



\### Phase 1 — Project Setup



\- \[ ] Install and configure JetBrains WebStorm.

\- \[x] Create the project using the selected stack.

\- \[x] Initialize Git.

\- \[x] Create the initial folder structure.

\- \[ ] Install only required dependencies.

\- \[x] Run the application locally.

\- \[x] Push the initial project to GitHub.



\### Phase 2 — Game Design



\- \[x] Finalize the main gameplay loop.

\- \[x] Define Caller and Operator responsibilities.

\- \[x] Design the mission briefing.

\- \[x] Design the Operator action interface.

\- \[x] Define mission completion rules.

\- \[x] Define the scoring formula.

\- \[ ] Create a simple game-flow diagram.



\### Phase 3 — Core Gameplay



\- \[x] Implement the main menu.

\- \[ ] Implement game setup.

\- \[x] Implement Caller interface.

\- \[x] Implement Operator interface.

\- \[x] Implement mission data.

\- \[ ] Implement mission selection and additional missions.

\- \[x] Connect both roles to the same game session.

\- \[x] Implement action validation.

\- \[x] Implement the countdown timer.

\- \[x] Implement mission success and failure conditions.



\### Phase 4 — Scoring and Progression



\- \[x] Implement scoring.

\- \[x] Track correct and incorrect actions.

\- \[x] Track time remaining at mission end.

\- \[ ] Implement difficulty progression.

\- \[x] Implement results screen.

\- \[x] Add replay functionality.



\### Phase 5 — Event Experience



\- \[x] Improve first-time player instructions.

\- \[ ] Implement spectator mode.

\- \[ ] Implement local leaderboard if time permits.

\- \[ ] Implement one-player practice if time permits.

\- \[x] Ensure a quick reset between sessions.

\- \[x] Test the complete experience without internet.



\### Phase 6 — Quality and Design



\- \[x] Create a consistent visual identity.

\- \[x] Improve responsive layouts.

\- \[x] Add appropriate feedback and animations.

\- \[ ] Add original audio if useful.

\- \[ ] Check keyboard and mouse controls.

\- \[ ] Fix gameplay and interface bugs.

\- \[x] Test the complete game from start to finish.



\### Phase 7 — Finalization



\- \[x] Run a clean installation.

\- \[ ] Verify all important features.

\- \[x] Test offline functionality.

\- \[ ] Update documentation.

\- \[ ] Add the open-source license.

\- \[ ] Prepare the public demo.

\- \[ ] Record a YouTube video under three minutes.

\- \[ ] Prepare the methodology write-up.

\- \[ ] Explain the actual JetBrains tools used.

\- \[ ] Prepare the Devpost submission.

\- \[ ] Verify all public links.

\- \[ ] Submit before the personal deadline.



\## 10. Testing Plan



We will test the game as a real player would use it.



| Test | Expected result | Status |

|---|---|---|

| Menu and start | Menu and mission start work | Passed — manual offline check 1 |

| Caller briefing | Private briefing opens and shows the four-action sequence | Passed — manual offline check 2 |

| Role handoff | Operator screen does not show Caller’s secret sequence | Passed — manual offline check 3 |

| Correct sequence | Four actions complete the mission and scoring works | Passed — manual offline check 4 |

| Incorrect action | Mistake increments; progress stays unchanged and error feedback appears | Passed — manual offline check 5 |

| Timeout and replay | Failure results appear; replay resets briefing, timer, mistakes, and progress | Passed — manual offline check 6 |

| Offline test | Core gameplay works without internet | Passed — all six scenarios tested manually with internet disconnected |



Successful manual run: **1,380 score**, **100% accuracy**, **4/4 correct actions**, **0 mistakes**, and **38 seconds remaining**.

Timeout manual run: **0 score**, **0% accuracy**, **0/4 correct actions**, **0 mistakes**, and **0 seconds remaining**. No gameplay bugs were found in the six manual browser checks.

Offline verification: `npm ci` and `npm run build` completed successfully. With internet fully disconnected, `npm run preview -- --host 127.0.0.1` served the game at `http://127.0.0.1:4173`; fonts, styling, layout, timer, and gameplay controls worked, and all six gameplay scenarios above passed. This was manual testing; no automated browser tests were run.

`npm run lint` and `npm run build` both passed. These are command-line checks; no automated gameplay tests or browser automation were run.



\## 11. Hackathon Judging Strategy



We will target the judging criteria through real implementation.



\### Technical Implementation

Build a reliable, playable game with working gameplay systems, scoring, and clean session management.



\### Design

Create an attractive, clear interface that communicates the two-player experience without confusing new visitors.



\### Potential Impact

Demonstrate how communication and coordination can be turned into an engaging esports-inspired challenge.



\### Quality of Idea

Make communication the central gameplay mechanic, not just an additional feature around a generic reaction game.



\### Presentation

Show a complete game session, explain the mechanics, and demonstrate real results.



No score or winning position is guaranteed. Our goal is to make the strongest honest submission we can.



\## 12. JetBrains and AI Workflow



JetBrains tooling is an important part of this hackathon.



We will document:



\- Which JetBrains IDE we actually used.

\- Whether JetBrains Junie or JetBrains Air was used.

\- What tasks were assisted by AI.

\- What code and decisions were reviewed by the developer.

\- How AI assistance improved the development workflow.

\- Any limitations or mistakes encountered.



We will not claim to have used a JetBrains product or AI feature unless we actually used it.



If we submit an AI workflow story, it will describe our real development process.



\## 13. Project Integrity



COMMS CLUTCH is an original, independent project.



It is esports-inspired, but it is not an official Cloud9, Riot Games, VALORANT, or League of Legends product.



We will use original assets and avoid implying official sponsorship, endorsement, or integration.



We will clearly document any third-party assets or libraries used.



\## 14. Submission Requirements



Before submitting, verify:



\- \[ ] Correct hackathon category selected.

\- \[ ] Public GitHub repository.

\- \[ ] Open-source license included.

\- \[ ] Working project or build available.

\- \[ ] Clear project description.

\- \[ ] Methodology write-up completed.

\- \[ ] JetBrains tooling explained honestly.

\- \[ ] Public YouTube demo video, maximum three minutes.

\- \[ ] Demo link works.

\- \[ ] Repository link works.

\- \[ ] Final submission completed on Devpost.



\## 15. Deadline and Work Plan



\*\*Personal completion deadline: 31 December 2026, 10:00 PM Pakistan time.\*\*



The official hackathon submission deadline is separate from this personal cutoff.



Our priority is to finish the working project, documentation, demo, and online submission before the personal deadline because internet access will not be available afterward.



We will prioritize:



1\. A complete playable game.

2\. Reliable gameplay and scoring.

3\. A polished first-time player experience.

4\. Testing and bug fixing.

5\. Documentation and public repository.

6\. Demo recording and final submission.



Optional features will not be allowed to put the core game or submission at risk.



\## 16. Development Log



We will record major development decisions and milestones here.



| Date | Work completed | Notes |

|---|---|---|

| 30 Dec 2026 | Project concept and development plan | Initial planning |

| 30 Dec 2026 | Project setup | React + Vite project initialized and pushed to GitHub |

| 30 Dec 2026 | BLACKOUT PROTOCOL core gameplay | First playable loop implemented: Caller briefing, verbal handoff, Operator actions, countdown, validation, outcomes, and replay |

| 30 Dec 2026 | Scoring and results | Manual success run scored 1,380; timeout and replay reset also verified |

| 30 Dec 2026 | Testing and polishing | Six manual browser checks passed; lint and build passed; no gameplay bugs found |

| 31 Dec 2026 | Offline verification | `npm ci` and build passed; production preview and all six manual gameplay scenarios worked with internet disconnected; no browser automation was run |

| — | Final submission | Pending |



\## 17. Current Project Status



\*\*Current stage: First playable BLACKOUT PROTOCOL milestone implemented, manually verified, and confirmed playable offline.\*\*



No gameplay feature should be considered implemented until it is present in the repository and verified.



The current build contains one playable mission. Additional missions, difficulty progression, spectator mode, local leaderboard, practice mode, and final submission preparation remain pending.

The development checklist and this README will be updated as work progresses.



\---



\*\*COMMS CLUTCH — Clear communication. Better coordination. One team.\*\*



Built for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.

