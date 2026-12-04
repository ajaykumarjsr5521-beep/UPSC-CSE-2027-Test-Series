"""GS Paper I, Mock 2, batch 4: history, polity, geography, economy and international relations."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m02-b04")

# ── History ──
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements:",
   ["Megasthenes came to the court of Chandragupta Maurya as an envoy of Seleucus Nicator.",
    "The Arthashastra is traditionally attributed to Kautilya.",
    "Megasthenes' Indica survives complete in its original Greek text."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Megasthenes stayed at Pataliputra around the end of the fourth century BCE. The Arthashastra, a treatise on statecraft, describes officials such as the samaharta (chief collector of revenue) and the sannidhata (treasurer). Statement 3 is incorrect: the Indica is lost; it is known only from fragments quoted by later writers such as Strabo, Arrian and Diodorus. That is why its picture of Mauryan India, including the 'seven castes', must be used with care.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "Foreign traveller — Ruler or context associated with the visit",
   [("Faxian (Fa-Hien)", "Chandragupta II"), ("Xuanzang (Hiuen Tsang)", "Harshavardhana"),
    ("Yijing (I-Tsing)", "Nalanda mahavihara"), ("Al-Biruni", "Mahmud of Ghazni")]),
  HOW4, "D",
  "All four pairs are correct. Faxian travelled in India in the early fifth century, during the reign of Chandragupta II, though he does not name the king. Xuanzang spent years at Nalanda and attended Harsha's assemblies at Kanauj and Prayaga. Yijing, in the late seventh century, studied at Nalanda and described monastic discipline there. Al-Biruni came in the train of Mahmud of Ghazni and wrote the Kitab-ul-Hind on Indian science, religion and society.\nSource: NCERT, Themes in Indian History Part II (Class XII), 'Through the Eyes of Travellers'; NCERT, Our Pasts (Class VII).")
b.add("history", "medieval-india", "HARD",
  stmts("Consider the following statements about the Cholas:",
   ["The Uttaramerur inscriptions of Parantaka I describe how members of a village sabha were chosen, including by drawing lots.",
    "Rajaraja I led the naval expedition against the Srivijaya kingdom of Southeast Asia.",
    "Gangaikondacholapuram was founded as a capital by Rajaraja I."]),
  HOW3, "A",
  "Only statement 1 is correct. The Uttaramerur inscriptions (early tenth century) lay down qualifications for members of the brahmadeya village's sabha, and describe choosing them by putting names on palm leaves in a pot (kudavolai). Statements 2 and 3 are incorrect: both are achievements of Rajendra I, Rajaraja's son. He led the expedition to Srivijaya around 1025 CE, and he founded Gangaikondacholapuram after his northern campaign to the Ganga. Rajaraja I is best known for the Brihadisvara temple at Thanjavur.\nSource: NCERT, Our Pasts II (Class VII), 'New Kings and Kingdoms'; K.A. Nilakanta Sastri, A History of South India.")
b.add("history", "medieval-india", "MEDIUM",
  si("Alauddin Khalji fixed the prices of grain and other goods in the markets of Delhi.",
     "Alauddin Khalji wanted to maintain a large standing army, paid in cash, to meet the threat of Mongol invasions."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. According to Ziauddin Barani, the price controls let soldiers live on modest cash salaries, so the Sultan could keep a large army without exhausting the treasury. To supply grain at fixed prices, land revenue in the Doab was collected in kind, and markets were supervised by officers (shahna-i-mandi) and informers.\nSource: NCERT, Our Pasts II (Class VII), 'The Delhi Sultans'; Satish Chandra, Medieval India Part I.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about Akbar:",
   ["He built the Ibadat Khana at Fatehpur Sikri for religious discussions.",
    "He abolished the jizya.",
    "In 1579, a declaration (mahzar) was issued recognising his authority to decide disputed questions of religious law.",
    "The Akbarnama was written by Abdul Qadir Badauni."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The Ibadat Khana (1575) was opened in stages to scholars of different faiths, which led Akbar towards sulh-i-kul (universal peace). Jizya was abolished in 1564, and the mahzar of 1579 was signed by leading ulama. Statement 4 is incorrect: the Akbarnama, including the Ain-i-Akbari, was written by Abul Fazl. Badauni wrote the Muntakhab-ut-Tawarikh, which was critical of Akbar's religious policy.\nSource: NCERT, Themes in Indian History Part II (Class XII), 'Kings and Chronicles'.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Leader in the revolt of 1857 — Centre of activity",
   [("Begum Hazrat Mahal", "Lucknow"), ("Kunwar Singh", "Jagdishpur (Bihar)"),
    ("Nana Saheb", "Kanpur"), ("Khan Bahadur Khan", "Bareilly")]),
  HOW4, "D",
  "All four pairs are correct. Begum Hazrat Mahal led the resistance in Awadh in the name of her son Birjis Qadr. Kunwar Singh, an elderly zamindar of Jagdishpur near Arrah, fought a long guerrilla campaign. Nana Saheb, adopted son of the last Peshwa Baji Rao II, led at Kanpur. Khan Bahadur Khan, a descendant of the Rohilla chiefs, set up a government at Bareilly.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Rebels and the Raj'; Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "EASY",
  si("At its Lahore session in December 1929, the Indian National Congress adopted Purna Swaraj (complete independence) as its goal.",
     "The Lahore session of 1929 was presided over by Jawaharlal Nehru."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The resolution followed the failure of the Nehru Report's demand for dominion status within a year (the deadline set at Calcutta in 1928), together with the Simon Commission boycott and rising youth radicalism. 26 January 1930 was observed as Independence Day, which is why the Constitution came into force on 26 January 1950. Nehru's presidency is a fact about the session, not the reason for the resolution.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about the Cabinet Mission (1946):",
   ["Its members were Lord Pethick-Lawrence, Sir Stafford Cripps and A.V. Alexander.",
    "It proposed that a Constituent Assembly be elected by the members of the provincial legislative assemblies.",
    "It proposed partitioning British India into two dominions, India and Pakistan."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Constituent Assembly, elected in July–August 1946 by the provincial assemblies, first met on 9 December 1946. Statement 3 is incorrect: the Mission rejected a separate sovereign Pakistan. It proposed a loose Union handling defence, foreign affairs and communications, with provinces grouped into sections A, B and C. Partition into two dominions came with the Mountbatten Plan of 3 June 1947.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Understanding Partition' and 'Framing the Constitution'.")
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Cave site — Religious tradition of its caves",
   [("Ajanta", "Buddhist"), ("Ellora", "Buddhist, Brahmanical and Jain"),
    ("Elephanta", "Mainly Shaiva"), ("Udayagiri–Khandagiri (Odisha)", "Jain")]),
  HOW4, "D",
  "All four pairs are correct. Ajanta's caves (second century BCE to fifth century CE) are Buddhist chaityas and viharas, famous for their murals. Ellora's 34 caves include the monolithic Kailasa temple (Rashtrakuta, Krishna I) alongside Buddhist and Jain caves. Elephanta's main cave holds the Sadashiva (Maheshmurti) image. Udayagiri–Khandagiri near Bhubaneswar was excavated for Jain monks; the Hathigumpha inscription of Kharavela is there. Ajanta, Ellora and Elephanta are UNESCO World Heritage Sites.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI); Archaeological Survey of India.")

# ── Polity ──
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about Fundamental Duties:",
   ["They were added on the recommendation of the Swaran Singh Committee.",
    "The duty of parents or guardians to provide opportunities for education to children aged six to fourteen was added by the 86th Amendment.",
    "They are not directly enforceable by courts.",
    "They apply to citizens and foreigners alike."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The 42nd Amendment (1976) inserted Article 51A with ten duties, and the 86th Amendment (2002) added the eleventh, alongside Article 21A. Courts have used the duties to interpret laws and to judge whether restrictions on rights are reasonable, but there is no direct legal remedy for their breach. Statement 4 is incorrect: Article 51A speaks only of 'every citizen of India'. Some Fundamental Rights, by contrast, such as Articles 14 and 21, also protect foreigners.\nSource: Constitution of India, Article 51A; M. Laxmikanth, Indian Polity.")
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about the pardoning powers under Articles 72 and 161:",
   ["The Governor of a State can pardon a sentence of death.",
    "The President can grant pardon in cases of punishment by a court-martial.",
    "The President exercises the pardoning power in his or her personal discretion, without the advice of the Council of Ministers."]),
  HOW3, "A",
  "Only statement 2 is correct; only the President has this power (Article 72(1)(a)). Statement 1 is incorrect: a Governor may suspend, remit or commute a death sentence but cannot pardon it; that is reserved to the President. Statement 3 is incorrect: in Maru Ram (1980) and Kehar Singh (1989), the Supreme Court held that the power is exercised on the advice of the Council of Ministers, and that the decision is open to limited judicial review for arbitrariness or mala fides (Epuru Sudhakar, 2006).\nSource: Constitution of India, Articles 72 and 161; M. Laxmikanth, Indian Polity.")

# ── Geography ──
b.add("geography", "physical-geography", "HARD",
  si("A positive Indian Ocean Dipole tends to favour the Indian summer monsoon.",
     "During a positive Indian Ocean Dipole, the western Indian Ocean is warmer than the eastern Indian Ocean near Indonesia."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Warmer waters in the western Indian Ocean boost convection and moisture flow towards the subcontinent, while the cooler east suppresses rainfall over Indonesia and Australia. A positive IOD can offset the drying effect of El Niño, as in 1997 and 2019. The IMD now forecasts both ENSO and IOD before each monsoon season.\nSource: India Meteorological Department; NCERT, Contemporary India I (Class IX), 'Climate'.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Lake — State/UT",
   [("Wular", "Jammu and Kashmir"), ("Loktak", "Manipur"), ("Sambhar", "Rajasthan"), ("Chilika", "Andhra Pradesh")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Wular, fed by the Jhelum, is one of Asia's largest freshwater lakes. Loktak is known for phumdis (floating vegetation mats) and Keibul Lamjao, the only floating national park, home of the sangai deer. Sambhar is India's largest inland saline lake. Pair 4 is incorrect: Chilika, Asia's largest brackish-water lagoon and India's first Ramsar site, along with Keoladeo (1981), is in Odisha. Pulicat lies on the Andhra Pradesh–Tamil Nadu border.\nSource: NCERT, India: Physical Environment (Class XI); Ramsar Sites Information Service.")
b.add("geography", "world-geography", "MEDIUM",
  pairs("Consider the following pairs:", "River — Water body into which it drains",
   [("Danube", "Black Sea"), ("Rhine", "North Sea"), ("Volga", "Caspian Sea"), ("Mekong", "South China Sea")]),
  HOW4, "D",
  "All four pairs are correct. The Danube flows through or along ten countries, more than any other river, and forms a delta in Romania and Ukraine. The Rhine reaches the North Sea through the Netherlands. The Volga, Europe's longest river, drains into the landlocked Caspian Sea, which makes it part of an inland drainage basin. The Mekong, rising in Tibet, forms its delta in southern Vietnam.\nSource: NCERT, Fundamentals of Physical Geography (Class XI); atlas.")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  code2("Consider the following statements:",
   ["Payments banks cannot lend.",
    "Small finance banks must lend at least 40 per cent of their adjusted net bank credit to priority sectors, the same as universal commercial banks."]),
  CODE2, "A",
  "Only statement 1 is correct. Payments banks, licensed from 2015 on the Nachiket Mor Committee's recommendation, may accept deposits (currently up to ₹2 lakh per customer) and offer remittances, but they cannot lend or issue credit cards. Statement 2 is incorrect: small finance banks must lend 75 per cent of their adjusted net bank credit to priority sectors, much more than the 40 per cent required of universal banks, because their purpose is to reach small businesses, small farmers and the unorganised sector.\nSource: Reserve Bank of India, Guidelines for Licensing of Payments Banks and Small Finance Banks; Master Directions on Priority Sector Lending.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following receipts of the Union government:", ["Disinvestment proceeds", "Recovery of loans given to States", "Market borrowings", "Loans received from foreign governments and multilateral institutions"],
        "How many of the above are capital receipts?"),
  HOW4, "D",
  "All four are capital receipts. A receipt is a capital receipt if it either creates a liability (borrowings, external loans) or reduces an asset (disinvestment, recovery of loans). Revenue receipts, such as taxes, interest receipts, dividends and fees, do neither. Borrowings are the largest capital receipt and finance the fiscal deficit. Fiscal deficit equals total expenditure minus revenue receipts and non-debt capital receipts (recoveries of loans and disinvestment).\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Government Budget and the Economy'; Union Budget, 'Budget at a Glance'.")

# ── International relations ──
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements:",
   ["India and the European Union announced the conclusion of negotiations on a free trade agreement in January 2026.",
    "The European Union is a customs union with a common external tariff.",
    "The definitive phase of the EU's Carbon Border Adjustment Mechanism, under which importers must surrender certificates for embedded emissions, began in January 2026."]),
  HOW3, "C",
  "All three statements are correct. The India–EU summit in New Delhi in January 2026 announced the conclusion of FTA negotiations, which had been relaunched in 2022 after a long pause; legal scrubbing and ratification were to follow. Because the EU is a customs union, member states cannot sign separate trade agreements. CBAM's transitional reporting phase ran from October 2023 to December 2025. Its definitive phase, covering steel, aluminium, cement, fertilisers, hydrogen and electricity, affects Indian exporters of steel and aluminium in particular.\nSource: Ministry of Commerce and Industry / PIB (January 2026); European Commission, Taxation and Customs Union (CBAM).")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following countries:", ["Australia", "South Korea", "Canada", "Italy"],
        "How many of the above are members of the Group of Seven (G7)?"),
  HOW4, "B",
  "Only two (Canada and Italy) are G7 members. The G7 comprises Canada, France, Germany, Italy, Japan, the United Kingdom and the United States, with the European Union also taking part. Russia's membership (G8) was suspended in 2014. Australia, South Korea and India have often been invited to G7 summits as outreach partners but are not members. All four countries listed are members of the G20.\nSource: Ministry of External Affairs; G7 presidency websites.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Indian Ocean Rim Association (IORA):",
   ["Its Secretariat is in Mauritius.",
    "India is a founding member.",
    "Pakistan is a member."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. IORA was launched in 1997 at Mauritius and has its Secretariat at Ebene, Mauritius. Its members are coastal states of the Indian Ocean, including India, Australia, South Africa, Indonesia, Iran and the UAE. Its priority areas include maritime safety and security, the blue economy and disaster risk management. Statement 3 is incorrect: Pakistan is not a member; decisions are taken by consensus, and India has not supported its entry.\nSource: Indian Ocean Rim Association (iora.int); Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the North Atlantic Treaty Organization (NATO):",
   ["Finland joined NATO in 2023.",
    "Sweden joined NATO in 2024.",
    "Article 5 of the North Atlantic Treaty treats an armed attack on one member as an attack on all.",
    "NATO's headquarters is in Brussels."]),
  HOW4, "D",
  "All four statements are correct. Both Nordic states gave up long-standing military non-alignment after Russia's full-scale invasion of Ukraine in 2022: Finland joined in April 2023 and Sweden in March 2024, bringing membership to 32. Article 5 has been invoked only once, after the attacks of 11 September 2001. NATO's headquarters is in Brussels, and its military command (SHAPE) is at Mons, Belgium.\nSource: NATO (nato.int); Ministry of External Affairs briefs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements:",
   ["India is not a party to the 1951 Convention relating to the Status of Refugees or its 1967 Protocol.",
    "The Office of the UN High Commissioner for Refugees (UNHCR) is headquartered in New York.",
    "India has a dedicated national law that defines refugees and governs the grant of asylum."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: UNHCR, set up in 1950, is headquartered in Geneva. Statement 3 is incorrect: India has no specific refugee law. Refugees are dealt with case by case under general laws such as the Foreigners Act (now consolidated in the Immigration and Foreigners Act, 2025) and administrative policies. Courts have nonetheless applied Article 21 and the principle of non-refoulement in some cases.\nSource: UNHCR (unhcr.org); Ministry of Home Affairs; Immigration and Foreigners Act, 2025.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following countries:", ["Kyrgyzstan", "Tajikistan", "Turkmenistan", "China"],
        "How many of the above share a land border with Afghanistan?"),
  HOW4, "C",
  "Only three (Tajikistan, Turkmenistan and China) share a border with Afghanistan. Afghanistan's neighbours are Pakistan, Iran, Turkmenistan, Uzbekistan, Tajikistan and China; the border with China runs along the narrow Wakhan Corridor. Kyrgyzstan does not border Afghanistan, being separated from it by Tajikistan's Gorno-Badakhshan region. India claims a border with Afghanistan through Gilgit-Baltistan, which is under Pakistan's illegal occupation.\nSource: Ministry of External Affairs; atlas.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about India–Bangladesh water sharing:",
   ["The Ganga Waters Treaty was signed in 1996 for a period of thirty years.",
    "The treaty governs the sharing of water at Farakka during the lean season, from January to May.",
    "A treaty on sharing the waters of the Teesta was signed in 2011."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Ganga Waters Treaty of December 1996 runs for 30 years and was due for renewal in December 2026, which made its renegotiation a live issue in 2026. It sets a formula for sharing the flow at Farakka barrage from 1 January to 31 May. Statement 3 is incorrect: a Teesta agreement was ready in 2011 but was not signed, because West Bengal objected. India and Bangladesh share 54 rivers.\nSource: Ministry of External Affairs; Ministry of Jal Shakti; Ganges Water Sharing Treaty, 1996.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following countries:", ["United Arab Emirates", "Bahrain", "Morocco", "Saudi Arabia"],
        "How many of the above normalised relations with Israel under the Abraham Accords in 2020?"),
  HOW4, "C",
  "Only three (the UAE, Bahrain and Morocco) did. The UAE and Bahrain signed in September 2020 and Morocco followed in December 2020; Sudan agreed in principle in early 2021. Saudi Arabia has not normalised relations and links any such step to progress on a Palestinian state. The Accords helped make groupings such as I2U2 and the India–Middle East–Europe Economic Corridor possible.\nSource: Ministry of External Affairs briefs; US Department of State, Abraham Accords.")
b.add("current-affairs", "international-relations", "EASY",
  pairs("Consider the following pairs:", "Military exercise — Participants",
   [("Malabar", "India, the United States, Japan and Australia"), ("Garuda", "Air forces of India and France"),
    ("Varuna", "Navies of India and France"), ("Mitra Shakti", "Armies of India and Sri Lanka")]),
  HOW4, "D",
  "All four pairs are correct. Malabar began in 1992 as an India–US naval exercise; Japan became a permanent participant in 2015 and Australia rejoined in 2020, so all four Quad countries take part. Garuda (air) and Varuna (naval) are with France, which also holds Shakti (army) with India. Mitra Shakti is the India–Sri Lanka army exercise.\nSource: Ministry of Defence / PIB.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock02_batch04.csv")
