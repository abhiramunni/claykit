# ClayKit — Pottery That Comes Out the Size You Planned

A friendly, single-file pottery studio companion. Clay shrinks as it dries and fires — ClayKit tells you how big to throw today for the finished size you want, plus kiln schedules, firing costs, glaze recipes and a shelf for every piece.

**Live:** https://abhiramunni.github.io/claykit/

## What it does

- **Shrinkage studio** — 6 clay bodies (earthenware, terracotta, raku, stoneware, porcelain, paper clay) with typical shrinkage rates and an adjustable slider. Works both ways: finished size → wet size to throw, or wet size → expected finished size. Includes bone-dry estimate and quick piece presets (espresso cup to dinner plate).
- **Kiln room** — 8 cones (06 to 10) with approximate temperatures and typical uses. Builds a gentle firing schedule (slow ramp to 600 °C, working climb, hold, natural cooling), total firing time, and electricity cost per load and per piece.
- **Glaze lab** — 6 starter cone-6 glaze recipes (glossy white, honey amber, tenmoku, soft celadon, matte cream, iron red) scaled to any dry batch size, with starting water guidance.
- **Drying shelf** — track pieces through wet, leather-hard, bone dry, bisque, glazed and finished, with days-on-shelf counts. Saved in your browser only.
- **Why did it do that?** — 8 classic pottery problems (drying cracks, S-cracks, crawling, pinholes, warping, bloating, shivering, dunting) with causes and fixes.
- **Studio guides & safety** — 6 plain-language guides and an 8-point studio safety checklist.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), Fraunces + Inter, cinematic intro with tap-to-skip (quick on return visits), a spinning potter's-wheel hero with Ken Burns photography, scroll-reveal animations and a 3-step onboarding tour. No plain violet, green or blue themes.

## Tech

One self-contained `index.html` — no backend, no signup, no build step. State lives in `localStorage` (`claykit_v1`). Two AI-generated studio photographs ship as separate WebP files. Tested with a 50-assertion jsdom QA suite (`qa-test.js`): shrinkage maths, cone schedules, firing cost, glaze scaling, shelf add/advance/remove-samples, persistence and zero uncaught errors.

## Honest notes

- Shrinkage rates are typical ranges; your clay bag label wins.
- Cone temperatures are approximate heat-work equivalents at a steady final ramp — cones measure heat-work, not just temperature.
- Glaze recipes are starting points. Always fire test tiles, and check food safety for your clay/glaze combination.
- Follow your kiln maker's instructions. Never open a kiln above 100 °C.

## License

MIT — see `LICENSE`.

Built as one of three helpful web apps shipped on 2026-12-20.
