# DiraFinder · מערכת דיור

חיפוש דירות לפי שכונה, נכסי כונס והוצל״פ, ומרכז משכנתא.

Site: https://devopsdevopshaim-wq.github.io/housing-system/

## V16 — planning studio (`studio.html`)

A static, in-browser concept planner. One model (`src/studio/model.js`: rooms as rectangles on wall centre-lines) drives the 2D editor, the 3D walk-through (`view3d.js`), quantities, checks and every file, so they cannot disagree.

| Tool | What is connected | What it needs |
|---|---|---|
| Pascal Editor (MIT) | exports a scene JSON; checked with `validateBuildJson` from `@pascal-app/core` 1.1.6 | a browser |
| OpenConstructionERP (AGPL-3.0) | exports a bill of quantities whose headers its spreadsheet importer reads (checked against 21.2.0), and IFC | runs on the user's machine; no code of it is included here |
| Model MCP / BIMwright rvt-mcp (MIT / Apache-2.0) | IFC in both directions through Revit | Windows + a Revit licence; cannot run on a website |
| Architectural Concept Design skill | link only; our concept stage is our own code | an agent on the user's machine |

- IFC4 export checked with IfcOpenShell (schema validation, geometry volume = recorded quantity); DXF with ezdxf.
- IFC import uses web-ifc in the browser; files are never uploaded. Area source is shown per room (recorded in the model / computed from geometry).
- No unit prices are supplied: the user types real quotes.
- Build: `npm run build:studio`.

## V15 — the living layer

- **Hero that follows the real sun** (`assets/alive.js`, `alive.css`): clock and sun elevation for Tel Aviv drive day / golden hour / night over the hero photo, with drifting clouds, traffic lights on the motorway and gulls on a canvas. A slider previews any hour. `hero-night.jpg`, `hero-sky.webp` (sky mask) and `clouds.webp` are derived from the CC BY-SA hero photo.
- **Weather**: Open-Meteo `current` (no key, free for non-commercial use), fetched by the visitor's browser; if it fails the page simply omits it.
- **"השוק עכשיו"**: figures and sparklines straight from `live.json`, each with its own month.
- **Example cards** carry a city photo labelled "צילום של העיר, לא של הנכס", always the "דוגמה" tag, and no publication date.
- **3D** (`src/p3d/life.js`, `sound.js`): people, parked and moving cars, headlights, street lamps, cloud shadows, swaying leaf-card trees, gulls, sail boats, rain, night sky, and tower cranes at registered active sites. "עכשיו" uses the real hour, date and weather; the play button runs a full day; ambience is synthesised and off by default. People, cars and cranes are illustrative and labelled so. Resolution drops automatically on slow GPUs.
- **Area file**: city photo header and a year slider that plays the coming 16 years on the map, using the same typical ranges as the outlook chart.
- Everything honours `prefers-reduced-motion`; `assets/img/3d-day.mp4` is captured from the viewer itself.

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

## V7 — מקורות, השוואה בין אתרים וסיור בנכס
- **חיפוש בכל המקורות** (בתצוגת החיפוש): 18 מקורות שנבנים מהסינון הנוכחי — פורטלים (מדלן, יד2, הומלס, קומו, WinWin, OnMap), פייסבוק, nadlan.gov.il, דירה בהנחה, רמ״י, govmap, כינוס והוצל״פ, פרויקטים חדשים. מקורות בלי מבנה כתובת מתועד נפתחים כחיפוש `site:` בגוגל.
- **אותו נכס · כמה אתרים** (עזרה בהחלטה): מציאת הנכס בכל אתר, רישום כל מודעה (מחיר, שטח, קומה, תאריך, מפרסם, טלפון), טבלת השוואה, התראות על פערים, ימים באוויר, פרטי מול מתווך, השוואה לממוצע השכונה, חיוג / וואטסאפ עם שאלות מוכנות. נשמר ב־localStorage (`df-xsite-v1`).
- **סיור בנכס** (`assets/tour.js`, `assets/tour.css`): חדר אחר חדר, תוכנית סכמטית, מצב הליכה, זום / גרירה / החלקה, 360° לתמונות 2:1, ובניית סיור מתמונות של המשתמש (נשארות בדפדפן). הסיור לדוגמה משתמש בתמונות CC מ־Wikimedia Commons (`assets/data/tour-demo.js`, כולל קרדיטים) ומסומן כהמחשה.
- **מדריך**: מסלולים חדשים — השקעה, קבוצת רכישה, התחדשות עירונית, שוכרים, משכירים, מוכרים.
- **שקיפות**: הנכסים באתר עדיין דוגמה. סנכרון אמיתי דורש הסכמי feed/API ושרת.

