"""GS Paper I, Mock 2, batch 2: harder static questions on economy, environment and science and technology."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m02-b02")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  si("Cost-push inflation can occur together with falling output.",
     "A supply shock, such as a sharp rise in crude oil prices, raises production costs and reduces aggregate supply."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. When costs rise across the economy, firms produce less at every price level, so prices rise while output and employment fall. This combination is called stagflation, as in the oil shocks of the 1970s. Demand-pull inflation, by contrast, usually comes with rising output. Because higher interest rates do not remove a supply shock, cost-push inflation poses a policy dilemma.\nSource: NCERT, Introductory Macroeconomics (Class XII); Reserve Bank of India, Monetary Policy Reports.")
b.add("economy", "macroeconomics-banking", "HARD",
  stmts("Consider the following statements about national income aggregates:",
   ["GDP at factor cost equals GDP at market prices minus net indirect taxes.",
    "Net National Product equals Gross National Product minus depreciation.",
    "Gross National Product equals Gross Domestic Product plus net factor income from abroad.",
    "India's National Statistics Office presents sector-wise estimates as Gross Value Added at basic prices."]),
  HOW4, "D",
  "All four statements are correct. Net indirect taxes are indirect taxes minus subsidies. Depreciation (consumption of fixed capital) is what separates gross from net measures. Net factor income from abroad separates national from domestic measures; for India it is usually negative, so GNP is slightly below GDP. GVA at basic prices includes production taxes net of production subsidies, but not product taxes; adding net product taxes to GVA gives GDP.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'National Income Accounting'; MoSPI, National Accounts Statistics.")
b.add("economy", "macroeconomics-banking", "HARD",
  stmts("Consider the following statements about measures of money supply in India:",
   ["M3 is known as broad money.",
    "M1 includes currency with the public and demand deposits with banks.",
    "M1 includes time deposits with banks."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. M1 (narrow money) is currency with the public, plus demand deposits with banks, plus 'other' deposits with the RBI. M3 (broad money) is M1 plus net time deposits with banks, and is the aggregate the RBI most commonly tracks. Statement 3 is incorrect: time deposits are part of M3, not M1, because they are less liquid.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Money and Banking'; Reserve Bank of India, Handbook of Statistics on the Indian Economy.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about stressed assets:",
   ["A loan is classified as a non-performing asset when interest or principal remains overdue for more than 90 days.",
    "The SARFAESI Act, 2002 allows secured creditors to enforce their security interest without the intervention of a court.",
    "Under the Insolvency and Bankruptcy Code, 2016, the corporate insolvency resolution process must ordinarily be completed within 330 days, including time spent in litigation."]),
  HOW3, "C",
  "All three statements are correct. The 90-day overdue norm comes from the RBI's prudential norms on asset classification. The SARFAESI Act lets banks take possession of and sell secured assets after notice. The IBC's 180-day resolution period (extendable by 90 days) was capped at an outer limit of 330 days, including litigation, by the 2019 amendment.\nSource: RBI, Master Circular on Prudential Norms (IRACP); SARFAESI Act, 2002; Insolvency and Bankruptcy Code, 2016, section 12.")
b.add("economy", "external-sector", "HARD",
  si("The Reserve Bank of India sells US dollars in the foreign exchange market to curb a sharp depreciation of the rupee.",
     "When the RBI sells dollars, banks pay for them in rupees, which reduces rupee liquidity in the banking system."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The RBI sells dollars to add supply to the market and smooth volatility; it does not target a particular exchange rate. The fall in rupee liquidity is a side effect of the intervention, which the RBI often offsets ('sterilises') through open market purchases or other liquidity operations. It is not the reason for intervening.\nSource: Reserve Bank of India, Annual Report and Monetary Policy Report.")
b.add("economy", "agriculture-economy", "MEDIUM",
  pairs("Consider the following pairs:", "Crop — Season in which it is mainly grown",
   [("Moong (summer crop)", "Zaid"), ("Mustard", "Rabi"), ("Jute", "Kharif"), ("Barley", "Kharif")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Zaid crops, such as summer moong, watermelon and cucumber, are grown between the rabi and kharif seasons. Mustard is a rabi oilseed. Jute is a kharif fibre crop of the Ganga–Brahmaputra delta. Pair 4 is incorrect: barley, like wheat, gram and peas, is a rabi crop sown in winter and harvested in spring.\nSource: NCERT, Contemporary India II (Class X), 'Agriculture'.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about the Index of Eight Core Industries:",
   ["It includes fertilisers.",
    "It includes textiles.",
    "It is released by the Office of the Economic Adviser, Department for Promotion of Industry and Internal Trade."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The eight core industries are coal, crude oil, natural gas, refinery products, fertilisers, steel, cement and electricity. Together they carry a large weight in the Index of Industrial Production, so the core index is watched as an early signal of industrial activity. Statement 2 is incorrect: textiles are not one of the eight core industries.\nSource: Office of the Economic Adviser, DPIIT (eaindustry.nic.in).")
b.add("economy", "fiscal-policy-budget", "HARD",
  stmts("Consider the following statements:",
   ["The Contingency Fund of India is placed at the disposal of the President.",
    "Withdrawals from the Public Account of India do not require appropriation by Parliament.",
    "No money can be withdrawn from the Consolidated Fund of India except under an appropriation made by law.",
    "Expenditure charged on the Consolidated Fund of India is not submitted to the vote of the Lok Sabha, though it may be discussed."]),
  HOW4, "D",
  "All four statements are correct. Article 267 places the Contingency Fund at the President's disposal for unforeseen expenditure, which is later regularised by Parliament. The Public Account (Article 266(2)) holds moneys such as provident funds and small savings, for which the government acts as a banker, so no appropriation is needed. Article 266(3) requires appropriation by law for the Consolidated Fund. Under Article 113(1), charged items such as the President's emoluments and the salaries of Supreme Court judges can be discussed but not voted on.\nSource: Constitution of India, Articles 112, 113, 266 and 267.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements:",
   ["The Human Development Index is published by the United Nations Development Programme.",
    "The Human Development Index uses the GDP growth rate as one of its dimensions.",
    "The global Multidimensional Poverty Index is published by the World Bank alone."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: the HDI combines a long and healthy life (life expectancy at birth), knowledge (expected and mean years of schooling) and a decent standard of living (GNI per capita at PPP); it does not use growth rates. Statement 3 is incorrect: the global MPI is published jointly by the UNDP and the Oxford Poverty and Human Development Initiative (OPHI). In India, NITI Aayog publishes a national MPI.\nSource: UNDP, Human Development Report; UNDP–OPHI, Global MPI; NITI Aayog, National MPI.")

# ── Environment ──
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following biodiversity hotspots:", ["Himalaya", "Indo-Burma", "Western Ghats and Sri Lanka", "Sundaland"],
        "How many of the above include parts of Indian territory?"),
  HOW4, "D",
  "All four include parts of India. Conservation International recognises 36 global hotspots: regions with at least 1,500 endemic vascular plants that have lost at least 70% of their original habitat. Parts of India fall in the Himalaya, Indo-Burma (the North-East except Assam's plains, plus the Andaman Islands), the Western Ghats and Sri Lanka, and Sundaland (the Nicobar Islands).\nSource: Conservation International / Critical Ecosystem Partnership Fund; Ministry of Environment, Forest and Climate Change.")
b.add("environment", "ecology-biodiversity", "HARD",
  stmts("Consider the following statements about ecological pyramids:",
   ["Roughly 10% of the energy at one trophic level is passed on to the next.",
    "The pyramid of energy is always upright.",
    "The pyramid of biomass in a sea can be inverted.",
    "The pyramid of numbers is always upright."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Lindeman's ten per cent law describes the energy loss between levels, which is why energy pyramids can never be inverted. In seas, the biomass of fast-reproducing phytoplankton at any moment can be smaller than that of the zooplankton and fish feeding on them, inverting the biomass pyramid. Statement 4 is incorrect: the pyramid of numbers can be inverted, for example one large tree supporting thousands of insects.\nSource: NCERT, Biology (Class XII), 'Ecosystem'.")
b.add("environment", "ecology-biodiversity", "HARD",
  pairs("Consider the following pairs:", "Species — IUCN Red List status",
   [("Great Indian Bustard", "Critically Endangered"), ("Ganges river dolphin", "Endangered"),
    ("Snow leopard", "Vulnerable"), ("Greater one-horned rhinoceros", "Critically Endangered")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The Great Indian Bustard, now found mainly in the Thar, is Critically Endangered; collisions with power lines are a major threat. The Ganges river dolphin, India's National Aquatic Animal, is Endangered. The snow leopard was moved from Endangered to Vulnerable in 2017. Pair 4 is incorrect: the greater one-horned rhinoceros is Vulnerable, having recovered through protection in Kaziranga and other reserves.\nSource: IUCN Red List (iucnredlist.org); Wildlife Institute of India.")
b.add("environment", "conservation-laws", "MEDIUM",
  pairs("Consider the following pairs:", "Protected area — State/UT",
   [("Dachigam National Park", "Jammu and Kashmir"), ("Namdapha National Park", "Arunachal Pradesh"),
    ("Bandipur National Park", "Tamil Nadu"), ("Simlipal National Park", "Jharkhand")]),
  HOW4, "B",
  "Only pairs 1 and 2 are correct. Dachigam, near Srinagar, protects the hangul (Kashmir stag). Namdapha, in the Eastern Himalaya, is known for its four large cats: tiger, leopard, clouded leopard and snow leopard. Pair 3 is incorrect: Bandipur is in Karnataka; it adjoins Mudumalai (Tamil Nadu) and Wayanad (Kerala) in the Nilgiri Biosphere Reserve. Pair 4 is incorrect: Simlipal is in Mayurbhanj district of Odisha.\nSource: MoEFCC / Wildlife Institute of India, ENVIS database of protected areas.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  si("Eutrophication of a lake can lead to fish deaths.",
     "When algal blooms die and decompose, bacteria use up the dissolved oxygen in the water."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Nutrient run-off (nitrates and phosphates from fertilisers and sewage) causes algal blooms. When the algae die, aerobic decomposition lowers the dissolved oxygen, which suffocates fish and creates 'dead zones'. A high biochemical oxygen demand (BOD) indicates such organic pollution.\nSource: NCERT, Biology (Class XII), 'Environmental Issues' (2019 edition); Central Pollution Control Board.")
b.add("environment", "climate-change", "MEDIUM",
  si("Over a 100-year horizon, methane has a much higher global warming potential than carbon dioxide.",
     "Methane remains in the atmosphere much longer than carbon dioxide."),
  SI, "C",
  "Statement-I is correct: methane's 100-year GWP is roughly 27–30 times that of CO₂ (IPCC AR6), and over 20 years it is about 80 times. Statement-II is incorrect: methane's atmospheric lifetime is only about 12 years, while part of emitted CO₂ stays for centuries. That is why cutting methane, as in the Global Methane Pledge, slows warming fastest in the near term.\nSource: IPCC Sixth Assessment Report, Working Group I (2021); UNEP–CCAC Global Methane Assessment.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the Biological Diversity Act, 2002:",
   ["It established the National Biodiversity Authority, headquartered in New Delhi.",
    "It provides for Biodiversity Management Committees at the level of local bodies.",
    "People's Biodiversity Registers are prepared by Biodiversity Management Committees."]),
  HOW3, "B",
  "Statements 2 and 3 are correct. The Act sets up a three-tier structure: the NBA, State Biodiversity Boards and BMCs. BMCs document local biological resources and traditional knowledge in People's Biodiversity Registers, and may levy collection fees. The Act implements the Convention on Biological Diversity and its Nagoya Protocol on access and benefit sharing, and was amended in 2023. Statement 1 is incorrect: the NBA is headquartered in Chennai.\nSource: Biological Diversity Act, 2002 (as amended in 2023); National Biodiversity Authority (nbaindia.org).")

# ── Science and technology ──
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("A person standing in a lift that is accelerating upward feels heavier than usual.",
     "When the lift accelerates upward, the normal force from the floor on the person is greater than the person's weight."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. What we feel as weight is the normal force from the floor. For upward acceleration a, Newton's second law gives N = m(g + a), which is more than mg. In a lift accelerating downward, N = m(g − a), so the person feels lighter; in free fall N = 0, which is the 'weightlessness' astronauts experience in orbit.\nSource: NCERT, Physics (Class XI), 'Laws of Motion'.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements:",
   ["The sky appears blue because air molecules scatter shorter wavelengths of sunlight more strongly.",
    "Danger signals use red light because red is scattered least by air and dust.",
    "Planets twinkle more than stars."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Rayleigh scattering is inversely proportional to the fourth power of wavelength, so blue is scattered most; red, scattered least, carries farthest through fog and smoke. Statement 3 is incorrect: stars, being so distant, act as point sources, and atmospheric refraction makes their light flicker. Planets are much closer and appear as extended discs, so the fluctuations average out and they generally do not twinkle.\nSource: NCERT, Science (Class X), 'The Human Eye and the Colourful World'.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Common name — Chemical compound",
   [("Baking soda", "Sodium hydrogen carbonate"), ("Washing soda", "Sodium carbonate decahydrate"),
    ("Plaster of Paris", "Calcium sulphate hemihydrate"), ("Bleaching powder", "Calcium oxychloride")]),
  HOW4, "D",
  "All four pairs are correct. Baking soda (NaHCO₃) releases CO₂ when heated, which makes dough rise. Washing soda (Na₂CO₃·10H₂O) is used to soften hard water. Plaster of Paris (CaSO₄·½H₂O) sets into gypsum when mixed with water, so it is used for casts. Bleaching powder (CaOCl₂) is used to disinfect drinking water.\nSource: NCERT, Science (Class X), 'Acids, Bases and Salts'.")
b.add("science-tech", "biology-health", "HARD",
  stmts("Consider the following statements:",
   ["A person with blood group O negative can donate red blood cells to people of any ABO and Rh group.",
    "People with blood group AB positive have anti-A antibodies in their plasma.",
    "Rh incompatibility in pregnancy arises when the mother is Rh positive and the foetus is Rh negative."]),
  HOW3, "A",
  "Only statement 1 is correct: O-negative red cells carry no A, B or Rh(D) antigens, which makes them the universal donor type. Statement 2 is incorrect: AB-positive people have both A and B antigens and no anti-A or anti-B antibodies, so they are universal recipients. Statement 3 is incorrect: the risk arises when an Rh-negative mother carries an Rh-positive foetus. She can become sensitised in a first pregnancy, and her antibodies may harm an Rh-positive foetus in a later pregnancy (erythroblastosis foetalis); anti-D injections prevent this.\nSource: NCERT, Biology (Class XI), 'Body Fluids and Circulation'.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("Records on a blockchain are tamper-evident.",
     "Each block contains a cryptographic hash of the previous block."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Changing data in an earlier block changes its hash, breaking the link to every later block, so the tampering is immediately visible to all copies of the distributed ledger. Consensus mechanisms such as proof of work or proof of stake make rewriting the chain prohibitively costly.\nSource: MeitY, National Strategy on Blockchain (2021); NITI Aayog, Blockchain: The India Strategy (2020).")
b.add("science-tech", "space-defence", "HARD",
  stmts("Consider the following statements about satellite orbits:",
   ["A geostationary orbit lies about 35,786 km above the Equator.",
    "Sun-synchronous orbits are near-polar orbits.",
    "A geostationary satellite appears stationary because it orbits in the equatorial plane with a period of one sidereal day.",
    "India's NavIC constellation uses only geostationary satellites."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Sun-synchronous orbits (typically 600–800 km, inclined about 98°) pass over each place at the same local solar time, which suits Earth observation. Statement 4 is incorrect: NavIC uses a mix of geostationary satellites and inclined geosynchronous satellites, whose ground tracks trace a figure of eight. This gives coverage over India and up to about 1,500 km around it.\nSource: ISRO, NavIC and satellite pages (isro.gov.in); NCERT, Physics (Class XI), 'Gravitation'.")
b.add("science-tech", "space-defence", "MEDIUM",
  pairs("Consider the following pairs:", "Missile — Type",
   [("Agni-V", "Long-range surface-to-surface ballistic missile"), ("BrahMos", "Supersonic cruise missile"),
    ("Astra", "Beyond-visual-range air-to-air missile"), ("Nag", "Anti-tank guided missile")]),
  HOW4, "D",
  "All four pairs are correct. Agni-V (range over 5,000 km) was tested with MIRV technology under Mission Divyastra in March 2024. BrahMos is an Indo-Russian ramjet cruise missile that flies at about Mach 2.8. Astra, developed by DRDO, arms Su-30MKI and Tejas fighters. Nag is a third-generation 'fire and forget' anti-tank missile, with the helicopter-launched variant Helina/Dhruvastra.\nSource: DRDO (drdo.gov.in); PIB, Ministry of Defence.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements:",
   ["Mission Indradhanush aims to fully immunise children and pregnant women against vaccine-preventable diseases.",
    "India's national goal is to eliminate tuberculosis by 2035, in line with the Sustainable Development Goals.",
    "India was certified polio-free by the World Health Organization in 2014."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. Mission Indradhanush (2014) and its intensified rounds target pockets of low coverage under the Universal Immunisation Programme. The WHO South-East Asia Region, including India, was certified polio-free on 27 March 2014, three years after India's last wild polio case (January 2011). Statement 2 is incorrect: India set itself the goal of ending TB by 2025, five years ahead of the SDG target of 2030, under the National Strategic Plan 2017–25.\nSource: Ministry of Health and Family Welfare; WHO; National TB Elimination Programme.")
b.add("science-tech", "biology-health", "MEDIUM",
  code2("Consider the following statements about DNA fingerprinting:",
   ["It is based on variable number tandem repeats (VNTRs) and similar repetitive DNA sequences that differ between individuals.",
    "The technique was developed by Alec Jeffreys."]),
  CODE2, "C",
  "Both statements are correct. Repetitive sequences such as VNTRs (minisatellites) vary in copy number between people, giving each person a distinctive band pattern; only identical twins share the same profile. Alec Jeffreys developed the technique in 1984. It is used in forensics, paternity disputes and wildlife crime. In India, the Centre for DNA Fingerprinting and Diagnostics (Hyderabad) is a leading institution.\nSource: NCERT, Biology (Class XII), 'Molecular Basis of Inheritance'.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock02_batch02.csv")
