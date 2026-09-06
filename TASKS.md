# Manyfold Lands: proposed work packages

These are planning briefs. No task is complete or approved for automatic execution. Before implementation, maintainers must publish a scoped task revision with the actual repository, paths, tools and validation commands.

## W1-T1 — Design the riverside first session

**Wave:** W1 · **Status:** Planned · **Prerequisites:** None; begin with maintainer scope review

Specify arrival, three roles, the crossing problem and the visible shared outcome.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Map the first 5, 15 and 45 minutes with player decisions and failure recovery.
- A paper playtest identifies a useful action for each role without grinding prerequisites.

## W1-T2 — Test roles and shared ownership

**Wave:** W1 · **Status:** Planned · **Prerequisites:** W1-T1

Prototype how builders, couriers and fabricators depend on one another without trapping a player in a chore.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Run a facilitated role simulation with newcomers and record moments of confusion or boredom.
- Revise the loop so a missing role and a disconnected player do not halt the session.

## W2-T1 — Build the resource transaction slice

**Wave:** W2 · **Status:** Planned · **Prerequisites:** W1-T1, W1-T2

Implement a bounded inventory, transport and crafting model after the first-session design is accepted.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Repeated and interrupted transfers cannot duplicate or destroy items unexpectedly.
- A saved simulation reloads with the same inventories and construction progress.

## W2-T2 — Build cooperative placement and repair

**Wave:** W2 · **Status:** Planned · **Prerequisites:** W1-T1, W1-T2

Implement a small bridge construction kit with readable costs, placement and repair.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Two builders can work on the same structure without conflicting ownership or double spending.
- Invalid placement explains its reason and leaves materials recoverable.

## W3-T1 — Synchronize a settlement with reconnect recovery

**Wave:** W3 · **Status:** Planned · **Prerequisites:** W2-T1, W2-T2

Implement authoritative state for the agreed player count and a reconnect path.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Clients recover consistent world state after disconnect and delayed messages.
- Capture actual server, bandwidth and client performance on documented hardware.

## W3-T2 — Playtest the bridge session

**Wave:** W3 · **Status:** Planned · **Prerequisites:** W2-T1, W2-T2

Integrate roles, construction, transport, onboarding and the opening of the crossing.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Observe at least two groups of new players completing or abandoning the session; publish findings with consent.
- Record whether each player can explain their contribution and chooses to play again.

## W4-T1 — Prototype settlement rules and public jobs

**Wave:** W4 · **Status:** Planned · **Prerequisites:** W3-T1, W3-T2

Design bounded proposals, permissions and voluntary jobs that cannot silently seize player work.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- A newcomer can understand who can change a rule and how to contest it.
- A hostile-player scenario tests permissions, job rewards and recovery without real-money incentives.

## W4-T2 — Make world history playable

**Wave:** W4 · **Status:** Planned · **Prerequisites:** W3-T1, W3-T2

Record major construction, inventions and community decisions as inspectable world events.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- A returning player can trace a landmark to the event and contributors that created it.
- History survives save migration and does not expose private player information.

## W5-T1 — Publish a region and content kit

**Wave:** W5 · **Status:** Planned · **Prerequisites:** W4-T1, W4-T2

Package a server, a reference region and a versioned content extension boundary.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- A second operator installs the reference world using only published instructions.
- An incompatible content pack fails clearly without corrupting the saved world.

## W5-T2 — Rehearse trade and abuse across regions

**Wave:** W5 · **Status:** Planned · **Prerequisites:** W4-T1, W4-T2

Prototype explicit region transfers and controls against duplication, griefing and runaway economies.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Interrupted transfers settle once or recover ownership visibly.
- Run adversarial economy and moderation scenarios before enabling persistent inter-region trade.

## W6-T1 — Measure capacity and hosting cost

**Wave:** W6 · **Status:** Planned · **Prerequisites:** W5-T1, W5-T2

Build repeatable load scenarios from the measured settlement workload.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Publish tested concurrency, latency and cost with hardware and scenario details.
- Demonstrate backup restoration and controlled capacity refusal under overload.

## W6-T2 — Run an accessible community season

**Wave:** W6 · **Status:** Planned · **Prerequisites:** W5-T1, W5-T2

Pilot a limited season with clear host responsibilities and player feedback.

Start only after the listed prerequisites and scope are accepted by a maintainer. Work in the project's own repository. Document assumptions, unresolved questions and reproducible evidence. This is a proposed work package, not a claim that the implementation already exists.

Acceptance criteria:

- Keyboard, readable UI and onboarding are tested by players with varied needs.
- Publish retention, moderation burden and fun findings without treating a pilot as global-scale proof.
