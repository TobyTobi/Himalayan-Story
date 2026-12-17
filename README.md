# The Climb: Himalayan expeditions

One long scrolling data story. It follows Himalayan expeditions from base camp (5,000 m) to the summit of Everest (8,850 m).

## View

Serve the folder over http (GitHub Pages from the `main` branch root, or `python -m http.server`). `index.html` loads `data.json` with fetch, so opening the file directly from disk does not work.

## Chapters

1. Year_Summary: expeditions by year
2. Peak_Summary: the peaks
3. Season: climbing seasons
4. Termination: how expeditions end
5. Citizenship: nations of the climbers
6. Age_Sex: the age mosaic
7. Death_Causes: causes of death by height

## Files

- `index.html`: page shell, hero and summit
- `styles.css`: styles
- `app.js`: chapters, altimeter, animation
- `data.json`: chapter text and the seven chart documents (charts, data and code)
- `.nojekyll`: tells GitHub Pages to serve the file as is

## Data

Source: Himalayan Database, summarised in `himalayan_mountaineering.xlsx`. The Oxygen sheet is not used.
