"""GS Paper I, Mock 1, batch 1 (the reviewed pilot): 25 static questions. Run directly to write a CSV, or import Q."""
import csv, collections, sys
HOW3 = ["Only one", "Only two", "All three", "None"]
HOW4 = ["Only one", "Only two", "Only three", "All four"]
SI = ["Both Statement-I and Statement-II are correct and Statement-II explains Statement-I",
      "Both Statement-I and Statement-II are correct, but Statement-II does not explain Statement-I",
      "Statement-I is correct, but Statement-II is incorrect",
      "Statement-I is incorrect, but Statement-II is correct"]
def stmts(intro, items, q="How many of the above statements are correct?"):
    return intro + "\n" + "\n".join(f"{i+1}. {s}" for i, s in enumerate(items)) + "\n\n" + q
def si(s1, s2):
    return f"Consider the following statements:\nStatement-I: {s1}\nStatement-II: {s2}\n\nWhich one of the following is correct in respect of the above statements?"
def pairs(intro, head, items):
    return intro + "\n" + head + "\n" + "\n".join(f"{i+1}. {a} — {b}" for i, (a, b) in enumerate(items)) + "\n\nHow many of the above pairs are correctly matched?"
Q = []
def add(subject, topic, diff, stem, choices, correct, expl):
    Q.append(dict(subject=subject, topic=topic, difficulty=diff, stem=stem, choices=choices, correct=correct, explanation=expl))

# ── Polity ──
add("polity","constitutional-bodies","MEDIUM",
  stmts("Consider the following statements about the Finance Commission of India:",
   ["Article 280 requires the President to constitute it at the expiration of every fifth year, or earlier if the President considers it necessary.",
    "Its recommendations on sharing taxes between the Union and the States are binding on the Union Government.",
    "The Constitution itself lays down the qualifications of its Chairman and members."]),
  HOW3,"A",
  "Statement 1 is correct: Article 280(1) provides for a Finance Commission within two years of the commencement of the Constitution and thereafter at the expiration of every fifth year or earlier. Statement 2 is incorrect: its recommendations are advisory; under Article 281 the President lays them before Parliament with an explanatory memorandum on the action taken. Statement 3 is incorrect: Article 280(2) leaves the qualifications to Parliament, which prescribed them in the Finance Commission (Miscellaneous Provisions) Act, 1951. Only one statement is correct.\nSource: Constitution of India, Articles 280 and 281.")
add("polity","parliament-executive","EASY",
  si("A Money Bill cannot be introduced in the Rajya Sabha.",
     "If a question arises whether a Bill is a Money Bill, the decision of the Speaker of the Lok Sabha is final."),
  SI,"B",
  "Both statements are correct. Article 109(1) bars the introduction of a Money Bill in the Council of States. Article 110(3) makes the Speaker's decision on whether a Bill is a Money Bill final. But the Speaker's power to certify a Bill does not explain why it must start in the Lok Sabha; that rule reflects the Lok Sabha's primacy in financial matters as the directly elected House to which the Council of Ministers is responsible (Article 75(3)).\nSource: Constitution of India, Articles 75, 109 and 110.")
add("polity","constitution-framework","EASY",
  pairs("Consider the following pairs:","Article of the Constitution — Subject",
   [("Article 21A","Free and compulsory education for children aged 6 to 14"),
    ("Article 40","Organisation of village panchayats"),
    ("Article 48A","Protection of monuments and places of national importance"),
    ("Article 51A","Fundamental Duties")]),
  HOW4,"C",
  "Pairs 1, 2 and 4 are correct. Article 21A (86th Amendment, 2002) makes elementary education a Fundamental Right. Article 40 directs the State to organise village panchayats. Article 51A lists the Fundamental Duties (42nd Amendment, 1976). Pair 3 is incorrect: Article 48A (42nd Amendment) concerns protecting and improving the environment and safeguarding forests and wildlife; monuments of national importance are covered by Article 49.\nSource: Constitution of India, Parts III, IV and IVA.")
add("polity","parliament-executive","MEDIUM",
  stmts("Consider the following statements about the Tenth Schedule of the Constitution:",
   ["It was added by the Constitution (Fifty-second Amendment) Act, 1985.",
    "A nominated member of a House is disqualified if he or she joins a political party within six months of taking his or her seat.",
    "The Presiding Officer's decision on a question of disqualification is subject to judicial review."]),
  HOW3,"B",
  "Statement 1 is correct: the anti-defection provisions were added by the 52nd Amendment, 1985. Statement 2 is incorrect: under paragraph 2(3), a nominated member is disqualified only for joining a party after six months from taking the seat; joining within six months is allowed. Statement 3 is correct: in Kihoto Hollohan v. Zachillhu (1992), the Supreme Court held that the Presiding Officer acts as a tribunal and the decision is open to judicial review. Two statements are correct.\nSource: Constitution of India, Tenth Schedule; Kihoto Hollohan v. Zachillhu, 1992 Supp (2) SCC 651.")
