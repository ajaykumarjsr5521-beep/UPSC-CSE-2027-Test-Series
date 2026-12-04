"""GS Paper I, Mock 5, batch 4: science and technology, national schemes, international relations."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m05-b04")

# ── Science and technology: space and defence ──
b.add("science-tech", "space-defence", "HARD",
  stmts("Consider the following statements about recent missions of the Polar Satellite Launch Vehicle (PSLV):",
   ["The PSLV-C61 mission of May 2025, carrying the radar imaging satellite EOS-09, failed after a fall in chamber pressure in the third-stage motor.",
    "The PSLV-C62 mission of January 2026, carrying EOS-N1, also failed because of an anomaly in the third stage.",
    "The third stage of the PSLV is powered by the liquid-fuelled Vikas engine."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. PSLV-C61, ISRO's 101st launch, flew normally through the second stage before the third-stage motor lost pressure; EOS-09 (RISAT-1B) was lost. On 12 January 2026, PSLV-C62 suffered a disturbance near the end of the third stage (PS3), and EOS-N1 with its co-passengers did not reach orbit. These were two failures in a row for a vehicle that had failed only twice before since 1993. Statement 3 is incorrect: PS3 is a solid motor (HPS3); the Vikas engine powers the liquid second stage (PS2).\nSource: ISRO, PSLV-C61/EOS-09 and PSLV-C62/EOS-N1 mission pages (isro.gov.in).")
b.add("science-tech", "space-defence", "MEDIUM",
  code2("Consider the following statements about the NVS-02 navigation satellite:",
   ["It was launched by GSLV-F15 in January 2025, the 100th launch from Sriharikota.",
    "Although its orbit-raising engine did not fire, it was later placed in its planned geosynchronous orbit by using its smaller thrusters."]),
  CODE2, "A",
  "Only statement 1 is correct. The GSLV placed NVS-02, a second-generation NavIC satellite, accurately in a geosynchronous transfer orbit on 29 January 2025. Statement 2 is incorrect: the oxidiser valves of the engine meant for orbit raising did not open, and the satellite stayed in an elliptical orbit of about 170 x 37,785 km. An Apex Committee traced the fault to a pyro-valve drive signal that never arrived, probably because of a loose connector contact, and recommended more redundancy. ISRO said it was working on ways to use the satellite for navigation from the elliptical orbit.\nSource: ISRO, GSLV-F15/NVS-02 mission page and 'NVS-02 Spacecraft: On-Orbit Observations and Apex Committee Recommendations' (isro.gov.in).")
b.add("science-tech", "space-defence", "EASY",
  stmts("Consider the following statements about the satellite CMS-03, launched in November 2025:",
   ["It was launched by LVM3 from Sriharikota.",
    "At about 4,400 kg, it was the heaviest communication satellite launched from Indian soil up to then.",
    "It is meant mainly to serve the communication needs of the Indian Navy."]),
  HOW3, "C",
  "All three statements are correct. CMS-03, also called GSAT-7R, was launched on 2 November 2025 on LVM3-M5, the fifth operational flight of ISRO's heaviest rocket, into a geosynchronous transfer orbit. It is a multi-band satellite with C, extended C and Ku band transponders and a design life of about 15 years. The Navy said it would provide secure links between ships, submarines, aircraft and shore centres over the Indian Ocean region. Heavier Indian satellites, such as GSAT-11 and GSAT-24, had to be launched abroad.\nSource: ISRO, LVM3-M5/CMS-03 mission page and brochure; All India Radio News (2 November 2025).")
b.add("science-tech", "space-defence", "HARD",
  pairs("Under the foreign direct investment (FDI) policy for the space sector as amended in 2024, consider the following pairs:", "Activity — FDI allowed under the automatic route",
   [("Satellite manufacturing and operation", "Up to 74 per cent"), ("Launch vehicles and associated systems", "Up to 49 per cent"), ("Creation of spaceports", "Up to 49 per cent"), ("Components and sub-systems for satellites, ground and user segments", "Up to 100 per cent")]),
  HOW4, "D",
  "All four pairs are correct. The Cabinet approved the amendment on 21 February 2024, and it was notified with effect from 16 April 2024. Satellite manufacturing and operation, satellite data products and ground and user segments may receive up to 74 per cent FDI automatically, with government approval beyond that. Launch vehicles and spaceports have a lower automatic limit of 49 per cent, reflecting security concerns about rocket technology. Components and sub-systems may receive 100 per cent FDI automatically. The change follows the Indian Space Policy, 2023, which opened the sector to private firms under IN-SPACe.\nSource: PIB, Cabinet decision amending FDI policy on the space sector (21 February 2024); DPIIT, Consolidated FDI Policy.")

# ── Science and technology: IT and emerging technology ──
b.add("science-tech", "it-emerging-tech", "HARD",
  stmts("Consider the following statements about satellite-based internet (satcom) services in India:",
   ["In 2025, TRAI recommended that spectrum for satcom services be assigned administratively instead of by auction.",
    "TRAI recommended a spectrum charge of 4 per cent of adjusted gross revenue for satcom operators.",
    "Starlink received a GMPCS licence from the Department of Telecommunications in 2025.",
    "The Telecommunications Act, 2023 requires every type of spectrum, including satellite spectrum, to be assigned only by auction."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. TRAI's May 2025 recommendations proposed a five-year assignment, no upfront fee and a 4 per cent AGR charge; the Department of Telecommunications later suggested a higher rate, which TRAI did not accept. Starlink got its licence in June 2025 and authorisation from IN-SPACe in July 2025, after Eutelsat OneWeb and Jio-SES. Statement 4 is incorrect: the 2023 Act makes auction the general rule but lists satellite services among uses for which spectrum may be assigned administratively, since many operators share the same satellite frequencies.\nSource: TRAI, Recommendations on terms and conditions for assignment of spectrum for satellite-based services (May 2025); Telecommunications Act, 2023 (First Schedule); IN-SPACe.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  code2("Consider the following statements about Sanchar Saathi:",
   ["In December 2025, the government withdrew a directive that would have made smartphone makers pre-install the Sanchar Saathi app on new phones.",
    "Sanchar Saathi is run by the Indian Computer Emergency Response Team (CERT-In) under the Ministry of Electronics and Information Technology."]),
  CODE2, "A",
  "Only statement 1 is correct. A directive of 28 November 2025 asked manufacturers to pre-load the app on new handsets and push it to older ones. After objections about privacy and choice, the government said on 3 December 2025 that pre-installation would not be mandatory and that using the app would remain voluntary. Statement 2 is incorrect: Sanchar Saathi is run by the Department of Telecommunications, Ministry of Communications. It lets users block lost or stolen phones, check mobile connections taken in their name and report suspected fraud calls and messages.\nSource: PIB, Ministry of Communications release on Sanchar Saathi (3 December 2025); Department of Telecommunications (sancharsaathi.gov.in).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements about the Research, Development and Innovation (RDI) Scheme approved by the Union Cabinet in July 2025:",
   ["It has a total outlay of ₹1 lakh crore.",
    "A Special Purpose Fund set up within the Anusandhan National Research Foundation (ANRF) holds the scheme's funds.",
    "The Special Purpose Fund lends directly to startups and companies, without any intermediaries.",
    "The Department of Science and Technology is the nodal department."]),
  HOW4, "C",
  "Statements 1, 2 and 4 are correct. Approved on 1 July 2025, the scheme aims to draw private investment into research in sunrise and strategic areas through long-term, low-cost finance, with ₹20,000 crore set aside for 2025-26. Statement 3 is incorrect: funding works in two tiers. The Special Purpose Fund passes money to second-level fund managers, such as alternative investment funds, development finance institutions and NBFCs, which then finance projects. The ANRF Governing Board, chaired by the Prime Minister, sets the direction, and an Empowered Group of Secretaries under the Cabinet Secretary approves sectors and fund managers.\nSource: PIB, Cabinet decision on the RDI Scheme (1 July 2025); Department of Science and Technology (dst.gov.in).")

# ── Current affairs: national schemes and laws ──
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the scheme to promote manufacturing of sintered rare earth permanent magnets, approved in November 2025:",
   ["It has a financial outlay of ₹7,280 crore.",
    "It aims to create 6,000 tonnes a year of rare earth permanent magnet manufacturing capacity.",
    "Beneficiaries need only assemble magnets from imported finished alloys; integrated production from rare earth oxides is not required."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Approved on 26 November 2025, the scheme combines sales-linked incentives for five years with a capital subsidy. Up to five beneficiaries, chosen by global competitive bidding, can each get up to 1,200 tonnes of capacity. It runs for seven years, including two years to set up plants. Statement 3 is incorrect: facilities must be integrated, turning rare earth oxides into metals, alloys and finished magnets. These magnets are used in electric vehicles, wind turbines, electronics and defence, and India depends heavily on imports, mainly from China.\nSource: PIB, Cabinet decision on the rare earth permanent magnet scheme (26 November 2025); Ministry of Heavy Industries.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the National Sports Governance Act, 2025:",
   ["It provides for a National Sports Board with powers to recognise national sports bodies and to suspend their recognition.",
    "Appeals against orders of the National Sports Tribunal set up under it lie to the High Court of the State concerned.",
    "Every recognised national sports body, whether or not it receives government funds, is a public authority under the Right to Information Act.",
    "It received the President's assent in August 2025."]),
  HOW4, "B",
  "Statements 1 and 4 are correct. The Act, assented to on 18 August 2025, also creates a National Sports Election Panel to oversee elections to sports bodies. Statement 2 is incorrect: appeals from the Tribunal, which has a chairperson who is or was a Supreme Court judge or a High Court Chief Justice, go to the Supreme Court (or to the Court of Arbitration for Sport where international rules require). Statement 3 is incorrect: the Act covers only bodies that depend on government funding or support under the RTI Act, which in practice leaves out the BCCI.\nSource: National Sports Governance Act, 2025 (India Code); PRS Legislative Research, Bill Summary; Ministry of Youth Affairs and Sports.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  si("The Jan Vishwas (Amendment of Provisions) Act, 2026 replaces imprisonment for many minor and procedural offences with monetary penalties.",
     "The Jan Vishwas (Amendment of Provisions) Bill, 2026 amended provisions in 79 Central Acts."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The 2025 Bill, introduced in August 2025, was sent to a Select Committee of the Lok Sabha chaired by Tejasvi Surya. After the report, it was withdrawn and a revised Bill was passed by the Lok Sabha on 1 April and the Rajya Sabha on 2 April 2026, amending 784 provisions. The number of laws covered describes the size of the reform; the reason for decriminalisation is to build trust between citizens and the state and reduce fear of jail for small lapses. It follows the Jan Vishwas Act, 2023.\nSource: PRS Legislative Research, Jan Vishwas Bills 2025 and 2026; All India Radio News (1-2 April 2026); PIB.")
b.add("current-affairs", "national-schemes", "HARD",
  pairs("Consider the following pairs about maritime laws enacted in 2025:", "New Act — Older law it replaces",
   [("Bills of Lading Act, 2025", "Indian Bills of Lading Act, 1856"), ("Carriage of Goods by Sea Act, 2025", "Indian Carriage of Goods by Sea Act, 1925"), ("Indian Ports Act, 2025", "Indian Ports Act, 1908"), ("Merchant Shipping Act, 2025", "Indian Merchant Shipping Act, 1923")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. In 2025 Parliament passed five maritime laws, also including the Coastal Shipping Act, to replace colonial-era statutes and bring Indian law in line with international conventions. The Indian Ports Act, 2025 sets up a Maritime State Development Council for coordinated planning. Pair 4 is incorrect: the Merchant Shipping Act, 2025 replaces the Merchant Shipping Act, 1958. The 1923 Act had itself been replaced by the 1958 Act, which was passed after independence to build a national merchant fleet.\nSource: Ministry of Ports, Shipping and Waterways (shipmin.gov.in); India Code; PIB (August 2025).")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the package for shipbuilding and the maritime sector approved by the Union Cabinet in September 2025:",
   ["It has a total outlay of ₹69,725 crore.",
    "It extends the Shipbuilding Financial Assistance Scheme up to 31 March 2036.",
    "It sets up a Maritime Development Fund with a corpus of ₹25,000 crore.",
    "It aims to raise domestic shipbuilding capacity to 4.5 million gross tonnes a year."]),
  HOW4, "D",
  "All four statements are correct. Approved on 24 September 2025, the package has four pillars: domestic capacity, long-term finance, shipyard development and legal and policy reform. The Maritime Development Fund has a ₹20,000 crore Maritime Investment Fund, with 49 per cent government participation, and a ₹5,000 crore Interest Incentivisation Fund to lower the cost of debt. A Shipbuilding Development Scheme supports shipbuilding clusters and shipyard expansion, and a National Shipbuilding Mission will coordinate the schemes. The government expects about 30 lakh jobs.\nSource: PIB, Cabinet decision on shipbuilding and maritime package (24 September 2025); Ministry of Ports, Shipping and Waterways.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  code2("Consider the following statements about the Open Network for Digital Commerce (ONDC):",
   ["It was incorporated as a non-profit (Section 8) company, backed by the Union commerce ministry's industry department (DPIIT).",
    "Like a marketplace platform, ONDC itself holds inventory and sells goods directly to consumers."]),
  CODE2, "A",
  "Only statement 1 is correct. ONDC, incorporated in 2021 as a Section 8 company, is digital public infrastructure for e-commerce, built on open protocols in the same spirit as UPI for payments. A buyer using one participating app can discover and order from a seller listed on a different app, which is meant to reduce dependence on a few large platforms and bring small retailers and kirana stores online. Statement 2 is incorrect: ONDC is a network of open specifications, not a platform; it holds no inventory and does not sell to consumers. Buyer-side and seller-side apps connect through it.\nSource: Department for Promotion of Industry and Internal Trade / PIB; ONDC (ondc.org).")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the Gyan Bharatam Mission:",
   ["It is an initiative of the Ministry of Culture.",
    "It runs alongside the National Mission for Manuscripts, which continues as a separate programme.",
    "Its survey is limited to manuscripts held in government libraries and museums."]),
  HOW3, "A",
  "Only statement 1 is correct. Announced in the Union Budget 2025-26, the Mission was formally launched at an international conference in New Delhi in September 2025, along with a portal for digitised manuscripts. Statement 2 is incorrect: it replaces the National Mission for Manuscripts, set up in 2003. Statement 3 is incorrect: it aims to survey, document, conserve and digitise over one crore manuscripts held by universities, libraries, museums, temples, monasteries and private owners. It also plans to use technology, including AI, to help read and translate old scripts.\nSource: PIB, Ministry of Culture releases on Gyan Bharatam (September 2025); Union Budget 2025-26 speech.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about e-passports in India:",
   ["An e-passport carries an RFID chip and antenna that store the holder's personal and biometric details.",
    "Since May 2025, under Passport Seva Programme Version 2.0, passports issued within India are e-passports.",
    "A version of the programme for Indian missions abroad was rolled out in October 2025.",
    "The government aims to replace all non-chip passports with e-passports by 2035."]),
  HOW4, "D",
  "All four statements are correct. The chip, placed in the back cover, follows standards of the International Civil Aviation Organization, and a gold symbol on the front marks the passport as an e-passport. It makes passports harder to forge and speeds up checks at immigration counters. Passport Seva Programme 2.0 went live across passport offices and post office centres in May 2025, and the Global Passport Seva Programme 2.0 started at embassies and consulates on 28 October 2025. Existing passports stay valid until they expire.\nSource: Ministry of External Affairs, Passport Seva releases (2025); All India Radio News.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  code2("Consider the following statements about DIGIPIN:",
   ["It is a national addressing grid developed by the Department of Posts with IIT Hyderabad and the National Remote Sensing Centre.",
    "It replaces the six-digit postal PIN code, which is to be discontinued."]),
  CODE2, "A",
  "Only statement 1 is correct. DIGIPIN divides India into squares of about 4 m x 4 m and gives each a 10-character alphanumeric code worked out from latitude and longitude. It is open source and can be worked out offline. It is meant to help deliveries, emergency services and government schemes reach exact locations, especially where addresses are unclear. Statement 2 is incorrect: it adds a precise digital layer to existing addresses and does not replace the PIN code, which identifies delivery post offices.\nSource: Department of Posts, Ministry of Communications (indiapost.gov.in, DIGIPIN technical document).")

# ── Current affairs: international relations ──
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about the India–Oman Comprehensive Economic Partnership Agreement (CEPA):",
   ["It was signed in Muscat in December 2025.",
    "It is India's second such agreement with a member of the Gulf Cooperation Council, after the one with the United Arab Emirates.",
    "It came into force in 2026.",
    "For Oman, it is the first bilateral trade agreement since its agreement with the United States in 2006."]),
  HOW4, "D",
  "All four statements are correct. The CEPA was signed on 18 December 2025 during the Prime Minister's visit, and came into force on 1 June 2026. Oman removed duties on about 98 per cent of its tariff lines, covering over 99 per cent of India's exports by value, which helps sectors such as textiles, leather, gems and jewellery and engineering goods. In return, India liberalised duties on most of its tariff lines for Omani goods. The agreement also eases the movement of professionals. The India–UAE CEPA came into force in 2022.\nSource: Ministry of Commerce and Industry / PIB; Ministry of External Affairs, India–Oman joint statement (December 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the India–New Zealand Free Trade Agreement:",
   ["Negotiations were concluded in December 2025, and the agreement was signed in 2026.",
    "It came into force in October 2026.",
    "India opened its market to New Zealand dairy products such as milk, cheese and butter."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The agreement was signed in New Delhi on 27 April 2026 and came into force on 20 October 2026, after both sides ratified it. New Zealand removed duties on all tariff lines for Indian exports, while India cut or removed duties on most New Zealand exports. New Zealand also committed to investment of about USD 20 billion over 15 years and a temporary employment visa pathway for skilled Indians. Statement 3 is incorrect: India kept dairy, along with sugar, spices, edible oils and some other farm goods, out of its market access offer, to protect small farmers.\nSource: Ministry of Commerce and Industry / PIB; New Zealand Ministry of Foreign Affairs and Trade (mfat.govt.nz/indiafta).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about India–Afghanistan relations:",
   ["In October 2025, India upgraded its technical mission in Kabul to the status of an embassy.",
    "The upgrade followed India's formal recognition of the Taliban administration as the government of Afghanistan.",
    "India had kept its embassy in Kabul open without interruption after the Taliban took power in 2021."]),
  HOW3, "A",
  "Only statement 1 is correct. The decision was announced during the visit of the Taliban's foreign minister, Amir Khan Muttaqi, to New Delhi in October 2025, the first such visit since 2021, and took effect on 21 October 2025. Statement 2 is incorrect: India has engaged the Taliban administration and upgraded its mission without formally recognising it. Statement 3 is incorrect: India closed its embassy after the Taliban takeover in August 2021 and reopened a small 'technical team' in Kabul in 2022 to coordinate humanitarian aid such as wheat and medicines.\nSource: Ministry of External Affairs press releases (October 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  si("In September 2025, Pakistan and Saudi Arabia signed a Strategic Mutual Defence Agreement stating that aggression against either country would be treated as aggression against both.",
     "The agreement was signed in Islamabad during a visit by the Saudi Crown Prince to Pakistan."),
  SI, "C",
  "Statement-I is correct, but Statement-II is incorrect. The agreement was signed on 17 September 2025 at the Al-Yamamah Palace in Riyadh by Pakistan's Prime Minister Shehbaz Sharif and Saudi Crown Prince Mohammed bin Salman. It formalised decades of defence ties, including Pakistani training of Saudi forces. It came soon after Israeli strikes on Qatar, though Saudi officials said it was not a response to any single event. India said it would study the implications for its national security and for regional and global stability.\nSource: Ministry of External Affairs, response to media queries (September 2025); Saudi Press Agency joint statement (17 September 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about outcomes of the Indian Prime Minister's visit to Sri Lanka in April 2025:",
   ["India and Sri Lanka signed their first memorandum of understanding on defence cooperation.",
    "India, Sri Lanka and the United Arab Emirates agreed to develop Trincomalee as an energy hub.",
    "The Sampur solar power project, launched during the visit, is in Trincomalee district."]),
  HOW3, "C",
  "All three statements are correct. The defence memorandum is an umbrella framework that makes existing cooperation, such as training of Sri Lankan personnel in India, more structured. The trilateral energy hub may include a multi-product pipeline and the use of the Second World War-era oil tank farm at Trincomalee. The Sampur solar project, about 120 MW, is a joint venture of NTPC and the Ceylon Electricity Board, and replaced a coal plant planned at the same site. Analysts saw the visit as part of India's effort to deepen ties with a key Indian Ocean neighbour.\nSource: Ministry of External Affairs, List of Outcomes: Visit of Prime Minister to Sri Lanka (4-6 April 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Thailand–Cambodia border conflict:",
   ["After clashes in July 2025, a ceasefire was announced in Kuala Lumpur by the Prime Minister of Malaysia as chair of ASEAN.",
    "The Kuala Lumpur Peace Accord between the two countries was signed in October 2025 on the sidelines of the ASEAN Summit.",
    "Fresh fighting later in 2025 ended with another ceasefire agreement in December 2025.",
    "Both Thailand and Cambodia are members of ASEAN."]),
  HOW4, "D",
  "All four statements are correct. The fighting, which began on 24 July 2025, was the worst between the two neighbours in over a decade and displaced many people on both sides. The October accord, signed in the presence of the US President, provided for ASEAN observers, withdrawal of heavy weapons and clearing of landmines. Accusations of new mine-laying led to renewed clashes, and a fresh ceasefire was agreed on 27 December 2025. The dispute goes back to colonial-era maps and includes the area around the Preah Vihear temple.\nSource: ASEAN Secretariat statements (2025); Ministry of External Affairs statements on the Thailand–Cambodia situation; Joint Declaration (Kuala Lumpur, October 2025).")
b.add("current-affairs", "international-relations", "HARD",
  pairs("Consider the following pairs:", "Port — Country",
   [("Kyaukphyu", "Myanmar"), ("Ream", "Thailand"), ("Mongla", "Bangladesh"), ("Gwadar", "Iran")]),
  HOW4, "B",
  "Pairs 1 and 3 are correct. Kyaukphyu, on Ramree Island in Myanmar's Rakhine State, is the starting point of China's oil and gas pipelines to Yunnan and a planned Chinese-funded deep-sea port. Mongla, on the Pasur river near the Sundarbans, is Bangladesh's second-largest port. Pair 2 is incorrect: Ream, a naval base upgraded with Chinese help, is in Cambodia on the Gulf of Thailand. Pair 4 is incorrect: Gwadar is in Balochistan, Pakistan, and is a key part of the China–Pakistan Economic Corridor, not far from Iran's Chabahar.\nSource: NCERT, India: People and Economy (Class XII); Ministry of External Affairs country briefs; atlas.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Colombo Security Conclave:",
   ["India, Sri Lanka and the Maldives were its original members.",
    "Mauritius joined it in 2022.",
    "Bangladesh became its fifth member in 2024.",
    "Its secretariat is in Colombo."]),
  HOW4, "D",
  "All four statements are correct. The grouping grew out of a trilateral maritime security dialogue at the level of National Security Advisers begun in 2011, and was revived and renamed in 2020. Its main areas are maritime safety and security, countering terrorism and radicalisation, fighting trafficking and organised crime, cyber security and humanitarian assistance and disaster relief. Bangladesh was welcomed as a member at a meeting hosted by Mauritius in 2024, and Seychelles has taken part as an observer. For India, it supports a regional approach to security in the Indian Ocean.\nSource: Ministry of External Affairs; Colombo Security Conclave Secretariat; Ministry of Foreign Affairs, Sri Lanka.")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about India–Bhutan connectivity:",
   ["In 2025, India and Bhutan agreed to build rail links from Kokrajhar to Gelephu and from Banarhat to Samtse.",
    "These will be the first railway lines connecting the two countries.",
    "Gelephu is the site of Bhutan's planned 'Gelephu Mindfulness City'."]),
  HOW3, "C",
  "All three statements are correct. The two links, announced in September 2025 at a cost of about ₹4,033 crore funded by India, will connect Assam (Kokrajhar) and West Bengal (Banarhat) to the Bhutanese towns of Gelephu and Samtse. Bhutan, a landlocked country, has had no railway, and depends heavily on Indian ports and roads for trade. The Gelephu Mindfulness City is a special administrative region near the Assam border, announced by King Jigme Khesar Namgyel Wangchuck in December 2023, and the rail link will connect it to India's network.\nSource: Ministry of External Affairs and Ministry of Railways announcements (29 September 2025); All India Radio News.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock05_batch04.csv")
