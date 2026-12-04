"""GS Paper I, Mock 3, batch 2: static economy, environment and science and technology."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m03-b02")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "HARD",
  stmts("Consider the following statements about the RBI's liquidity adjustment facility:",
   ["The Standing Deposit Facility (SDF) rate forms the floor of the interest rate corridor.",
    "The Marginal Standing Facility (MSF) rate forms the ceiling of the corridor.",
    "Under a repo, the RBI lends to banks against government securities.",
    "Banks must place government securities with the RBI as collateral when they park funds under the SDF."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The SDF, introduced in April 2022 under an amendment to the RBI Act, replaced the fixed-rate reverse repo as the floor. The MSF lets banks borrow overnight at a penalty rate above the repo rate, even against securities held for SLR. The policy repo rate, set by the Monetary Policy Committee, sits in between. Statement 4 is incorrect: the SDF's key feature is that it absorbs liquidity without the RBI having to provide collateral, so it is not limited by the RBI's stock of securities.\nSource: Reserve Bank of India, Monetary Policy Statements and press release on the SDF (April 2022); RBI Act, 1934, section 17.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements:",
   ["The Cash Reserve Ratio (CRR) is maintained as cash balances with the Reserve Bank of India.",
    "The Statutory Liquidity Ratio (SLR) can be maintained in cash, gold or approved securities.",
    "Banks earn interest from the RBI on their CRR balances."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Both are percentages of a bank's net demand and time liabilities. CRR is set under the RBI Act and SLR under the Banking Regulation Act. Raising either reduces the funds banks can lend, which tightens liquidity. Statement 3 is incorrect: the RBI pays no interest on CRR balances, so a CRR cut directly releases funds that can earn a return, which is why it is a strong signal.\nSource: Reserve Bank of India Act, 1934, section 42; Banking Regulation Act, 1949, section 24; NCERT, Introductory Macroeconomics (Class XII).")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following:", ["Export credit", "Renewable energy", "Social infrastructure", "Education"],
        "How many of the above are categories of priority sector lending under the RBI's guidelines?"),
  HOW4, "D",
  "All four are priority sector categories. Besides these four, the categories are agriculture, MSMEs, housing and 'others' (such as loans to weaker sections). Domestic commercial banks must lend 40 per cent of adjusted net bank credit to the priority sector, with sub-targets for agriculture, micro enterprises and weaker sections. Shortfalls go into funds such as the Rural Infrastructure Development Fund at NABARD, and Priority Sector Lending Certificates can be traded.\nSource: Reserve Bank of India, Master Directions on Priority Sector Lending.")
b.add("economy", "external-sector", "MEDIUM",
  si("Foreign direct investment is generally considered a more stable source of capital than foreign portfolio investment.",
     "Foreign direct investment involves a lasting interest in, and a degree of control over, an enterprise, while portfolio investment can be withdrawn quickly through the market."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In India, an investment of 10 per cent or more of a listed company's equity is generally treated as FDI, and less than that as FPI. Because FDI involves plant, technology and management, it is hard to reverse, while portfolio flows ('hot money') can leave suddenly, as in 2013's 'taper tantrum'. Both are recorded in the capital account of the balance of payments.\nSource: Department of Economic Affairs, Consolidated FDI Policy; RBI and SEBI regulations on FPI; NCERT, Introductory Macroeconomics (Class XII).")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following taxes:", ["Corporation tax", "Customs duty", "Goods and Services Tax", "Securities transaction tax"],
        "How many of the above are direct taxes?"),
  HOW4, "B",
  "Only two (corporation tax and securities transaction tax) are direct taxes. A direct tax is borne by the person on whom it is legally levied, and both of these are administered by the Central Board of Direct Taxes. Customs duty and GST are indirect taxes: they are levied on goods and services and passed on to the consumer, and they come under the Central Board of Indirect Taxes and Customs. In recent years, direct taxes have formed the larger share of the Centre's gross tax revenue.\nSource: Union Budget, 'Receipt Budget'; Central Board of Direct Taxes and Central Board of Indirect Taxes and Customs.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  pairs("Consider the following pairs:", "Concept — Relationship it describes",
   [("Laffer curve", "Tax rates and tax revenue"), ("Phillips curve", "Inflation and unemployment"),
    ("Lorenz curve", "Distribution of income or wealth"), ("Engel's law", "Share of income spent on food as income rises")]),
  HOW4, "D",
  "All four pairs are correct. The Laffer curve suggests that beyond some point, higher tax rates reduce revenue. The Phillips curve shows a short-run trade-off between inflation and unemployment, which broke down in the stagflation of the 1970s. The Lorenz curve plots the cumulative share of income against the cumulative share of population; the Gini coefficient is derived from it. Engel's law states that as income rises, the share spent on food falls, even if the amount rises.\nSource: NCERT, Introductory Macroeconomics and Indian Economic Development (Class XI–XII); standard economics texts.")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about the Green Revolution in India:",
   ["In its early phase it was concentrated mainly on wheat.",
    "Its early gains were concentrated in Punjab, Haryana and western Uttar Pradesh.",
    "It reduced inequalities between regions."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. From the mid-1960s, high-yielding varieties (developed by Norman Borlaug and adapted by M.S. Swaminathan and others), together with assured irrigation, fertilisers and minimum support prices, made India self-sufficient in foodgrains. Rice followed later. Statement 3 is incorrect: by benefiting irrigated areas and larger farmers first, it widened regional and inter-personal inequalities. It also contributed to groundwater depletion and soil degradation in the north-west.\nSource: NCERT, Indian Economic Development (Class XI); Economic Survey.")
b.add("economy", "external-sector", "HARD",
  stmts("Consider the following statements about the Special Drawing Rights (SDR):",
   ["The SDR was created by the International Monetary Fund in 1969.",
    "The Indian rupee is one of the currencies in the SDR basket.",
    "The SDR is a currency used for everyday trade and retail payments."]),
  HOW3, "A",
  "Only statement 1 is correct. The SDR is an international reserve asset that supplements members' official reserves. Statement 2 is incorrect: the basket consists of the US dollar, euro, Chinese renminbi (added in 2016), Japanese yen and pound sterling. Statement 3 is incorrect: no one pays for goods in SDRs. Countries holding SDRs can exchange them with other members for usable currencies such as dollars or euros when needed. SDRs form part of India's foreign exchange reserves, along with foreign currency assets, gold and the reserve tranche position in the IMF.\nSource: International Monetary Fund, SDR factsheet; Reserve Bank of India, Weekly Statistical Supplement.")
b.add("economy", "macroeconomics-banking", "EASY",
  stmts("Consider the following statements:",
   ["Fourteen major commercial banks were nationalised in 1969.",
    "Six more private banks were nationalised in 1980.",
    "The Reserve Bank of India was nationalised in 1949.",
    "The State Bank of India was created in 1955 from the Imperial Bank of India."]),
  HOW4, "D",
  "All four statements are correct. The RBI was set up in 1935 as a shareholders' bank and nationalised with effect from 1 January 1949. The SBI was created in 1955 on the recommendation of the All India Rural Credit Survey Committee, to take banking into rural areas. Nationalisation in 1969 (14 banks with deposits above ₹50 crore) and 1980 (6 banks) aimed to direct credit to agriculture and small industry and to expand rural branches. Mergers later reduced the number of public sector banks to 12 by 2020.\nSource: Reserve Bank of India, History of the RBI; NCERT, Indian Economic Development (Class XI).")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the Fiscal Responsibility and Budget Management (FRBM) framework:",
   ["The FRBM Act was enacted in 2003.",
    "The FRBM Review Committee chaired by N.K. Singh (2017) recommended public debt as the primary fiscal anchor.",
    "The Act requires the Union government to lay fiscal policy statements, including a Medium-Term Fiscal Policy Statement, before Parliament along with the Budget."]),
  HOW3, "C",
  "All three statements are correct. The Act set targets for reducing the fiscal and revenue deficits and required greater transparency; the targets were repeatedly deferred, during the 2008 global financial crisis and the COVID-19 pandemic. The N.K. Singh Committee suggested a general government debt ceiling of 60 per cent of GDP (40 per cent for the Centre), with the fiscal deficit as the operational target. The Union government formally moved to a debt-based anchor from 2026-27. Most States have their own fiscal responsibility laws.\nSource: Fiscal Responsibility and Budget Management Act, 2003; Report of the FRBM Review Committee (2017); Union Budget documents.")

# ── Environment ──
b.add("environment", "ecology-biodiversity", "MEDIUM",
  pairs("Consider the following pairs:", "Biosphere reserve — State(s)",
   [("Nokrek", "Meghalaya"), ("Simlipal", "Odisha"), ("Pachmarhi", "Madhya Pradesh"), ("Agasthyamala", "Kerala and Tamil Nadu")]),
  HOW4, "D",
  "All four pairs are correct. Biosphere reserves have a protected core, a buffer and a transition zone where people live and work. Nokrek, in the Garo Hills, protects wild citrus varieties and the red panda's western range. Simlipal is a tiger habitat. Pachmarhi lies in the Satpura range. Agasthyamala spans the southern Western Ghats. All four are in UNESCO's World Network of Biosphere Reserves under the Man and the Biosphere (MAB) Programme, which India first joined with the Nilgiri reserve in 2000.\nSource: MoEFCC, Biosphere Reserves of India; UNESCO, MAB Programme.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about ecological succession:",
   ["Lichens are often the pioneer species on bare rock.",
    "A climax community is relatively stable.",
    "Primary succession is generally faster than secondary succession."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Lichens secrete acids that break down rock and begin forming soil, followed by mosses, herbs, shrubs and finally trees. The climax community is in near-equilibrium with the climate. Succession in water (hydrarch) proceeds towards drier conditions, and on dry rock (xerarch) towards moister conditions. Statement 3 is incorrect: primary succession starts where there is no soil, so it is very slow. Secondary succession, after fire, flood or the abandonment of farmland, starts with soil and seeds already present and is faster.\nSource: NCERT, Biology (Class XII), 'Ecosystem'.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following organisms:", ["Rhizobium", "Azotobacter", "Anabaena", "Mycorrhizal fungi"],
        "How many of the above fix atmospheric nitrogen?"),
  HOW4, "C",
  "Only three (Rhizobium, Azotobacter and Anabaena) fix nitrogen. Rhizobium lives symbiotically in the root nodules of legumes, Azotobacter is free-living in soil, and the cyanobacterium Anabaena fixes nitrogen in paddy fields and in association with the fern Azolla. All three are used as biofertilisers. Mycorrhizal fungi do not fix nitrogen; they form associations with plant roots that mainly help absorb phosphorus and water, and give some resistance to root pathogens.\nSource: NCERT, Biology (Class XII), 'Microbes in Human Welfare'.")
b.add("environment", "climate-change", "HARD",
  si("The ozone hole is most pronounced over Antarctica during the southern spring.",
     "In the extreme cold of the Antarctic winter, polar stratospheric clouds form, and reactions on their surfaces convert chlorine into forms that destroy ozone once sunlight returns."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Chlorine and bromine from chlorofluorocarbons and halons accumulate in reactive forms during the dark polar winter. When sunlight returns in September–October, they destroy ozone rapidly. The Vienna Convention (1985) and the Montreal Protocol (1987), the first treaties to achieve universal ratification, have phased out most ozone-depleting substances, and the ozone layer is projected to recover around the middle of the century.\nSource: UNEP Ozone Secretariat; WMO/UNEP Scientific Assessment of Ozone Depletion (2022); NCERT, Biology (Class XII), 'Environmental Issues' (2019 edition).")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about corals:",
   ["Coral bleaching occurs when corals under stress expel the symbiotic algae (zooxanthellae) living in their tissues.",
    "Corals are plants.",
    "Reef-building corals grow best in deep, cold waters."]),
  HOW3, "A",
  "Only statement 1 is correct. The zooxanthellae give corals their colour and much of their food through photosynthesis, so prolonged bleaching, usually caused by unusually warm water, can kill them. Statement 2 is incorrect: corals are animals (cnidarians); a reef is built by colonies of polyps secreting calcium carbonate. Statement 3 is incorrect: reef-building corals need warm (roughly 20–29°C), clear, shallow, sunlit water. In India, major reefs are in the Gulf of Mannar, the Gulf of Kachchh, Lakshadweep and the Andaman and Nicobar Islands.\nSource: NCERT, Biology (Class XII); Zoological Survey of India; MoEFCC.")
b.add("environment", "conservation-laws", "EASY",
  stmts("Consider the following plants:", ["Lantana camara", "Prosopis juliflora", "Water hyacinth (Eichhornia crassipes)", "Parthenium hysterophorus"],
        "How many of the above are invasive alien species in India?"),
  HOW4, "D",
  "All four are invasive alien species. Lantana, from tropical America, has spread across forests including tiger reserves, suppressing native undergrowth. Prosopis juliflora (vilayati babul), introduced for fuel and to check desertification, has taken over grasslands such as Banni in Kutch. Water hyacinth chokes lakes and reduces dissolved oxygen. Parthenium (congress grass) causes allergies and reduces crop yields. Invasive species are a major driver of biodiversity loss, and Target 6 of the Kunming–Montreal Global Biodiversity Framework seeks to halve their rate of introduction.\nSource: NCERT, Biology (Class XII), 'Biodiversity and Conservation'; Botanical Survey of India; CBD, Kunming–Montreal Global Biodiversity Framework.")
b.add("environment", "conservation-laws", "MEDIUM",
  pairs("Consider the following pairs:", "Law — Year of enactment",
   [("Water (Prevention and Control of Pollution) Act", "1974"), ("Forest (Conservation) Act", "1980"),
    ("Air (Prevention and Control of Pollution) Act", "1974"), ("Environment (Protection) Act", "1986")]),
  HOW4, "C",
  "Pairs 1, 2 and 4 are correct. The Water Act (1974) created the Central and State Pollution Control Boards. The Forest Conservation Act (1980) requires central approval to divert forest land; amended in 2023, it is now titled the Van (Sanrakshan Evam Samvardhan) Adhiniyam. The Environment Protection Act (1986), an umbrella law passed after the Bhopal gas tragedy, underpins rules on hazardous waste, EIA and coastal zones. Pair 3 is incorrect: the Air Act was passed in 1981, after the 1972 Stockholm Conference.\nSource: India Code; MoEFCC; Central Pollution Control Board.")
b.add("environment", "climate-change", "HARD",
  stmts("Consider the following statements:",
   ["India's Carbon Credit Trading Scheme was notified in 2023 under the Energy Conservation Act, 2001.",
    "The Bureau of Energy Efficiency functions under the Ministry of Environment, Forest and Climate Change.",
    "India's Carbon Credit Trading Scheme is a cap-and-trade system covering only the power sector."]),
  HOW3, "A",
  "Only statement 1 is correct. The 2022 amendment to the Energy Conservation Act enabled a carbon market, and the scheme was notified in June 2023. Statement 2 is incorrect: the Bureau of Energy Efficiency, which administers the scheme alongside the Perform, Achieve and Trade scheme, is under the Ministry of Power. Statement 3 is incorrect: the scheme's compliance mechanism sets emission-intensity targets (not an absolute cap) for obligated entities in several energy-intensive sectors, such as aluminium, cement, chlor-alkali, pulp and paper, and refineries. It also has a voluntary offset mechanism.\nSource: Ministry of Power, Carbon Credit Trading Scheme, 2023 (Gazette notification); Bureau of Energy Efficiency.")

# ── Science and technology ──
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements about vaccines:",
   ["Covaxin is an inactivated whole-virion vaccine.",
    "Rotavirus vaccine is part of India's Universal Immunisation Programme.",
    "BCG vaccine is given to protect against tuberculosis.",
    "Vaccines can be made only against bacterial diseases."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Covaxin (Bharat Biotech with ICMR) uses a killed SARS-CoV-2 virus. Rotavac, an indigenous rotavirus vaccine developed through an Indo-US partnership, was added to the programme in 2016 and extended nationwide by 2019; rotavirus is a leading cause of severe diarrhoea in infants. BCG, given at birth under the Universal Immunisation Programme, protects mainly against severe childhood TB. Statement 4 is incorrect: many vaccines target viruses, such as measles, polio, hepatitis B, rotavirus and HPV.\nSource: Ministry of Health and Family Welfare; ICMR; WHO; NCERT, Biology (Class XII), 'Human Health and Disease'.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("The electrical conductivity of a pure semiconductor such as silicon increases with temperature.",
     "At higher temperatures, more electrons gain enough energy to break free of their bonds and move into the conduction band."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In a metal, conductivity falls with temperature because vibrating atoms scatter electrons. In an intrinsic semiconductor, the gain in charge carriers (free electrons and holes) outweighs that effect. Doping changes conductivity much more: adding pentavalent atoms such as phosphorus gives n-type, and trivalent atoms such as boron give p-type semiconductors. Their junction forms the diodes and transistors at the heart of chips.\nSource: NCERT, Physics Part II (Class XII), 'Semiconductor Electronics'.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Hormone — Gland that secretes it",
   [("Insulin", "Pancreas"), ("Thyroxine", "Thyroid"), ("Adrenaline", "Adrenal gland"), ("Growth hormone", "Thyroid")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Insulin is made by the beta cells of the islets of Langerhans; too little causes diabetes mellitus. Thyroxine needs iodine, so iodine deficiency causes goitre, which is the reason for iodised salt. Adrenaline, from the adrenal medulla, is the 'fight or flight' hormone. Pair 4 is incorrect: growth hormone is secreted by the anterior pituitary. Excess in childhood causes gigantism, and deficiency causes dwarfism.\nSource: NCERT, Science (Class X), 'Control and Coordination'; NCERT, Biology (Class XI), 'Chemical Coordination and Integration'.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements about optical fibres:",
   ["They work on the principle of total internal reflection.",
    "They carry far more data over long distances than copper cables.",
    "They carry signals as electric current."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Light travels in a glass core surrounded by cladding of lower refractive index. When it strikes the boundary at more than the critical angle, it is reflected back entirely, so it stays in the core over long distances with little loss. Fibres have enormous bandwidth, are immune to electromagnetic interference, and form the backbone of the internet, including undersea cables and BharatNet. Statement 3 is incorrect: signals travel as pulses of light, usually from lasers or LEDs.\nSource: NCERT, Physics Part II (Class XII), 'Ray Optics and Optical Instruments'; Department of Telecommunications (BharatNet).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  code2("Consider the following statements about graphene:",
   ["It is a sheet of carbon only one atom thick, with the atoms bonded in a honeycomb pattern.",
    "It is an electrical insulator."]),
  CODE2, "A",
  "Only statement 1 is correct. Graphene is one atom thick: in effect, a single sheet of graphite. Statement 2 is incorrect: it is an excellent conductor of electricity and heat, and it is also very strong, light and nearly transparent. These properties make it promising for flexible electronics, batteries, sensors and water filtration. Andre Geim and Konstantin Novoselov won the 2010 Nobel Prize in Physics for isolating it. Other allotropes of carbon include diamond, graphite, fullerenes and carbon nanotubes.\nSource: The Nobel Prize in Physics 2010 (nobelprize.org); NCERT, Science (Class X), 'Carbon and its Compounds'.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("Generative artificial intelligence can create realistic synthetic images, audio and video, including 'deepfakes'.",
     "In a generative adversarial network (GAN), a generator network is trained against a discriminator network that tries to tell real samples from generated ones."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. GANs are only one technique behind synthetic media; diffusion models and transformer-based models now produce much of it. So the existence of GANs does not by itself explain why generative AI can make deepfakes. India's response includes the IT Rules' due-diligence obligations on platforms, with 2025 amendments requiring the labelling of synthetically generated content.\nSource: MeitY, Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended; NITI Aayog, National Strategy for Artificial Intelligence.")
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements:",
   ["Many exoplanets have been discovered by the transit method, which detects the slight dimming of a star as a planet passes in front of it.",
    "A light-year is a unit of distance.",
    "The Sun's energy comes from nuclear fusion of hydrogen into helium.",
    "A neutron star can form from the collapsed core of a massive star after a supernova explosion."]),
  HOW4, "D",
  "All four statements are correct. Space telescopes such as Kepler and TESS found thousands of exoplanets by the transit method. A light-year, the distance light travels in a year, is about 9.46 trillion km. In the Sun's core, at about 15 million °C, hydrogen nuclei fuse into helium, and the 'missing' mass is released as energy (E = mc²). Stars much more massive than the Sun end in supernovae and leave behind neutron stars or, if massive enough, black holes.\nSource: NCERT, Science (Class VIII), 'Stars and the Solar System'; NCERT, Physics (Class XII), 'Nuclei'; NASA and ISRO.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock03_batch02.csv")
