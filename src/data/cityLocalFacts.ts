/**
 * Verified local facts for indexable city pages. Every entry must come from an official or
 * authoritative source and carry its URL and year. Do not add anything that cannot be sourced.
 * Cities without an entry here simply show no "local facts" section.
 */
export interface CityLocalFact {
  text: string;
  source: string;
  url: string;
  year: string;
}

export const CITY_LOCAL_FACTS: Record<string, CityLocalFact[]> = {
  dublin: [
    { text: "In Census 2022, 37,458 people in County Dublin stated their religion as Islam, and the State total was 81,930.", source: "Central Statistics Office (Ireland)", url: "https://www.cso.ie/en/releasesandpublications/ep/p-cpsr/censusofpopulation2022-summaryresults/migrationanddiversity/", year: "2022" },
    { text: "Dublin uses GMT in winter and Irish Summer Time (UTC+1) in summer; in 2026 the clocks go forward on 29 March and back on 25 October.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/ireland/dublin", year: "2026" },
    { text: "Sunset in Dublin ranges from about 16:06 in mid-December to about 21:57 in late June, so evening lesson times shift by almost six hours over the year.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/ireland/dublin", year: "2026" },
  ],
  riyadh: [
    { text: "Riyadh uses Arabia Standard Time (UTC+3) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/saudi-arabia/riyadh", year: "2026" },
    { text: "Sunset in Riyadh ranges from about 17:03 in late November to about 18:46 in late June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/saudi-arabia/riyadh?month=6&year=2026", year: "2026" },
    { text: "Saudi Arabia's weekend has been Friday and Saturday since 2013, so Sunday to Thursday is the school and work week.", source: "Crowell & Moring client alert", url: "https://www.crowell.com/en/insights/client-alerts/saudi-arabia-changes-weekend-to-friday-saturday-from-29-june-2013", year: "2013" },
  ],
  karachi: [
    { text: "Karachi uses Pakistan Standard Time (UTC+5) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/pakistan/karachi", year: "2026" },
    { text: "Sunset in Karachi ranges from about 17:42 in late November to about 19:25 in late June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/pakistan/karachi?month=6&year=2026", year: "2026" },
  ],
  lahore: [
    { text: "Lahore uses Pakistan Standard Time (UTC+5) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/pakistan/lahore", year: "2026" },
    { text: "Sunset in Lahore ranges from about 16:59 in late November to about 19:11 in late June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/pakistan/lahore?month=6&year=2026", year: "2026" },
  ],
  manchester: [
    { text: "22.3% of Manchester's usual residents described themselves as Muslim in the 2021 Census, up from 15.8% in 2011 (local authority area).", source: "Office for National Statistics", url: "https://www.ons.gov.uk/visualisations/censusareachanges/E08000003/", year: "2021" },
    { text: "Manchester uses GMT in winter and BST in summer. In 2027 the clocks go forward on 28 March and back on 31 October.", source: "GOV.UK", url: "https://www.gov.uk/when-do-the-clocks-change", year: "2027" },
    { text: "Sunset in Manchester is about 15:51 on 21 December and about 21:41 on 21 June, so after-school and evening lesson windows change a lot between seasons.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/uk/manchester?month=12&year=2026", year: "2026-27" },
  ],
  "new-york": [
    { text: "The 2020 US Religion Census recorded 527,177 Muslim adherents tied to congregations across the five New York City counties (the county figures added together).", source: "US Religion Census via ARDA", url: "https://www.thearda.com/us-religion/census/congregational-membership?y=2020&t=0&c=36081", year: "2020" },
    { text: "New York uses Eastern Time, with daylight saving from 14 March to 7 November in 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/usa/new-york?year=2027", year: "2027" },
    { text: "Sunset in New York is about 16:31 on 21 December and about 20:30 on 21 June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/usa/new-york?month=12&year=2026", year: "2026-27" },
    { text: "NYC public schools start the 2026-27 year on Thursday 10 September 2026.", source: "NYC Public Schools", url: "https://www.schools.nyc.gov/calendar/2026-2027-school-year-calendar", year: "2026-27" },
  ],
  houston: [
    { text: "The 2020 US Religion Census counts 91,156 Muslim adherents in 63 congregations in Harris County (county level, not the city alone).", source: "US Religion Census via ARDA", url: "https://www.thearda.com/us-religion/census/congregational-membership?y=2020&t=0&c=48201", year: "2020" },
    { text: "Houston uses Central Time, with daylight saving from 14 March to 7 November in 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/usa/houston?year=2027", year: "2027" },
    { text: "Sunset in Houston is about 17:26 on 21 December and about 20:25 on 21 June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/usa/houston?month=12&year=2026", year: "2026-27" },
  ],
  chicago: [
    { text: "The 2020 US Religion Census counts 311,223 Muslim adherents in 68 congregations in Cook County (county level, not the city alone).", source: "US Religion Census via ARDA", url: "https://www.thearda.com/us-religion/census/congregational-membership?y=2020&t=0&c=17031", year: "2020" },
    { text: "Chicago uses Central Time, with daylight saving from 14 March to 7 November in 2027.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/change/usa/chicago?year=2027", year: "2027" },
    { text: "Sunset in Chicago is about 16:22 on 21 December and about 20:29 on 21 June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/usa/chicago?month=12&year=2026", year: "2026-27" },
    { text: "Chicago Public Schools run from 24 August 2026 to 11 June 2027 for K-12 in the 2026-27 school year.", source: "Chicago Public Schools", url: "https://www.cps.edu/press-releases/2026/february/chicago-public-schools-finalizes-academic-calendar-for-2026-27-and-2027-28-school-years/", year: "2026" },
  ],
  toronto: [
    { text: "Muslims made up 9.6% of Toronto's population in private households in the 2021 Census.", source: "Statistics Canada", url: "https://www.statcan.gc.ca/o1/en/plus/7238-ethnocultural-diversity-canadian-cities", year: "2021" },
    { text: "Toronto uses Eastern Time: EST is UTC-5 and EDT is UTC-4, with daylight saving from 8 March to 1 November in 2026.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/canada/toronto", year: "2026" },
    { text: "Sunset in Toronto is about 16:43 on 21 December and about 21:02 on 21 June, so evening lesson windows shift by more than four hours across the year.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/canada/toronto?month=6&year=2026", year: "2026" },
  ],
  dubai: [
    { text: "Dubai uses Gulf Standard Time (UTC+4) all year, with no daylight saving.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/united-arab-emirates/dubai", year: "2026" },
    { text: "UAE federal government offices work Monday to Thursday 7:30 to 15:30 and Friday 7:30 to 12:00, and the weekend is Saturday and Sunday (since 1 January 2022).", source: "u.ae", url: "https://u.ae/en/information-and-services/jobs/Sector-of-employment/working-in-uae-government-sector/working-hours-in-the-public-sector", year: "2022" },
    { text: "Sunset in Dubai is about 17:33 on 21 December and about 19:11 on 21 June.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/united-arab-emirates/dubai?month=6&year=2026", year: "2026" },
    { text: "The UAE Ministry of Education 2026-27 school year runs from 31 August 2026 to 2 July 2027, with a winter break from 14 December 2026 to 3 January 2027. Private schools on other curricula may differ.", source: "UAE Ministry of Education", url: "https://www.moe.gov.ae/En/MediaCenter/News/Pages/MOE-announces-the-academic-calendar-for-the-next-3-years.aspx", year: "2026" },
  ],
  sydney: [
    { text: "In the 2021 Census, 329,566 people in Greater Sydney (6.3%) reported Islam as their religion.", source: "Australian Bureau of Statistics", url: "https://www.abs.gov.au/census/find-census-data/quickstats/2021/1GSYD", year: "2021" },
    { text: "Sydney uses AEST (UTC+10) and AEDT (UTC+11); daylight saving ends on 5 April and starts on 4 October in 2026.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/australia/sydney", year: "2026" },
    { text: "Sunset in Sydney is about 16:53 on 21 June and about 20:05 on 21 December.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/australia/sydney?month=6&year=2026", year: "2026" },
    { text: "NSW public school terms in 2027 (Eastern Division): Term 1 3 Feb to 9 Apr, Term 2 29 Apr to 2 Jul, Term 3 20 Jul to 24 Sep, Term 4 11 Oct to 17 Dec.", source: "NSW Department of Education", url: "https://education.nsw.gov.au/schooling/calendars/2027", year: "2027" },
  ],
  melbourne: [
    { text: "In the 2021 Census, 258,250 people in Greater Melbourne (5.3%) reported Islam as their religion.", source: "Australian Bureau of Statistics", url: "https://www.abs.gov.au/census/find-census-data/quickstats/2021/2GMEL", year: "2021" },
    { text: "Melbourne uses AEST (UTC+10) and AEDT (UTC+11); daylight saving ends on 5 April and starts on 4 October in 2026.", source: "timeanddate.com", url: "https://www.timeanddate.com/time/zone/australia/melbourne", year: "2026" },
    { text: "Sunset in Melbourne is about 17:08 on 21 June and about 20:41 on 21 December.", source: "timeanddate.com", url: "https://www.timeanddate.com/sun/australia/melbourne?month=6&year=2026", year: "2026" },
    { text: "Victorian government school terms in 2027: Term 1 27 Jan to 25 Mar, Term 2 12 Apr to 25 Jun, Term 3 12 Jul to 17 Sep, Term 4 4 Oct to 17 Dec.", source: "Victorian Government", url: "https://www.vic.gov.au/school-term-dates-and-holidays-victoria", year: "2027" },
  ],
};

export function getCityLocalFacts(slug: string): CityLocalFact[] {
  return CITY_LOCAL_FACTS[slug] ?? [];
}
