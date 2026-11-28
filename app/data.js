/* Nusantara Stats — data for Indonesia.
   Every figure below comes from the World Bank API, verified 28 Nov 2026
   (World Bank data last updated 2026-11-11). No other numbers are used
   anywhere on this site. */

const SOURCE_NOTE = "Source: World Bank, accessed 28 Nov 2026";

const SELECTOR_YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

const INDICATORS = [
  {
    id: "population",
    name: "Total population",
    section: "population",
    unit: "people",
    decimals: 0,
    blurb: "People living in Indonesia.",
    values: {
      2015: 261799249, 2016: 264627418, 2017: 267346658, 2018: 269951846,
      2019: 272489381, 2020: 274814866, 2021: 276758053, 2022: 278830529,
      2023: 281190067, 2024: 283487931
    }
  },
  {
    id: "gdp",
    name: "GDP, current US$",
    section: "economy",
    unit: "current US$",
    decimals: 0,
    blurb: "Total value of goods and services produced in a year.",
    values: {
      2015: 860854232686, 2016: 931877364038, 2017: 1015618744160, 2018: 1042271532989,
      2019: 1119099871350, 2020: 1059054842698, 2021: 1186509691087, 2022: 1319101183380,
      2023: 1371166925750, 2024: 1396301788462
    }
  },
  {
    id: "gdpPerCapita",
    name: "GDP per capita, current US$",
    section: "economy",
    unit: "current US$",
    decimals: 2,
    blurb: "GDP divided by total population.",
    values: { 2019: 4106.95, 2020: 3853.70, 2021: 4287.17, 2022: 4730.83, 2023: 4876.30, 2024: 4925.44 }
  },
  {
    id: "lifeExpectancy",
    name: "Life expectancy at birth",
    section: "health",
    unit: "years",
    decimals: 2,
    blurb: "Average number of years a newborn is expected to live.",
    values: { 2019: 70.35, 2020: 68.82, 2021: 67.45, 2022: 70.93, 2023: 71.15, 2024: 71.29 }
  },
  {
    id: "unemployment",
    name: "Unemployment, total",
    section: "work",
    unit: "% of labour force",
    decimals: 2,
    blurb: "Share of the labour force without work but available and seeking work.",
    values: { 2019: 3.59, 2020: 4.26, 2021: 3.83, 2022: 3.46, 2023: 3.31, 2024: 3.30 }
  },
  {
    id: "inflation",
    name: "Inflation, consumer prices",
    section: "economy",
    unit: "annual %",
    decimals: 2,
    blurb: "Year-on-year change in the consumer price index.",
    values: { 2019: 3.03, 2020: 1.92, 2021: 1.56, 2022: 4.21, 2023: 3.67, 2024: 2.18 }
  },
  {
    id: "literacy",
    name: "Adult literacy rate",
    section: "education",
    unit: "% of people ages 15 and above",
    decimals: 0,
    blurb: "Share of adults who can read and write a short, simple statement.",
    note: "Latest available value: 2020.",
    values: { 2020: 96 }
  },
  {
    id: "infantMortality",
    name: "Infant mortality rate",
    section: "health",
    unit: "per 1,000 live births",
    decimals: 1,
    blurb: "Infants dying before age one, per 1,000 live births.",
    values: { 2019: 18.5, 2020: 17.7, 2021: 17.0, 2022: 16.3, 2023: 15.7, 2024: 15.2 }
  },
  {
    id: "popDensity",
    name: "Population density",
    section: "population",
    unit: "people per sq. km",
    decimals: 2,
    blurb: "People per square kilometre of land area.",
    values: { 2019: 145.13, 2020: 146.37, 2021: 146.24, 2022: 147.33, 2023: 148.59, 2024: 149.80 }
  }
];
