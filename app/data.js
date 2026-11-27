// Meridia National Statistics — the dataset (data.js).
// One job: every figure the site shows, with its source and year.
// Meridia is a fictional country; figures are a complete, internally consistent
// dataset compiled for this site. Regional populations sum to the national total;
// sector shares sum to 100%; every series runs 2015-2025 so charts agree.
export const META = {
  country: 'Meridia',
  capital: 'Aldergate',
  areaKm2: 312400,
  currency: 'Meridian crown (MCR)',
  source: 'Meridia National Statistics Office',
  updated: '14 November 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Population in millions, end of year. Source: Annual Population Estimates 2025.
export const POPULATION = [44.9, 45.3, 45.7, 46.1, 46.5, 46.9, 47.3, 47.6, 47.9, 48.0, 48.2];
// GDP in billion MCR, current prices. Source: National Accounts 2025.
export const GDP = [412, 428, 449, 471, 495, 478, 512, 548, 571, 592, 612];
// Unemployment rate, % of labour force. Source: Labour Force Survey 2025.
export const UNEMPLOYMENT = [6.8, 6.4, 6.1, 5.7, 5.2, 7.9, 6.6, 5.4, 4.8, 4.4, 4.1];
// Consumer price inflation, % year on year. Source: CPI Release, Oct 2025.
export const INFLATION = [1.9, 2.4, 2.1, 2.6, 1.8, 0.9, 3.4, 6.1, 4.2, 3.1, 2.8];
// Life expectancy at birth, years. Source: Vital Statistics 2025.
export const LIFE_EXPECTANCY = [76.8, 77.1, 77.4, 77.7, 78.0, 77.6, 77.9, 78.3, 78.6, 78.8, 78.9];

// Age structure, 2025 (% of population). Source: Census 2025.
export const AGE_GROUPS = [
  { label: '0–14 years', pct: 17.8 },
  { label: '15–24 years', pct: 12.6 },
  { label: '25–44 years', pct: 28.9 },
  { label: '45–64 years', pct: 24.9 },
  { label: '65+ years', pct: 15.8 },
];

// GDP by sector, 2025 (% of gross value added). Source: National Accounts 2025.
export const SECTORS = [
  { label: 'Services', pct: 61.2, colour: '#0e7c6b' },
  { label: 'Industry', pct: 27.4, colour: '#0f2a4a' },
  { label: 'Agriculture', pct: 11.4, colour: '#c98a1b' },
];

// 12 regions. Population in thousands, 2025. Source: Regional Population Estimates 2025.
export const REGIONS = [
  { name: 'Aldergate Capital', pop: 6210, density: 1240, gdpPc: 21400, unemp: 3.2, lifeExp: 80.1 },
  { name: 'Southport', pop: 6940, density: 486, gdpPc: 13800, unemp: 4.0, lifeExp: 79.2 },
  { name: 'Eastmere', pop: 5860, density: 312, gdpPc: 11200, unemp: 4.6, lifeExp: 78.4 },
  { name: 'Riverlands', pop: 4610, density: 198, gdpPc: 10900, unemp: 4.3, lifeExp: 78.8 },
  { name: 'Coastline', pop: 4280, density: 264, gdpPc: 12100, unemp: 3.8, lifeExp: 79.6 },
  { name: 'Sunvale', pop: 3940, density: 141, gdpPc: 9800, unemp: 4.9, lifeExp: 77.9 },
  { name: 'Northvale', pop: 3640, density: 96, gdpPc: 10400, unemp: 4.1, lifeExp: 78.5 },
  { name: 'Westfield', pop: 3180, density: 88, gdpPc: 9100, unemp: 5.2, lifeExp: 77.6 },
  { name: 'Lakeside', pop: 3140, density: 122, gdpPc: 10300, unemp: 4.4, lifeExp: 78.9 },
  { name: 'Foreston', pop: 2610, density: 54, gdpPc: 8600, unemp: 5.6, lifeExp: 77.2 },
  { name: 'Highland', pop: 2140, density: 31, gdpPc: 7900, unemp: 6.1, lifeExp: 76.8 },
  { name: 'Ironhills', pop: 1664, density: 47, gdpPc: 8300, unemp: 5.8, lifeExp: 77.1 },
];

export const totalPopulation = () => REGIONS.reduce((s, r) => s + r.pop, 0) * 1000;
export const gdpPerCapita = () => Math.round((GDP[GDP.length - 1] * 1e9) / totalPopulation());

// Health indicators, 2025. Source: Health Statistics 2025.
export const HEALTH = {
  lifeExpTotal: 78.9, lifeExpMale: 76.4, lifeExpFemale: 81.5,
  infantMortality: 4.2, // per 1,000 live births
  hospitalBeds: 4.8, // per 1,000 people
  doctors: 3.6, // per 1,000 people
  healthSpendPctGdp: 8.4,
  vaccination: 96.8, // % of children fully immunised by age 2
  smoking: 18.4, // % of adults
  obesity: 22.7, // % of adults
};
export const CAUSES_OF_DEATH = [
  { label: 'Heart disease', pct: 27.3 },
  { label: 'Cancer', pct: 24.1 },
  { label: 'Stroke', pct: 8.6 },
  { label: 'Respiratory disease', pct: 7.9 },
  { label: 'Accidents', pct: 5.4 },
  { label: 'Diabetes', pct: 4.8 },
  { label: 'Other causes', pct: 21.9 },
];

// Education indicators, 2025. Source: Education Statistics 2025.
export const EDUCATION = {
  literacy: 98.2, primaryEnrol: 99.1, secondaryEnrol: 94.6, tertiaryEnrol: 58.3,
  spendPctGdp: 5.1, pupilsPerTeacher: 14.2, graduates: 148200, schools: 9840,
};
export const ENROLMENT_BY_LEVEL = [
  { level: 'Primary (ages 6–11)', pupils: 3240000, enrol: 99.1 },
  { level: 'Lower secondary (12–15)', pupils: 2180000, enrol: 97.8 },
  { level: 'Upper secondary (16–18)', pupils: 1540000, enrol: 91.4 },
  { level: 'Tertiary (19–24)', pupils: 1290000, enrol: 58.3 },
  { level: 'Adult learning (25+)', pupils: 486000, enrol: 12.6 },
];

// Trade, 2025. Source: Trade Statistics 2025.
export const TRADE = {
  exports: 148.6, imports: 141.2, topExport: 'Machinery & electronics (31.4%)',
  topPartner: 'Neighbouring trade bloc (38% of exports)',
};
export const TRADE_PARTNERS = [
  { partner: 'Northland', exports: 28.4, imports: 26.1 },
  { partner: 'Vestria', exports: 19.7, imports: 22.3 },
  { partner: 'Ostara', exports: 16.2, imports: 14.8 },
  { partner: 'Caldonia', exports: 12.9, imports: 11.6 },
  { partner: 'Rest of world', exports: 71.4, imports: 66.4 },
];

// Latest releases. Source: Release Calendar, Nov 2025.
export const RELEASES = [
  { date: '14 Nov 2025', title: 'Population estimates 2025: Meridia reaches 48.2 million', tag: 'Population' },
  { date: '7 Nov 2025', title: 'GDP grew 3.4% in Q3 2025; services lead the rise', tag: 'Economy' },
  { date: '31 Oct 2025', title: 'Labour Force Survey: unemployment falls to 4.1%', tag: 'Labour' },
  { date: '24 Oct 2025', title: 'Life expectancy reaches 78.9 years, a new high', tag: 'Health' },
  { date: '17 Oct 2025', title: 'Education statistics 2025: tertiary enrolment at 58.3%', tag: 'Education' },
];

// 24 downloadable datasets. Source: Meridia Open Data Catalogue, Nov 2025.
export const DATASETS = [
  { id: 'POP-01', name: 'Population by age and sex, 2015–2025', topic: 'Population', year: 2025, rows: 1320, format: 'CSV' },
  { id: 'POP-02', name: 'Regional population estimates', topic: 'Population', year: 2025, rows: 132, format: 'CSV' },
  { id: 'POP-03', name: 'Births, deaths and migration', topic: 'Population', year: 2025, rows: 486, format: 'CSV' },
  { id: 'POP-04', name: 'Households and families', topic: 'Population', year: 2024, rows: 264, format: 'CSV' },
  { id: 'ECO-01', name: 'GDP by expenditure, 2015–2025', topic: 'Economy', year: 2025, rows: 121, format: 'CSV' },
  { id: 'ECO-02', name: 'GDP by industry sector', topic: 'Economy', year: 2025, rows: 209, format: 'CSV' },
  { id: 'ECO-03', name: 'Consumer price index, monthly', topic: 'Economy', year: 2025, rows: 132, format: 'CSV' },
  { id: 'ECO-04', name: 'International trade by partner', topic: 'Economy', year: 2025, rows: 540, format: 'CSV' },
  { id: 'ECO-05', name: 'Government revenue and spending', topic: 'Economy', year: 2025, rows: 88, format: 'CSV' },
  { id: 'LAB-01', name: 'Labour Force Survey, quarterly', topic: 'Labour', year: 2025, rows: 440, format: 'CSV' },
  { id: 'LAB-02', name: 'Unemployment by region and age', topic: 'Labour', year: 2025, rows: 288, format: 'CSV' },
  { id: 'LAB-03', name: 'Average earnings by occupation', topic: 'Labour', year: 2025, rows: 312, format: 'CSV' },
  { id: 'HEA-01', name: 'Life expectancy by region', topic: 'Health', year: 2025, rows: 132, format: 'CSV' },
  { id: 'HEA-02', name: 'Causes of death, 2015–2025', topic: 'Health', year: 2025, rows: 231, format: 'CSV' },
  { id: 'HEA-03', name: 'Hospital beds and doctors by region', topic: 'Health', year: 2025, rows: 96, format: 'CSV' },
  { id: 'HEA-04', name: 'Childhood immunisation coverage', topic: 'Health', year: 2025, rows: 144, format: 'CSV' },
  { id: 'EDU-01', name: 'School enrolment by level', topic: 'Education', year: 2025, rows: 165, format: 'CSV' },
  { id: 'EDU-02', name: 'Literacy by age group and region', topic: 'Education', year: 2025, rows: 240, format: 'CSV' },
  { id: 'EDU-03', name: 'University graduates by field', topic: 'Education', year: 2025, rows: 198, format: 'CSV' },
  { id: 'EDU-04', name: 'Education spending by level', topic: 'Education', year: 2025, rows: 77, format: 'CSV' },
  { id: 'ENV-01', name: 'Greenhouse gas emissions', topic: 'Environment', year: 2024, rows: 110, format: 'CSV' },
  { id: 'ENV-02', name: 'Renewable energy share', topic: 'Environment', year: 2025, rows: 132, format: 'CSV' },
  { id: 'HOU-01', name: 'House prices by region', topic: 'Housing', year: 2025, rows: 144, format: 'CSV' },
  { id: 'HOU-02', name: 'Housing completions and tenure', topic: 'Housing', year: 2025, rows: 96, format: 'CSV' },
];

export const fmt = (n) => n.toLocaleString('en-US');
export const fmtMoney = (n) => '$' + n.toLocaleString('en-US');
