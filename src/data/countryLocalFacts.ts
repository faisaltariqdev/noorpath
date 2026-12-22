/**
 * Verified country-level facts for country hub pages. Same rules as cityLocalFacts.ts:
 * official or authoritative source, URL and year on every entry, nothing unsourced.
 * Keyed by the country slug (e.g. "online-quran-classes-france").
 */
import type { CityLocalFact } from "./cityLocalFacts";

export const COUNTRY_LOCAL_FACTS: Record<string, CityLocalFact[]> = {
  "online-quran-classes-uk": [
    { text: "In the 2021 Census, 3.9 million people in England and Wales (6.5%) described themselves as Muslim.", source: "Office for National Statistics", url: "https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/bulletins/religionenglandandwales/census2021", year: "2021" },
  ],
  "online-quran-classes-usa": [
    { text: "US daylight saving time runs from the second Sunday of March to the first Sunday of November. Hawaii and most of Arizona do not observe it, so lesson times there shift against other states.", source: "National Institute of Standards and Technology", url: "https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst", year: "2026" },
  ],
  "online-quran-classes-canada": [
    { text: "In the 2021 Census, nearly 1.8 million people in Canada, about 1 in 20, reported being Muslim.", source: "Statistics Canada", url: "https://www150.statcan.gc.ca/n1/daily-quotidien/221026/dq221026b-eng.htm", year: "2021" },
  ],
  "online-quran-classes-germany": [
    { text: "An estimated 6.6 to 7.0 million Muslims with a migration background from Muslim-majority countries live in Germany, 8.0 to 8.5% of the population.", source: "Federal Office for Migration and Refugees (BAMF)", url: "https://www.deutsche-islam-konferenz.de/SharedDocs/Anlagen/DE/Publikationen/fb55-zahl-muslime-2025.html", year: "2026" },
    { text: "Summer holidays are staggered between the federal states in five groups, between 20 June and 15 September, so lesson breaks depend on where you live.", source: "Kultusministerkonferenz", url: "https://www.kmk.org/service/ferienregelung.html", year: "2026" },
    { text: "In North Rhine-Westphalia the 2027 summer holidays run from 19 July to 31 August.", source: "NRW Ministry of Education", url: "https://www.schulministerium.nrw/service/ferienordnung-nrw-bis-2029-30", year: "2027" },
  ],
  "online-quran-classes-france": [
    { text: "France's clocks go forward on 28 March 2027 and back on 31 October 2027 (mainland France).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/france/paris", year: "2027" },
  ],
  "online-quran-classes-finland": [
    { text: "Pupils can study their own religion or ethics, and teaching in a religion must be arranged when a municipality has at least three children of that religion.", source: "InfoFinland", url: "https://infofinland.fi/en/education/comprehensive-education", year: "2025" },
    { text: "Many municipalities offer morning and afternoon activities for first and second graders, with registration in spring.", source: "InfoFinland", url: "https://infofinland.fi/en/education/comprehensive-education", year: "2025" },
    { text: "Finland's clocks go forward on 28 March 2027 and back on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/finland/helsinki", year: "2027" },
    { text: "Basic education in Finland lasts nine years and starts in the year a child turns seven; school-year dates are set locally.", source: "Finnish National Agency for Education", url: "https://www.oph.fi/en/education-system/basic-education", year: "2026" },
  ],
  "online-quran-classes-denmark": [
    { text: "The Folkeskole has a pre-school class, nine years of compulsory education and an optional 10th grade.", source: "Danish Ministry of Education", url: "https://eng.uvm.dk/primary-and-lower-secondary-education/the-folkeskole/about-the-folkeskole/", year: "2026" },
    { text: "Christian Studies is compulsory in grades 1 to 9 except in the confirmation year, and parents can request an exemption.", source: "Danish Ministry of Education", url: "https://eng.uvm.dk/primary-and-lower-secondary-education/the-folkeskole/subjects-and-curriculum/", year: "2026" },
    { text: "After-school care (SFO) is for children aged about 6 to 10 and is also offered on school closing days and in holidays.", source: "Life in Denmark", url: "https://lifeindenmark.borger.dk/school-and-education/primary-and-lower-secondary-education/after-school-care-and-childcare-centres", year: "2026" },
    { text: "Denmark's clocks go forward on 28 March 2027 and back on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/denmark/copenhagen", year: "2027" },
  ],
  "online-quran-classes-china": [
    { text: "China uses one official time zone, China Standard Time (UTC+8), with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/china", year: "2026" },
    { text: "China's State Council holiday notice for 2027 sets Spring Festival on 5-13 February and National Day on 1-7 October, with some weekend days worked to make up the holidays.", source: "Xinhua (State Council notice)", url: "https://www.news.cn/politics/20261105/f90cd6ad4df94ab4833b141e52ccfc13/c.html", year: "2027" },
  ],
  "online-quran-classes-belgium": [
    { text: "Belgium's clocks go forward on 28 March 2027 and back on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/belgium/brussels", year: "2027" },
    { text: "The Flemish summer holiday in 2027 runs from 1 July to 31 August, with Christmas holidays from 21 December 2026 to 3 January 2027 (Flanders only; the French Community has a different calendar).", source: "Flemish Government", url: "https://www.vlaanderen.be/onderwijs-en-vorming/wat-mag-en-moet-op-school/schoolvakanties-vrije-dagen-en-afwezigheden/schoolvakanties", year: "2026-27" },
  ],
  "online-quran-classes-bangladesh": [
    { text: "Bangladesh uses Bangladesh Standard Time (UTC+6) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/bangladesh", year: "2026" },
  ],
  "online-quran-classes-australia": [
    { text: "3.2% of Australians identified with Islam in the 2021 Census, the fourth-largest religious affiliation.", source: "Australian Bureau of Statistics", url: "https://www.abs.gov.au/statistics/people/people-and-communities/cultural-diversity-census/2021", year: "2021" },
    { text: "Daylight saving applies in NSW, ACT, Victoria, South Australia and Tasmania but not in Western Australia, Queensland or the Northern Territory, so the time gap between states changes during the year.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/australia", year: "2026" },
    { text: "In Sydney and Melbourne daylight saving ends on 4 April 2027 and starts on 3 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/australia/sydney", year: "2027" },
  ],
  "online-quran-classes-malaysia": [
    { text: "Malaysia's 2020 census counted 20.6 million Muslims in a population of 32.4 million.", source: "Department of Statistics Malaysia", url: "https://www.dosm.gov.my/portal-main/release-content/key-findings-population-and-housing-census-of-malaysia-2020-administrative-district", year: "2020" },
    { text: "Malaysia Time is UTC+8 all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/malaysia/kuala-lumpur", year: "2026" },
  ],
  "online-quran-classes-japan": [
    { text: "Japan uses one time zone, Japan Standard Time (UTC+9), with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/japan", year: "2026" },
  ],
  "online-quran-classes-italy": [
    { text: "Italy's clocks go forward on 28 March 2027 and back on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/italy/rome", year: "2027" },
  ],
  "online-quran-classes-ireland": [
    { text: "In Census 2022, 81,930 people in Ireland stated their religion as Islam.", source: "Central Statistics Office (Ireland)", url: "https://www.cso.ie/en/releasesandpublications/ep/p-cpsr/censusofpopulation2022-summaryresults/migrationanddiversity/", year: "2022" },
    { text: "Ireland's clocks go forward on 28 March 2027 and back on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/ireland/dublin", year: "2027" },
  ],
  "online-quran-classes-indonesia": [
    { text: "About 87% of Indonesians (roughly 242 million people) are Muslim, according to Ministry of Religious Affairs data cited by Pew.", source: "Pew Research Center", url: "https://www.pewresearch.org/short-reads/2024/03/28/5-facts-about-muslims-and-christians-in-indonesia/", year: "2022" },
    { text: "Indonesia has three time zones: WIB (UTC+7, including Java and Jakarta), WITA (UTC+8, including Bali) and WIT (UTC+9, including Papua).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/indonesia", year: "2026" },
  ],
  "online-quran-classes-india": [
    { text: "India uses one time zone, India Standard Time (UTC+5:30), with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/india", year: "2026" },
  ],
  "online-quran-classes-hong-kong": [
    { text: "Hong Kong Time is UTC+8 all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zones/hkt", year: "2026" },
  ],
  "online-quran-classes-russia": [
    { text: "Russia spans 11 time zones, for example Moscow UTC+3, Yekaterinburg UTC+5, Novosibirsk UTC+7 and Vladivostok UTC+10, and has no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/russia", year: "2026" },
  ],
  "online-quran-classes-pakistan": [
    { text: "Pakistan uses Pakistan Standard Time (UTC+5) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/pakistan/karachi", year: "2026" },
  ],
  "online-quran-classes-oman": [
    { text: "Oman uses Gulf Standard Time (UTC+4) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/oman/muscat", year: "2026" },
  ],
  "online-quran-classes-norway": [
    { text: "Norway's daylight saving runs from 28 March 2027 to 31 October 2027 (UTC+2 in summer, UTC+1 in winter).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/norway/oslo", year: "2027" },
  ],
  "online-quran-classes-nigeria": [
    { text: "Nigeria uses West Africa Time (UTC+1) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/nigeria/lagos", year: "2026" },
  ],
  "online-quran-classes-netherlands": [
    { text: "The Netherlands moves to summer time (UTC+2) on 28 March 2027 and back to UTC+1 on 31 October 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/dst/2027.html", year: "2027" },
  ],
  "online-quran-classes-singapore": [
    { text: "Singapore's Census of Population 2020 counts 539,251 Muslim residents aged 15 and over (515,025 citizens and 24,226 permanent residents).", source: "Government of Singapore (data.gov.sg)", url: "https://data.gov.sg/datasets/d_bf205c3175b8835fef381d7d0f18715a/view", year: "2020" },
    { text: "Singapore Time is UTC+8 all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/singapore", year: "2026" },
  ],
  "online-quran-classes-south-africa": [
    { text: "South Africa Standard Time is UTC+2 all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/south-africa", year: "2026" },
  ],
  "online-quran-classes-spain": [
    { text: "Under Spain's 1992 agreement with the Islamic Commission, Muslim pupils in public schools have the right to Islamic religious teaching when families request it. In state-funded private schools it depends on the school's ethos.", source: "Boletín Oficial del Estado, Ley 26/1992", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-24855", year: "1992" },
    { text: "The Canary Islands are one hour behind mainland Spain.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/spain", year: "2026" },
    { text: "In Spain the clocks go forward on 28 March 2027 and back on 31 October 2027 (29 March and 25 October in 2026).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/spain/madrid", year: "2027" },
  ],
  "online-quran-classes-sweden": [
    { text: "Muslims were about 8% of Sweden's population in 2020, up about 4 percentage points from 2010.", source: "Pew Research Center", url: "https://www.pewresearch.org/religion/2025/06/09/religion-in-europe/", year: "2020" },
    { text: "In Sweden the clocks go forward on 28 March 2027 and back on 31 October 2027 (29 March and 25 October in 2026).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/sweden/stockholm", year: "2027" },
  ],
  "online-quran-classes-switzerland": [
    { text: "In Switzerland the clocks go forward on 28 March 2027 and back on 31 October 2027 (29 March and 25 October in 2026).", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/switzerland/zurich", year: "2027" },
  ],
  "online-quran-classes-turkey": [
    { text: "Turkey uses one time zone, Turkey Time (UTC+3), all year; daylight saving was abolished in 2016.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/turkey", year: "2026" },
  ],
};
export function getCountryLocalFacts(slug: string): CityLocalFact[] {
  return COUNTRY_LOCAL_FACTS[slug] ?? [];
}
