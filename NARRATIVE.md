# Duskhold — Narrative Framework

## Premise

**Duskhold** was a market town on the edge of the wilds. When the **Dusk** came, the earth opened beneath the east gate: the **Halls** — rooms that breathe, shift, and hunger. Raiders became marauders; something older became the **Warden**.

You are the last **Warden of the Hearth** (player). Everyone else was taken or fled. Your job: keep the fire lit, feed whoever returns, rebuild what you can, and push back the Halls room by room.

## Antagonist

**The Warden** — not a bandit chief. The Halls grew it to protect themselves from being cleared. It sleeps at the deepest room of each layout. Killing it doesn't end the Halls — resting at the hearth makes them **rearrange**, as if the dark is learning.

## Supporting cast

Rescued villagers (from cages) join Duskhold with voiced lines on assignment:

| Name | Role in story |
|------|----------------|
| Maren | Remembers the town before the Halls |
| Tobin | Practical — wood and food logistics |
| Isolde | Emotional anchor; heard the Taken |
| Garrick | Ties town upgrades to expeditions |
| Petra | States the new law of survival |
| Aldous | Lore drop: what the Warden really is |
| Wren | Reinforces rescue motivation |
| Cassia | Teaches combat (parry hint) |

## Chapters (planned arc)

### Chapter 0 — The Hearth Remains *(current)*
- Rebuild 3 huts
- Rescue 2 captives from procedural cages
- Defeat the Warden each run
- Journal tracks beats

### Chapter 1 — The Taken Remember *(future)*
- Named NPC quest chains (multi-step deliveries between rooms)
- Third cage / villager with a secret about the east gate

### Chapter 2 — The Halls Push Back *(future)*
- Resting no longer fully resets threat — partial persistence in deepest rooms
- New enemy: **Veil Stalker** (ambush from mined tiles)

### Chapter 3 — Duskhold Stands *(future)*
- Final construction project at hearth (wall/gate upgrade)
- Boss variant: **Warden Unbound** if all huts + all villagers saved

## Story beats (in-game)

Triggered once, logged to journal (`H`), saved to `localStorage`:

| Beat ID | Trigger | Line |
|---------|---------|------|
| `awakening` | New game | You are the last warden of Duskhold... |
| `first_descent` | Enter halls first time | The Halls breathe around you... |
| `first_rescue` | Break first cage | A soul returns to the hearth... |
| `shrine` | Use a shrine | An old god of travel still listens... |
| `warden` | Clear boss room | The Warden falls. The halls shudder... |
| `town_restored` | All huts repaired | All huts stand. Duskhold remembers... |

## Room fiction

| Room type | In-world meaning |
|-----------|------------------|
| Threshold / Entry | Scar where the gate used to be |
| Hoard (treasure) | Supplies left by another warden |
| Elite Den | Marauder champions holding a choke point |
| Shrine of Rations | Minor deity of safe passage |
| Warden's Throne | The Halls' immune response |

## Tone guidelines

- **Melancholy hope** — not grimdark, not cozy-only
- Short journal lines, not walls of text
- Villagers speak plainly; Aldous carries lore
- Death is setback, not ending — the hearth always calls you back

## Writing hooks for next passes

- Hearth rest line rotates based on `cagesBroken` and huts repaired
- Warden taunt on phase 2
- Villager unique reaction when assigned to cook vs wood
- Gate label changes after first Warden kill
