# Riftwatch
Open index.html in a modern browser in landscape. The single file includes the entire campaign. Keep using the same browser and origin for local progress. Private mode and local file viewers may prevent saving.

Tap open terrain and confirm the commander. Tap or drag on open ground to preview towers. Move units freely before the first wave. Auto waits before boss waves. Tap towers to sell or upgrade. The third tier offers two specialisations. Aim Strike at weak clusters to chain kills. Bosses drop gear on waves 6 and 12. Equip items and train from Commander on the campaign screen.

## Development
Edit game.html as the source template. Run python3 build.py from the repository root to generate index.html and validate 40 routes. Edit ROUTES for groups of levels or OVERRIDES for one mission. The game rounds corners and follows the same sampled path it paints. The generator is development only. The generated candidate sites are simulation fixtures. Live placement accepts arbitrary coordinates. See [the quality-of-life checklist](QOL.md).

Run node test.js 1 to simulate a campaign with a seeded loot stream. Change the number to vary drops. The harness uses stub UI and graphics, so run browser input, audio, persistence and rendering checks separately.
