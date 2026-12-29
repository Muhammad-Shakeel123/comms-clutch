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



The final scoring formula will be documented after implementation and testing.



\## 5. Planned Features



| Feature | Purpose | Status |

|---|---|---|

| Main menu | Start and navigate the game | Planned |

| Caller role | Display mission briefing | Planned |

| Operator role | Provide action interface | Planned |

| Mission system | Deliver different challenges | Planned |

| Timer | Create time pressure | Planned |

| Scoring system | Evaluate team performance | Planned |

| Difficulty progression | Increase challenge | Planned |

| Results screen | Show team performance | Planned |

| Local leaderboard | Track scores on the device | Planned |

| Spectator screen | Let visitors observe gameplay | Planned |

| One-player practice | Learn the gameplay alone | Planned |

| Offline operation | Play without internet | Planned |

| Replay/reset | Start another session quickly | Planned |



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



This is the planned stack, not a claim that these tools or dependencies have already been installed or used.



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

\- \[ ] Create the project using the selected stack.

\- \[ ] Initialize Git.

\- \[ ] Create the initial folder structure.

\- \[ ] Install only required dependencies.

\- \[ ] Run the application locally.

\- \[ ] Push the initial project to GitHub.



\### Phase 2 — Game Design



\- \[ ] Finalize the main gameplay loop.

\- \[ ] Define Caller and Operator responsibilities.

\- \[ ] Design the mission briefing.

\- \[ ] Design the Operator action interface.

\- \[ ] Define mission completion rules.

\- \[ ] Define the scoring formula.

\- \[ ] Create a simple game-flow diagram.



\### Phase 3 — Core Gameplay



\- \[ ] Implement the main menu.

\- \[ ] Implement game setup.

\- \[ ] Implement Caller interface.

\- \[ ] Implement Operator interface.

\- \[ ] Implement mission data and mission selection.

\- \[ ] Connect both roles to the same game session.

\- \[ ] Implement action validation.

\- \[ ] Implement the countdown timer.

\- \[ ] Implement mission success and failure conditions.



\### Phase 4 — Scoring and Progression



\- \[ ] Implement scoring.

\- \[ ] Track correct and incorrect actions.

\- \[ ] Track completion time.

\- \[ ] Implement difficulty progression.

\- \[ ] Implement results screen.

\- \[ ] Add replay functionality.



\### Phase 5 — Event Experience



\- \[ ] Improve first-time player instructions.

\- \[ ] Implement spectator mode.

\- \[ ] Implement local leaderboard if time permits.

\- \[ ] Implement one-player practice if time permits.

\- \[ ] Ensure a quick reset between sessions.

\- \[ ] Test the complete experience without internet.



\### Phase 6 — Quality and Design



\- \[ ] Create a consistent visual identity.

\- \[ ] Improve responsive layouts.

\- \[ ] Add appropriate feedback and animations.

\- \[ ] Add original audio if useful.

\- \[ ] Check keyboard and mouse controls.

\- \[ ] Fix gameplay and interface bugs.

\- \[ ] Test the complete game from start to finish.



\### Phase 7 — Finalization



\- \[ ] Run a clean installation.

\- \[ ] Verify all important features.

\- \[ ] Test offline functionality.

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

| Launch game | Main menu appears | Not tested |

| Start session | Game setup works | Not tested |

| Select Caller | Caller interface opens | Not tested |

| Select Operator | Operator interface opens | Not tested |

| Start mission | Mission begins correctly | Not tested |

| Send instructions | Operator can act on the information | Not tested |

| Correct action | Correct action is accepted | Not tested |

| Incorrect action | Mistake is handled correctly | Not tested |

| Timer expires | Mission ends correctly | Not tested |

| Complete mission | Results are displayed | Not tested |

| Replay | New session starts cleanly | Not tested |

| Offline test | Core gameplay works without internet | Not tested |



Testing status will be updated using actual results.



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

| — | Project setup | Pending |

| — | Core gameplay | Pending |

| — | Scoring and results | Pending |

| — | Testing and polishing | Pending |

| — | Final submission | Pending |



\## 17. Current Project Status



\*\*Current stage: Planning and repository preparation.\*\*



No gameplay feature should be considered implemented until it is present in the repository and verified.



The development checklist and this README will be updated as work progresses.



\---



\*\*COMMS CLUTCH — Clear communication. Better coordination. One team.\*\*



Built for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.

