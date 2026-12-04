"""GS Paper I, Mock 4, batch 3: current affairs (polity, economy, environment, science and technology, international relations), facts as of December 2026."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m04-b03")

# ── Polity (current) ──
b.add("polity", "judiciary", "HARD",
  stmts("Consider the following statements about the Supreme Court's judgment of August 2024 in State of Punjab v. Davinder Singh:",
   ["A seven-judge Bench held that States may sub-classify Scheduled Castes for reservation.",
    "It overruled the judgment in E.V. Chinnaiah v. State of Andhra Pradesh (2004).",
    "It made the exclusion of a 'creamy layer' among Scheduled Castes a binding requirement."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. By a 6:1 majority, the Court held that SCs are not a homogeneous group. States may give a share of the SC quota to more backward castes within it, provided this is based on empirical data on backwardness and representation, and not on political expediency. Chinnaiah had held such sub-classification impermissible. Statement 3 is incorrect: several judges said a creamy layer should be identified among SCs too, but that was not part of the binding majority holding, and the Union government said it had no such plan.\nSource: Supreme Court of India, State of Punjab v. Davinder Singh (1 August 2024); PRS Legislative Research.")
b.add("polity", "constitution-framework", "MEDIUM",
  si("In February 2024, the Supreme Court struck down the Electoral Bond Scheme.",
     "The Court held that anonymous political funding through the scheme violated voters' right to information under Article 19(1)(a)."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In Association for Democratic Reforms v. Union of India, a five-judge Bench unanimously held that information about political funding is essential for an informed vote. It struck down the scheme and related amendments to the Companies Act, the Income-tax Act and the Representation of the People Act, including the removal of the cap on corporate donations. The State Bank of India, the only issuing bank, was directed to give bond data to the Election Commission, which published it.\nSource: Supreme Court of India, Association for Democratic Reforms v. Union of India (15 February 2024).")
b.add("polity", "judiciary", "MEDIUM",
  stmts("Consider the following statements about the new criminal laws in force since 1 July 2024:",
   ["The Bharatiya Nyaya Sanhita replaced the Indian Penal Code.",
    "The Bharatiya Nagarik Suraksha Sanhita replaced the Code of Criminal Procedure.",
    "The Bharatiya Sakshya Adhiniyam replaced the Indian Evidence Act.",
    "The offence of sedition under section 124A was retained unchanged."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The new laws introduced community service as a punishment, made organised crime and terrorism offences under general criminal law, and mandated forensic investigation for serious offences. They also provide for 'Zero FIR' and e-FIR, and recognise electronic records as evidence. Statement 4 is incorrect: section 124A was dropped. Section 152 of the BNS instead penalises acts endangering the sovereignty, unity and integrity of India, which critics say is broader.\nSource: Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam, 2023; Ministry of Home Affairs / PIB.")

# ── Economy (current) ──
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the PM Internship Scheme:",
   ["It offers internships in India's top 500 companies.",
    "Internships last twelve months.",
    "Interns receive monthly financial assistance of ₹5,000.",
    "It is implemented by the Ministry of Corporate Affairs."]),
  HOW4, "D",
  "All four statements are correct. Announced in the Union Budget 2024-25, the scheme began as a pilot in October 2024. Companies are selected by their average CSR spending, and at least half of each internship must be spent in an actual work environment. Of the monthly ₹5,000, the company pays ₹500 from its CSR funds and the government the rest, plus a one-time grant of ₹6,000. Interns must be aged 21–24 and not in full-time education or employment. The aim is to bridge the gap between education and employability.\nSource: Ministry of Corporate Affairs (pminternship.mca.gov.in); Union Budget 2024-25.")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about the National Critical Mineral Mission:",
   ["It was approved by the Union Cabinet in January 2025.",
    "It provides for acquiring critical mineral assets abroad.",
    "Coal is one of the critical minerals identified by India."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Mission covers exploration (including offshore), mining, processing, recycling and the acquisition of overseas assets by public sector companies and Khanij Bidesh India Ltd (KABIL). The MMDR Act was amended in 2023 to allow private exploration and auction of critical minerals. Statement 3 is incorrect: India's list of 30 critical minerals (2023) includes lithium, cobalt, nickel, graphite, rare earth elements and others vital for clean energy, electronics and defence, but not coal. Supply is concentrated in a few countries, especially China for processing.\nSource: PIB, Cabinet decision on the National Critical Mineral Mission (29 January 2025); Ministry of Mines, Critical Minerals for India (2023).")
b.add("economy", "macroeconomics-banking", "HARD",
  si("The Reserve Bank of India's digital rupee (e₹) is legal tender.",
     "The Reserve Bank of India Act was amended in 2022 so that 'bank note' includes currency issued in digital form."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The Finance Act, 2022 amended section 22 of the RBI Act, which gives the RBI the sole right to issue bank notes, to cover digital currency. The RBI began pilots of the wholesale e₹ in November 2022 and the retail e₹ in December 2022. As a central bank digital currency, it is a direct liability of the RBI, unlike private crypto-assets such as Bitcoin, which are not legal tender in India.\nSource: Reserve Bank of India, Concept Note on Central Bank Digital Currency (October 2022); Finance Act, 2022.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about the Unified Payments Interface (UPI):",
   ["It is operated by the National Payments Corporation of India (NPCI).",
    "NPCI is a not-for-profit company promoted by the Reserve Bank of India and the Indian Banks' Association.",
    "UPI payments can be made in some foreign countries, such as the UAE, Singapore and France."]),
  HOW3, "C",
  "All three statements are correct. UPI, launched in 2016, lets users link several bank accounts to one mobile app and pay instantly using a virtual address. It accounts for the large majority of India's digital retail payments by volume. NPCI also runs RuPay, IMPS and FASTag systems. UPI was linked with Singapore's PayNow in 2023, and NPCI International has expanded acceptance to several countries.\nSource: National Payments Corporation of India (npci.org.in); Reserve Bank of India, Payment Systems Report.")

# ── Environment (current) ──
b.add("environment", "climate-change", "MEDIUM",
  stmts("Consider the following statements about the outcomes of COP30 (November 2025):",
   ["The final decision called for at least tripling adaptation finance by 2035.",
    "The Tropical Forest Forever Facility, launched there, is meant to reward tropical forest countries for keeping their forests standing.",
    "The conference agreed a binding roadmap to phase out fossil fuels."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The 'global mutirão' decision also aimed at mobilising at least $1.3 trillion a year in climate finance by 2035, building on COP29's new goal. The TFFF is designed as an investment fund that pays countries per hectare of standing forest, with a share reserved for Indigenous peoples and local communities. Statement 3 is incorrect: a fossil-fuel transition roadmap was strongly debated but left out of the final text, which only referred back to the 'UAE Consensus' of COP28.\nSource: UNFCCC / UN News (November 2025); COP30 Presidency (cop30.br); Carbon Brief, COP30 key outcomes.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about the 17th Conference of the Parties to the Convention on Biological Diversity (2026):",
   ["It was held at Yerevan, Armenia.",
    "It carried out the first global review of progress under the Kunming–Montreal Global Biodiversity Framework.",
    "The Kunming–Montreal Framework includes a target to conserve 30 per cent of land and of oceans by 2030.",
    "It made operational a global multilateral benefit-sharing mechanism under the Nagoya Protocol."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. COP17 (October 2026), at the halfway point to 2030, adopted the 'Yerevan Pathway', identifying priorities and areas where progress must speed up, such as aligning national budgets with the Framework. Finance remained deeply contested. The Framework, adopted at COP15 in 2022, has 23 targets, including '30x30' (Target 3). Statement 4 is incorrect: the decision on a global multilateral benefit-sharing mechanism was deferred to COP18.\nSource: Convention on Biological Diversity (cbd.int); IISD Earth Negotiations Bulletin, COP17 summary; Carbon Brief, COP17 key outcomes.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the India State of Forest Report 2023:",
   ["Forest and tree cover together account for about a quarter of India's geographical area.",
    "It is prepared by the Forest Survey of India, Dehradun.",
    "Madhya Pradesh has the largest forest cover by area.",
    "The report is published every two years."]),
  HOW4, "D",
  "All four statements are correct. The report, released in December 2024, put forest and tree cover at 25.17 per cent: forest cover 21.76 per cent and tree cover 3.41 per cent. After Madhya Pradesh, Arunachal Pradesh and Chhattisgarh have the largest forest cover. The assessment uses satellite imagery with field checks. Critics note that plantations and agroforestry count towards cover, and that very dense natural forest has declined in places. The National Forest Policy (1988) aims for one-third of the area under forest or tree cover.\nSource: Forest Survey of India, ISFR 2023; MoEFCC / PIB (December 2024).")
b.add("environment", "climate-change", "HARD",
  si("In 2024, while hearing a case on protecting the Great Indian Bustard, the Supreme Court recognised a right to be free from the adverse effects of climate change.",
     "The Court traced this right to the right to equality under Article 14 and the right to life under Article 21."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In M.K. Ranjitsinh v. Union of India (March 2024), the Court modified its earlier order requiring overhead power lines across a huge area of Rajasthan and Gujarat to be laid underground. It noted the need to balance bustard conservation with India's renewable-energy commitments, and set up an expert committee. The Great Indian Bustard is Critically Endangered, and power-line collisions are a leading cause of its deaths.\nSource: Supreme Court of India, M.K. Ranjitsinh v. Union of India (21 March 2024).")

# ── Science and technology (current) ──
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about ISRO missions approved by the Union Cabinet in 2024:",
   ["Chandrayaan-4 is meant to bring lunar samples back to Earth.",
    "A Venus Orbiter Mission was approved.",
    "The Next Generation Launch Vehicle is designed to be partially reusable."]),
  HOW3, "C",
  "All three statements are correct. Chandrayaan-4 will need docking in orbit, which SpaDeX demonstrated, to combine modules for the return journey. The Venus Orbiter Mission will study the planet's surface, atmosphere and interaction with the Sun. The NGLV, with a reusable first stage, is intended to carry heavier payloads, including Bharatiya Antariksh Station modules, at lower cost. These approvals in September 2024 formed part of India's space vision for 2047.\nSource: PIB, Cabinet decisions (18 September 2024); ISRO.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements about semiconductor manufacturing in India:",
   ["The India Semiconductor Mission was set up in 2021.",
    "Micron Technology's assembly and test facility is located at Sanand, Gujarat.",
    "The Tata Electronics–PSMC fabrication plant is being set up in Karnataka."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Mission, under MeitY's Digital India Corporation, administers incentives covering up to half of project costs for fabs, display fabs, and assembly, testing, marking and packaging (ATMP/OSAT) units. Micron's facility was the first major project approved, in 2023. Statement 3 is incorrect: the Tata–PSMC fab, India's first commercial semiconductor fab, is at Dholera, Gujarat. Other approved units include assembly plants in Gujarat and Assam.\nSource: India Semiconductor Mission (ism.gov.in); PIB, Cabinet decisions (2023–24).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  code2("Consider the following statements about Mission Mausam:",
   ["It was approved by the Union Cabinet in September 2024 to make India more 'weather-ready and climate-smart'.",
    "It is implemented mainly by the Ministry of Agriculture and Farmers Welfare."]),
  CODE2, "A",
  "Only statement 1 is correct. The Mission, with an initial outlay of about ₹2,000 crore over two years, aims to improve the accuracy of forecasts from short-range to seasonal timescales. It plans next-generation radars and satellites, high-performance computers, better earth-system models with AI and machine learning, and research into weather management. Statement 2 is incorrect: it is implemented by the Ministry of Earth Sciences, mainly through the India Meteorological Department, the Indian Institute of Tropical Meteorology (Pune) and the National Centre for Medium Range Weather Forecasting.\nSource: PIB, Cabinet decision on Mission Mausam (11 September 2024); Ministry of Earth Sciences.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements:",
   ["Ayushman Bharat–PM-JAY provides health cover of ₹5 lakh per family per year for hospital care.",
    "In 2024, PM-JAY was extended to all citizens aged 70 and above, irrespective of income.",
    "PM-JAY is implemented by the National Health Authority.",
    "Health and Wellness Centres under Ayushman Bharat have been renamed Ayushman Arogya Mandirs."]),
  HOW4, "D",
  "All four statements are correct. PM-JAY (2018) is fully cashless and portable across India at empanelled hospitals, and covers secondary and tertiary care. The 2024 extension gives senior citizens an Ayushman Vay Vandana card, with an extra ₹5 lakh top-up shared within families already covered. The National Health Authority also runs the Ayushman Bharat Digital Mission (ABHA health IDs). The Ayushman Arogya Mandirs form the primary-care pillar of Ayushman Bharat.\nSource: National Health Authority (nha.gov.in); PIB, Cabinet decision (11 September 2024); Ministry of Health and Family Welfare.")
b.add("science-tech", "space-defence", "MEDIUM",
  code2("Consider the following statements about India's Deep Ocean Mission:",
   ["Its Matsya-6000 submersible is being developed by the National Institute of Ocean Technology, Chennai.",
    "Matsya-6000 is designed as an uncrewed robotic vehicle."]),
  CODE2, "A",
  "Only statement 1 is correct. The Deep Ocean Mission (2021), under the Ministry of Earth Sciences, covers deep-sea mining technology, ocean climate services, biodiversity exploration and offshore energy, and supports the blue economy. Statement 2 is incorrect: under the Samudrayaan project, Matsya-6000 is a crewed submersible designed to carry three people to a depth of 6,000 metres, a capability held by only a few countries. India also holds exploration rights for polymetallic nodules in the Central Indian Ocean Basin under the International Seabed Authority.\nSource: Ministry of Earth Sciences / PIB; National Institute of Ocean Technology.")

# ── International relations ──
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about Bangladesh:",
   ["In the general election of February 2026, the Bangladesh Nationalist Party won a large majority.",
    "Tarique Rahman was sworn in as Prime Minister after that election.",
    "Bangladesh's Parliament is called the Majlis."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The election, overseen by the interim government of Muhammad Yunus, was the first since the 2024 uprising that ended Sheikh Hasina's government. Tarique Rahman, son of former Prime Minister Khaleda Zia, took office on 17 February 2026. Statement 3 is incorrect: Bangladesh's unicameral Parliament is the Jatiya Sangsad. India and Bangladesh share their longest land border (about 4,096 km) and 54 rivers, and the Ganga Waters Treaty was due for renewal in 2026.\nSource: Ministry of External Affairs; Bangladesh Election Commission; news reports (February 2026).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about Nepal:",
   ["Youth-led protests in September 2025 led to the resignation of Prime Minister K.P. Sharma Oli.",
    "Sushila Karki, a former Chief Justice, headed the interim government formed afterwards.",
    "After the election of March 2026, Balendra Shah of the Rastriya Swatantra Party became Prime Minister.",
    "Nepal has a bicameral federal Parliament."]),
  HOW4, "D",
  "All four statements are correct. The 'Gen Z' protests, triggered by a social-media ban and anger over corruption, turned deadly before Parliament was dissolved. Karki became Nepal's first woman Prime Minister. The RSP, founded in 2022, won a landslide, and Shah, a former mayor of Kathmandu, became Prime Minister. Nepal's Federal Parliament has a House of Representatives and a National Assembly under the 2015 Constitution. India and Nepal share an open border under the 1950 Treaty of Peace and Friendship.\nSource: Ministry of External Affairs; Election Commission of Nepal; news reports (2025–26).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements:",
   ["Bulgaria adopted the euro on 1 January 2026.",
    "Croatia adopted the euro in 2023.",
    "All member States of the European Union use the euro."]),
  HOW3, "B",
  "Statements 1 and 2 are correct; Bulgaria became the 21st member of the euro area. Statement 3 is incorrect: of the EU's 27 members, several, including Denmark (which has a legal opt-out), Sweden, Poland, Hungary, Czechia and Romania, still use their own currencies. Euro-area monetary policy is set by the European Central Bank in Frankfurt.\nSource: European Central Bank (press release, 1 January 2026); European Commission.")
b.add("current-affairs", "international-relations", "MEDIUM",
  pairs("Consider the following pairs:", "Leader who took office in 2025 — Office",
   [("Sanae Takaichi", "Prime Minister of Japan"), ("Leo XIV", "Pope"), ("Friedrich Merz", "Chancellor of Germany"), ("Mark Carney", "Prime Minister of Australia")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Sanae Takaichi became Japan's first woman Prime Minister in October 2025. Leo XIV (Robert Prevost), elected in May 2025 after Pope Francis died, is the first Pope from the United States. Friedrich Merz of the CDU became Chancellor in May 2025. Pair 4 is incorrect: Mark Carney, a former governor of the Bank of Canada and the Bank of England, became Prime Minister of Canada in March 2025. Australia's Prime Minister is Anthony Albanese.\nSource: Ministry of External Affairs; official government websites of the respective countries.")
b.add("current-affairs", "international-relations", "MEDIUM",
  pairs("Consider the following pairs:", "Agreement — Year",
   [("Panchsheel Agreement between India and China", "1954"), ("Tashkent Declaration", "1966"),
    ("Indo-Soviet Treaty of Peace, Friendship and Cooperation", "1971"), ("Simla Agreement", "1972")]),
  HOW4, "D",
  "All four pairs are correct. The five principles of peaceful coexistence were first set out in the 1954 agreement on trade with the Tibet region of China. The Tashkent Declaration, mediated by the Soviet Union, ended the 1965 India–Pakistan war; Prime Minister Lal Bahadur Shastri died in Tashkent the day after signing it. The 1971 treaty was signed months before the Bangladesh war. At Simla, India and Pakistan agreed to settle differences bilaterally and to respect the Line of Control.\nSource: Ministry of External Affairs; Bipan Chandra et al., India Since Independence.")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following States:", ["Uttarakhand", "Himachal Pradesh", "Sikkim", "West Bengal"],
        "How many of the above share a border with Nepal?"),
  HOW4, "C",
  "Only three (Uttarakhand, Sikkim and West Bengal) border Nepal. The five Indian States bordering Nepal are Uttarakhand, Uttar Pradesh, Bihar, West Bengal and Sikkim; the border is about 1,750 km long. Himachal Pradesh borders China (Tibet) but not Nepal. The Kalapani–Lipulekh–Limpiyadhura area at the India–Nepal–China trijunction, near Uttarakhand, has been the subject of a boundary dispute since Nepal issued a new map in 2020.\nSource: Ministry of Home Affairs, Department of Border Management; Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  pairs("Consider the following pairs:", "Head of organisation (as of December 2026) — Organisation",
   [("Ngozi Okonjo-Iweala", "World Trade Organization"), ("Kristalina Georgieva", "International Monetary Fund"),
    ("Ajay Banga", "World Bank Group"), ("Tedros Adhanom Ghebreyesus", "World Health Organization")]),
  HOW4, "D",
  "All four pairs are correct. Okonjo-Iweala, a former Nigerian finance minister, is the first woman and first African WTO Director-General, reappointed for a second term from September 2025. Georgieva, of Bulgaria, began a second term as IMF Managing Director in 2024. Ajay Banga, an Indian-born American, became World Bank President in 2023. Tedros, of Ethiopia, is in his second term as WHO Director-General (to 2027). By convention, the IMF has been led by a European and the World Bank by an American.\nSource: Websites of the WTO, IMF, World Bank and WHO.")
b.add("current-affairs", "international-relations", "EASY",
  code2("Consider the following statements about Pravasi Bharatiya Divas:",
   ["It is observed on 9 January, the date in 1915 on which Mahatma Gandhi returned to India from South Africa.",
    "It is observed on 2 October."]),
  CODE2, "A",
  "Only statement 1 is correct. Pravasi Bharatiya Divas, observed since 2003, recognises the contribution of the Indian diaspora, one of the world's largest. Pravasi Bharatiya Samman awards are presented at the convention, now usually held every two years; the 18th convention was held at Bhubaneswar in January 2025. Statement 2 is incorrect: 2 October is Gandhi Jayanti, also observed by the UN as the International Day of Non-Violence.\nSource: Ministry of External Affairs (pbdindia.gov.in).")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following countries:", ["Oman", "Qatar", "Iraq", "Kuwait"],
        "How many of the above are members of the Gulf Cooperation Council?"),
  HOW4, "C",
  "Only three (Oman, Qatar and Kuwait) are members. The GCC, set up in 1981 with its secretariat in Riyadh, has six members: Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain and Oman. Iraq and Iran, though Gulf countries, are not members. The GCC region is home to about 9 million Indians, is a top source of India's remittances and energy imports, and India has been negotiating a free trade agreement with the GCC.\nSource: Ministry of External Affairs, India–GCC relations brief; GCC Secretariat (gcc-sg.org).")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock04_batch03.csv")
