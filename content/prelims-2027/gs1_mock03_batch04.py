"""GS Paper I, Mock 3, batch 4: history, geography, polity, economy, science and international relations."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m03-b04")

# ── History ──
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "Buddhist text — Content",
   [("Vinaya Pitaka", "Rules for the monastic order"), ("Sutta Pitaka", "Teachings of the Buddha"),
    ("Abhidhamma Pitaka", "Philosophical analysis of the teachings"), ("Jatakas", "Stories of the Buddha's previous births")]),
  HOW4, "D",
  "All four pairs are correct. The three 'baskets' (Tipitaka) were compiled in Pali, according to tradition at successive councils. The Jatakas, part of the Sutta Pitaka's minor collection, are folk tales that also give glimpses of social and economic life, and they are depicted in the sculptures at Bharhut and Sanchi and the paintings at Ajanta. Later Mahayana texts were written mainly in Sanskrit.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Thinkers, Beliefs and Buildings'.")
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about the Kushanas:",
   ["The Shaka era, which begins in 78 CE, is traditionally linked with the accession of Kanishka.",
    "Kanishka's capital was at Purushapura (Peshawar).",
    "The First Buddhist Council was held under Kanishka's patronage."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Shaka era is the basis of India's national calendar, adopted in 1957. The Kushanas issued gold coins on a large scale and controlled a stretch of the Silk Route, and Gandhara and Mathura art flourished under them. Statement 3 is incorrect: the Fourth Buddhist Council, held in Kashmir under Kanishka, is associated with the rise of Mahayana. The First Council was held at Rajagriha soon after the Buddha's death, under Ajatashatru.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Monument in Delhi — Sultan associated with it",
   [("Quwwat-ul-Islam mosque", "Qutbuddin Aibak"), ("Qutb Minar (completion of the upper storeys)", "Iltutmish"),
    ("Alai Darwaza", "Alauddin Khalji"), ("Tughlaqabad fort", "Ghiyasuddin Tughluq")]),
  HOW4, "D",
  "All four pairs are correct. Aibak began the Quwwat-ul-Islam mosque and the Qutb Minar in the 1190s, and Iltutmish added storeys to the Minar; it was later repaired by Firoz Shah Tughluq. The Alai Darwaza (1311), a gateway to the mosque complex, is noted for the first true arches and dome built on scientific principles in India. Ghiyasuddin Tughluq built the massive fortified city of Tughlaqabad. The Qutb complex is a UNESCO World Heritage Site.\nSource: NCERT, Our Pasts II (Class VII); NCERT, An Introduction to Indian Art Part I (Class XI); Archaeological Survey of India.")
b.add("history", "art-culture", "HARD",
  stmts("Consider the following statements about Hoysala temples:",
   ["The Hoysala temples at Belur, Halebidu and Somanathapura were together inscribed as a UNESCO World Heritage Site in 2023.",
    "The Hoysala capital was at Hampi.",
    "Hoysala temples were built mainly in granite."]),
  HOW3, "A",
  "Only statement 1 is correct; the 'Sacred Ensembles of the Hoysalas' were inscribed in 2023. Statement 2 is incorrect: the Hoysala capital was Dwarasamudra (present-day Halebidu, Karnataka). Hampi was the capital of the later Vijayanagara empire. Statement 3 is incorrect: the temples were carved from soft soapstone (chloritic schist), which allowed their extraordinarily fine detail. Many stand on star-shaped raised platforms (jagati).\nSource: UNESCO World Heritage Centre, 'Sacred Ensembles of the Hoysalas' (2023); Archaeological Survey of India.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Peasant movement — Region",
   [("Indigo revolt (1859–60)", "Bengal"), ("Moplah rebellion (1921)", "Malabar"),
    ("Eka movement (1921–22)", "Awadh"), ("Bardoli Satyagraha (1928)", "Gujarat")]),
  HOW4, "D",
  "All four pairs are correct. Bengal peasants refused to grow indigo on oppressive terms set by European planters; Dinabandhu Mitra's play Nil Darpan publicised their plight. The Moplah rising of Muslim tenants in Malabar was directed against landlords and the colonial state. The Eka (unity) movement in Hardoi, Bahraich and nearby districts protested against high rents. At Bardoli, Vallabhbhai Patel led a successful no-revenue campaign and earned the title 'Sardar'.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about the Quit India Movement:",
   ["The resolution was adopted in August 1942 at Gowalia Tank Maidan in Bombay.",
    "Parallel governments were set up in places such as Ballia, Tamluk and Satara.",
    "The Muslim League supported the movement."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. On 8 August 1942, Gandhi gave the call 'Do or Die', and the leadership was arrested the next morning. The movement continued underground, led by figures such as Aruna Asaf Ali, Jayaprakash Narayan and Usha Mehta, who ran the Congress Radio. Statement 3 is incorrect: the Muslim League kept away from the movement, as did the Communist Party, which supported the war effort after the German invasion of the Soviet Union.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "EASY",
  stmts("Consider the following statements about the Constituent Assembly:",
   ["It first met on 9 December 1946.",
    "The Objectives Resolution was moved by Jawaharlal Nehru.",
    "B.N. Rau served as its Constitutional Adviser."]),
  HOW3, "C",
  "All three statements are correct. Sachchidananda Sinha presided over the first sitting as temporary chairman, and Rajendra Prasad was elected President on 11 December 1946. Nehru moved the Objectives Resolution on 13 December 1946, and it was adopted in January 1947; its ideas shaped the Preamble. B.N. Rau prepared the initial draft that the Drafting Committee, chaired by B.R. Ambedkar, worked on. The Constitution was adopted on 26 November 1949.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Framing the Constitution'; Constituent Assembly Debates (Lok Sabha Secretariat).")

# ── Geography ──
b.add("geography", "indian-geography", "EASY",
  pairs("Consider the following pairs:", "Crop — Leading producer State",
   [("Tea", "Assam"), ("Coffee", "Karnataka"), ("Natural rubber", "Kerala"), ("Jute", "West Bengal")]),
  HOW4, "D",
  "All four pairs are correct. Assam's Brahmaputra valley produces over half of India's tea, followed by West Bengal (Darjeeling and the Dooars). Karnataka grows about 70 per cent of India's coffee, mainly in Kodagu and Chikkamagaluru. Kerala accounts for most natural rubber. West Bengal leads in jute, grown on the Ganga–Brahmaputra delta's alluvial soils. India is among the world's largest producers of tea and the largest producer of jute.\nSource: NCERT, Contemporary India II (Class X), 'Agriculture'; Tea Board, Coffee Board, Rubber Board and Ministry of Agriculture statistics.")
b.add("geography", "indian-geography", "MEDIUM",
  code2("Consider the following statements about National Waterways:",
   ["National Waterway 1 runs on the Ganga–Bhagirathi–Hooghly river system between Haldia and Prayagraj.",
    "National Waterway 2 is on the Godavari."]),
  CODE2, "A",
  "Only statement 1 is correct. NW-1, India's longest national waterway (about 1,620 km), has been upgraded under the Jal Marg Vikas Project with multimodal terminals at Varanasi, Sahibganj and Haldia. Statement 2 is incorrect: NW-2 is the Brahmaputra between Dhubri and Sadiya in Assam; NW-3 is the West Coast Canal in Kerala. The National Waterways Act, 2016 declared 111 national waterways, which are developed by the Inland Waterways Authority of India.\nSource: Inland Waterways Authority of India (iwai.nic.in); National Waterways Act, 2016.")
b.add("geography", "world-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Desert — Country in which it mainly lies",
   [("Atacama", "Chile"), ("Kalahari", "Botswana"), ("Namib", "Namibia"), ("Taklamakan", "Mongolia")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The Atacama, among the driest places on Earth, and the Namib are coastal deserts kept dry by cold ocean currents (the Humboldt and the Benguela) that stabilise the air above them. The Kalahari is a semi-arid sandy basin covering much of Botswana. Pair 4 is incorrect: the Taklamakan lies in the Tarim Basin of Xinjiang, China. The Gobi spans Mongolia and northern China.\nSource: NCERT, Fundamentals of Physical Geography (Class XI); G.C. Leong, Certificate Physical and Human Geography; atlas.")
b.add("geography", "physical-geography", "EASY",
  stmts("Consider the following statements about rocks:",
   ["Basalt is an igneous rock.",
    "Marble is a metamorphic rock formed from limestone.",
    "Coal is an igneous rock."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Basalt forms when lava cools quickly at the surface; the Deccan Traps are made of basalt, and they weather into black cotton soil. Marble forms when heat and pressure recrystallise limestone; similarly, slate forms from shale and quartzite from sandstone. Statement 3 is incorrect: coal is a sedimentary rock formed from plant remains buried and compressed over millions of years, as in India's Gondwana basins of the Damodar, Mahanadi and Godavari valleys.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Minerals and Rocks'.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Local weather phenomenon — Region",
   [("Mango showers", "Kerala and coastal Karnataka"), ("Kalbaisakhi", "Punjab"),
    ("Loo", "Coastal Andhra Pradesh"), ("Blossom showers", "Rajasthan")]),
  HOW4, "A",
  "Only pair 1 is correct. Mango showers are pre-monsoon thundershowers that help ripen mangoes. Pair 2 is incorrect: Kalbaisakhi ('calamity of Baisakh'), or nor'westers, are violent evening thunderstorms in West Bengal, Odisha and Assam, useful for tea, jute and rice. Pair 3 is incorrect: the loo is the hot, dry wind of the northern plains, from Punjab to Bihar, in May and June. Pair 4 is incorrect: blossom showers help coffee plants flower in Kerala and Karnataka.\nSource: NCERT, Contemporary India I (Class IX), 'Climate'; NCERT, India: Physical Environment (Class XI), 'Climate'.")

# ── Polity ──
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the Governor of a State:",
   ["Article 153 provides for a Governor for each State.",
    "The Governor is appointed by the President by warrant under hand and seal.",
    "The Governor holds office during the pleasure of the President.",
    "The Governor can be removed through impeachment by the State Legislature."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct (Articles 153, 155 and 156); the same person may be Governor of two or more States. Statement 4 is incorrect: there is no impeachment procedure for a Governor, unlike for the President. In B.P. Singhal (2010), the Supreme Court held that although Governors serve at the President's pleasure, they cannot be removed arbitrarily or merely because of a change of government at the Centre, and that removal is open to limited judicial review.\nSource: Constitution of India, Articles 153–156; B.P. Singhal v. Union of India (2010); M. Laxmikanth, Indian Polity.")
b.add("polity", "judiciary", "MEDIUM",
  stmts("Consider the following statements about writs:",
   ["The Supreme Court issues writs under Article 32, and High Courts under Article 226.",
    "High Courts can issue writs for a wider range of purposes than the Supreme Court can.",
    "A writ of mandamus can be issued against the President of India."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. High Courts can issue writs to enforce Fundamental Rights and 'for any other purpose', meaning ordinary legal rights. The Supreme Court's Article 32 jurisdiction is limited to Fundamental Rights, but it is itself a Fundamental Right; Ambedkar called it the 'heart and soul' of the Constitution. Statement 3 is incorrect: Article 361 gives the President and the Governors immunity from court proceedings for acts done in office, so mandamus cannot be issued against them. It can be issued against other public officials, bodies and lower courts.\nSource: Constitution of India, Articles 32, 226 and 361; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Attorney General for India:",
   ["The office is provided for in Article 76.",
    "Only a person eligible for appointment as a Supreme Court judge can be appointed Attorney General.",
    "The Attorney General has the right to vote in either House of Parliament.",
    "The Attorney General is a full-time government servant who cannot take up private practice."]),
  HOW4, "B",
  "Only two statements (1 and 2) are correct. Statement 3 is incorrect: under Article 88, the Attorney General may speak in either House, in joint sittings and in committees, but cannot vote. Statement 4 is incorrect: the Attorney General is not a full-time government servant and may take up private practice, except against the Government of India. The Attorney General serves at the President's pleasure and may appear in any court in India.\nSource: Constitution of India, Articles 76 and 88; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Schedule of the Constitution — Subject",
   [("Fifth Schedule", "Administration and control of Scheduled Areas and Scheduled Tribes"),
    ("Sixth Schedule", "Administration of tribal areas in Assam, Meghalaya, Tripura and Mizoram"),
    ("Ninth Schedule", "Acts and regulations placed under Article 31B"),
    ("Twelfth Schedule", "Powers and functions of municipalities")]),
  HOW4, "D",
  "All four pairs are correct. Fifth Schedule areas, in States such as Jharkhand, Odisha and Chhattisgarh, have Tribes Advisory Councils, and PESA (1996) extends panchayats to them. Sixth Schedule areas have autonomous district councils with legislative powers. The Ninth Schedule was added by the First Amendment (1951) to protect land-reform laws, but in I.R. Coelho (2007) the Court held that laws placed there after 24 April 1973 can be reviewed against the basic structure. The Twelfth Schedule (74th Amendment) lists 18 functions of municipalities.\nSource: Constitution of India, Schedules; I.R. Coelho v. State of Tamil Nadu (2007); M. Laxmikanth, Indian Polity.")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "EASY",
  code2("Consider the following statements:",
   ["The Securities and Exchange Board of India is a statutory body established under the SEBI Act, 1992.",
    "The Nifty 50 is an index of the Bombay Stock Exchange."]),
  CODE2, "A",
  "Only statement 1 is correct. SEBI was set up as a non-statutory body in 1988 and given statutory powers in 1992, after the securities scam of that year. It regulates stock exchanges, intermediaries, mutual funds and listed companies. Statement 2 is incorrect: the Nifty 50 belongs to the National Stock Exchange; the BSE's benchmark is the 30-stock Sensex. Both are free-float market-capitalisation weighted indices.\nSource: Securities and Exchange Board of India Act, 1992; SEBI, NSE and BSE websites.")

# ── Science and technology ──
b.add("science-tech", "space-defence", "MEDIUM",
  code2("Consider the following statements:",
   ["INS Vikrant, commissioned in 2022, is the first aircraft carrier built in India.",
    "INS Arihant is a conventional diesel-electric submarine."]),
  CODE2, "A",
  "Only statement 1 is correct. INS Vikrant was designed by the Navy's Warship Design Bureau and built at Cochin Shipyard, making India one of a few countries able to design and build aircraft carriers. Statement 2 is incorrect: INS Arihant is India's first indigenous nuclear-powered ballistic missile submarine (SSBN), commissioned in 2016. Its deterrence patrol in 2018 completed India's nuclear triad (land, air and sea), which underpins India's doctrine of credible minimum deterrence and no first use.\nSource: Ministry of Defence / PIB; Indian Navy (indiannavy.gov.in).")

# ── International relations ──
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following countries:", ["Kazakhstan", "Uzbekistan", "Azerbaijan", "Turkmenistan"],
        "How many of the above border the Caspian Sea?"),
  HOW4, "C",
  "Only three (Kazakhstan, Azerbaijan and Turkmenistan) border the Caspian Sea; the other littoral States are Russia and Iran. Uzbekistan is doubly landlocked and shares the shrinking Aral Sea with Kazakhstan. The Caspian is the world's largest inland water body. Its legal status was settled by a 2018 convention, and it lies on routes of the International North–South Transport Corridor.\nSource: Ministry of External Affairs country briefs; atlas.")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about the South Asian Association for Regional Cooperation (SAARC):",
   ["It has eight member States.",
    "Its Secretariat is in Kathmandu.",
    "Afghanistan joined it in 2007.",
    "Myanmar is a member."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. SAARC was set up in Dhaka in 1985 by Bangladesh, Bhutan, India, the Maldives, Nepal, Pakistan and Sri Lanka, and Afghanistan became the eighth member. Statement 4 is incorrect: Myanmar is not a member; it belongs to ASEAN and BIMSTEC. SAARC summits have been stalled since 2014, after the 2016 Islamabad summit was called off, and India has turned more to BIMSTEC for regional cooperation.\nSource: SAARC Secretariat (saarc-sec.org); Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the principal organs of the United Nations:",
   ["The Economic and Social Council has 54 members.",
    "Judges of the International Court of Justice are elected for nine-year terms.",
    "The Trusteeship Council suspended its operations in 1994.",
    "The Human Rights Council, which replaced the Commission on Human Rights in 2006, is a subsidiary body of the General Assembly."]),
  HOW4, "D",
  "All four statements are correct. ECOSOC members are elected by the General Assembly for three-year terms. The ICJ, at The Hague, has 15 judges elected by both the General Assembly and the Security Council; India's Dalveer Bhandari served two terms. The Trusteeship Council stopped work after Palau, the last trust territory, became independent. The Human Rights Council has 47 members and holds the Universal Periodic Review of every UN member's human-rights record.\nSource: Charter of the United Nations; United Nations (un.org); Ministry of External Affairs.")
b.add("current-affairs", "international-relations", "HARD",
  stmts("Consider the following statements about India and non-proliferation regimes:",
   ["India is not a party to the Treaty on the Non-Proliferation of Nuclear Weapons.",
    "India is a member of the Missile Technology Control Regime.",
    "India is a member of the Wassenaar Arrangement.",
    "India is a member of the Nuclear Suppliers Group."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. India regards the NPT as discriminatory between nuclear-weapon and non-nuclear-weapon States and has also not signed the CTBT. It joined the MTCR in 2016, the Wassenaar Arrangement (on conventional arms and dual-use goods) in 2017 and the Australia Group (chemical and biological weapons) in 2018. Statement 4 is incorrect: India's application to the NSG, which works by consensus, has been blocked, notably by China. India nevertheless received an NSG waiver in 2008 for civil nuclear trade.\nSource: Ministry of External Affairs, Disarmament and International Security Affairs Division.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the African Union:",
   ["Its headquarters is in Addis Ababa.",
    "It succeeded the Organisation of African Unity in 1963.",
    "Morocco is not a member."]),
  HOW3, "A",
  "Only statement 1 is correct; the African Union has 55 member States. Statement 2 is incorrect: 1963 is when the Organisation of African Unity itself was founded, also in Addis Ababa, mainly to end colonialism and apartheid. The OAU was replaced by the African Union in 2002, with a stronger mandate including intervention in grave circumstances such as genocide, and with Agenda 2063 as its long-term plan. Statement 3 is incorrect: Morocco, which left the OAU in 1984 over Western Sahara, rejoined the African Union in 2017.\nSource: African Union (au.int); Ministry of External Affairs, G20 New Delhi Leaders' Declaration (2023).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Mekong–Ganga Cooperation:",
   ["It was launched in 2000.",
    "Myanmar and Thailand are among its members.",
    "China is a member."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The initiative, launched at Vientiane, brings together India and five ASEAN countries of the Mekong basin: Cambodia, Laos, Myanmar, Thailand and Vietnam. It covers tourism, culture, education, transport and, more recently, health and water resources. It complements India's Act East Policy. Statement 3 is incorrect: China is not a member. China leads a separate Lancang–Mekong Cooperation with the five Mekong countries.\nSource: Ministry of External Affairs, Mekong–Ganga Cooperation brief.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about AUKUS:",
   ["It is a security partnership of Australia, the United Kingdom and the United States, announced in 2021.",
    "Under it, Australia is to acquire nuclear-powered submarines.",
    "Japan is a founding member."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The first pillar concerns conventionally armed, nuclear-powered submarines; the second covers advanced technologies such as artificial intelligence, quantum and hypersonics. The announcement led Australia to cancel a French submarine contract. Statement 3 is incorrect: Japan is not a member, though it has been consulted on second-pillar projects. AUKUS is distinct from the Quad, a diplomatic grouping of India, Japan, Australia and the US that is not a military alliance.\nSource: Joint leaders' statements on AUKUS (2021, 2023); Ministry of External Affairs briefs on the Quad.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock03_batch04.csv")
