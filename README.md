# Severance Package

The robots took your job. You brought a battle axe.

A one-on-one browser fighting game: fired humans with medieval weapons against nine AI robots, best of three rounds each.

**Play:** https://nerdytoddgerdy.github.io/severance-package/

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move, jump | A, D, W | Arrows, Jump |
| Block | S | Block |
| Jab, swing, throw | J, K, L | Jab, Swing, Throw |
| Dash special | Forward twice, J | Forward twice, Jab |
| Power special | Hold S, press K | Hold Block, Swing |
| Super (full meter) | Hold S, press L | Hold Block, Throw |
| Dodge | Tap S on the red flash | Tap Block on the red flash |

Every robot has its own wind-up rhythm. Time every block in the pattern and it is left stunned.

## Running it

No build step. Open `index.html`, or serve the folder with `npx serve`.

## Where things are

- `js/cast.js`: fighters, robots, stats, tell timing, special moves, difficulty, unlock rules
- `js/art.js`: poses, bodies, weapons, projectiles
- `js/stages.js`: backgrounds, crowds, parallax
- `js/engine.js`: input, hits, moves, robot brain, frame step
- `js/finishers.js`: all finishing moves
- `js/main.js`: rendering, menus, saves
- `js/sound.js`: synthesized effects and music

## Saving

Unlocks, your fighter, difficulty and sound setting are saved in the browser with `localStorage`. So is your current run: fighter, difficulty, how far up the nine robots you are and how many continues you have used. **Continue run** on the title screen picks it up.

- A run is saved until you clear all nine, give up on the continue countdown, or start a new one.
- Quitting from the pause screen keeps the run.
- Reload, close or quit a match after you have been hit and it counts as a continue.
- The continue countdown carries on from where it was.
