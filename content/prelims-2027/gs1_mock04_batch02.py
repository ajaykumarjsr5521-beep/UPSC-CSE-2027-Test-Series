"""GS Paper I, Mock 4, batch 2: static economy, environment and science and technology."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m04-b02")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about unemployment:",
   ["Disguised unemployment exists when more people are engaged in work than needed, so that removing some would not reduce output.",
    "Frictional unemployment is caused by the long-term decline of an industry.",
    "India's Periodic Labour Force Survey is conducted by the Reserve Bank of India."]),
  HOW3, "A",
  "Only statement 1 is correct. Disguised unemployment, where the marginal product of extra workers is close to zero, is common in Indian agriculture on small family farms. Statement 2 is incorrect: frictional unemployment is short-term, while people move between jobs or search for work. Unemployment caused by a lasting change in the economy's structure, such as an industry's decline or a mismatch of skills, is structural unemployment. Statement 3 is incorrect: the PLFS is conducted by the National Statistics Office (MoSPI), which since 2025 has also released monthly estimates.\nSource: NCERT, Indian Economic Development (Class XI), 'Employment'; MoSPI, Periodic Labour Force Survey.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  pairs("Consider the following pairs:", "Committee — Subject",
   [("M. Narasimham Committee", "Banking sector reforms"), ("Urjit Patel Committee", "Monetary policy framework"),
    ("Suresh Tendulkar Committee", "Estimation of poverty"), ("Vijay Kelkar Committee", "Tax reforms")]),
  HOW4, "D",
  "All four pairs are correct. The Narasimham Committees (1991 and 1998) recommended lower reserve requirements, prudential norms and greater autonomy for banks. The Urjit Patel Committee (2014) recommended CPI-based flexible inflation targeting and a Monetary Policy Committee, adopted in the 2016 amendment to the RBI Act. The Tendulkar method (2009) moved poverty lines away from calorie norms. Kelkar's task forces (2002) shaped direct and indirect tax reform, and a later Kelkar committee (2015) reviewed public–private partnerships.\nSource: Reserve Bank of India; Planning Commission / NITI Aayog; Ministry of Finance reports.")
b.add("economy", "external-sector", "MEDIUM",
  si("A depreciation of the rupee tends to make Indian exports more price-competitive abroad.",
     "After a depreciation, foreign buyers need less of their own currency to buy the same quantity of Indian goods."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. If the rupee falls from ₹80 to ₹90 per dollar, a ₹900 product costs an American buyer $10 instead of $11.25. Imports become costlier at the same time, which can raise inflation, especially through crude oil. Whether the trade balance improves depends on how responsive demand is. Competitiveness is better judged by the real effective exchange rate, which adjusts for relative inflation across trading partners.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Open Economy Macroeconomics'; Reserve Bank of India.")
b.add("economy", "macroeconomics-banking", "HARD",
  stmts("Consider the following statements about bank capital regulation:",
   ["The Basel standards are framed by the Basel Committee on Banking Supervision, hosted by the Bank for International Settlements.",
    "The capital to risk-weighted assets ratio (CRAR) measures a bank's capital against its assets weighted by their riskiness.",
    "The RBI requires Indian banks to maintain a minimum CRAR higher than the Basel III minimum of 8 per cent.",
    "Basel III did away with liquidity requirements for banks."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The RBI's minimum CRAR is 9 per cent, plus a capital conservation buffer of 2.5 per cent, against Basel III's 8 per cent. Risk weighting means a loan to a risky borrower needs more capital than holding government securities. Statement 4 is incorrect: Basel III, framed after the 2008 global financial crisis, introduced liquidity standards for the first time: the Liquidity Coverage Ratio (enough high-quality liquid assets for 30 days of stress) and the Net Stable Funding Ratio. It also added a leverage ratio and counter-cyclical buffers.\nSource: Reserve Bank of India, Master Circular on Basel III Capital Regulations; Bank for International Settlements (bis.org).")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about money market instruments:",
   ["Commercial paper is an unsecured short-term instrument issued by companies.",
    "Certificates of deposit can be issued only by non-banking financial companies.",
    "Call money is borrowed and lent mainly overnight between banks."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. Commercial paper, issued at a discount for between 7 days and one year, lets highly rated companies borrow directly from investors instead of from banks. The call money rate is the operating target of the RBI's monetary policy. Statement 2 is incorrect: certificates of deposit are issued by scheduled commercial banks and select all-India financial institutions as negotiable time deposits. The money market deals in funds for up to one year, and the capital market in long-term funds.\nSource: Reserve Bank of India, Master Directions on money market instruments.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements:",
   ["Core inflation excludes volatile items such as food and fuel.",
    "Disinflation means a fall in the general price level.",
    "Deflation means a sustained fall in the general price level."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. Core inflation shows underlying price pressure that monetary policy can influence, while headline CPI inflation, which the RBI targets, includes everything. Statement 2 is incorrect: disinflation means inflation is slowing, so prices are still rising, only more slowly (for example from 6 per cent to 4 per cent). Deflation can be harmful because consumers postpone spending and the real burden of debt rises.\nSource: Reserve Bank of India, Monetary Policy Report; NCERT, Introductory Macroeconomics (Class XII).")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements:",
   ["Under PM-KISAN, eligible farmer families receive ₹6,000 a year in three instalments.",
    "Under the Pradhan Mantri Fasal Bima Yojana, farmers pay a uniform premium of 5 per cent for all crops.",
    "PM-KISAN benefits are available only to tenant farmers."]),
  HOW3, "A",
  "Only statement 1 is correct; PM-KISAN (2019) transfers money directly to bank accounts through DBT. Statement 2 is incorrect: under PMFBY (2016), farmers' premiums are capped at 2 per cent for kharif crops, 1.5 per cent for rabi crops and 5 per cent for commercial and horticultural crops, and governments pay the rest. Statement 3 is incorrect: PM-KISAN is for landholding farmer families, subject to exclusions for higher-income categories, so tenant farmers and landless labourers are generally left out, a common criticism.\nSource: Ministry of Agriculture and Farmers Welfare (pmkisan.gov.in; pmfby.gov.in).")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements:",
   ["Real estate investment trusts (REITs) and infrastructure investment trusts (InvITs) are regulated by SEBI.",
    "The National Monetisation Pipeline, announced in 2021, aims to raise resources by leasing existing public infrastructure assets without selling ownership.",
    "The PM Gati Shakti National Master Plan is a digital platform for integrated planning of infrastructure across ministries."]),
  HOW3, "C",
  "All three statements are correct. REITs and InvITs pool income-generating assets, such as office buildings, roads and transmission lines, and distribute most of their cash flows to unitholders. The Pipeline estimated about ₹6 lakh crore from FY22 to FY25 through models such as operate–maintain–transfer and InvITs, with ownership remaining with the government. Gati Shakti (2021) uses GIS-based data layers to coordinate projects such as roads, railways, ports and gas pipelines.\nSource: SEBI (REIT and InvIT Regulations, 2014); NITI Aayog, National Monetisation Pipeline (2021); DPIIT, PM Gati Shakti.")
b.add("economy", "external-sector", "HARD",
  stmts("Consider the following statements about the WTO Agreement on Agriculture:",
   ["Amber box support covers trade-distorting domestic support, which is subject to limits.",
    "Green box support covers measures causing no or minimal trade distortion and is not capped.",
    "Blue box support is tied to programmes that limit production.",
    "The 'peace clause' agreed at Bali in 2013 protects developing countries' public stockholding programmes for food security from certain legal challenges."]),
  HOW4, "D",
  "All four statements are correct. Amber box support, such as input subsidies and market price support, is limited by de minimis levels (10 per cent of the value of production for developing countries). Green box examples include research, extension and decoupled income support. India's MSP procurement for public stocks has raised questions because WTO rules calculate support using an outdated 1986–88 reference price. India invoked the peace clause for rice in 2020, and has sought a permanent solution.\nSource: WTO, Agreement on Agriculture; Bali Ministerial Decision on Public Stockholding (2013) and General Council Decision (2014); Ministry of Commerce and Industry.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  si("Left to themselves, markets tend to under-provide public goods such as street lighting and national defence.",
     "Because people cannot easily be excluded from benefiting from a public good, many will benefit without paying, the 'free-rider' problem."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Public goods are non-excludable and non-rival: one person's use does not reduce another's. Because private firms cannot charge for them effectively, governments provide them and finance them through taxes. Private goods are rival and excludable. 'Merit goods' such as education and health can be sold privately, but society may want more of them than the market provides.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Government Budget and the Economy'.")

# ── Environment ──
b.add("environment", "conservation-laws", "EASY",
  pairs("Consider the following pairs:", "Conservation programme — Year launched",
   [("Project Tiger", "1973"), ("Crocodile Conservation Project", "1975"), ("Project Elephant", "1992"), ("Project Snow Leopard", "2009")]),
  HOW4, "D",
  "All four pairs are correct. Project Tiger began with nine reserves, and the National Tiger Conservation Authority became its statutory body in 2006. The crocodile project, begun with UNDP and FAO help, revived gharial, mugger and saltwater crocodile populations through captive breeding. Project Elephant protects elephants, their habitats and corridors. Project Snow Leopard follows a landscape approach involving local communities in the high Himalaya. Project Tiger and Project Elephant were merged into one scheme in 2023.\nSource: MoEFCC; National Tiger Conservation Authority; Wildlife Institute of India.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  pairs("Consider the following pairs:", "Species — Region where it is found in India",
   [("Hoolock gibbon", "North-East India"), ("Nilgiri tahr", "Western Ghats"), ("Hangul", "Arunachal Pradesh"), ("Sangai deer", "Manipur")]),
  HOW4, "C",
  "Pairs 1, 2 and 4 are correct. The hoolock gibbon is India's only ape, living in the forests south of the Brahmaputra and in the North-East. The Nilgiri tahr, Tamil Nadu's State animal, is found in Eravikulam and nearby hills. The sangai, Manipur's State animal, survives in Keibul Lamjao on Loktak Lake's floating phumdis. Pair 3 is incorrect: the hangul (Kashmir stag), the only surviving Asiatic subspecies of the red deer, is found mainly in Dachigam National Park in Jammu and Kashmir.\nSource: Wildlife Institute of India; Zoological Survey of India; IUCN Red List.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements:",
   ["Acid rain is caused mainly by emissions of sulphur dioxide and nitrogen oxides.",
    "Ground-level ozone is emitted directly from vehicle exhausts.",
    "Rain is considered acidic when its pH is above 7."]),
  HOW3, "A",
  "Only statement 1 is correct; these gases form sulphuric and nitric acids in the atmosphere, damaging forests, lakes and monuments (the 'marble cancer' threat to the Taj Mahal). Statement 2 is incorrect: ground-level ozone is a secondary pollutant, formed when nitrogen oxides and volatile organic compounds react in sunlight, as in photochemical smog. Statement 3 is incorrect: natural rain is slightly acidic (about pH 5.6), and rain below that is called acid rain; a pH above 7 is alkaline.\nSource: NCERT, Chemistry (Class XI), 'Environmental Chemistry'; Central Pollution Control Board.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the Convention on the Conservation of Migratory Species of Wild Animals (CMS):",
   ["It is also known as the Bonn Convention.",
    "India hosted its 13th Conference of the Parties at Gandhinagar in 2020.",
    "India is not a party to it."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The CMS, an environmental treaty under UNEP, lists endangered migratory species in Appendix I and species needing international cooperation in Appendix II. COP13's mascot was the Great Indian Bustard, and the conference added it, the Asian elephant and the Bengal florican to Appendix I. Statement 3 is incorrect: India has been a party since 1983. India lies on the Central Asian Flyway, a key route for migratory birds.\nSource: CMS Secretariat (cms.int); MoEFCC / PIB (February 2020).")
b.add("environment", "ecology-biodiversity", "HARD",
  stmts("Consider the following statements about the Western Ghats:",
   ["The Western Ghats Ecology Expert Panel, chaired by Madhav Gadgil, submitted its report in 2011.",
    "The High-Level Working Group chaired by K. Kasturirangan recommended declaring about 37 per cent of the Western Ghats as ecologically sensitive.",
    "The Gadgil panel recommended that only about 37 per cent of the Western Ghats be treated as ecologically sensitive."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Statement 3 is incorrect: the Gadgil panel proposed treating the entire Western Ghats as ecologically sensitive, graded into three zones with different restrictions, and stressed people's participation through gram sabhas. The Kasturirangan group (2013) separated 'natural landscape' from 'cultural landscape' and recommended about 37 per cent (around 60,000 sq km) as an Ecologically Sensitive Area, banning mining, quarrying and large projects there. Draft notifications have been repeatedly reissued since 2014. The Western Ghats are a UNESCO World Heritage Site (2012).\nSource: MoEFCC, Report of the Western Ghats Ecology Expert Panel (2011) and of the High-Level Working Group (2013).")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  pairs("Consider the following pairs:", "Ecological term — Meaning",
   [("Keystone species", "A species whose effect on its community is large relative to its abundance"),
    ("Flagship species", "A charismatic species used to rally support for conservation"),
    ("Indicator species", "A species whose presence or condition reflects environmental quality, such as lichens for air pollution"),
    ("Edge effect", "Greater variety of species often found where two habitats meet")]),
  HOW4, "D",
  "All four pairs are correct. Predators such as tigers and wolves, and fig trees in tropical forests, are often keystone species. The tiger and the snow leopard serve as flagship species. Lichens are sensitive to sulphur dioxide, so their absence signals polluted air. Ecotones, transition zones such as between forest and grassland or in mangroves, often support species from both habitats along with some of their own.\nSource: NCERT, Biology (Class XII), 'Organisms and Populations' and 'Biodiversity and Conservation'.")
b.add("environment", "climate-change", "MEDIUM",
  stmts("Consider the following statements about hydrogen:",
   ["Green hydrogen is produced by electrolysis of water using renewable electricity.",
    "Grey hydrogen is produced from natural gas without capturing the carbon dioxide released.",
    "India's National Green Hydrogen Mission aims at a production capacity of about 5 million tonnes a year by 2030."]),
  HOW3, "C",
  "All three statements are correct. Blue hydrogen is made from fossil fuels with carbon capture and storage. Hydrogen produces only water when burnt or used in a fuel cell, making it useful for 'hard-to-abate' sectors such as fertilisers, refining, steel and heavy transport. The Mission, approved in January 2023, includes the SIGHT programme of incentives for electrolyser manufacturing and green hydrogen production.\nSource: Ministry of New and Renewable Energy, National Green Hydrogen Mission (2023).")
b.add("environment", "conservation-laws", "MEDIUM",
  code2("Consider the following statements:",
   ["Coastal Regulation Zone notifications are issued under the Environment (Protection) Act, 1986.",
    "The National Green Tribunal is a constitutional body set up under Article 323B."]),
  CODE2, "A",
  "Only statement 1 is correct. CRZ notifications (1991, 2011 and 2019) regulate activities along the coast, grading restrictions by zone; the 2019 notification relaxed some limits to promote tourism and housing. Statement 2 is incorrect: the NGT is a statutory body set up in 2010 under the National Green Tribunal Act. It hears civil cases on environmental laws such as the Water, Air and Environment Protection Acts, and appeals from it lie to the Supreme Court. Its principal bench is in New Delhi, and it is meant to dispose of cases within six months.\nSource: Environment (Protection) Act, 1986; CRZ Notification, 2019; National Green Tribunal Act, 2010.")

# ── Science and technology ──
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about nuclear reactors:",
   ["A moderator, such as heavy water, slows down neutrons so that they can sustain the chain reaction.",
    "Control rods made of materials such as boron or cadmium absorb neutrons.",
    "Present-day commercial nuclear power reactors produce electricity through nuclear fusion."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. India's pressurised heavy water reactors use natural uranium with heavy water as both moderator and coolant. Inserting control rods slows the reaction, and dropping them in fully shuts the reactor down. Statement 3 is incorrect: all commercial reactors use fission, the splitting of heavy nuclei such as uranium-235. Fusion is still experimental; India is a partner in ITER, under construction in France.\nSource: NCERT, Physics Part II (Class XII), 'Nuclei'; Department of Atomic Energy and NPCIL.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Disease — Vector",
   [("Dengue", "Aedes mosquito"), ("Malaria", "Female Anopheles mosquito"), ("Japanese encephalitis", "Culex mosquito"), ("Lymphatic filariasis", "Tsetse fly")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Aedes, which breeds in clean stored water and bites by day, also spreads chikungunya and Zika. Female Anopheles carries the malaria parasite Plasmodium. Culex spreads Japanese encephalitis, with pigs and wading birds as reservoirs. Pair 4 is incorrect: lymphatic filariasis (elephantiasis) is spread mainly by Culex mosquitoes; the tsetse fly spreads African sleeping sickness. Kala-azar is spread by sandflies. All these are tackled under the National Center for Vector Borne Diseases Control.\nSource: NCERT, Biology (Class XII), 'Human Health and Disease'; National Center for Vector Borne Diseases Control (MoHFW).")
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about space telescopes:",
   ["The James Webb Space Telescope observes mainly in the infrared.",
    "The James Webb Space Telescope operates around the Sun–Earth L2 point.",
    "The Hubble Space Telescope also operates around the Sun–Earth L2 point."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Webb, launched in 2021, uses a large gold-coated segmented mirror and a sunshield to stay extremely cold, which infrared observation needs. That lets it see the redshifted light of the earliest galaxies and analyse exoplanet atmospheres. Statement 3 is incorrect: Hubble (1990) orbits the Earth in low Earth orbit at about 540 km, which allowed astronauts to service it. India's AstroSat (2015) was its first dedicated multi-wavelength space observatory.\nSource: NASA (science.nasa.gov); ISRO, AstroSat mission page.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Vitamin — Effect of deficiency",
   [("Vitamin A", "Night blindness"), ("Vitamin D", "Rickets"), ("Vitamin B12", "Pernicious anaemia"), ("Vitamin K", "Impaired blood clotting")]),
  HOW4, "D",
  "All four pairs are correct. Vitamin A deficiency, a major cause of preventable childhood blindness, is tackled through supplementation and fortification. Vitamin D, made in the skin in sunlight, is needed to absorb calcium. B12 is found almost only in animal foods, so strict vegetarians are at risk. Vitamin K is needed for clotting factors, which is why newborns are given a vitamin K injection. Scurvy is caused by lack of vitamin C. Vitamins A, D, E and K are fat-soluble.\nSource: NCERT, Biology (Class XI), 'Digestion and Absorption'; ICMR–NIN, Dietary Guidelines for Indians (2024).")
b.add("science-tech", "it-emerging-tech", "EASY",
  code2("Consider the following statements about sound:",
   ["Sound cannot travel through a vacuum.",
    "Sound travels faster through air than through steel."]),
  CODE2, "A",
  "Only statement 1 is correct; sound is a mechanical wave that needs a medium, which is why astronauts use radio to communicate in space. Statement 2 is incorrect: sound travels fastest in solids, slower in liquids and slowest in gases. It moves at roughly 5,000 m/s in steel, against about 343 m/s in air at 20°C. Frequencies above 20 kHz (ultrasound) are used in medical imaging and sonar, and those below 20 Hz (infrasound) are produced by earthquakes and elephants.\nSource: NCERT, Science (Class IX), 'Sound'.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements:",
   ["At 25°C, a solution with pH 7 is neutral.",
    "Rain with a pH below about 5.6 is described as acid rain.",
    "Antacids used to relieve acidity are bases.",
    "Human blood is slightly acidic."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The pH scale is logarithmic, so pH 4 is ten times more acidic than pH 5. Antacids such as magnesium hydroxide (milk of magnesia) neutralise excess hydrochloric acid in the stomach. Statement 4 is incorrect: blood is slightly alkaline, kept at about pH 7.35–7.45 by buffer systems; even small deviations (acidosis or alkalosis) are dangerous. Tooth decay starts when the pH in the mouth falls below about 5.5.\nSource: NCERT, Science (Class X), 'Acids, Bases and Salts'; NCERT, Biology (Class XI).")
b.add("science-tech", "space-defence", "EASY",
  pairs("Consider the following pairs:", "Indigenous system — Type",
   [("Akash", "Surface-to-air missile"), ("Pinaka", "Multi-barrel rocket launcher"), ("Arjun", "Main battle tank"), ("Dhruv", "Advanced light helicopter")]),
  HOW4, "D",
  "All four pairs are correct. Akash, developed by DRDO and made by Bharat Dynamics and BEL, has been exported to Armenia. Pinaka, named after Shiva's bow, can fire a salvo of rockets in seconds and has also been exported to Armenia. Arjun was developed by DRDO's Combat Vehicles Research and Development Establishment, Chennai. Dhruv is made by Hindustan Aeronautics Limited and also serves as the base for the Rudra attack helicopter. All four are examples of defence indigenisation under 'Aatmanirbhar Bharat'.\nSource: DRDO (drdo.gov.in); HAL; Ministry of Defence / PIB.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock04_batch02.csv")
