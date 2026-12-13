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