## V8 — נתונים חיים ממקורות רשמיים
- `tools/fetch-live.mjs` אוסף: ריבית בנק ישראל, ממוצעי ריבית על משכנתאות חדשות לפי מסלול (בנק ישראל, פיקוח על הבנקים), מדד מחירי הדירות (הלמ״ס 40010) ומדדים לפי מחוז, הגרלות דירה בהנחה, מתחמי התחדשות עירונית ודירות פנויות בדיור הציבורי (data.gov.il).
- `.github/workflows/live-data.yml` מריץ אותו כל 6 שעות ומפרסם `live.json` כקומיט יחיד בענף `live-data`. האתר קורא משם, ואם אין גישה, מהעותק `assets/data/live.json`.
- מחשבון המשכנתא מקבל את הריביות החיות (`MTG.applyLive`).
- הרצה מקומית מאחורי פרוקסי: `NODE_USE_ENV_PROXY=1 node tools/fetch-live.mjs assets/data/live.json`.
- מודעות למכירה / להשכרה אינן במאגר ממשלתי פתוח, ולכן אינן חלק מהעדכון.

## V9 — פרסום מודעות (בעלים, מתווכים, קבלנים)
- טופס פרסום (`assets/post.js`, `assets/post.css`): סוג מפרסם, רישיון תיווך חובה למתווכים, פרטי נכס, תכונות, עד 15 תמונות עם שיוך לחדר (מוקטנות בדפדפן ל־1600px + תמונה ממוזערת), תצוגה מקדימה חיה, השוואה לממוצע השכונה.
- "המודעות שלי": ניהול עם קישור סודי (חידוש, עדכון מחיר, נמכר, הורדה).
- מודעות שאושרו נכנסות לחיפוש לצד נכסי הדוגמה, מסומנות "מודעה אמיתית", עם תמונות, סיור בנכס, וחשיפת טלפון לפי לחיצה.
- `admin.html`: אישור, דחייה ומחיקה, עם כניסה בקישור לאימייל (Supabase Auth) ודגלים אוטומטיים לחריגות.
- `supabase/schema.sql`: טבלה, תצוגה ציבורית בלי פרטי קשר, פונקציות RPC, הגבלת קצב (8 ליום לכל IP, 5 ליום לכל טלפון), honeypot, אחסון תמונות. נבדק מול Postgres 16.
- חיבור: ממלאים את `assets/post-config.js` (URL ומפתח anon של הפרויקט).

## V10 — listings without a server

Publishing works without Supabase (which stays optional, see V9):

