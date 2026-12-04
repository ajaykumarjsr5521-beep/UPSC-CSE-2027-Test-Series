"""GS Paper I, Mock 1, batch 4: fills the blueprint (history and culture, economy, science and technology, international relations)."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m01-b04")

# ── History, art and culture ──
b.add("history", "ancient-india", "EASY",
  pairs("Consider the following pairs:", "Harappan site — Present-day State",
   [("Dholavira", "Gujarat"), ("Rakhigarhi", "Haryana"), ("Kalibangan", "Rajasthan"), ("Lothal", "Gujarat")]),
  HOW4, "D",
  "All four pairs are correct. Dholavira, in the Rann of Kachchh, is known for its water reservoirs and a large signboard inscription, and became a UNESCO World Heritage Site in 2021. Rakhigarhi (Hisar district) is among the largest Harappan sites. Kalibangan, on the dried bed of the Ghaggar, has an early ploughed field and fire altars. Lothal, near the Gulf of Khambhat, has a large brick basin often interpreted as a dockyard, and bead-making workshops.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Bricks, Beads and Bones'; Archaeological Survey of India.")
b.add("history", "ancient-india", "HARD",
  stmts("Consider the following statements about Ashoka's inscriptions:",
   ["Most of them are in Prakrit and written in the Brahmi script.",
    "Inscriptions in the north-west of the subcontinent were written in the Kharosthi script.",
    "Major Rock Edict XIII, which describes the Kalinga war, is found at Dhauli in Kalinga."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Ashoka's inscriptions are mostly in Prakrit in Brahmi; those at Shahbazgarhi and Mansehra (north-west) are in Kharosthi, and some in Afghanistan are in Greek and Aramaic. Statement 3 is incorrect: at Dhauli and Jaugada, in Kalinga itself, Rock Edicts XI–XIII are left out. Instead they carry the two 'Separate Kalinga Edicts', which tell officials to treat people justly. The remorse over the Kalinga war in Edict XIII appears elsewhere, for example at Shahbazgarhi and Girnar.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Kings, Farmers and Towns'; Romila Thapar, Asoka and the Decline of the Mauryas.")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements:",
   ["The monolithic rathas at Mamallapuram were made under the Pallavas.",
    "The Uttaramerur inscriptions describe how village assemblies (sabhas) were constituted under the Cholas.",
    "The Kailasa temple at Ellora was excavated under the Rashtrakutas.",
    "The Brihadeeswara temple at Gangaikondacholapuram was built by Rajaraja I."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The rathas are 7th-century Pallava monuments, mostly from Narasimhavarman I's reign. The 10th-century Uttaramerur inscriptions of Parantaka I lay down the qualifications for sabha members and their selection by lot (kudavolai). The Kailasa temple, cut from a single rock, is credited to the Rashtrakuta king Krishna I. Statement 4 is incorrect: Gangaikondacholapuram and its temple were built by Rajendra I, son of Rajaraja I, who built the Thanjavur temple.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI); Our Pasts II (Class VII), 'New Kings and Kingdoms'.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Vijayanagara empire:",
   ["It was founded in 1336 by Harihara and Bukka.",
    "Krishnadeva Raya belonged to the Sangama dynasty.",
    "Under the amara-nayaka system, military commanders were given territories to govern and had to maintain troops for the king."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The amara-nayakas collected taxes from their territories, kept a force of horses and elephants for the king, and sent him tribute. Statement 2 is incorrect: Krishnadeva Raya (1509–1529) belonged to the Tuluva dynasty. The Sangama dynasty was founded by Harihara and Bukka. The empire was defeated at the battle of Talikota (Rakshasi–Tangadi) in 1565.\nSource: NCERT, Themes in Indian History Part II (Class XII), 'An Imperial Capital: Vijayanagara'.")
b.add("history", "art-culture", "EASY",
  pairs("Consider the following pairs:", "Martial art — State",
   [("Kalaripayattu", "Kerala"), ("Gatka", "Punjab"), ("Thang-Ta", "Manipur"), ("Silambam", "Tamil Nadu")]),
  HOW4, "D",
  "All four pairs are correct. Kalaripayattu is one of the oldest martial traditions of Kerala. Gatka, a stick-and-sword art, is associated with the Sikhs of Punjab. Thang-Ta (the art of the sword and spear) is Manipur's martial art. Silambam, a staff-fighting art, is from Tamil Nadu. Gatka, Kalaripayattu, Thang-Ta and Mallakhamb were included in the Khelo India Youth Games (2021).\nSource: Ministry of Culture; Sports Authority of India / PIB, 'Khelo India Youth Games' (2020).")
b.add("history", "modern-india", "MEDIUM",
  si("Mahatma Gandhi is said to have described the Cripps proposals of 1942 as a 'post-dated cheque'.",
     "The proposals promised dominion status only after the war, and allowed provinces to stay out of the proposed Indian Union."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The Cripps Mission offered a dominion with a constitution-making body only after the Second World War, and let any province refuse to join, which opened the way to partition. Nothing changed immediately in the control of defence. Hence the jibe that it was a cheque payable later. The Congress and the Muslim League both rejected the proposals, and the Quit India Movement followed in August 1942.\nSource: Bipan Chandra et al., India's Struggle for Independence, ch. 35; NCERT, Themes in Indian History Part III (Class XII).")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  code2("Consider the following statements about price indices in India:",
   ["The Consumer Price Index (CPI) is compiled and released by the Reserve Bank of India.",
    "The Wholesale Price Index (WPI) includes the prices of services."]),
  CODE2, "D",
  "Neither statement is correct. The CPI (Rural, Urban and Combined) is compiled by the National Statistics Office of the Ministry of Statistics and Programme Implementation. CPI-Combined is the measure the RBI targets under its inflation-targeting framework. The WPI, compiled by the Office of the Economic Adviser in the Department for Promotion of Industry and Internal Trade, covers goods only (primary articles, fuel and power, and manufactured products), not services.\nSource: MoSPI (mospi.gov.in); Office of the Economic Adviser, DPIIT (eaindustry.nic.in).")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  si("The Deposit Insurance and Credit Guarantee Corporation (DICGC) insures bank deposits up to ₹5 lakh per depositor per bank.",
     "The DICGC is a wholly owned subsidiary of the Reserve Bank of India."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The cover was raised from ₹1 lakh to ₹5 lakh from 4 February 2020, and the DICGC (Amendment) Act, 2021 provides for interim payment within 90 days when a bank is placed under restrictions. Who owns the DICGC does not explain how much it insures; the limit is set under the DICGC Act, 1961.\nSource: DICGC (dicgc.org.in); DICGC Act, 1961 (as amended in 2021).")
b.add("economy", "external-sector", "MEDIUM",
  code2("Consider the following statements:",
   ["The rupee has been convertible on the current account since 1994.",
    "The rupee is fully convertible on the capital account."]),
  CODE2, "A",
  "Only statement 1 is correct. India accepted the obligations of Article VIII of the IMF's Articles of Agreement in August 1994, making the rupee freely convertible for current account transactions such as trade, travel and remittances. Statement 2 is incorrect: capital account transactions, such as foreign borrowing and residents' investment abroad, remain subject to limits under FEMA, 1999, for example the Liberalised Remittance Scheme ceiling.\nSource: Reserve Bank of India; Foreign Exchange Management Act, 1999.")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about Minimum Support Prices (MSP):",
   ["MSPs are recommended by the Commission for Agricultural Costs and Prices (CACP).",
    "The CACP is a statutory body set up under an Act of Parliament.",
    "MSPs have a legal guarantee under an Act of Parliament."]),
  HOW3, "A",
  "Only statement 1 is correct: the CACP recommends MSPs for 22 mandated crops, plus a fair and remunerative price for sugarcane, and the Cabinet Committee on Economic Affairs takes the final decision. Statement 2 is incorrect: the CACP, set up in 1965 as the Agricultural Prices Commission, is an attached office of the Ministry of Agriculture and Farmers Welfare, not a statutory body. Statement 3 is incorrect: MSP is an administrative policy without statutory backing; a legal guarantee has been a long-standing farmers' demand.\nSource: CACP (cacp.da.gov.in); Ministry of Agriculture and Farmers Welfare.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about government securities in India:",
   ["Treasury bills are issued only by the Central Government.",
    "Treasury bills carry no coupon and are issued at a discount to face value.",
    "State governments raise market borrowings through State Development Loans."]),
  HOW3, "C",
  "All three statements are correct. Treasury bills are short-term (91-, 182- and 364-day) instruments of the Central Government; the RBI auctions them on its behalf. They pay no coupon: the investor's return is the difference between the discounted issue price and the face value paid at maturity. States borrow through dated securities called State Development Loans, also auctioned by the RBI.\nSource: Reserve Bank of India, 'Government Securities Market in India – A Primer'.")

# ── Science and technology ──
b.add("science-tech", "biology-health", "EASY",
  si("Antibiotics are not effective against viral infections such as influenza.",
     "Antibiotics act on structures and processes found in bacteria, such as the bacterial cell wall and bacterial ribosomes."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Penicillins block bacterial cell-wall synthesis, and tetracyclines and macrolides target bacterial ribosomes. Viruses have neither; they replicate using the host cell's machinery, so they are treated with antivirals and prevented with vaccines. Prescribing antibiotics for viral illness adds to antimicrobial resistance, a priority in India's National Action Plan on AMR.\nSource: NCERT, Biology (Class XII), 'Human Health and Disease'; WHO, fact sheet on antimicrobial resistance.")
b.add("science-tech", "biology-health", "EASY",
  pairs("Consider the following pairs:", "Disease — Type of pathogen",
   [("Malaria", "Protozoan"), ("Tuberculosis", "Bacterium"), ("Dengue", "Virus"), ("Ringworm", "Fungus")]),
  HOW4, "D",
  "All four pairs are correct. Malaria is caused by Plasmodium (a protozoan) spread by female Anopheles mosquitoes. Tuberculosis is caused by the bacterium Mycobacterium tuberculosis. Dengue is a viral disease spread by Aedes mosquitoes. Ringworm is a fungal skin infection (species of Microsporum, Trichophyton and Epidermophyton), despite its name.\nSource: NCERT, Biology (Class XII), 'Human Health and Disease'.")
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about India's three-stage nuclear power programme:",
   ["The first stage uses pressurised heavy water reactors fuelled by natural uranium.",
    "The second stage uses fast breeder reactors.",
    "The third stage aims to use thorium, of which India has large reserves."]),
  HOW3, "C",
  "All three statements are correct. Homi J. Bhabha planned the programme around India's small uranium and large thorium reserves. PHWRs burn natural uranium and produce plutonium. Fast breeder reactors, such as the 500 MWe Prototype Fast Breeder Reactor at Kalpakkam, use plutonium-based fuel and can breed fissile uranium-233 from a thorium blanket. Third-stage reactors would run on U-233 and thorium.\nSource: Department of Atomic Energy (dae.gov.in); Bharatiya Nabhikiya Vidyut Nigam (BHAVINI).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("Quantum key distribution (QKD) allows two parties to detect an eavesdropper trying to intercept their key.",
     "Measuring a quantum state generally disturbs it."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In QKD, key bits are carried by quantum states such as photon polarisations. An interceptor has to measure them, and measurement disturbs the states, so errors appear that the legitimate users can detect before using the key. Secure quantum communication is one of the four verticals of India's National Quantum Mission (2023–24 to 2030–31).\nSource: Department of Science and Technology, National Quantum Mission (dst.gov.in); NCERT, Physics (Class XII), 'Dual Nature of Radiation and Matter'.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements:",
   ["Changes made by somatic gene therapy are not passed on to the patient's children.",
    "Pluripotent stem cells can give rise to all the cell types of the body.",
    "India's drug regulator approved an indigenously developed CAR-T cell therapy for certain blood cancers in 2023."]),
  HOW3, "C",
  "All three statements are correct. Somatic gene therapy alters non-reproductive cells, so the change is not inherited; germline editing would be inherited and is not permitted for clinical use in India. Pluripotent cells, such as embryonic stem cells and induced pluripotent stem cells, can form any cell type. CDSCO approved NexCAR19, developed by ImmunoACT with IIT Bombay and Tata Memorial Centre, in October 2023 for certain B-cell lymphomas and leukaemias.\nSource: ICMR, National Guidelines for Gene Therapy Product Development and Clinical Trials (2019); PIB / IIT Bombay (October 2023).")
b.add("science-tech", "space-defence", "MEDIUM",
  pairs("Consider the following pairs:", "ISRO mission — Main objective",
   [("Chandrayaan-3", "Soft landing near the lunar south pole"), ("XPoSat", "Study of the polarisation of cosmic X-rays"),
    ("Mars Orbiter Mission", "Orbiting Mars"), ("AstroSat", "Studying the atmospheres of exoplanets")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Chandrayaan-3's lander Vikram touched down near the lunar south pole on 23 August 2023, now National Space Day. XPoSat (January 2024) is India's first X-ray polarimetry mission. The Mars Orbiter Mission (2013) made India the first Asian nation to reach Mars orbit. Pair 4 is incorrect: AstroSat (2015) is India's first multi-wavelength space observatory, observing in ultraviolet, optical and X-ray bands; it is not an exoplanet-atmosphere mission.\nSource: ISRO mission pages (isro.gov.in).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  "Arrange the following types of electromagnetic radiation in increasing order of wavelength:\n1. Infrared\n2. X-rays\n3. Microwaves\n4. Ultraviolet\n\nSelect the correct answer using the code given below:",
  ["2-4-1-3", "4-2-1-3", "2-4-3-1", "4-2-3-1"], "A",
  "The correct order is X-rays (shortest), ultraviolet, infrared, microwaves (longest). The full spectrum in increasing wavelength runs gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves and radio waves. Frequency and photon energy fall in the same order, which is why X-rays and UV can ionise or damage tissue while microwaves and radio waves cannot.\nSource: NCERT, Physics (Class XII), 'Electromagnetic Waves'.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements about fortified and biofortified foods:",
   ["Fortified rice distributed through government schemes is fortified with iron, folic acid and vitamin B12.",
    "Double fortified salt contains iodine and iron.",
    "Golden rice is biofortified with vitamin D."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Under FSSAI's standards, fortified rice kernels add iron, folic acid and vitamin B12 to fight anaemia; the Government has distributed fortified rice through the PDS, PM POSHAN and ICDS. Double fortified salt adds iron to iodised salt. Statement 3 is incorrect: Golden rice is engineered to produce beta-carotene, a precursor of vitamin A, to fight vitamin A deficiency.\nSource: FSSAI, Food Safety and Standards (Fortification of Foods) Regulations, 2018; Department of Food and Public Distribution.")

# ── Environment ──
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following pollutants:", ["Ammonia", "Lead", "Ozone", "Methane"],
        "How many of the above are included in India's National Ambient Air Quality Standards (2009)?"),
  HOW4, "C",
  "Ammonia, lead and ozone are among the 12 pollutants in the NAAQS notified by the Central Pollution Control Board in 2009. The others are PM10, PM2.5, sulphur dioxide, nitrogen dioxide, carbon monoxide, benzene, benzo(a)pyrene, arsenic and nickel. Methane, a greenhouse gas, is not covered by the NAAQS.\nSource: Central Pollution Control Board, National Ambient Air Quality Standards, notification of 18 November 2009.")

# ── International relations ──
b.add("current-affairs", "international-relations", "MEDIUM",
  code2("Consider the following statements:",
   ["The I2U2 grouping consists of India, Israel, the United Arab Emirates and the United States.",
    "The India–Middle East–Europe Economic Corridor (IMEC) was announced on the sidelines of the G20 summit in New Delhi in 2023."]),
  CODE2, "C",
  "Both statements are correct. I2U2, launched in 2021–22, focuses on joint investment in water, energy, transport, space, health and food security. IMEC was announced through a memorandum of understanding signed by India, the US, Saudi Arabia, the UAE, France, Germany, Italy and the EU at the New Delhi G20 summit in September 2023. It envisages a rail and shipping corridor linking India to Europe through the Gulf.\nSource: Ministry of External Affairs (mea.gov.in); White House fact sheet, September 2023.")
b.add("geography", "world-geography", "EASY",
  stmts("Consider the following countries:", ["Eritrea", "Sudan", "Yemen", "Egypt"],
        "How many of the above countries have a coastline on the Red Sea?"),
  HOW4, "D",
  "All four have a Red Sea coastline. The Red Sea is bordered by Egypt, Sudan, Eritrea and Djibouti on the African side, and by Saudi Arabia and Yemen on the Arabian side. It connects to the Gulf of Aden through the Bab-el-Mandeb strait and to the Mediterranean through the Suez Canal. Attacks on shipping in this route since late 2023 have pushed up freight costs for India's trade with Europe.\nSource: Standard atlas; Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the UN Security Council:",
   ["India has served eight terms as a non-permanent member.",
    "Non-permanent members are elected by the General Assembly for two-year terms.",
    "A retiring non-permanent member is eligible for immediate re-election."]),
  HOW3, "B",
  "Statements 1 and 2 are correct: India's most recent term was 2021–22, and ten non-permanent members are elected by a two-thirds majority of the General Assembly, five each year. Statement 3 is incorrect: Article 23(2) of the UN Charter says a retiring member is not eligible for immediate re-election.\nSource: Charter of the United Nations, Article 23; Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "EASY",
  pairs("Consider the following pairs:", "International organisation — Headquarters",
   [("International Maritime Organization", "London"), ("Food and Agriculture Organization", "Rome"),
    ("International Atomic Energy Agency", "Vienna"), ("World Meteorological Organization", "Geneva")]),
  HOW4, "D",
  "All four pairs are correct. The IMO, the UN agency for shipping safety and marine pollution, is in London. The FAO is in Rome, and the IAEA, which promotes peaceful nuclear use and applies safeguards, is in Vienna. The WMO, which coordinates weather, climate and water services, is in Geneva, as are the WHO and the ILO.\nSource: United Nations system directory (un.org).")
b.add("environment", "climate-change", "EASY",
  stmts("Consider the following statements about the International Solar Alliance (ISA):",
   ["It was launched by India and France at COP21 in Paris in 2015.",
    "It is headquartered in Paris.",
    "Since an amendment to its Framework Agreement, membership is open to all member states of the United Nations."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The ISA was launched on 30 November 2015 at COP21. Originally it was meant for countries lying wholly or partly between the Tropics; a 2020 amendment opened membership to all UN member states. Statement 2 is incorrect: the ISA is headquartered in Gurugram, Haryana, making it the first treaty-based intergovernmental organisation headquartered in India.\nSource: International Solar Alliance (isa.int); Ministry of New and Renewable Energy.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock01_batch04.csv")