add("polity","local-governance","MEDIUM",
  stmts("Consider the following statements about Part IX of the Constitution (Panchayats):",
   ["Not less than one-third of the seats to be filled by direct election in every panchayat must be reserved for women.",
    "Elections to panchayats are conducted by the State Election Commission, whose State Election Commissioner is appointed by the Governor.",
    "Part IX applies to the Scheduled Areas of the Fifth Schedule automatically, without any law of Parliament."]),
  HOW3,"B",
  "Statement 1 is correct: Article 243D(3) reserves not less than one-third of directly elected seats for women, including seats reserved for SC and ST women. Statement 2 is correct: Article 243K vests superintendence of panchayat elections in a State Election Commission, with the Commissioner appointed by the Governor. Statement 3 is incorrect: Article 243M(1) says Part IX does not apply to Scheduled Areas; Parliament extended it to Fifth Schedule areas, with modifications, through the Panchayats (Extension to the Scheduled Areas) Act, 1996 (PESA). Two statements are correct.\nSource: Constitution of India, Articles 243D, 243K and 243M; PESA, 1996.")

# ── History, art and culture ──
add("history","ancient-india","MEDIUM",
  pairs("Consider the following pairs:","Buddhist Council — Venue",
   [("First Council","Rajagriha"),("Second Council","Pataliputra"),("Third Council","Pataliputra"),("Fourth Council","Kundalavana, Kashmir")]),
  HOW4,"C",
  "Pairs 1, 3 and 4 are correct. The First Council met at Rajagriha (Saptaparni cave) soon after the Buddha's death, under Ajatashatru. The Third Council met at Pataliputra under Ashoka, presided over by Moggaliputta Tissa. The Fourth Council met at Kundalavana in Kashmir under Kanishka, presided over by Vasumitra. Pair 2 is incorrect: the Second Council met at Vaishali, about a century after the Buddha's death, under Kalashoka.\nSource: NCERT, Themes in Indian History Part I (Class XII); Buddhist tradition as summarised in standard histories of ancient India.")
add("history","modern-india","EASY",
  si("Under the Permanent Settlement, the land revenue demand on zamindars was fixed in perpetuity.",
     "The Permanent Settlement was introduced in Bengal in 1793 by Lord Wellesley."),
  SI,"C",
  "Statement-I is correct: the Permanent Settlement fixed the revenue to be paid by zamindars for ever, to secure a regular revenue for the Company and to encourage zamindars to invest in improving land. Statement-II is incorrect: the Settlement was introduced in Bengal (with Bihar and Orissa) in 1793 under Governor-General Lord Cornwallis. Lord Wellesley became Governor-General only in 1798.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Colonialism and the Countryside'.")
add("history","modern-india","MEDIUM",
  stmts("Consider the following statements about the Government of India Act, 1935:",
   ["It provided for an All-India Federation of British Indian provinces and princely states, which never came into being.",
    "It replaced provincial dyarchy with provincial autonomy.",
    "Dyarchy at the Centre, provided for by the Act, came into operation in 1937."]),
  HOW3,"B",
  "Statements 1 and 2 are correct. The federation depended on princely states acceding, which did not happen, so it never came into being. Provincial autonomy replaced dyarchy in the provinces, and elections under the Act were held in 1937. Statement 3 is incorrect: dyarchy at the Centre was part of the federal scheme and was never put into operation; the Centre continued to work under the 1919 framework.\nSource: NCERT, Themes in Indian History Part III (Class XII); Government of India Act, 1935.")
add("history","art-culture","MEDIUM",
  pairs("Consider the following pairs:","Temple — Architectural style",
   [("Kandariya Mahadeva temple, Khajuraho","Nagara"),("Brihadeeswara temple, Thanjavur","Dravida"),("Virupaksha temple, Pattadakal","Dravida"),("Lingaraja temple, Bhubaneswar","Nagara (Kalinga school)")]),
  HOW4,"D",
  "All four pairs are correct. The Kandariya Mahadeva temple (Chandela) is a classic Nagara temple with a cluster of rising shikharas. The Brihadeeswara temple (Rajaraja I, Chola) and the Virupaksha temple at Pattadakal (Chalukya, 8th century) are Dravida temples with vimanas. The Lingaraja temple (11th century) belongs to the Kalinga school, the Odishan variant of the Nagara style, whose curvilinear tower is called a rekha deul.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI), 'Temple Architecture and Sculpture'.")