- **Form (landing.html#ps-new):** builds a listing file `dirafinder-<id>.json` with the details and resized photos. The publisher sends it to the site's WhatsApp or email (`DF_INBOX` in `assets/post-config.js`). On phones it is a single "send" button (Web Share).
- **My listings:** requests to renew, change the price, mark as sold or take down are sent with a management code. Only its SHA-256 hash is stored on the site.
- **admin.html:** opens listing files, flags anything odd, and on approval commits the photos (`assets/listings/<id>/`) and `assets/data/listings.json` to the repository in one commit through the GitHub API, using a fine-grained token kept only in the admin's browser. It also verifies publisher requests by their code. "Sold" deletes the photos and the phone number.
- The site reads `assets/data/listings.json` and shows approved, unexpired listings in search.

## V11 — 3D project viewer (projects3d.html)

An interactive display of new-build projects in WebGL (three.js, bundled with esbuild):

- **The building is built from data** (`src/p3d/projects.js`): every floor and every apartment is a separate volume you can click. Setbacks become penthouses, the ground floor becomes garden apartments, and a project can have several buildings around a courtyard.
- **Availability:** apartments are coloured by status (available, reserved, sold). The **floor column** at the side shows every floor as a strip of its apartments. Clicking a floor gives a floor plan with the apartments marked.
- **Apartment card:** price, price per m², facing directions, balcony or yard, a schematic plan, and an estimated monthly repayment from the Bank of Israel average rates (`live.json`). It also has an enquiry form that opens WhatsApp to `DF_INBOX`.
- **View from the apartment:** the camera moves to the balcony at the apartment's real height, and you drag to look around.
- **Real sun:** a physical sky and shadows from the sun's path at 32°N for any hour and season. At night the windows light up.
- **Filters** (rooms, budget, floor, sea view) highlight matches in the building. There are also points of interest, a compass, a street-level view, and deep links `#p=<id>&u=<unit>`.
- Build: `npm install && npm run build:p3d` → `assets/p3d/p3d.js`.
- The demo projects are invented (buildings, prices, availability). The location, sun and rates are real. Adding a real project means one more entry in `projects.js`.

## V12 · סביבה אמיתית בתלת־ממד (projects3d.html)
- **הסביבה בנויה מנתונים אמיתיים:** כל בניין, רחוב, פארק, חניון וחוף בטווח של כ־700 מ׳ מהפרויקט נלקחים מ־OpenStreetMap. התבליט נלקח מ־AWS Terrain Tiles (SRTM ומקורות נוספים), והמגרש מיושר.
- גובה הבניינים נלקח מתג `height` כשהוא קיים. אחרת הוא מחושב כ־`building:levels` × 3.05, ואם גם זה חסר, לפי סוג הבניין ושטחו. זו הערכה, וכך זה מוצג גם למשתמש.
- המגרש לכל פרויקט הדגמה נבחר אוטומטית: המקום הפנוי ביותר ליד הנקודה המבוקשת. בפרויקט שעל הים המגרש נבחר גם לפי מרחק מקו המים.
- נקודות העניין אמיתיות ומגיעות מ־OSM: שם, סוג ומרחק בקו אווירי.
- **גרפיקה:**
  - חזיתות ישראליות: אבן, טיח וזכוכית עם normal maps, תריסים ומזגנים.
  - דודי שמש על הגגות, עצים ודקלים.
  - תנועת רכבים על רשת הרחובות האמיתית.
  - מים עם גלים.
- **תאורה:**
  - ביום: סביבת HDRI אמיתית (Poly Haven, CC0).
  - בשקיעה ובלילה: שמיים פיזיקליים ותאורת רחוב.
- **עיבוד תמונה:** GTAO (הצללה סביבתית, במחשב בלבד), Bloom בלילה ו־MSAA.
- איסוף הנתונים: `tools/fetch-p3d.mjs` רץ ב־GitHub Actions (`p3d-assets.yml`, הפעלה ידנית) ומפרסם לענף `p3d-assets`. משם הקבצים מועתקים ל־`assets/p3d/osm` ול־`assets/p3d/hdri`.
- אם קובץ הנתונים חסר, הצופה חוזר לעיר הפרוצדורלית של V11.
- ייחוס: © OpenStreetMap contributors (ODbL) מוצג על המסך ובלשונית "מיקום".

## V14 · תיק שכונה: תכנון, התחדשות עירונית, תמ״א 38 ומה נבנה עכשיו
- **`area.html?k=<עיר>|<שכונה>`** — לכל אחת מ־168 השכונות: מפה (Leaflet + OSM) עם קווי התכניות לפי שלב, מתחמי התחדשות ואתרי בנייה; **הצפי** (יח״ד לפי שלב וטווח שנים עד אכלוס); רשימת מתחמי התחדשות (קיים → אחרי); תמ״א 38 וחלופת שקד; פרויקטים בבנייה; תכניות עתידיות עם סינון; צ׳קליסט לפני קנייה; מקורות ומגבלות.
- **מקורות (רשמיים ופתוחים):** מנהל התכנון — XPLAN (ArcGIS REST, שכבת הקווים הכחולים); משרד הבינוי והשיכון — מתחמי התחדשות עירונית (data.gov.il), ממוקמים לפי גבול התכנית ב־XPLAN (792 מתוך 987); עיריית תל אביב-יפו — שכבות "בקשות והיתרי בניה" (כולל שדה תמ״א 38) ו"אתרי בניה"; OpenStreetMap — אתרי בנייה (כיסוי חלקי).
- **איסוף:** `tools/fetch-plans.mjs` + `.github/workflows/plans-data.yml` (שבועי) → ענף `plans-data`: `plans.json` (אינדקס קל ~50KB), `h/<i>.json` (פירוט לשכונה), `geo/<i>.json` (גבולות לתלת־ממד). עותק גיבוי ב־`assets/data/plans/`. כל מקור עצמאי; כשמקור נופל נשמרים הנתונים הקודמים.
- **תלת־ממד:** בכל הדמיית מודעה יש לשונית "תכנון" עם שכבות (קווי תכניות, מתחמי התחדשות עם נפח משוער, אתרי בנייה). `projects3d.html#...&area=1&pl=<i>` — מצב שכונה ללא דירה.
- **באתר הראשי:** במגירת הנכס — סיכום תכנוני לשכונה וקישור לתיק; בפאנל האזור ובלשונית "התחדשות עירונית" — קישור לתיק; בתפריט — "תכנון והתחדשות".
- **כנות:** תמ״א 38 פקעה ב־18.5.2026 (חלופת שקד / תיקון 139 במקומה). אין מאגר ארצי של בקשות תמ״א 38 — הנתון המלא קיים רק לתל אביב-יפו. הצפי מבוסס על ממוצעים, והנפח בתלת־ממד הוא המחשה של היקף בלבד.

## V13 · הדמיה בתלת־ממד לכל מודעה (מקושר לאתר הראשי)
- בכל מודעה בישראל (חוץ ממגרש) יש בחלונית הפרטים כפתור "הדמיה בתלת־ממד · הדירה והאזור", ובכרטיס המודעה מופיע הסימון "הדמיה 3D".
- הכפתור פותח את `projects3d.html#l=…` עם נתוני המודעה. הצופה טוען בדפדפן של המבקר, בזמן אמת:
  - בניינים, רחובות ושטחים מ־OpenStreetMap (Overpass, עם שרתי גיבוי).
  - נקודות עניין אמיתיות.
  - תבליט מ־AWS Terrain Tiles. אם נתוני הגובה לא נטענים, הקרקע מוצגת שטוחה.
- **הבניין:**
  - במודעה עם כתובת: גאוקוד ב־Nominatim ואיתור הבניין שמכיל את הכתובת.
  - במודעה עם שכונה בלבד: בניין מגורים אמיתי ומייצג בשכונה, בגודל ובגובה שמתאימים לסוג הנכס ולקומה. זה מוצג כך גם למשתמש.
- **הדירה:** נפח מודגש בקומה שלה, חצי או רבע מהקומה. בית פרטי מודגש כולו, ופנטהאוז נמצא בקומה העליונה.
- **שעות שמש ישירה** בחורף, באביב ובקיץ:
  - מסלול השמש לפי השעון בישראל, כולל שעון קיץ.
  - הצללה מהבניינים שמסביב (בדיקה גאומטרית מול טביעות הרגל והגבהים) ומהתבליט.
- **הנוף מהחלון:**
  - הקיר שממנו מסתכלים נבחר לפי המרחק הפתוח בפועל.
  - קירות שצמודים לבניין שכן נפסלים.
  - מוצגים כיוון, גובה עיניים ומרחק פתוח.
- "חזרה למודעה" מחזיר ל־`landing.html?l=<id>#search` ופותח שוב את אותה מודעה.
- בדיקות: `tools/fetch-fixture.mjs` (workflow `p3d-fixture`) שומר תשובות Overpass ואריחי גובה אמיתיים לענף `p3d-fixtures`, לבדיקה מקומית.
- תיקונים נוספים:
  - שעת הצהריים הסולארית נקבעת עכשיו לפי עונה, כך שהשקיעה בחורף יוצאת 16:30.
  - דירת גן בנתוני ההדגמה נמצאת בקומת קרקע.
  - חלונית הפרטים כבר לא גולשת לרוחב במובייל.
