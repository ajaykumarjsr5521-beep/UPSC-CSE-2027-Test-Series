"""GS Paper I, Mock 1, batch 3: current affairs (June 2025 – November 2026), each linked to static concepts.
Every fact was checked against official or major news sources on 2026-12-04. Facts that can change carry an 'as of' date."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m01-b03")

# ── Economy ──
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the Goods and Services Tax (GST):",
   ["From 22 September 2025, most goods and services were moved to two main rates of 5% and 18%, replacing the 12% and 28% slabs.",
    "A special rate of 40% applies to a small set of sin and luxury goods.",
    "In the GST Council, the Union Government's vote carries a weight of two-thirds of the total votes cast."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The 56th GST Council meeting (September 2025) approved the 'next-generation GST' reform: a two-rate structure of 5% (merit) and 18% (standard), with 40% for items such as tobacco products, pan masala, aerated drinks and luxury cars. It took effect on 22 September 2025, and some essentials stayed at nil. Statement 3 is incorrect: under Article 279A(9), decisions need a three-fourths majority of weighted votes; the Centre's vote carries one-third and the States' votes together two-thirds.\nSource: PIB, Ministry of Finance, GST Council decisions (September 2025); Constitution of India, Article 279A.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Sixteenth Finance Commission (award period 2026–27 to 2030–31):",
   ["It was chaired by Arvind Panagariya.",
    "It recommended raising the States' share of the divisible pool of central taxes to 50%.",
    "The divisible pool on which the States' share is calculated includes cesses and surcharges levied by the Union."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: the Commission kept the States' share at 41% of the divisible pool, the same as the Fifteenth Finance Commission, declining demands from several States to raise it to 50%. Statement 3 is incorrect: cesses and surcharges are outside the divisible pool under Article 270, which is why States have objected to the Union's growing reliance on them. The report covers 2026–31 and was tabled in Parliament with the Union Budget on 1 February 2026.\nSource: Report of the Sixteenth Finance Commission (2026); Constitution of India, Articles 270 and 280.")
b.add("economy", "fiscal-policy-budget", "EASY",
  si("The Income-tax Act, 2025 replaces the separate concepts of 'previous year' and 'assessment year' with a single 'tax year'.",
     "The Income-tax Act, 2025 came into force on 1 April 2026, replacing the Income-tax Act, 1961."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The new Act came into force on 1 April 2026, together with the Income-tax Rules, 2026. Its simplifications include the single 'tax year' (the twelve months from 1 April) and plainer language and structure; reports note it did not change tax rates. The date the Act took effect does not explain why the concepts were merged; that was done to simplify the law.\nSource: CBDT press release, 'Income-tax Act, 2025 comes into force from 1 April 2026' (incometaxindia.gov.in).")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  code2("Consider the following statements:",
   ["The digital rupee (e₹) is a central bank digital currency issued by the Reserve Bank of India.",
    "The National Payments Corporation of India, which operates UPI, is a statutory body created by an Act of Parliament."]),
  CODE2, "A",
  "Only statement 1 is correct. The RBI issues the e₹ in retail and wholesale forms as a digital form of its currency; legal backing came from amendments to the RBI Act, 1934 in 2022. Statement 2 is incorrect: NPCI is a not-for-profit company (under section 8 of the Companies Act, 2013) promoted by the RBI and the Indian Banks' Association. It is authorised under the Payment and Settlement Systems Act, 2007, but was not created by an Act.\nSource: Reserve Bank of India (rbi.org.in), CBDC Concept Note; NPCI (npci.org.in).")

# ── Governance and polity ──
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about labour law reform:",
   ["The four Labour Codes were brought into force on 21 November 2025.",
    "The four Codes consolidate 29 central labour laws.",
    "'Labour' falls entirely within the Union List of the Seventh Schedule."]),
  HOW3, "B",
  "Statements 1 and 2 are correct: the Code on Wages, 2019, the Industrial Relations Code, 2020, the Code on Social Security, 2020 and the Occupational Safety, Health and Working Conditions Code, 2020 took effect on 21 November 2025, replacing 29 central laws. Statement 3 is incorrect: trade unions and industrial disputes, social security and the welfare of labour are in the Concurrent List (entries 22, 23 and 24). Both the Centre and the States therefore frame rules under the Codes.\nSource: PIB, Ministry of Labour and Employment, 21 November 2025; Constitution of India, Seventh Schedule, List III.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  code2("Consider the following statements about the Viksit Bharat–Guarantee for Rozgar and Ajeevika Mission (Gramin) Act, 2025 (VB-G RAM G):",
   ["It repeals and replaces the Mahatma Gandhi National Rural Employment Guarantee Act, 2005.",
    "It guarantees not less than 125 days of wage employment in a financial year to every rural household whose adult members volunteer to do unskilled manual work."]),
  CODE2, "C",
  "Both statements are correct. Parliament passed the Act in December 2025 and it received assent the same month. It raises the guarantee from MGNREGA's 100 days to 125 days and repeals the 2005 Act (section 37). Reports say it commenced on 1 July 2026. Its funding follows a normative allocation model rather than MGNREGA's purely demand-driven design, a change critics have questioned.\nSource: PIB, Ministry of Rural Development (December 2025); VB-G RAM G Act, 2025, sections 5 and 37.")
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about Census 2027:",
   ["For most of the country its reference date is 00:00 hours on 1 March 2027.",
    "For the snow-bound areas of Ladakh, Jammu and Kashmir, Himachal Pradesh and Uttarakhand, the reference date is 1 October 2026.",
    "It includes enumeration of castes, for the first time in a census since 1931.",
    "It is conducted under the Census Act, 1948."]),
  HOW4, "D",
  "All four statements are correct. The Ministry of Home Affairs notified the census on 16 June 2025. It is being conducted in two phases: houselisting between April and September 2026, then population enumeration, which includes the caste count. Censuses since 1951 have counted only Scheduled Castes and Scheduled Tribes; the last full caste enumeration was in 1931. Census 2027 is also the first to be conducted digitally.\nSource: PIB, Ministry of Home Affairs, 4 and 16 June 2025; Office of the Registrar General and Census Commissioner, India.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("India elected a new Vice-President in September 2025. Consider the following statements about the office:",
   ["The Vice-President is elected by an electoral college of the members of both Houses of Parliament, including nominated members.",
    "Members of the State Legislative Assemblies also vote in the election.",
    "Disputes about the election of a Vice-President are decided by the Supreme Court."]),
  HOW3, "B",
  "Statements 1 and 3 are correct (Articles 66(1) and 71(1)). C.P. Radhakrishnan was elected on 9 September 2025, after Jagdeep Dhankhar resigned in July 2025. Statement 2 is incorrect: unlike the presidential election, which includes elected MLAs (Article 54), the Vice-Presidential electoral college has only members of Parliament, elected and nominated.\nSource: Constitution of India, Articles 54, 66 and 71; Election Commission of India (September 2025).")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the Promotion and Regulation of Online Gaming Act, 2025:",
   ["It prohibits offering, operating and advertising online money games.",
    "It provides for the recognition and promotion of e-sports and online social games.",
    "It applies only to gaming services run by companies incorporated in India."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Act (No. 32 of 2025, assented on 22 August 2025) sorts online games into e-sports, online social games and online money games. It bans money games, including their advertisement and related payment transactions, while promoting the other two categories, with an authority to classify games. Statement 3 is incorrect: the ban covers online money gaming services offered in India, including those run from outside India.\nSource: The Promotion and Regulation of Online Gaming Act, 2025 (indiacode.nic.in); PIB, MeitY (August 2025).")

# ── International relations ──
b.add("current-affairs", "international-relations", "EASY",
  pairs("Consider the following pairs:", "Global AI summit — Host",
   [("AI Safety Summit, 2023", "Bletchley Park, United Kingdom"), ("AI Seoul Summit, 2024", "Seoul, Republic of Korea"),
    ("AI Action Summit, 2025", "Geneva, Switzerland"), ("AI Impact Summit, 2026", "New Delhi, India")]),
  HOW4, "C",
  "Pairs 1, 2 and 4 are correct. Pair 3 is incorrect: the AI Action Summit (February 2025) was held in Paris, co-chaired by France and India. India hosted the AI Impact Summit at Bharat Mandapam, New Delhi, in February 2026. It was the first summit in the series held in the Global South, and it ended with the non-binding New Delhi Declaration on AI Impact.\nSource: PIB, Ministry of Electronics and IT (February 2026); Élysée (February 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about BRICS:",
   ["India hosted the 18th BRICS Summit in New Delhi in September 2026.",
    "India's chairship in 2026 was its first since the grouping was formed.",
    "Indonesia became a full member of BRICS in 2025."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The New Delhi summit (12–13 September 2026) adopted the 'BRICS New Delhi Declaration: Building for Resilience, Innovation, Cooperation and Sustainability'. Indonesia joined as a full member in January 2025, after the 2024 expansion that brought in Egypt, Ethiopia, Iran and the UAE. Statement 2 is incorrect: India, a founding member, held its fourth chairship in 2026, after 2012, 2016 and 2021.\nSource: Prime Minister's Office (pmindia.gov.in), 12 September 2026; Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "EASY",
  si("The New Development Bank is headquartered in New Delhi.",
     "The New Development Bank was set up by the BRICS countries to finance infrastructure and sustainable development."),
  SI, "D",
  "Statement-I is incorrect: the New Development Bank is headquartered in Shanghai, China; its first regional office was opened in Johannesburg. Statement-II is correct: the BRICS countries agreed to set up the NDB at the Fortaleza summit (2014), and it began operations in 2015. India was a founding member, and its first President was the Indian banker K.V. Kamath.\nSource: New Development Bank (ndb.int); Ministry of Finance.")
b.add("current-affairs", "international-relations", "MEDIUM",
  si("The India–EFTA Trade and Economic Partnership Agreement (TEPA) is a trade agreement between India and members of the European Union.",
     "The European Free Trade Association comprises Iceland, Liechtenstein, Norway and Switzerland, none of which is a member of the European Union."),
  SI, "D",
  "Statement-I is incorrect and Statement-II is correct. EFTA's four members are outside the EU, so TEPA, which entered into force on 1 October 2025, is separate from the India–EU free trade agreement, whose negotiations concluded in January 2026. TEPA is notable for its investment objective: EFTA States aim to raise FDI into India by USD 100 billion over 15 years, along with one million direct jobs.\nSource: EFTA–India joint communiqué, 1 October 2025 (efta.int); PIB, Ministry of Commerce and Industry.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Shanghai Cooperation Organisation (SCO):",
   ["Its 2025 summit was held in Tianjin, China.",
    "Belarus became its tenth member state in 2024.",
    "India has been a full member since 2017.",
    "Its Secretariat is located in Beijing."]),
  HOW4, "D",
  "All four statements are correct. The SCO Council of Heads of State met at Tianjin on 31 August – 1 September 2025. Belarus was admitted at the Astana summit in July 2024, after Iran joined in 2023. India and Pakistan became full members at the Astana summit of 2017. The SCO has two permanent bodies: the Secretariat in Beijing and the Regional Anti-Terrorist Structure (RATS) in Tashkent.\nSource: SCO Secretariat (eng.sectsco.org); Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about the G20:",
   ["The Johannesburg summit of November 2025 was the first G20 leaders' summit held in Africa.",
    "The African Union became a permanent member of the G20 at the New Delhi summit in 2023.",
    "The United States holds the G20 presidency in 2026.",
    "The G20 does not have a permanent secretariat."]),
  HOW4, "D",
  "All four statements are correct. South Africa's presidency ended with the Johannesburg summit (22–23 November 2025), the first on African soil. The African Union was admitted as a permanent member under India's presidency in September 2023. The presidency rotates annually and passed to the United States for 2026. The G20 has no permanent secretariat; the presidency runs it with a 'troika' of past, present and next presidencies.\nSource: G20 South Africa 2025 (g20.org); Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about BIMSTEC:",
   ["It has seven member states.",
    "Its permanent secretariat is in Dhaka.",
    "Its sixth summit, held in Bangkok in April 2025, adopted the Bangkok Vision 2030.",
    "Pakistan is a member."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. BIMSTEC's members are Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka and Thailand, all of which border the Bay of Bengal or depend on it. The secretariat opened in Dhaka in 2014; the BIMSTEC Charter entered into force in May 2024. The Bangkok summit adopted the Bangkok Vision 2030 and signed an agreement on maritime transport cooperation. Statement 4 is incorrect: Pakistan is not a member.\nSource: BIMSTEC Secretariat (bimstec.org); Ministry of External Affairs, April 2025.")
b.add("geography", "world-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Port — Country",
   [("Chabahar", "Iran"), ("Sittwe", "Myanmar"), ("Hambantota", "Sri Lanka"), ("Duqm", "Bangladesh")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. India operates the Shahid Beheshti terminal at Chabahar, on Iran's Gulf of Oman coast, through India Ports Global Limited, and Sittwe in Myanmar is part of the Kaladan Multi-modal Transit Transport Project. Hambantota is in southern Sri Lanka. Pair 4 is incorrect: Duqm is a port on the Arabian Sea coast of Oman, where India has access arrangements for its navy.\nSource: Ministry of External Affairs; Ministry of Ports, Shipping and Waterways; standard atlas.")

# ── Science and technology ──
b.add("science-tech", "space-defence", "MEDIUM",
  si("The NASA–ISRO Synthetic Aperture Radar (NISAR) satellite can image the Earth's surface through clouds and at night.",
     "NISAR carries synthetic aperture radars, which are active sensors that send out microwave pulses and record their echoes."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Optical satellites need sunlight and clear skies, but a radar supplies its own microwave illumination, which passes through clouds. NISAR carries NASA's L-band and ISRO's S-band radars, the first dual-frequency SAR in orbit. GSLV-F16 launched it from Sriharikota on 30 July 2025 into a sun-synchronous orbit, the first time a GSLV reached such an orbit. It will track ice sheets, earthquakes, crops and wetlands.\nSource: ISRO, NISAR mission page (isro.gov.in); PIB, Department of Space, 30 July 2025.")
b.add("science-tech", "space-defence", "EASY",
  stmts("Consider the following statements about the Axiom-4 mission (2025):",
   ["Group Captain Shubhanshu Shukla became the first Indian to visit the International Space Station.",
    "The mission was launched from the Satish Dhawan Space Centre, Sriharikota.",
    "Rakesh Sharma, the first Indian in space (1984), had travelled to the Mir space station."]),
  HOW3, "A",
  "Only statement 1 is correct: Shukla reached the ISS on 26 June 2025 and returned on 15 July 2025 after an 18-day stay, conducting experiments developed by Indian institutions. Statement 2 is incorrect: Axiom-4 was launched on a SpaceX Falcon 9 and Dragon from NASA's Kennedy Space Center, Florida, on 25 June 2025. Statement 3 is incorrect: Rakesh Sharma flew on Soyuz T-11 in April 1984 to the Soviet Salyut 7 station; Mir was launched only in 1986.\nSource: ISRO, Axiom-4 mission summary (isro.gov.in); NASA, July 2025.")
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about ISRO's Space Docking Experiment (SpaDeX):",
   ["Its two satellites were launched on PSLV-C60 in December 2024.",
    "With the docking in January 2025, India became the third country to dock two spacecraft in orbit.",
    "In SpaDeX, an ISRO satellite docked with the International Space Station."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: when the SDX01 'Chaser' and SDX02 'Target' docked on 16 January 2025, India became the fourth country to achieve space docking, after the United States, Russia and China. Statement 3 is incorrect: the two SpaDeX satellites docked with each other. Docking is a key technology for the planned Bharatiya Antariksh Station and for Chandrayaan-4.\nSource: ISRO, SpaDeX mission page (isro.gov.in); PIB, Department of Space, 16 January 2025.")

# ── Environment ──
b.add("environment", "climate-change", "MEDIUM",
  stmts("Consider the following statements about UN climate conferences:",
   ["COP30 (2025) was held at Belém, Brazil.",
    "COP31 (2026) was hosted by Türkiye at Antalya, with Australia presiding over the negotiations.",
    "COP31 ended without an overarching cover decision."]),
  HOW3, "C",
  "All three statements are correct. COP30 met in Belém, on the edge of the Amazon, in November 2025. Under an unusual arrangement, Türkiye hosted COP31 at Antalya and led the Action Agenda, while Australia chaired the formal negotiations. COP31 closed on 22 November 2026 without agreeing an overarching cover document, the first COP since 2009 to end that way, with fossil-fuel transition language the main sticking point.\nSource: UNFCCC (unfccc.int); Earth Negotiations Bulletin (IISD), November 2026.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about Ramsar sites in India (as of October 2026):",
   ["India has more than 100 Ramsar sites.",
    "Tamil Nadu has the largest number of Ramsar sites among the States.",
    "Sukhna Lake in Chandigarh has been designated a Ramsar site."]),
  HOW3, "C",
  "All three statements are correct. India's network expanded quickly in 2025 and 2026, from 85 sites in 2024 to 103 by October 2026, when Sukhna Wetland (Chandigarh) and Sauj Jheel (Uttar Pradesh) were added. Tamil Nadu has the most sites (about 20), followed by Uttar Pradesh. India has the most Ramsar sites in Asia.\nSource: Ministry of Environment, Forest and Climate Change / PIB; Ramsar Sites Information Service (rsis.ramsar.org).")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about India's cheetah reintroduction project:",
   ["Kuno National Park was the first site where cheetahs were released.",
    "Gandhi Sagar Wildlife Sanctuary, the second cheetah site, is in Rajasthan.",
    "The first batch of cheetahs was brought from South Africa.",
    "The cheetah is listed as Endangered on the IUCN Red List."]),
  HOW4, "A",
  "Only statement 1 is correct: the first cheetahs were released in Kuno National Park (Madhya Pradesh) in September 2022. Statement 2 is incorrect: Gandhi Sagar Wildlife Sanctuary, which received cheetahs in April 2025, is also in Madhya Pradesh, on the Chambal near the Rajasthan border. Statement 3 is incorrect: the first eight came from Namibia (2022), and a second batch of twelve from South Africa (2023). Statement 4 is incorrect: the cheetah (Acinonyx jubatus) is listed as Vulnerable; the Asiatic subspecies is Critically Endangered.\nSource: National Tiger Conservation Authority, Project Cheetah; IUCN Red List.")
b.add("environment", "conservation-laws", "EASY",
  stmts("Consider the following statements about the International Big Cat Alliance (IBCA):",
   ["It was launched by India in April 2023, marking 50 years of Project Tiger.",
    "It covers five species of big cats.",
    "It is headquartered in Nairobi."]),
  HOW3, "A",
  "Only statement 1 is correct: the Prime Minister announced the alliance at Mysuru on 9 April 2023, during the commemoration of 50 years of Project Tiger. Statement 2 is incorrect: it covers seven big cats, namely the tiger, lion, leopard, snow leopard, cheetah, jaguar and puma. Statement 3 is incorrect: its headquarters is in India.\nSource: PIB, MoEFCC (April 2023, March 2024); National Tiger Conservation Authority.")

# ── Geography / infrastructure ──
b.add("geography", "indian-geography", "EASY",
  pairs("Consider the following pairs:", "Bridge — Distinction",
   [("Chenab bridge", "World's highest railway arch bridge"), ("Anji Khad bridge", "India's first cable-stayed railway bridge"),
    ("New Pamban bridge", "India's first vertical-lift railway sea bridge"), ("Bogibeel bridge", "India's longest rail-cum-road bridge")]),
  HOW4, "D",
  "All four pairs are correct. The Chenab bridge (359 m above the river) and the Anji Khad bridge are on the Udhampur–Srinagar–Baramulla Rail Link, inaugurated in June 2025. The new Pamban bridge, which links Rameswaram (Pamban island) with the mainland across the Palk Bay, was inaugurated in April 2025; its central span lifts vertically for ships. Bogibeel (about 4.9 km) crosses the Brahmaputra near Dibrugarh, Assam.\nSource: PIB, Ministry of Railways (April and June 2025).")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock01_batch03.csv")
