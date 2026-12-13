# DiraFinder · מערכת דיור

חיפוש דירות לפי שכונה, נכסי כונס והוצל״פ, ומרכז משכנתא.

Site: https://devopsdevopshaim-wq.github.io/housing-system/

## מבנה
- `landing.html`: הדף הראשי
- `assets/site.css`: שכבת העיצוב (V2)
- `assets/mortgage.js` + `assets/mortgage.css`: מרכז המשכנתא (זכאות, תמהילים, השוואת הצעות בנקים, לוח סילוקין, מסלול רכישה)

## עדכון נתוני שוק
כל נתוני השוק נמצאים באובייקט `DATA` בראש `assets/mortgage.js`: ריבית בנק ישראל, פריים, ממוצעי ריבית לפי מסלול ומדרגות מס רכישה.
מעדכנים אחרי כל החלטת ריבית או פרסום חודשי של בנק ישראל, ומשנים גם את `asOf`.

## Topic views (V5)
The page is split into topic views (בית, חיפוש, אזורים, כונס נכסים, משכנתא, מדריך, שאלות, מקורות) by `assets/views.js`.
- Every `#id` is a deep link: `#calc`, `#ml-glossary`, `#gd-costs`, `#fq-new` open the right view and inner tab.
- Inner tabs use the markup `div[data-tabs] > .dt-list > button[role=tab][aria-controls]` + `.dt-panel`; add a tab by adding a button and a panel.

## Decision help & area info (V6)
- `assets/decide.js` + `assets/decide.css`: the "עזרה בהחלטה" view (neighbourhood matcher, buy vs rent, compare up to 3, saved listings, readiness check), budget badges on cards, and the area panel in the listing drawer.
- Area panel: Google Maps / Street View / Waze links; live nearby services from OpenStreetMap (Overpass API, called from the visitor's browser, cached 7 days in localStorage); Leaflet map (vendored in `assets/vendor/leaflet`, BSD-2) with OSM tiles.
- `assets/data/hoods-geo.js`: neighbourhood centres geocoded once with Nominatim (© OpenStreetMap contributors, ODbL). `p: "city"` means the neighbourhood wasn't found by name and the city centre is used.
- Saved/compared listings, the quick-calc budget and readiness answers live only in the visitor's localStorage.
