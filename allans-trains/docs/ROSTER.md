# Engine roster and model research

**Purpose:** list every engine in the game, the real locomotive, and the model you can buy.
**Checked:** 17 Dec 2026 (AEDT), Hobbyco online store (model rail collection, 3,752 products scanned).
**Prices:** AUD, as listed by Hobbyco on that date. They change often. "Sold out" means sold out online on that date.

NOTE: Hobbyco is a shop, not a maker. The makers are Eureka Models, Auscision Models, SDS Models, On Track Models, Australian Railway Models and Gopher Models.

## Steam

| No. | Class | Wheels | Built | Model maker (scale) | Hobbyco price | Rarity |
|---|---|---|---|---|---|---|
| 1076 | X10 tank engine | 0-6-0T | 1885, Vulcan Foundry (plate says 1884) | None. No ready-to-run model. | – | One of a kind |
| 1210 | Z12 class | 4-4-0 | Class 1877–82 | Check at Hobbyco | – | Historic. Stood outside Canberra station 1962–84 |
| 3801 | C38 streamliner | 4-6-2 | 1943, Clyde Engineering | Eureka Models (HO) | $1,074.99 with sound; $879.99 non-sound | Collector favourite |
| 3813 | C38 non-streamlined | 4-6-2 | 1949, Eveleigh | Eureka Models (HO) | $1,074.99 with sound | Collector favourite |
| 6029 | AD60 Beyer-Garratt | 4-8-4+4-8-4 | 1954, Beyer Peacock | Eureka Models (HO) | $1,439.99 with sound; $1,274.99 non-sound (all sold out) | Rare, most expensive |
| 3642 | C36 "Pig" | 4-6-0 | 1928 | Trainorama (discontinued) | Not stocked | Rare, secondhand only |
| 5910 | D59 Mikado | 2-8-2 | 1952, Baldwin | Eureka Models (HO) | $660 release price; not stocked now | Hard to find |
| 5221 | D50 Standard Goods | 2-8-0 | 1896 on | Eureka Models (HO) | $779.99 weathered, with sound (sold out) | Popular |

## Diesel and electric

| No. | Class | Built | Model maker (scale) | Hobbyco price | Rarity |
|---|---|---|---|---|---|
| CPH 1 | CPH rail motor | 1923 | Eureka Models (HO) | $519.99 with sound (sold out) | Popular |
| 4004 | 40 class | 1951 | Eureka Models (HO) | $329.99 (sold out) | Popular |
| 4488 | 44 class Mk3 | 1957 | Auscision Models (HO) | $484.99 with sound; $349.99 non-sound | Popular |
| 4532 | 45 class | 1962 | Auscision Models (HO) | $349.99 | Popular |
| 42106 | 421 class | 1965 | Auscision Models (HO) | $349.99 (sold out) | Popular |
| 8124 | 81 class | 1982 | SDS Models (HO) | $484.99 with sound | Popular |
| 8218 | 82 class | 1994 | On Track Models (HO) | $314.99 | Popular |
| 8650 | 86 class electric (tri-bogie) | 1983 | Auscision Models (HO) | $334.99 | Unusual |
| XP 2000 | XPT set | 1982 | Gopher Models (N scale) | $712.49 for 7 cars | Popular |

## Other Australian items seen at Hobbyco (not yet in the game)

- Australian Railway Models HO C38 3813 / 3801 – $269.99 to $319.99 (cheaper C38 option).
- Gopher Models N scale C38 (3801, 3802, 3804, 3815, 3830) – $335.00 to $348.99.
- Auscision HO 85 class 8508 and N scale 80 class – $303.99 to $334.99.
- On Track Models 82 class in Freight Rail blue – $314.99 to $427.49.
- Eureka HO NSWGR carriages (ACS composite, AB dining car) – $149.99 each.
- SDS Models HO EHO, FG and BI wagons – $112.49 to $296.99.

## Sources

- Hobbyco model rail collection: https://www.hobbyco.com.au/collections/model-rail
- Eureka AD60 6029 with sound: https://www.hobbyco.com.au/products/ho-6029-ad60-class-garratt-nsw-transport-heritage-with-sound
- Eureka 50 class 5221: https://www.hobbyco.com.au/products/ho-nswgr-50-class-5221-nb-superheated-weathered-dcc-sound
- Eureka 40 class 4004: https://www.hobbyco.com.au/products/ho-40-class-nswgr-diesel-type-1-4004-green-non-sound
- Eureka 59 class: https://eurekamodels.com.au/?p=3479
- 1076 history: https://en.wikipedia.org/wiki/New_South_Wales_X10_class_locomotive and https://www.roundhouse.org.au/

## How to add an engine

1. Open `src/roster.js`.
2. Copy an engine block of the same `type` (tank, tender, streamliner, garratt, hood, hood2, cab44, cab81, electric, xpt, railmotor).
3. Change `id`, `number`, `name`, `colours`, `dims`, `sound`, `model`.
4. Run `./build.sh`.
5. Open the game. Check the engine in the Engine Shed.

- Z12 class: https://en.wikipedia.org/wiki/New_South_Wales_Z12_class_locomotive
