# AgentTimeMachine
Rewind a simulation, change one decision and measure its downstream effects.

## Experiment v0.1
A matched pair of synthetic resource trajectories shares the same exogenous events; one decision is flipped at the quarter-way fork. Outcomes are causal only within this toy simulator.

Open play.html directly or serve with python3 -m http.server 8000. Run node --test test.mjs and node scripts/benchmark.mjs. See docs/RESEARCH.md. MIT license.
