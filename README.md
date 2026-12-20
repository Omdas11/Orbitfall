# Orbitfall
A portrait physics game with original Canvas sprites, generated landscape and original synthesized music in public/audio.js. Matter.js (MIT) and fonts (OFL) are bundled with their licenses.

## Play locally
Install Node 24 and zip. Run npm run build then npm run dev and open http://localhost:5173. The local leaderboard resets when the server stops. npm test checks the local scoring endpoint, real physics simulation, both powers, level progression and restart. No runtime dependencies to install.

## Cloudflare Worker

The repository configuration targets the orbitfall Worker with the DB binding for missile-io-db, shared with ODStudios Pages and the Missile.io Worker. The scores table is shared with the studio Orbitfall leaderboard. The database ID identifies the database and does not authorize access. Keep Cloudflare credentials outside this repository. For production deploys, use the existing scores table. Coordinate schema changes with ODStudios and review migrations against the shared schema before applying them.

```sh
npm test
npm run build
npx wrangler@4 deploy
```

The initial SQL can be applied again safely to a database provisioned via the API. The source ZIP served by the game uses a placeholder for the database ID.

## Deploy a separate copy
Use a terminal in the extracted project directory with Node 24, npm and zip (Linux, macOS or WSL). Sign into your own account with Workers deployment and D1 creation permissions.

1. Run npx wrangler@4 login
2. Run npx wrangler@4 d1 create orbitfall-scores and decline automatic config edits if prompted.
3. In wrangler.jsonc set database_name to orbitfall-scores and replace the current database_id value with the returned database UUID. Keep binding DB. Change the Worker name if needed.
4. Run npm run build
5. Run npx wrangler@4 d1 migrations apply DB --remote
6. Run npx wrangler@4 deploy
7. Open the printed workers.dev URL. Visit /api/scores for the JSON list (initially []). Finish a run, submit a nickname and check the podium button on another device.

The same Worker serves the game and API. No client secret required. This deployment uses a separate database from the private hosted game. Backup scores before deleting a database. The source download contains the example configuration only. Keep secrets out of the source.
Scores are optional, self-reported and intended for friendly competition. The API validates formats and deduplicates each run ID but does not verify gameplay. Before a competitive public launch, add rate limits, authenticated players and server-side replay verification. Nicknames and scores are visible to everyone with site access.

## Gameplay

Drag and release, or use the arrow keys and Space. Matching planets fuse. Keep the pile under the pink line. The score goals are 100, 300, 600, 1,000, 1,600, 2,500, 4,000, 6,000, 8,500 and 12,000. Each goal refills both powers. After the last goal, continue in Endless mode with the same jar.

- Universal orb matches the first planet it touches. Your regular drop stays available.
- Clear type removes all planets of the type you tap.
- The music note starts or mutes Ultraviolet Lake. The speaker controls sound effects separately.
