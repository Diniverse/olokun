# Olokun

**An observatory of what lies below.** Olokun shows how the waters at **Oreta** (Igbogbo, Ikorodu, Lagos Lagoon, Nigeria) are "seen" by different observers: satellites, scientific sampling, community-run sensors, other species, residents and cosmology. It sets them side by side and makes visible what each one misses.

> Built in the open as part of a Mozilla Foundation 2027 Fellowship application (Embedded track, hosted by LAS Art Foundation). This is prototype **v0**.

**Live site:** https://diniverse.github.io/olokun/ · **Repo:** https://github.com/Diniverse/olokun

## Concept

Olokun is the Yoruba orisha of the deep waters and of what lies hidden there. Olokun is the framework. Oreta is the first site, and more can be added.

The core argument: sand dredging for land reclamation happens below the water surface, where optical satellites cannot see. The Lagos State government says it lacks data on dredging operators and volumes. A cheap depth sounder on a fisher's canoe could measure what orbit cannot. Dredging is *reported in Ikorodu*. The local situation at Oreta is still to be confirmed with residents.

What v0 does:

- **Map** of the Oreta shoreline on open Sentinel-2 cloudless imagery (2016 or 2024), drawn with sharp pixels so the sensor's grain is visible.
- **Feel the pixel:** drop a true-scale 10 m square (one Sentinel-2 pixel) and a 30 m square (one Landsat pixel).
- **Layers by kind of knowledge.** Every item has one tag: `measured`, `bio-indicator`, `situated`, `cosmology` or `speculation`. Each tag has its own colour, icon and text label. Each item shows its source, date, resolution and certainty, and says what it misses.
- **Absence layer:** what is *not* measured, shown with dashed, hatched markers and a list.
- **Below the pixel:** a held, empty slot for a future 360° photo or Gaussian splat. Capture pending.
- **Annotate (local demo):** drop a pin, choose a kind of knowledge and a certainty, write a note. Notes are stored only in your browser (`localStorage`), with export as JSON. Nothing is shared.
- **About & method:** observers, tags, certainty, the absence principle, and the governance questions to work out with residents.
- `/xr`: a stub for a future WebXR view (Quest 3 browser).

### What is deliberately empty

The `situated` and `cosmology` layers ship empty, with the text "to be gathered with Oreta residents, with consent". No community testimony, quotes, names or Yoruba text has been invented. All Yoruba strings are placeholders in `i18n/yo.json` (shown as `[YO]` in the interface) until the author supplies and verifies them. No machine translation is used.

## How to run

It's a static site with no build step and no dependencies to install. The pages load JSON with `fetch`, so you need a local web server (opening `index.html` straight from disk won't work):

```sh
python -m http.server 8080
# then open http://localhost:8080
```

Any static server works (`npx serve`, etc.). To deploy, push to GitHub and enable Pages from the `main` branch, root folder.

## Editing the content

Content lives in plain JSON so non-coders and collaborators can edit it:

| File | What it holds |
|---|---|
| `data/sites.json` | Sites (Oreta first): name, coordinates and where they came from |
| `data/observers.json` | The five tags, and observer items (tag, source, date, resolution, certainty, what it misses) |
| `data/absences.json` | What is not measured, why, and what we know about the gap |
| `data/sources.json` | Every citation, with a `verified` flag |
| `i18n/en.json`, `i18n/yo.json` | Interface labels in English and Yoruba |

## Data sources

- Balogun, K. J., Ladigbolu, I. A., & Ariyo, A. A. (2011). *Ecological assessment of a coastal shallow lagoon in Lagos, Nigeria: A bio-indicator approach.* Journal of Applied Sciences and Environmental Management, 15(1). [doi:10.4314/jasem.v15i1.65673](https://doi.org/10.4314/jasem.v15i1.65673). Benthic macro-invertebrates, April to September 2010, stations at Ikorodu port, Ibese, Ofin and Oreta.
- Figure "Ikorodu LGA in Lagos State" from a study of environmental degradation at the Ikorodu lagoon edge (Oreta, Ijede, Offin): [ResearchGate](https://www.researchgate.net/figure/Fig-2-Ikorodu-LGA-in-Lagos-State_fig2_325547518). *Parent citation not yet verified.*
- Okojie, G. (2026, May 15). *Lagos Govt Raises Alarm Over Indiscriminate Dredging.* [Leadership](https://leadership.ng/lagos-govt-raises-alarm-over-indiscriminate-dredging/).
- Akoni, O. (2026, May 14). *Threat to coastline: Lagos govt raises alarm over illegal reclamation.* [Vanguard](https://www.vanguardngr.com/2026/05/threat-to-coastline-lagos-govt-raises-alarm-over-illegal-reclamation/).
- Radio Nigeria Lagos (2026, May 14). *Lagos Raises Alarm Over Sand Scarcity, Expands Water Transport Infrastructure.* [radionigerialagos.gov.ng](https://radionigerialagos.gov.ng/?p=40994).
- Oreta location: OpenStreetMap [node 501393368](https://www.openstreetmap.org/node/501393368) (village point, not a surveyed shoreline).
- Imagery: [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 / 2024).

## Licences

- **Code:** MIT. See [`LICENSE`](LICENSE).
- **Text and data:** CC BY 4.0. See [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md).
- **Imagery** is not stored here. It is loaded live from EOX: the 2016 mosaic is CC BY 4.0, the 2024 mosaic is CC BY-NC-SA 4.0 (non-commercial use). Attribution is shown on the map.
- **Labels:** data © OpenStreetMap contributors (ODbL), rendering © EOX and MapServer.
- **Leaflet** 1.9.4 is included in `vendor/leaflet/` (BSD-2-Clause).

## Accessibility and weight

The site is built for a low-cost Android phone on a slow connection: no framework, about 70 KB of code and data over the wire (gzipped; about 225 KB uncompressed) before map tiles, and imagery capped at zoom 14 tiles (Sentinel-2's native grain). Everything is keyboard navigable. Tags are never shown by colour alone: each has an icon and a text label, and certainty is shown as text plus a meter.

## Author

Noah Misan Okwudini: artist, researcher and technologist (BSc Computer Science; MRes Digital Media, University of Hull).
