https://docs.google.com/document/d/1k47KR93LDk_qNPSLFog8dj86GjgunotAPETIONTF-34/edit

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
1. [FE] Do prvního sloupce WebsiteRecords přidat checkbox Active Selection a vybrané předávat do SiteGraph
2. [BE] CrawledWebsites a WebsiteLinks hned ukládat do databáze, aby se i během execution daly zobrazit
3. [FE] Přidat live mode do visualizeru
4. [FE] Přidat domain mode do visualizeru
5. [FE] Zrychlit visualizer (aby co nejméně re-renderoval)
6. Visualizer - the user can create and execute a new website record. The newly created website record is automatically added to the active selection and mode is changed to live.

## In Progress
