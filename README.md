# Riftwatch
Open index.html in a modern browser in landscape. The game includes its artwork and campaign offline. Use the same browser and origin for local progress. Some private tabs and file viewers disable saves.

Tap terrain and confirm the commander. Choose Guns, pick a weapon and drag its range preview into place. The highlighted road shows coverage. Towers can replace scenery. Move units and get full refunds before wave one. Auto waits for manual confirmation on boss waves.

Tap a deployed weapon to pause combat and plan upgrades. Choose up to two of its three paths. Either can reach tier 4 and the other can reach tier 2. The first path improves damage, the second increases firing speed and the third adds range and a weapon-specific effect. Aim cycles through front runner, highest remaining health, nearest and medic priority. Close the panel to resume.

Bosses drop gear on waves 6 and 12. Equip it and spend training points on the Commander screen.

## Development
Edit game.html as the source template. Run python3 build.py from the repository root with atlas.b64 beside it to regenerate index.html. THEMES sets sector names and landmarks. OVERRIDES accepts one-based mission numbers and lists of adjacent (column, row) pairs from (0,2) to (9,2) on a 10 by 5 grid. The generator is development only. Candidate sites are simulation fixtures. Players can build anywhere that fits.

Run node test.js 1 for a seeded campaign including path limits, targeting, collision and economy checks. Change the number to vary loot. The harness stubs UI and graphics. Test browser input and persistence separately.
