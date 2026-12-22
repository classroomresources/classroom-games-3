# classroom-games-3

Game files for [unblockedgamesclassroom.github.io](https://unblockedgamesclassroom.github.io),
batch 3 (started 2026-12-22 when classroom-games-2 passed the ~800 MB target).
Served at `unblockedgamesclassroom.github.io/classroom-games-3/<slug>/`, iframe only.

Same tooling as classroom-games: `migrate.py`, `games-manifest.json`,
`.github/workflows/migrate.yml`, `.nojekyll`. Pages: deploy from `main`, root.
Rules: target <=800 MB per repo, single file <100 MB, never name a repo after a
site path. Play-test every game on its GitHub path before publishing its page.

Daily add 2026-12-22 candidates: plants-vs-zombies-fusion-story-mod (req_7d 291) +
3dash-level-editor (285) + city-smash (252) + top-speed-racing-3d (232) +
survival-race (224) + where-the-water-flows (203). Higher-demand skips:
horror/gambling/obscure, known stalls/domain-locked/crawler-poor, 100MB+ totals,
shooter/crime/simulator wrappers, slope-plus duplicate, among-us-legacy duplicate.
Live GitHub play-test decides which 2 publish.
