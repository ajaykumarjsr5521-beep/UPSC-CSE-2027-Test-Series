"""GS Paper I, Mock 3, batch 3: current affairs (polity, economy, environment, science and technology, international relations), facts as of December 2026."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m03-b03")

# ── Polity (current) ──
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about the Constitution (One Hundred and Thirtieth Amendment) Bill, 2025:",
   ["It proposes the removal of a minister, including the Prime Minister or a Chief Minister, who is held in custody for thirty consecutive days on charges carrying a sentence of five years or more.",
    "It proposes to amend Articles 75, 164 and 239AA.",
    "It applies only to Union ministers, not to ministers in the States."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Article 75 covers the Union Council of Ministers, Article 164 the States and Article 239AA Delhi, so the Bill reaches all three levels; statement 3 is therefore incorrect. Introduced in August 2025 with companion Bills for Union Territories and Jammu and Kashmir, it was referred to a Joint Committee of Parliament. In July 2026, the committee deferred adopting its report, after considering suspension rather than removal. Critics argue it could be misused through arrests before trial.\nSource: PRS Legislative Research, Bill summary and Legislative Brief; Lok Sabha Bulletins (2025–26).")
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about India's data protection law:",
   ["The Digital Personal Data Protection Act was enacted in 2023.",
    "The Digital Personal Data Protection Rules were notified in November 2025, with their provisions coming into force in phases.",
    "The Data Protection Board of India is designed to function as a digital office.",
    "The Act applies to personal data collected on paper that is never digitised."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The Rules, notified in November 2025, brought the provisions on setting up the Board into force at once, and give data fiduciaries up to about 18 months for most obligations, such as consent notices and breach reporting. The Board adjudicates breaches and can impose penalties of up to ₹250 crore. The Act gives effect to the right to privacy recognised in Puttaswamy (2017). Statement 4 is incorrect: the Act covers digital personal data, whether collected online or collected offline and then digitised.\nSource: Digital Personal Data Protection Act, 2023; MeitY / PIB, notification of the DPDP Rules, 2025 (November 2025).")
b.add("polity", "parliament-executive", "MEDIUM",
  si("As of December 2026, the reservation of seats for women under the Constitution (106th Amendment) Act, 2023 has not yet applied to any Lok Sabha election.",
     "The reservation takes effect only after a delimitation exercise based on the first census taken after the Act commenced."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The Act (Nari Shakti Vandan Adhiniyam) reserves one-third of seats in the Lok Sabha, the State Legislative Assemblies and the Delhi Assembly for women, including within SC and ST seats, for 15 years (new Articles 330A, 332A and 334A). Since the census due in 2021 was postponed to Census 2027, the delimitation, and so the reservation, will follow that. The reservation does not apply to the Rajya Sabha or the State Legislative Councils.\nSource: Constitution (One Hundred and Sixth Amendment) Act, 2023; Ministry of Home Affairs, Census 2027 notification.")

# ── Economy (current) ──
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the Eighth Central Pay Commission:",
   ["It is chaired by Justice Ranjana Prakash Desai, a former judge of the Supreme Court.",
    "It was constituted in November 2025 by a resolution of the Department of Expenditure.",
    "It has been asked to make its recommendations within eighteen months of its constitution.",
    "It is a constitutional body set up under Article 280."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Its terms of reference include the fiscal position and the need for fiscal prudence, the funding of non-contributory pensions, and the effect on State finances, since States usually follow central pay revisions. Statement 4 is incorrect: Pay Commissions are set up by executive resolution and have no constitutional status. Article 280 provides for the Finance Commission. The Seventh Pay Commission's award applied from 1 January 2016.\nSource: Ministry of Finance, Department of Expenditure, Resolution on the Eighth Central Pay Commission (3 November 2025); PIB, Cabinet decision (October 2025).")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  si("A law passed by Parliament in December 2025 raised the limit on foreign direct investment in Indian insurance companies to 100 per cent.",
     "Before this amendment, the foreign direct investment limit in insurance companies was 49 per cent."),
  SI, "C",
  "Statement-I is correct: the Sabka Bima Sabki Raksha (Amendment of Insurance Laws) Act, 2025, which amends the Insurance Act, 1938, the LIC Act, 1956 and the IRDA Act, 1999, raised the cap to 100 per cent and strengthened IRDAI's powers. Statement-II is incorrect: the limit had already been raised from 49 to 74 per cent in 2021. The cap was 26 per cent when the sector opened to private companies in 2000. Raising it aims to bring in long-term capital and widen coverage, under the goal of 'Insurance for All by 2047'.\nSource: Sabka Bima Sabki Raksha (Amendment of Insurance Laws) Act, 2025; Ministry of Finance / PIB (December 2025); IRDAI.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following statements about the Unified Pension Scheme (UPS) for Central Government employees:",
   ["It took effect on 1 April 2025.",
    "It assures a pension of 50 per cent of the average basic pay of the last twelve months before retirement, for at least 25 years of qualifying service.",
    "It is offered as an option to employees covered by the National Pension System.",
    "It assures a minimum pension of ₹10,000 a month after at least ten years of service."]),
  HOW4, "D",
  "All four statements are correct. The UPS combines the contributory structure of the NPS (the government contributes 18.5 per cent of pay) with features of the old defined-benefit pension: an assured payout, family pension at 60 per cent, and indexation to inflation. Shorter service between 10 and 25 years earns a proportionate pension. It is administered by the PFRDA, and States may adopt it for their own employees.\nSource: PIB, Cabinet decision on the Unified Pension Scheme (August 2024); PFRDA, UPS regulations (2025).")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  stmts("Consider the following announcements made in the Union Budget 2025-26:",
   ["Under the new tax regime, individuals with income up to ₹12 lakh would pay no income tax, through an enhanced rebate.",
    "The loan limit for Kisan Credit Cards under the modified interest subvention scheme would be raised from ₹3 lakh to ₹5 lakh.",
    "A National Manufacturing Mission would be set up.",
    "A Nuclear Energy Mission for research and development of small modular reactors would be set up."]),
  HOW4, "D",
  "All four statements are correct. The rebate under section 87A was raised so that salaried taxpayers pay nothing up to about ₹12.75 lakh after the standard deduction. The KCC change covers farmers, fishers and dairy farmers. The National Manufacturing Mission covers small, medium and large industries under 'Make in India'. The Nuclear Energy Mission, with an outlay of ₹20,000 crore, aims for at least five indigenously designed small modular reactors to be operational by 2033. It is linked to the goal of 100 GW of nuclear capacity by 2047 and to the legal changes later made by the SHANTI Act.\nSource: Union Budget 2025-26, Budget Speech (1 February 2025).")

# ── Environment (current) ──
b.add("environment", "climate-change", "MEDIUM",
  stmts("Consider the following statements about India's Nationally Determined Contribution (NDC) for 2031–2035:",
   ["It was communicated to the UNFCCC in April 2026.",
    "It aims to reduce the emissions intensity of GDP by 47 per cent from the 2005 level by 2035.",
    "It commits India to an absolute, economy-wide cap on greenhouse gas emissions."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The earlier updated NDC (2022) targeted a 45 per cent cut in emissions intensity and 50 per cent non-fossil power capacity by 2030. The new NDC also sets a target of about 60 per cent non-fossil installed capacity by 2035, with international finance and technology. Statement 3 is incorrect: like earlier NDCs, it uses intensity and capacity targets, not an absolute cap. This reflects the principle of common but differentiated responsibilities and India's net-zero target year of 2070.\nSource: Government of India, NDC 2031–2035 submitted to the UNFCCC (April 2026); PIB, Cabinet decision (March 2026).")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about the Cold Desert Biosphere Reserve:",
   ["It lies in the Lahaul and Spiti district of Himachal Pradesh.",
    "It includes Pin Valley National Park and Kibber Wildlife Sanctuary.",
    "It was added to UNESCO's World Network of Biosphere Reserves in 2025.",
    "It was the first Indian biosphere reserve to be included in UNESCO's World Network."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The reserve covers about 7,770 sq km of the trans-Himalaya, including Chandratal and the Sarchu plains. It is home to the snow leopard, Himalayan ibex and blue sheep, as well as Buddhist communities practising high-altitude farming and grazing. It was recognised at UNESCO's MAB Council in September 2025, taking India's count in the network to 13. Statement 4 is incorrect: the first was the Nilgiri Biosphere Reserve, in 2000.\nSource: MoEFCC / PIB (September 2025); UNESCO, Man and the Biosphere Programme.")
b.add("environment", "conservation-laws", "MEDIUM",
  code2("Consider the following statements about the All India Tiger Estimation, 2022:",
   ["It estimated India's wild tiger population at about 3,682.",
    "Karnataka recorded the highest number of tigers among the States."]),
  CODE2, "A",
  "Only statement 1 is correct. India holds roughly three-quarters of the world's wild tigers. The estimation, conducted every four years by the National Tiger Conservation Authority with the Wildlife Institute of India using camera traps, was released in 2023, fifty years after Project Tiger began. Statement 2 is incorrect: Madhya Pradesh recorded the most tigers (785), followed by Karnataka (563) and Uttarakhand (560).\nSource: NTCA and Wildlife Institute of India, Status of Tigers, Co-predators and Prey in India, 2022 (2023).")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements:",
   ["Mission LiFE (Lifestyle for Environment) was launched in 2022 by the Prime Minister along with the UN Secretary-General.",
    "The Green Credit Programme was notified in 2023 under the Environment (Protection) Act, 1986.",
    "The 'Ek Ped Maa Ke Naam' tree-planting campaign was launched on World Environment Day, 2024.",
    "The Nagar Van Yojana aims to create urban forests."]),
  HOW4, "D",
  "All four statements are correct. Mission LiFE was launched at Ekta Nagar (Kevadia), Gujarat, in October 2022 to promote mindful consumption over 'mindless and destructive' use. The Green Credit Programme rewards voluntary actions such as tree planting and water conservation with tradable green credits, starting with plantation on degraded forest land. 'Ek Ped Maa Ke Naam' was launched on 5 June 2024. The Nagar Van Yojana (2020) aims to create 1,000 urban forests.\nSource: MoEFCC / PIB; Green Credit Rules, 2023.")

# ── Science and technology (current) ──
b.add("science-tech", "space-defence", "HARD",
  stmts("Consider the following statements about the SHANTI Act, 2025:",
   ["It repeals the Atomic Energy Act, 1962 and the Civil Liability for Nuclear Damage Act, 2010.",
    "It allows private companies, under licence, to build, own and operate nuclear power plants.",
    "It gives statutory status to the Atomic Energy Regulatory Board."]),
  HOW3, "C",
  "All three statements are correct. The Sustainable Harnessing and Advancement of Nuclear Energy for Transforming India (SHANTI) Act was passed in December 2025 and replaces the two older laws with a single framework. Until then, only government companies such as NPCIL could operate nuclear plants. The AERB had been created by executive order in 1983. The aim is to reach 100 GW of nuclear capacity by 2047, including small modular reactors. The opposition criticised the changes to operator liability.\nSource: SHANTI Act, 2025; PIB (December 2025); World Nuclear News.")
b.add("science-tech", "space-defence", "MEDIUM",
  stmts("Consider the following statements about the LVM3-M6 mission of December 2025:",
   ["It launched the BlueBird Block-2 communication satellite of AST SpaceMobile, a US company.",
    "It was a commercial launch arranged through NewSpace India Limited (NSIL).",
    "It placed the satellite in geostationary orbit."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. At about 6,100 kg, BlueBird Block-2 was the heaviest payload launched by an Indian rocket. It is designed to provide mobile broadband directly to ordinary smartphones from space. Statement 3 is incorrect: it was placed in a low Earth orbit of about 520 km, not geostationary orbit (about 36,000 km). LVM3 had earlier launched OneWeb satellites and Chandrayaan-3, and its human-rated version will carry Gaganyaan.\nSource: ISRO, LVM3-M6 / BlueBird Block-2 mission page; NSIL press release (24 December 2025).")
b.add("science-tech", "biology-health", "MEDIUM",
  pairs("Consider the following pairs:", "Disease — Status in India as recognised by the WHO",
   [("Guinea worm disease", "Certified free (2000)"), ("Yaws", "Declared free (2016)"),
    ("Maternal and neonatal tetanus", "Validated as eliminated (2015)"), ("Trachoma", "Validated as eliminated as a public health problem (2024)")]),
  HOW4, "D",
  "All four pairs are correct. Guinea worm (dracunculiasis), spread through contaminated drinking water, was eradicated through safe water supply and surveillance. India was the first country officially declared yaws-free. Maternal and neonatal tetanus was eliminated through clean deliveries and tetanus immunisation of pregnant women. Trachoma, a bacterial eye infection caused by Chlamydia trachomatis and a leading infectious cause of blindness, was validated in October 2024 under the WHO's SAFE strategy. India was then working towards validation for kala-azar and lymphatic filariasis.\nSource: World Health Organization (news release, 8 October 2024); Ministry of Health and Family Welfare.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements about the One Nation One Subscription scheme:",
   ["It provides access to international scholarly journals for government higher-education and research institutions.",
    "Access is coordinated by INFLIBNET, an inter-university centre of the University Grants Commission.",
    "Privately managed universities are also covered by it."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Approved in November 2024 with an outlay of about ₹6,000 crore for 2025–2027, the scheme replaced many separate institutional subscriptions with a single national agreement with publishers. Access began on 1 January 2025. Statement 3 is incorrect: it covers higher-education institutions managed by the Central or State governments and central research institutions, not privately managed universities. It complements the Anusandhan National Research Foundation in strengthening India's research system.\nSource: PIB, Cabinet decision on One Nation One Subscription (25 November 2024); Ministry of Education / INFLIBNET.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  stmts("Consider the following statements about the IndiaAI Mission:",
   ["It was approved by the Union Cabinet in 2024.",
    "It provides subsidised access to GPU computing capacity for startups and researchers.",
    "It is implemented by the IndiaAI Independent Business Division under the Digital India Corporation (MeitY)."]),
  HOW3, "C",
  "All three statements are correct. Approved in March 2024 with an outlay of about ₹10,372 crore over five years, the mission's pillars include compute capacity, indigenous foundation models, datasets (the AIKosh platform), skilling, startup financing and 'safe and trusted AI'. It supports Indian large language models trained on Indian languages. India hosted the AI Impact Summit in February 2026.\nSource: PIB, Cabinet decision on the IndiaAI Mission (7 March 2024); MeitY (indiaai.gov.in).")
b.add("science-tech", "space-defence", "MEDIUM",
  code2("Consider the following statements about the Bharatiya Antariksh Station:",
   ["India plans to have it operational by 2035.",
    "It is planned to be placed in geostationary orbit."]),
  CODE2, "A",
  "Only statement 1 is correct. The plan approved by the government envisages the first module (BAS-1) around 2028 and the full station by 2035, followed by an Indian landing on the Moon by 2040. The Gaganyaan flights and the docking technology demonstrated by SpaDeX are steps towards it. Statement 2 is incorrect: like the International Space Station and China's Tiangong, it is planned for low Earth orbit (roughly 400–450 km), where crew and cargo can reach it.\nSource: ISRO; PIB, Cabinet decision on the expanded Gaganyaan programme and Bharatiya Antariksh Station (September 2024).")

# ── International relations and national ──
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the office of the UN Secretary-General:",
   ["The Secretary-General is appointed by the General Assembly on the recommendation of the Security Council.",
    "The term of António Guterres ends on 31 December 2026.",
    "No woman had held the office up to 2026.",
    "By established practice, the Secretary-General serves a five-year term."]),
  HOW4, "D",
  "All four statements are correct. Article 97 of the UN Charter provides for appointment on the Security Council's recommendation, so a permanent member's veto can block a candidate. The Council narrows the field through informal straw polls, and since 2016 candidates have also taken part in public dialogues with member states. Guterres took office in January 2017 and was reappointed in 2021. Campaigners pressed for the first woman Secretary-General, and by regional rotation Latin America and the Caribbean was seen as due.\nSource: Charter of the United Nations, Article 97; United Nations, selection of the Secretary-General (un.org) and UN News (2026).")
b.add("current-affairs", "international-relations", "EASY",
  code2("Consider the following statements about the 2030 Commonwealth Games:",
   ["They were awarded to Ahmedabad (Amdavad) in November 2025, marking a hundred years since the first Games in 1930.",
    "India will be hosting the Commonwealth Games for the first time."]),
  CODE2, "A",
  "Only statement 1 is correct. The Commonwealth Sport General Assembly in Glasgow confirmed Ahmedabad on 26 November 2025, ahead of Abuja (Nigeria), which is being considered for 2034. The first Games, then called the British Empire Games, were held at Hamilton, Canada, in 1930. Statement 2 is incorrect: New Delhi hosted the 2010 Commonwealth Games. Ahmedabad is also central to India's ambition to bid for the 2036 Olympic Games.\nSource: Commonwealth Sport (thecgf.com); Ministry of Youth Affairs and Sports / PIB.")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements about the 'Maratha Military Landscapes of India':",
   ["They were inscribed on the UNESCO World Heritage List in 2025.",
    "They include Gingee Fort in Tamil Nadu.",
    "They were inscribed as a natural World Heritage Site."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The serial property of 12 forts, built or strengthened between the seventeenth and nineteenth centuries, was inscribed at the World Heritage Committee's session in Paris in July 2025. Eleven are in Maharashtra (including Raigad, Shivneri, Pratapgad, Salher, Lohagad, Sindhudurg and Vijaydurg) and one, Gingee, is in Tamil Nadu. They range from hill forts to coastal and island forts, showing a strategic system of defence. Statement 3 is incorrect: they were inscribed as a cultural property, under criteria (iv) and (vi), becoming India's 44th World Heritage property.\nSource: UNESCO World Heritage Centre, 'Maratha Military Landscapes of India' (whc.unesco.org/en/list/1739); Ministry of Culture / PIB (July 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the United Nations:",
   ["Annalena Baerbock of Germany presides over the 80th session of the UN General Assembly.",
    "The UN Charter was signed at Yalta in 1945.",
    "The President of the General Assembly is elected for a two-year term."]),
  HOW3, "A",
  "Only statement 1 is correct. Baerbock, a former German foreign minister, was elected in June 2025 for the session that began in September 2025, the UN's 80th anniversary year. Statement 2 is incorrect: the Charter was signed at the San Francisco Conference on 26 June 1945 and came into force on 24 October 1945 (UN Day); India was among the original signatories. Statement 3 is incorrect: the President is elected for one session (one year), with the post rotating among regional groups.\nSource: United Nations (un.org), Office of the President of the General Assembly; Charter of the United Nations.")
b.add("current-affairs", "international-relations", "EASY",
  stmts("Consider the following statements about the Kailash Mansarovar Yatra:",
   ["It resumed in 2025 after a gap of several years.",
    "Its official routes run through the Lipulekh Pass in Uttarakhand and the Nathu La in Sikkim.",
    "Lake Mansarovar lies in Nepal."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The yatra, organised by the Ministry of External Affairs, had been suspended since 2020 (because of COVID-19 and India–China tensions). It resumed in June 2025 as part of the normalisation of ties after the 2024 disengagement agreement along the Line of Actual Control. Statement 3 is incorrect: Mount Kailash and Lake Mansarovar are in the Tibet Autonomous Region of China. The area is the source region of the Indus, Sutlej, Brahmaputra and Karnali.\nSource: Ministry of External Affairs, Kailash Mansarovar Yatra notices (2025).")
b.add("current-affairs", "national-schemes", "EASY",
  stmts("Consider the following statements about the PM Surya Ghar: Muft Bijli Yojana:",
   ["It was launched in 2024.",
    "It aims to install rooftop solar systems on one crore households.",
    "It aims to provide households with up to 300 units of free electricity a month.",
    "Its nodal ministry is the Ministry of New and Renewable Energy."]),
  HOW4, "D",
  "All four statements are correct. Approved in February 2024 with an outlay of about ₹75,000 crore, the scheme gives central financial assistance for rooftop solar plants of up to 3 kW, with collateral-free loans and applications through a national portal. Households save on bills and can sell surplus power to distribution companies. The scheme also supports a 'model solar village' in each district.\nSource: Ministry of New and Renewable Energy (pmsuryaghar.gov.in); PIB, Cabinet decision (29 February 2024).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements:",
   ["The Asian Development Bank is headquartered in Manila.",
    "The Asian Infrastructure Investment Bank is headquartered in Beijing.",
    "India is the second-largest shareholder in the Asian Infrastructure Investment Bank.",
    "India is not a member of the Asian Development Bank."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The AIIB, which began operations in 2016, has China as the largest shareholder and India as the second-largest, and India is also one of the largest borrowers. Statement 4 is incorrect: India was a founding member of the ADB in 1966 and is among its largest shareholders and borrowers. Japan and the United States are the ADB's largest shareholders, and its president has traditionally been Japanese.\nSource: Asian Development Bank (adb.org); Asian Infrastructure Investment Bank (aiib.org); Ministry of Finance, Department of Economic Affairs.")
b.add("current-affairs", "international-relations", "HARD",
  si("In 2025, the United Kingdom signed a treaty to transfer sovereignty over the Chagos Archipelago to Mauritius.",
     "In 2019, the International Court of Justice advised that the decolonisation of Mauritius had not been lawfully completed, because the Chagos Archipelago had been separated from it before independence."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The ICJ advisory opinion (February 2019), followed by a UN General Assembly resolution and a 2021 ruling of the International Tribunal for the Law of the Sea's special chamber, built legal pressure on the UK, which led to the treaty of 22 May 2025. Under it, the UK and US retain the Diego Garcia military base on a long lease. India consistently supported Mauritius's claim, in line with its support for decolonisation.\nSource: International Court of Justice, Advisory Opinion on the Chagos Archipelago (25 February 2019); UK Government and Ministry of External Affairs statements (May 2025).")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock03_batch03.csv")
