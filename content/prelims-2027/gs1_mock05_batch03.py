"""GS Paper I, Mock 5, batch 3: economy (budget, agriculture), environment and biology-health, facts as of December 2026."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m05-b03")

# ── Economy: fiscal policy and budget ──
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the Pradhan Mantri Viksit Bharat Rozgar Yojana (the Employment Linked Incentive scheme approved in 2025):",
   ["It has an outlay of about ₹99,446 crore and aims to support the creation of more than 3.5 crore jobs over two years.",
    "Workers joining the EPFO for the first time can receive one month's EPF wage, up to ₹15,000, in two instalments.",
    "Incentives to employers for additional hiring are available only to manufacturing firms.",
    "The scheme is implemented by the Ministry of Rural Development."]),
  HOW4, "B",
  "Statements 1 and 2 are correct. The Cabinet approved the scheme on 1 July 2025, and the Prime Minister announced it on 15 August 2025. Jobs must be created between 1 August 2025 and 31 July 2027. Part A helps first-time workers earning up to ₹1 lakh a month, paid by DBT after six and twelve months of service. Statement 3 is incorrect: Part B pays employers in all sectors, though manufacturing gets a longer incentive period. Statement 4 is incorrect: it is run by the Ministry of Labour and Employment through the EPFO.\nSource: PIB, Cabinet approves Employment Linked Incentive Scheme (1 July 2025); Ministry of Labour and Employment.")
b.add("economy", "fiscal-policy-budget", "HARD",
  stmts("Consider the following statements about capital expenditure in the Union Budget 2026-27:",
   ["The Budget estimate of the Centre's capital expenditure is more than ₹12 lakh crore.",
    "Budgeted capital expenditure for 2026-27 is lower than the revised estimate for 2025-26.",
    "'Effective capital expenditure' is smaller than capital expenditure because it leaves out grants given to States."]),
  HOW3, "A",
  "Only statement 1 is correct. Capital expenditure is budgeted at about ₹12.2 lakh crore for 2026-27. Statement 2 is incorrect: this is higher than the revised estimate of about ₹10.95 lakh crore for 2025-26. Statement 3 is incorrect: effective capital expenditure adds grants-in-aid for creating capital assets, mostly given to States, to the Centre's own capital spending. So it is larger, about ₹17.1 lakh crore, or roughly 4.4 per cent of GDP. Public investment is meant to 'crowd in' private investment and raise long-term growth.\nSource: Union Budget 2026-27, Budget at a Glance; PRS Legislative Research, Union Budget 2026-27 Analysis; RBI Bulletin (February 2026).")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  si("Tax buoyancy measures how tax revenue responds to changes in GDP, including the effect of changes in tax rates and in the tax base.",
     "Tax elasticity measures how tax revenue responds to changes in GDP when tax rates and the tax base are held constant."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. They describe two separate measures. Buoyancy is the percentage change in tax revenue divided by the percentage change in GDP, whatever the cause, so it captures rate changes and better compliance. Elasticity strips out such discretionary changes and shows the built-in response of the tax system to growth. A buoyancy above one means revenue is rising faster than the economy, which helps fiscal consolidation. Direct taxes usually show higher buoyancy than indirect taxes.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Government Budget and the Economy'; Economic Survey; Union Budget documents.")

# ── Economy: agriculture ──
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about the National Agriculture Market (e-NAM):",
   ["It was launched in April 2016 as an online trading platform linking regulated agricultural markets.",
    "The Small Farmers' Agribusiness Consortium (SFAC) is its lead implementing agency.",
    "It abolishes State APMC mandis and replaces them with a single national market."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. e-NAM is a pan-India electronic portal that networks existing APMC mandis so that buyers anywhere can bid for produce. It supports quality assaying, online payment and inter-mandi and inter-State trade, aiming at better price discovery for farmers. SFAC works under the Ministry of Agriculture and Farmers Welfare. Statement 3 is incorrect: e-NAM works through the existing mandis. Agricultural markets are a State subject, and States join e-NAM by reforming their APMC laws, for example to allow a single trading licence.\nSource: Ministry of Agriculture and Farmers Welfare (enam.gov.in); Small Farmers' Agribusiness Consortium; PIB.")
b.add("economy", "agriculture-economy", "MEDIUM",
  code2("Consider the following statements:",
   ["The statutory regulator of warehouses, the WDRA, derives its powers from the Warehousing (Development and Regulation) Act, 2007.",
    "Negotiable warehouse receipts issued by warehouses registered with the WDRA can be used to raise bank loans against stored produce."]),
  CODE2, "C",
  "Both statements are correct. Set up in 2010, the WDRA is attached to the Department of Food and Public Distribution. It registers warehouses and regulates negotiable warehouse receipts. Such a receipt can be transferred by endorsement, so a farmer can store grain, borrow against it (pledge financing) and sell later when prices improve, avoiding distress sales at harvest. Electronic negotiable warehouse receipts (e-NWRs), issued through repositories, reduce fraud and make post-harvest credit easier for banks to offer.\nSource: Warehousing (Development and Regulation) Act, 2007; WDRA (wdra.gov.in); Ministry of Consumer Affairs, Food and Public Distribution.")
b.add("economy", "agriculture-economy", "MEDIUM",
  pairs("Consider the following pairs:", "Millet — Common name in India",
   [("Pearl millet", "Bajra"), ("Finger millet", "Ragi"), ("Sorghum", "Jowar"), ("Foxtail millet", "Kodo")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Pair 4 is incorrect: foxtail millet is known as kangni or kakun, while kodo millet is a different species (Paspalum scrobiculatum). Millets grow well on poor soils with little water, and most are C4 plants that tolerate heat. They are rich in fibre, minerals such as iron and calcium (ragi especially), and have a low glycaemic index. On India's proposal, the UN General Assembly declared 2023 the International Year of Millets, and the government brands millets as 'Shree Anna'.\nSource: Ministry of Agriculture and Farmers Welfare; ICAR–Indian Institute of Millets Research; UN General Assembly resolution 75/263 (2021).")

# ── Environment ──
b.add("environment", "conservation-laws", "HARD",
  stmts("Consider the following statements about the Aravalli range:",
   ["In November 2025, the Supreme Court accepted a definition under which a landform rising 100 metres or more above local relief is treated as an Aravalli hill.",
    "In December 2025, the Supreme Court kept those directions in abeyance and called for a fresh expert committee to examine the definition.",
    "The range extends across Gujarat, Rajasthan, Haryana and Delhi.",
    "Like the Himalayas, the Aravallis are young fold mountains formed in the Tertiary period."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The November 2025 judgment, based on a committee report, was criticised for possibly leaving lower hills open to mining. On 29 December 2025 the Court put it in abeyance, and in 2026 it set up a high-powered expert committee to reassess the definition, with new mining leases still barred. Statement 4 is incorrect: the Aravallis are among the oldest fold mountains in the world, formed in Precambrian (Proterozoic) times and now heavily eroded. Guru Shikhar near Mount Abu is the highest peak. The range checks the eastward spread of the Thar desert.\nSource: Supreme Court of India, orders of 20 November and 29 December 2025 (In re: Aravalli Hills and Ranges); PIB factsheet (December 2025); NCERT, Contemporary India.")
b.add("environment", "conservation-laws", "HARD",
  stmts("Consider the following statements about the Wild Life (Protection) Amendment Act, 2022:",
   ["It reduced the number of Schedules in the principal Act from six to four.",
    "It added a Schedule for specimens listed in the Appendices of CITES.",
    "It empowered the Central Government to regulate or prohibit the import, trade and possession of invasive alien species.",
    "It raised the maximum fines for violations of the Act."]),
  HOW4, "D",
  "All four statements are correct. After the amendment, Schedule I covers animals given the highest protection, Schedule II animals with lesser protection, Schedule III protected plants and Schedule IV CITES specimens. The separate vermin Schedule was removed. The Act also gives effect to India's CITES obligations through a Management Authority and a Scientific Authority. The fine for general violations rose from ₹25,000 to ₹1 lakh, and the minimum fine for offences involving specially protected animals rose from ₹10,000 to ₹25,000. It also allows captive elephants to be transferred under conditions.\nSource: Wild Life (Protection) Amendment Act, 2022; PRS Legislative Research, Bill summary; MoEFCC.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about Eco-Sensitive Zones (ESZs) in India:",
   ["They are notified by the Ministry of Environment, Forest and Climate Change under the Environment (Protection) Act, 1986.",
    "Under the 2011 guidelines, the extent of an ESZ can vary from site to site and may go up to 10 km around a protected area.",
    "They are declared under section 18 of the Wild Life (Protection) Act, 1972.",
    "All agricultural activity is prohibited within an ESZ."]),
  HOW4, "B",
  "Statements 1 and 2 are correct. ESZs act as 'shock absorbers' around national parks and sanctuaries, buffering them from harmful activities nearby. Statement 3 is incorrect: section 18 of the Wild Life (Protection) Act deals with declaring sanctuaries, not ESZs. Statement 4 is incorrect: activities are graded as prohibited (such as commercial mining and polluting industries), regulated, or permitted. Ongoing farming by local people is permitted. In 2022 the Supreme Court ordered a minimum ESZ of 1 km, which it relaxed in 2023 for areas already covered by notifications.\nSource: MoEFCC, Guidelines for Declaration of Eco-Sensitive Zones around National Parks and Wildlife Sanctuaries (2011); Environment (Protection) Rules, 1986, rule 5.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements:",
   ["'Blue carbon' is the carbon captured and stored by coastal and marine ecosystems such as mangroves, salt marshes and seagrass meadows.",
    "Seagrasses are a type of marine algae.",
    "Most of the carbon held by mangroves and seagrass meadows is stored in living plant parts above the ground rather than in sediments."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: seagrasses are flowering plants (angiosperms) with roots, leaves, flowers and seeds that live fully submerged in shallow seas, unlike algae. Statement 3 is incorrect: most of the carbon in these ecosystems is locked in waterlogged, oxygen-poor sediments, where it can stay for centuries; this is why their loss releases so much carbon. In India, large seagrass meadows occur in the Gulf of Mannar and Palk Bay and around the Andaman and Lakshadweep islands. They feed the dugong and act as fish nurseries.\nSource: UNEP / IUCN, Blue Carbon Initiative; NCERT, Biology (Class XII), 'Ecosystem'; Zoological Survey of India.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about Biodiversity Heritage Sites (BHS) in India:",
   ["A State Government may notify them under section 37 of the Biological Diversity Act, 2002, in consultation with local bodies.",
    "Nallur Tamarind Grove in Karnataka was the first BHS notified in India.",
    "Notifying a BHS places restrictions on the existing practices and usages of local communities.",
    "Arittapatti in Madurai district was notified as Tamil Nadu's first BHS."]),
  HOW4, "C",
  "Statements 1, 2 and 4 are correct. A BHS is a well-defined area with unique, fragile ecosystems: rich in wild and domesticated species, endemic or rare species, or of cultural value. Nallur was notified in 2007. Arittapatti, notified in 2022, has rocky hills, birds of prey and Jain and rock-cut heritage. Statement 3 is incorrect: the National Biodiversity Authority's guidelines say a BHS should not restrict the prevailing practices of local communities, other than those they voluntarily accept. The aim is conservation through community participation.\nSource: Biological Diversity Act, 2002, section 37; National Biodiversity Authority, Guidelines for Selection and Management of Biodiversity Heritage Sites; Government of Tamil Nadu notification (2022).")
b.add("environment", "ecology-biodiversity", "EASY",
  pairs("Consider the following pairs:", "Local name of sacred grove — State",
   [("Kavu", "Kerala"), ("Devrai", "Maharashtra"), ("Law Kyntang", "Meghalaya"), ("Oran", "Rajasthan")]),
  HOW4, "D",
  "All four pairs are correct. Sacred groves are patches of forest protected by local communities because they are dedicated to a deity or ancestral spirits. Hunting and tree felling are usually forbidden there, so they often preserve rare plants, medicinal species and water sources. They are an old example of community-based conservation. Other names include Sarna in Jharkhand, Devban in Himachal Pradesh and Umanglai in Manipur. Some groves can be given legal protection as community reserves under the Wild Life (Protection) Act, 1972.\nSource: NCERT, Biology (Class XII), 'Biodiversity and Conservation'; MoEFCC / ENVIS Centre on Conservation of Ecological Heritage and Sacred Sites.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about the conservation of vultures in India:",
   ["In 2023, the Union government prohibited the manufacture and sale of ketoprofen and aceclofenac for veterinary use.",
    "Meloxicam has also been banned, since it is as toxic to vultures as diclofenac.",
    "Diclofenac harms vultures mainly by thinning the shells of their eggs."]),
  HOW3, "A",
  "Only statement 1 is correct. The ban was notified in July–August 2023 under the Drugs and Cosmetics Act, 1940, because these drugs harm vultures in the same way as diclofenac (aceclofenac turns into diclofenac in the body). Veterinary diclofenac was banned in 2006. Statement 2 is incorrect: meloxicam is the vulture-safe alternative that is promoted. Statement 3 is incorrect: vultures eating carcasses of treated cattle suffer kidney failure and visceral gout; eggshell thinning was caused by DDT in other birds. Populations of Gyps vultures crashed by over 95 per cent from the 1990s.\nSource: Ministry of Health and Family Welfare notification S.O. 3448(E) (2023); MoEFCC, Action Plan for Vulture Conservation 2020–2025; BNHS.")
b.add("environment", "ecology-biodiversity", "EASY",
  stmts("Consider the following statements about the olive ridley turtle:",
   ["It nests in large numbers at Gahirmatha and Rushikulya on the Odisha coast.",
    "It is listed in Schedule I of the Wild Life (Protection) Act, 1972.",
    "It is the largest of all living sea turtles."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Thousands of females come ashore together to lay eggs in mass nesting events called 'arribadas'. Gahirmatha is within the Bhitarkanika area, and Rushikulya and the Devi river mouth are other key sites. Threats include drowning in trawl nets, which is why Turtle Excluder Devices are promoted and seasonal fishing bans enforced. Statement 3 is incorrect: the olive ridley is one of the smallest sea turtles. The leatherback is the largest, and it nests mainly on the Andaman and Nicobar Islands.\nSource: Wild Life (Protection) Act, 1972 (as amended in 2022), Schedule I; Odisha Forest Department; Wildlife Institute of India.")
b.add("environment", "climate-change", "MEDIUM",
  si("The World Meteorological Organization reported that 2024 was likely the first calendar year in which the global mean surface temperature was more than 1.5°C above the 1850–1900 average.",
     "The Paris Agreement's 1.5°C limit is assessed on the basis of a single year, so it has already been breached."),
  SI, "C",
  "Statement-I is correct, but Statement-II is incorrect. WMO's analysis of six datasets put 2024 at about 1.55°C (±0.13°C) above pre-industrial levels, the warmest year on record, helped by a strong El Niño. Each year from 2015 to 2024 was among the ten warmest. Statement-II is incorrect: the Paris temperature goals refer to long-term warming averaged over about two decades. One year above 1.5°C does not mean the goal has been missed, though it is a warning of how close the world is.\nSource: WMO, press release of 10 January 2025 and State of the Global Climate 2024; Paris Agreement, Article 2.")
b.add("environment", "climate-change", "HARD",
  stmts("Consider the following statements about the Fund for responding to Loss and Damage:",
   ["The decision to set it up was taken at COP27, and it was operationalised at COP28.",
    "The Philippines hosts the Board of the Fund.",
    "The World Bank hosts the Fund as a financial intermediary fund for an interim period.",
    "Ibrahima Cheikh Diong was appointed its first Executive Director."]),
  HOW4, "D",
  "All four statements are correct. The Fund helps developing countries that are particularly vulnerable to climate change meet the costs of losses and damage, such as from extreme weather and sea-level rise, beyond what adaptation can prevent. It was agreed at Sharm el-Sheikh (2022) and made operational at Dubai (2023), where the first pledges were made. The Board chose the Philippines as host in July 2024. The World Bank serves as trustee and hosts the secretariat for an initial four years. Diong's four-year term began in November 2024.\nSource: UNFCCC, Fund for responding to Loss and Damage (unfccc.int); World Bank factsheet (November 2024).")
b.add("environment", "climate-change", "MEDIUM",
  si("Black carbon deposited on Himalayan glaciers speeds up their melting.",
     "Black carbon darkens snow and ice surfaces, reducing their albedo so that they absorb more sunlight."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Black carbon (soot) comes from incomplete burning of fossil fuels, biomass and crop residue, for example from diesel engines, brick kilns and traditional cookstoves. It is a short-lived climate pollutant, staying in the air for only days to weeks, but it warms strongly by absorbing sunlight. Deposited on snow, it lowers reflectivity and hastens melting. Cutting it brings quick climate and health benefits, which is one aim of cleaner cooking schemes.\nSource: IPCC Sixth Assessment Report, Working Group I; UNEP–Climate and Clean Air Coalition; NCERT, Chemistry (Class XI), 'Environmental Chemistry'.")
b.add("environment", "climate-change", "MEDIUM",
  stmts("Consider the following statements about heat waves as defined by the India Meteorological Department (IMD):",
   ["In the plains, a heat wave can be declared when the maximum temperature is at least 40°C and is 4.5°C or more above normal.",
    "For hilly regions, the threshold maximum temperature is 30°C.",
    "IMD declares heat waves only on the basis of actual maximum temperature, never on the basis of departure from normal."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. For coastal stations the threshold is 37°C. A departure of 4.5–6.4°C above normal marks a heat wave and more than 6.4°C a severe heat wave. Statement 3 is incorrect: departure from normal is the main criterion. Actual temperature is used as well, since a maximum of 45°C or more counts as a heat wave whatever the normal. The National Disaster Management Authority has issued guidelines for heat action plans, pioneered by Ahmedabad in 2013, covering early warning, cooling and health preparedness.\nSource: India Meteorological Department, heat wave criteria (mausam.imd.gov.in); NDMA, Guidelines for Preparation of Action Plan for Heat Wave.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the E-Waste (Management) Rules, 2022:",
   ["They came into force on 1 April 2023.",
    "Solar photovoltaic modules, panels and cells are covered by them.",
    "Producers can meet their extended producer responsibility (EPR) targets by buying EPR certificates generated by registered recyclers.",
    "Producers, recyclers and refurbishers must register on an online portal run by the Central Pollution Control Board."]),
  HOW4, "D",
  "All four statements are correct. The rules, notified by the MoEFCC under the Environment (Protection) Act, 1986, replaced the 2016 rules. They set year-wise recycling targets for producers and create an online market for EPR certificates. Producers of solar panels must store waste from them until 2034-35 and recyclers must recover specified materials. Environmental compensation is levied for non-compliance. Most e-waste in India is still handled by the informal sector, so formal collection and recycling remain a challenge.\nSource: E-Waste (Management) Rules, 2022 (MoEFCC notification, November 2022); Central Pollution Control Board (eprewaste.cpcb.gov.in).")

# ── Science and technology: biology and health ──
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements:",
   ["The National Sickle Cell Anaemia Elimination Mission was launched in 2023 from Shahdol in Madhya Pradesh.",
    "The Mission aims to eliminate sickle cell disease as a public health problem by 2047.",
    "Sickle cell disease is inherited in an autosomal recessive manner.",
    "People who carry a single sickle cell gene (sickle cell trait) are more likely to suffer from severe malaria."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Launched on 1 July 2023, the Mission aims to screen about seven crore people under 40, mainly in tribal areas where the disease is common, and to give genetic status cards and counselling. A point mutation in the beta-globin gene makes haemoglobin form sickle-shaped red cells that block small blood vessels. Statement 4 is incorrect: carriers are partly protected against severe falciparum malaria, which is why the gene is common in malaria-endemic regions.\nSource: PIB, PM launches National Sickle Cell Anaemia Elimination Mission (1 July 2023); NCERT, Biology (Class XII), 'Principles of Inheritance and Variation'.")
b.add("science-tech", "biology-health", "HARD",
  stmts("Consider the following statements about the Genome India Project:",
   ["It is funded by the Department of Biotechnology.",
    "It sequenced the whole genomes of about 10,000 healthy, unrelated Indians.",
    "Its data was released in January 2025 through the Indian Biological Data Centre.",
    "Its samples came from both tribal and non-tribal population groups."]),
  HOW4, "D",
  "All four statements are correct. Approved in 2020, the project brought together about 20 institutions. Samples came from 83 population groups across India, and the results were published in Nature Genetics. The data is held at the Indian Biological Data Centre in Faridabad, at the Regional Centre for Biotechnology, and researchers can obtain it through managed access. A reference database of Indian genetic variation helps identify disease-causing variants, design diagnostic tests and advance precision medicine and pharmacogenomics.\nSource: PIB / Department of Biotechnology, Genome India data release (9 January 2025); Bhattacharyya et al., Nature Genetics (2025); Indian Biological Data Centre (ibdc.dbtindia.gov.in).")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements about the R21/Matrix-M vaccine:",
   ["The World Health Organization recommended it for preventing malaria in children in October 2023.",
    "It was the first malaria vaccine ever recommended by the World Health Organization.",
    "It is designed against Plasmodium vivax, the most common malaria parasite in Africa."]),
  HOW3, "A",
  "Only statement 1 is correct. Developed by the University of Oxford and made by the Serum Institute of India, with an adjuvant from Novavax, it was prequalified by WHO in December 2023, allowing purchase by UNICEF with Gavi support. It reduced cases by about 75 per cent in seasonal-transmission areas. Statement 2 is incorrect: RTS,S/AS01 was recommended first, in 2021. Statement 3 is incorrect: both vaccines target Plasmodium falciparum, the deadliest malaria parasite and the dominant one in Africa.\nSource: WHO, news releases of 2 October 2023 and 21 December 2023; University of Oxford (21 December 2023).")
b.add("science-tech", "biology-health", "MEDIUM",
  code2("Consider the following statements about monoclonal antibodies:",
   ["They are produced using hybridoma technology, in which an antibody-producing B-lymphocyte is fused with a myeloma (cancer) cell.",
    "Each monoclonal antibody binds to many different antigens."]),
  CODE2, "A",
  "Only statement 1 is correct. The hybridoma method was developed by Georges Köhler and César Milstein, who shared the 1984 Nobel Prize in Physiology or Medicine. The fused cell combines the B-cell's ability to make one specific antibody with the cancer cell's ability to divide indefinitely. Statement 2 is incorrect: all copies come from a single clone, so they bind one specific epitope of one antigen. This precision makes them useful in pregnancy test kits, diagnosis, cancer therapy and autoimmune diseases, and against infections.\nSource: nobelprize.org, Nobel Prize in Physiology or Medicine 1984; NCERT, Biology (Class XII), 'Human Health and Disease'.")
b.add("science-tech", "biology-health", "MEDIUM",
  code2("Consider the following statements about Nipah virus disease:",
   ["Fruit bats of the genus Pteropus are the natural reservoir of the virus.",
    "It is caused by a bacterium that is transmitted through contaminated water."]),
  CODE2, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: Nipah is caused by a virus of the family Paramyxoviridae. It is zoonotic: people can be infected through contact with infected bats or pigs, or food contaminated by bats, such as raw date palm sap, and it can also spread between people. It causes fever, breathing problems and encephalitis, with a high death rate. India's first outbreak was in Siliguri (2001), and Kerala has seen repeated outbreaks since 2018. No licensed vaccine or specific treatment is yet in routine use. WHO lists it as a priority pathogen.\nSource: World Health Organization, Nipah virus fact sheet; ICMR–National Institute of Virology.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Digestive enzyme — Food component it mainly acts on",
   [("Pepsin", "Proteins"), ("Salivary amylase", "Starch"), ("Lipase", "Fats"), ("Trypsin", "Proteins")]),
  HOW4, "D",
  "All four pairs are correct. Salivary amylase (ptyalin) begins starch digestion in the mouth. Pepsin, secreted as inactive pepsinogen and activated by hydrochloric acid in the stomach, breaks proteins into smaller peptides. Pancreatic juice delivers trypsin (from trypsinogen, activated by enterokinase), amylase and lipase to the small intestine. Lipase splits fats into fatty acids and glycerol, helped by bile, which emulsifies fats but contains no enzymes. Digested products are mainly absorbed through the villi of the small intestine.\nSource: NCERT, Science (Class VII), 'Nutrition in Animals'; NCERT, Biology (Class XI), 'Digestion and Absorption'.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock05_batch03.csv")