add("history","medieval-india","MEDIUM",
  si("Saints of the Suhrawardi order refused grants and patronage from the Delhi Sultans.",
     "Chishti saints, such as Shaikh Nizamuddin Auliya, generally kept their distance from the royal court."),
  SI,"D",
  "Statement-I is incorrect: unlike the Chishtis, the Suhrawardis (prominent in Multan and Sindh) accepted state patronage, grants and even official posts. Statement-II is correct: Chishti saints generally avoided the court and refused state service. Nizamuddin Auliya of Delhi, for example, is remembered for keeping away from successive Sultans while drawing disciples from every class.\nSource: NCERT, Themes in Indian History Part II (Class XII), 'Bhakti–Sufi Traditions'.")

# ── Geography ──
add("geography","indian-geography","EASY",
  stmts("Consider the following rivers:",["Mahi","Sabarmati","Narmada","Tapi"],
        "How many of the above rivers drain into the Arabian Sea?"),
  HOW4,"D",
  "All four are west-flowing rivers that drain into the Arabian Sea. The Sabarmati and the Mahi enter the Gulf of Khambhat. The Narmada (rising at Amarkantak) and the Tapi (rising near Multai in the Satpura region) flow west through rift valleys into the Arabian Sea; the Narmada estuary is near Bharuch and the Tapi meets the sea near Surat. Most large peninsular rivers, such as the Godavari, Krishna and Penner, flow east into the Bay of Bengal.\nSource: NCERT, India: Physical Environment (Class XI), 'Drainage System'.")
add("geography","indian-geography","MEDIUM",
  si("Coastal Tamil Nadu receives a large share of its annual rainfall between October and December.",
     "The north-east monsoon winds pick up moisture while crossing the Bay of Bengal before reaching the Coromandel coast."),
  SI,"A",
  "Both statements are correct, and Statement-II explains Statement-I. The south-west monsoon gives little rain to the Tamil Nadu coast, which lies in the rain shadow of the Western Ghats and runs parallel to the Bay of Bengal branch. During the retreating monsoon season, north-easterly winds gather moisture over the Bay of Bengal and bring heavy rain to the Coromandel coast, so places such as Chennai get much of their rain in October–December.\nSource: NCERT, India: Physical Environment (Class XI), 'Climate'.")
add("geography","world-geography","EASY",
  pairs("Consider the following pairs:","Strait — Water bodies it connects",
   [("Strait of Hormuz","Persian Gulf and Gulf of Oman"),("Bab-el-Mandeb","Red Sea and Gulf of Aden"),("Strait of Malacca","Andaman Sea and South China Sea"),("Strait of Gibraltar","Mediterranean Sea and Black Sea")]),
  HOW4,"C",
  "Pairs 1, 2 and 3 are correct. Pair 4 is incorrect: the Strait of Gibraltar connects the Mediterranean Sea with the Atlantic Ocean. The Black Sea is linked to the Mediterranean through the Bosporus, the Sea of Marmara and the Dardanelles.\nSource: Standard atlas (e.g. Oxford School Atlas).")
add("geography","indian-geography","EASY",
  stmts("Consider the following statements about soils of India:",
   ["Black soils are generally rich in lime, iron, magnesia and potash but poor in phosphorus, nitrogen and organic matter.",
    "Laterite soils develop under high temperature and heavy rainfall, which cause intense leaching.",
    "Khadar alluvium is older than bhangar alluvium."]),
  HOW3,"B",
  "Statements 1 and 2 are correct, as described by NCERT. Statement 3 is incorrect: khadar is the newer alluvium, renewed by floods every year in the flood plains. Bhangar is the older alluvium on higher ground, often containing kankar.\nSource: NCERT, India: Physical Environment (Class XI), 'Soils'; Contemporary India II (Class X), 'Resources and Development'.")

