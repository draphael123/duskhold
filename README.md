# DUSKHOLD

A refuge against the dark — rebuild the town, clear procedural hall rooms, rescue the taken.

Single-file Canvas 2D game. No build step. Open `index.html` via any static server.

## Run locally

```bash
python -m http.server 5741
```

Then open `http://localhost:5741`

Or use the Cursor launch entry **duskhold** (port 5741).

## Controls

| Key | Action |
|-----|--------|
| WASD | Move |
| LMB / J | Light attack |
| RMB / K | Heavy attack |
| G | Pickaxe (terrain & cages) |
| Shift (hold) | Guard / parry |
| Space | Dodge roll |
| Tab / Q | Lock-on |
| F | Drink flask |
| E | Interact |
| B | Repair hut (at hearth) |
| R | Buy rations (at hearth, 3 food → +15 max HP) |
| H | Journal |
| Esc | Settings (title/play) or close journal |

## Loop

1. **Town** — assign villagers (wood costs food, cook converts wood→food), repair huts for perks, rest at hearth
2. **East gate** — enter procedurally generated connected rooms (Cult of the Lamb style)
3. **Halls** — mine destructible terrain, clear enemies to unlock doors, find shrines/treasure/elite rooms, defeat the Warden
4. **Return** — bank wood/food, rescue villagers from cages, progress saves automatically

## Hut perks

- **Harbor Hut** (12 wood) — +1 villager job slot
- **Hearth House** (18 wood) — +1 flask capacity
- **Granary** (25 wood) — passive +1 wood every 20s while in the halls

## Narrative

See [NARRATIVE.md](NARRATIVE.md) for story framework, chapters, and beat list.

## Deploy

Static hosting (Vercel, GitHub Pages, etc.) — serve `index.html` as root.
