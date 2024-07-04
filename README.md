<https://docs.google.com/document/d/1k47KR93LDk_qNPSLFog8dj86GjgunotAPETIONTF-34/edit>

## How to develop

- run postgres with `docker compose up db -d`
- debug server locally by pressing `F5`
- or run it without debugging with `docker compose up server -d --build --remove-orphans`
- develop client locally:
  - `cd client`
  - `npm install`
  - `npm run dev`

- after being done, try to run everything at once with `docker compose up --build --remove-orphans -d`
  - `--build` is important, otherways it will run an old version, it doesn't build it by default

# TODO

## Open
6. [BE] Pridať filtrovanie a zoradenie
7. [FE] Pridať filtrovanie a zoradenie v závislosti od BE (bod vyššie)