# ── Environment ──
add("environment","conservation-laws","MEDIUM",
  stmts("Consider the following statements about protected areas under the Wild Life (Protection) Act, 1972:",
   ["A State Government may declare private or community land as a community reserve.",
    "Grazing of livestock is not permitted in a National Park.",
    "Tiger reserves are notified by the National Tiger Conservation Authority."]),
  HOW3,"B",
  "Statement 1 is correct: section 36C allows a State Government to declare private or community land, not within a national park, sanctuary or conservation reserve, as a community reserve where the community or individuals volunteer. Statement 2 is correct: section 35(7) prohibits grazing of livestock in a National Park. Statement 3 is incorrect: under section 38V, the State Government notifies a tiger reserve on the recommendation of the NTCA. Two statements are correct.\nSource: Wild Life (Protection) Act, 1972, sections 35, 36C and 38V.")
add("environment","ecology-biodiversity","EASY",
  stmts("Consider the following statements about the Ramsar Convention:",
   ["It was signed in 1971 at Ramsar, a town on the Caspian coast of Iran.",
    "The Montreux Record lists Ramsar sites whose ecological character has changed, is changing or is likely to change.",
    "Chilika Lake and Keoladeo National Park were India's first Ramsar sites."]),
  HOW3,"C",
  "All three statements are correct. The Convention on Wetlands was adopted at Ramsar, Iran, on 2 February 1971 (now World Wetlands Day). The Montreux Record is the register of sites needing priority conservation attention; Keoladeo and Loktak Lake are on it. India designated Chilika Lake (Odisha) and Keoladeo National Park (Rajasthan) as its first sites in October 1981, and the Convention entered into force for India on 1 February 1982.\nSource: Ramsar Convention Secretariat (ramsar.org); Ministry of Environment, Forest and Climate Change.")
add("environment","climate-change","MEDIUM",
  pairs("Consider the following pairs:","International agreement — Subject",
   [("Kigali Amendment","Phasing down hydrofluorocarbons"),("Basel Convention","Transboundary movement of hazardous wastes"),("Rotterdam Convention","Elimination of persistent organic pollutants"),("Minamata Convention","Mercury")]),
  HOW4,"C",
  "Pairs 1, 2 and 4 are correct. The Kigali Amendment (2016) to the Montreal Protocol phases down HFCs. The Basel Convention (1989) controls transboundary movements of hazardous wastes. The Minamata Convention (2013) addresses mercury. Pair 3 is incorrect: the Rotterdam Convention sets the Prior Informed Consent procedure for trade in certain hazardous chemicals and pesticides; persistent organic pollutants are the subject of the Stockholm Convention (2001).\nSource: UNEP convention secretariats.")
add("environment","ecology-biodiversity","EASY",
  si("Many mangrove species have pneumatophores (breathing roots) that grow upward out of the soil.",
     "Mangrove soils are waterlogged and poor in oxygen."),
  SI,"A",
  "Both statements are correct, and Statement-II explains Statement-I. Mangrove soils are saline, waterlogged and anaerobic, so roots cannot get enough oxygen underground. Pneumatophores rise above the mud and take in air through pores called lenticels, as in Avicennia and Sonneratia.\nSource: NCERT, Biology (Class XI), 'Morphology of Flowering Plants'.")

# ── Economy ──
add("economy","macroeconomics-banking","MEDIUM",
  stmts("Consider the following statements about the Monetary Policy Committee (MPC):",
   ["It is constituted under the Reserve Bank of India Act, 1934.",
    "It has six members, three of whom, including the Governor, are from the Reserve Bank.",
    "The inflation target is set by the Reserve Bank in consultation with the Central Government."]),
  HOW3,"B",
  "Statements 1 and 2 are correct: the MPC is constituted under section 45ZB of the RBI Act, 1934, inserted in 2016. It has six members: the Governor (chair), a Deputy Governor, one RBI officer nominated by the Board, and three members appointed by the Central Government. Statement 3 is incorrect: under section 45ZA, the Central Government sets the inflation target in consultation with the RBI, once every five years (currently 4% CPI inflation, with a band of 2% to 6%).\nSource: Reserve Bank of India Act, 1934, sections 45ZA and 45ZB.")
add("economy","macroeconomics-banking","MEDIUM",
  si("An increase in the Cash Reserve Ratio (CRR) tends to reduce the money multiplier.",
     "The CRR requires banks to keep a specified share of their net demand and time liabilities as cash balances with the Reserve Bank."),
  SI,"A",
  "Both statements are correct, and Statement-II explains Statement-I. Under the CRR, banks hold part of their deposits (NDTL) with the RBI and cannot lend it. A higher CRR leaves less of each deposit to be lent and re-deposited, so less credit is created and the money multiplier falls.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Money and Banking'; RBI.")
add("economy","fiscal-policy-budget","EASY",
  stmts("Consider the following statements about deficits in the Union Budget:",
   ["Fiscal deficit is total expenditure minus total receipts excluding borrowings.",
    "Primary deficit is revenue deficit minus interest payments.",
    "Revenue deficit includes the capital expenditure of the government."]),
  HOW3,"A",
  "Only statement 1 is correct: the fiscal deficit equals total expenditure minus revenue receipts and non-debt capital receipts, which is the government's borrowing requirement. Statement 2 is incorrect: primary deficit is fiscal deficit minus interest payments, which shows current borrowing net of past debt. Statement 3 is incorrect: revenue deficit is revenue expenditure minus revenue receipts, and does not include capital expenditure.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Government Budget and the Economy'.")
add("economy","external-sector","EASY",
  stmts("Consider the following statements about the balance of payments:",
   ["Remittances received from Indians working abroad are recorded in the capital account.",
    "Foreign direct investment inflows are recorded in the current account.",
    "Special Drawing Rights are created and allocated by the World Bank."]),
  HOW3,"D",
  "None of the statements is correct. Statement 1 is incorrect: private transfers such as remittances are 'invisibles' recorded in the current account. Statement 2 is incorrect: FDI and portfolio investment are recorded in the capital (financial) account, because they create claims on assets rather than paying for goods and services. Statement 3 is incorrect: Special Drawing Rights are international reserve assets created and allocated to member countries by the International Monetary Fund.\nSource: NCERT, Introductory Macroeconomics (Class XII), 'Open Economy Macroeconomics'; IMF.")

# ── Science and technology ──
add("science-tech","biology-health","EASY",
  si("Vitamin C needs to be consumed only occasionally, because the body stores large reserves of it in fatty tissue.",
     "Fat-soluble vitamins can be stored in the liver and fatty tissues of the body."),
  SI,"D",
  "Statement-I is incorrect: vitamin C is water-soluble. The body does not store large reserves of it, and excess is excreted in urine, so a regular dietary intake is needed. Statement-II is correct: the fat-soluble vitamins (A, D, E and K) are absorbed with dietary fat and stored in the liver and adipose tissue, which is also why they can accumulate to toxic levels if over-consumed.\nSource: NCERT, Biology (Class XI), 'Biomolecules'; ICMR–NIN dietary guidelines.")
add("science-tech","space-defence","MEDIUM",
  si("ISRO's solar observatory Aditya-L1 operates from a halo orbit about the Sun–Earth L1 point.",
     "A spacecraft around L1 can observe the Sun continuously, without being eclipsed by the Earth or the Moon."),
  SI,"A",
  "Both statements are correct, and Statement-II explains Statement-I. ISRO placed Aditya-L1, India's first solar observatory mission (launched 2 September 2023), in a halo orbit around L1, about 1.5 million km from Earth, on 6 January 2024. ISRO chose L1 because a satellite there can view the Sun continuously, without occultation or eclipses.\nSource: ISRO, Aditya-L1 mission page (isro.gov.in).")
add("science-tech","biology-health","MEDIUM",
  stmts("Consider the following statements:",
   ["In CRISPR-Cas9 gene editing, the Cas9 enzyme cuts DNA at a site chosen by a guide RNA.",
    "mRNA vaccines work by getting the body's cells to make a protein that triggers an immune response.",
    "Bt cotton carries a gene taken from the bacterium Bacillus thuringiensis."]),
  HOW3,"C",
  "All three statements are correct. In CRISPR-Cas9, a guide RNA matches the target DNA sequence and directs the Cas9 nuclease to cut it there. mRNA vaccines deliver instructions for an antigen, such as the coronavirus spike protein; the mRNA does not enter the nucleus or change the cell's DNA. Bt cotton expresses Cry proteins from Bacillus thuringiensis genes, which are toxic to bollworms.\nSource: NCERT, Biology (Class XII), 'Biotechnology and its Applications'; WHO.")

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "gs1_mock01_batch01.csv"
    with open(out, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["externalKey","subject","topic","difficulty","stem","choiceA","choiceB","choiceC","choiceD","correct","explanation"])
        for i, q in enumerate(Q, 1):
            w.writerow([f"p27-m01-b01-{i:03d}", q["subject"], q["topic"], q["difficulty"], q["stem"], *q["choices"], q["correct"], q["explanation"]])
    print(len(Q), "questions;", "answers:", dict(collections.Counter(q["correct"] for q in Q)), "subjects:", dict(collections.Counter(q["subject"] for q in Q)))
