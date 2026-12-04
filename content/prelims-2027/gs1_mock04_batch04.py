"""GS Paper I, Mock 4, batch 4: history, geography, polity, economy, science and technology, national schemes."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m04-b04")

# ── History and culture ──
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Puppetry tradition — State",
   [("Kathputli", "Rajasthan"), ("Tholu Bommalata", "Andhra Pradesh"), ("Putul Nach", "West Bengal"), ("Ravanachhaya", "Kerala")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Kathputli is a string-puppet form, Tholu Bommalata uses large, coloured leather shadow puppets, and Putul Nach is a rod-puppet tradition. Pair 4 is incorrect: Ravanachhaya is a shadow-puppet form of Odisha, using small, uncoloured deer-skin puppets. Kerala's shadow puppetry is Tholpavakoothu, traditionally performed in Bhagavathy temples.\nSource: Centre for Cultural Resources and Training (CCRT), Ministry of Culture; NCERT, An Introduction to Indian Art (Class XI).")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about revolutionary activity in the freedom struggle:",
   ["The Hindustan Socialist Republican Association was formed at a meeting at Feroz Shah Kotla, Delhi, in 1928.",
    "The Kakori train action of 1925 was carried out by the Hindustan Socialist Republican Association.",
    "The Anushilan Samiti was a revolutionary society active mainly in Bengal."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. Bhagat Singh, Sukhdev, Chandrashekhar Azad and others renamed the organisation and adopted socialism as a goal. Statement 2 is incorrect: the Kakori action (August 1925), in which government money was taken from a train near Lucknow, was carried out by the Hindustan Republican Association, founded in 1924 by Sachindranath Sanyal and others. Ramprasad Bismil, Ashfaqulla Khan and others were executed after the Kakori trial. The Anushilan Samiti, like the Jugantar group, worked through physical-culture societies and secret cells.\nSource: Bipan Chandra et al., India's Struggle for Independence; NCERT, Themes in Indian History Part III (Class XII).")
b.add("history", "ancient-india", "MEDIUM",
  code2("Consider the following statements about Jainism:",
   ["Monks of the Digambara tradition renounce clothing.",
    "The Svetambara tradition holds that women cannot attain liberation (kaivalya) without first being reborn as men."]),
  CODE2, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: it is the Digambara tradition that holds this view. Svetambaras accept that women can attain liberation, and believe that Mallinatha, the 19th tirthankara, was a woman. Jain tradition links the split to Bhadrabahu's migration to Karnataka during a famine in the Mauryan period, while Sthulabhadra's followers stayed in Magadha. The Svetambara canon is in Ardhamagadhi Prakrit, but Digambaras do not accept it as authentic.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Thinkers, Beliefs and Buildings'; R.S. Sharma, India's Ancient Past.")
b.add("history", "art-culture", "EASY",
  pairs("Consider the following pairs:", "Painting tradition — State mainly associated with it",
   [("Warli", "Maharashtra"), ("Pithora", "Gujarat"), ("Pattachitra", "Odisha"), ("Madhubani", "Bihar")]),
  HOW4, "D",
  "All four pairs are correct. Warli paintings of the Sahyadri foothills use white rice-paste figures on mud walls. Pithora paintings, made by the Rathwa and Bhilala communities of Gujarat and neighbouring Madhya Pradesh, are ritual murals. Odisha's Pattachitra is painted on cloth (patta) and is linked with the Jagannatha tradition of Puri. Madhubani (Mithila) painting, traditionally done by women, has a Geographical Indication tag.\nSource: Centre for Cultural Resources and Training, Ministry of Culture; NCERT, Living Craft Traditions of India (Class XI, Heritage Crafts).")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements about classical languages of India:",
   ["Tamil was the first language to be declared a classical language, in 2004.",
    "In 2024, Marathi, Pali, Prakrit, Assamese and Bengali were declared classical languages.",
    "Classical languages are listed in a separate Schedule of the Constitution."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Sanskrit, Telugu, Kannada, Malayalam and Odia were added between 2005 and 2014, and the October 2024 decision raised the total to eleven. Statement 3 is incorrect: classical status is conferred by a decision of the Union government on the advice of an expert committee, and has no constitutional basis. The Eighth Schedule lists 22 languages for other purposes. Classical status brings support such as centres of excellence and national awards for scholars.\nSource: PIB, Cabinet decision on classical languages (3 October 2024); Ministry of Culture.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Measure on education in British India — Year",
   [("Macaulay's Minute on Education", "1835"), ("Wood's Despatch", "1854"), ("Hunter Commission", "1882"), ("Sadler Commission (Calcutta University Commission)", "1917")]),
  HOW4, "D",
  "All four pairs are correct. Macaulay's Minute argued for English-medium education and the 'downward filtration' of Western learning. Wood's Despatch, often called the Magna Carta of English education in India, led to departments of public instruction and the universities of Calcutta, Bombay and Madras in 1857. The Hunter Commission focused on primary and secondary education. The Sadler Commission reviewed university education, recommended a 12-year school course before university, and suggested separate boards for secondary education.\nSource: Spectrum, A Brief History of Modern India; NCERT, Themes in Indian History Part III (Class XII).")
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about early Indian coinage:",
   ["Punch-marked coins are among the earliest coins of the subcontinent.",
    "Most punch-marked coins were made of silver.",
    "Punch-marked coins carry symbols rather than the names of kings.",
    "Large-scale minting of gold coins in India began under the Indo-Greeks."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Punch-marked coins, from about the sixth century BCE, were made of silver and sometimes copper, and carry symbols such as the sun, trees and animals stamped with punches. Statement 4 is incorrect: the Indo-Greeks are known for coins bearing the portraits and names of kings, but the Kushanas were the first to issue gold coins on a large scale, around the first century CE. The Guptas also issued very fine gold coins.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Kings, Farmers and Towns'.")

# ── Geography ──
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about cyclones:",
   ["Tropical cyclones generally form over oceans with surface temperatures above about 27°C.",
    "Extratropical (temperate) cyclones form along fronts where warm and cold air masses meet.",
    "Tropical cyclones usually gain strength after crossing the coast."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Tropical cyclones also need the Coriolis force, so they do not form within about 5° of the equator. Condensation of water vapour releases heat that powers the storm. Statement 3 is incorrect: they weaken after landfall because their moisture supply is cut off and friction increases. Extratropical cyclones, which bring the western disturbances to north-west India, cover larger areas and can form over both land and sea.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Atmospheric Circulation and Weather Systems'.")
b.add("geography", "physical-geography", "MEDIUM",
  si("Ocean surface salinity is generally higher in the subtropics than at the equator.",
     "Subtropical oceans have high evaporation and little rainfall, while equatorial regions receive heavy rainfall."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The average salinity of the oceans is about 35 parts per thousand. Salinity is affected by evaporation, rainfall, river inflow, the freezing and melting of ice, and ocean currents. Partly enclosed seas show extremes: the Red Sea and the Persian Gulf, in hot dry regions, are very salty, while the Baltic Sea, fed by many rivers in a cool climate, has low salinity.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Water (Oceans)'.")
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements:",
   ["Relative humidity rises when air is warmed without any change in its moisture content.",
    "Rising air cools because it expands as pressure falls.",
    "Dew point is the temperature at which air becomes saturated with water vapour."]),
  HOW3, "B",
  "Statements 2 and 3 are correct. Rising air cools adiabatically, without losing heat to its surroundings; this is why clouds form as air rises over mountains or along fronts. When air cools to its dew point, condensation begins. Statement 1 is incorrect: warm air can hold more moisture, so warming air without adding moisture lowers its relative humidity. Relative humidity is the ratio of the moisture actually present to the most the air could hold at that temperature.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Water in the Atmosphere'.")
b.add("geography", "indian-geography", "EASY",
  pairs("Consider the following pairs:", "Dam — River",
   [("Sardar Sarovar", "Narmada"), ("Tehri", "Bhagirathi"), ("Nagarjuna Sagar", "Krishna"), ("Bhakra", "Beas")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Sardar Sarovar, in Gujarat, is the largest dam of the Narmada valley project. Tehri, in Uttarakhand, is one of the highest dams in India. Nagarjuna Sagar lies on the Telangana–Andhra Pradesh border. Pair 4 is incorrect: the Bhakra dam, in Himachal Pradesh, is on the Sutlej, and its reservoir is the Gobind Sagar. The Pong dam is on the Beas.\nSource: NCERT, India: Physical Environment (Class XI), 'Drainage System'; Central Water Commission.")
b.add("geography", "world-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Lake — Country or countries on its shores",
   [("Victoria", "Uganda, Kenya and Tanzania"), ("Baikal", "Russia"), ("Titicaca", "Peru and Bolivia"), ("Tanganyika", "Tanzania, the Democratic Republic of the Congo, Burundi and Zambia")]),
  HOW4, "D",
  "All four pairs are correct. Lake Victoria, the largest lake in Africa, is a source of the White Nile. Lake Baikal, in Siberia, is the world's deepest lake and holds about a fifth of the world's unfrozen surface fresh water. Lake Titicaca, in the Andes, is often described as the highest navigable lake. Lake Tanganyika, in the East African Rift, is among the longest and deepest lakes in the world.\nSource: Goh Cheng Leong, Certificate Physical and Human Geography; Oxford Student Atlas.")

# ── Polity ──
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the Deputy Speaker of the Lok Sabha:",
   ["The House chooses its Deputy Speaker from among its own members.",
    "The Deputy Speaker submits a letter of resignation to the Speaker.",
    "The Constitution does not use the term 'Speaker pro tem'.",
    "No Deputy Speaker was elected during the term of the 17th Lok Sabha (2019–2024)."]),
  HOW4, "D",
  "All four statements are correct. Articles 93 and 94 provide for the election, resignation and removal of the Speaker and Deputy Speaker; the Speaker in turn resigns to the Deputy Speaker. The Constitution does not fix a time limit for electing the Deputy Speaker. Under Article 95, when both offices are vacant, a member appointed by the President performs the Speaker's duties; in practice, the senior member who swears in new members is called the Speaker pro tem. The 17th Lok Sabha ran its whole term without a Deputy Speaker, which drew criticism.\nSource: Constitution of India, Articles 93–95; M. Laxmikanth, Indian Polity; Lok Sabha Secretariat.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about proposals for simultaneous elections:",
   ["A High-Level Committee chaired by former President Ram Nath Kovind recommended simultaneous elections.",
    "It recommended holding Lok Sabha and State Assembly elections together first, followed by municipal and panchayat elections within 100 days.",
    "The Constitution (One Hundred and Twenty-Ninth Amendment) Bill, 2024 was referred to a Joint Parliamentary Committee.",
    "Elections to the Lok Sabha and the State Assemblies were largely held together from 1951–52 until 1967."]),
  HOW4, "D",
  "All four statements are correct. The Committee submitted its report in March 2024, and the Union Cabinet accepted its recommendations in September 2024. The Bill, introduced in December 2024, proposes a new Article 82A, which would align the terms of State Assemblies with that of the Lok Sabha. The cycle broke down after 1967 because of early dissolutions of Assemblies and, later, of the Lok Sabha. Supporters cite lower costs and less disruption from frequent model codes of conduct; critics raise concerns about federalism and accountability.\nSource: Report of the High-Level Committee on Simultaneous Elections (March 2024); PIB; PRS Legislative Research.")
b.add("polity", "judiciary", "MEDIUM",
  code2("Consider the following statements about Article 142 of the Constitution:",
   ["It empowers the Supreme Court to pass any decree or order necessary for doing complete justice in any case before it.",
    "High Courts have the same power under Article 142."]),
  CODE2, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: the power under Article 142 belongs only to the Supreme Court. The Court has used it, among other things, to order compensation in the Bhopal gas leak case, to allot land for a mosque in the Ayodhya judgment (2019), and, in Shilpa Sailesh v. Varun Sreenivasan (2023), to dissolve marriages that have irretrievably broken down. The Court has said the power must be used carefully and cannot override fundamental rights or express statutory provisions.\nSource: Constitution of India, Article 142; Supreme Court of India, Shilpa Sailesh v. Varun Sreenivasan (2023); M. Laxmikanth, Indian Polity.")

# ── Economy ──
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about ethanol blending in India:",
   ["India reached about 20 per cent ethanol blending in petrol in 2025.",
    "Ethanol for blending can be made from sugarcane juice, molasses and grains such as maize and damaged rice.",
    "The National Policy on Biofuels was issued in 2018 and amended in 2022.",
    "Petrol blended with 20 per cent ethanol (E20) has a higher energy content per litre than unblended petrol."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The 2022 amendment brought the 20 per cent target forward from 2030 to the 2025-26 ethanol supply year, and it was reached in 2025. Blending cuts crude oil imports and carbon emissions and supports sugarcane and grain farmers, but raises concerns about water use and food-versus-fuel trade-offs. Statement 4 is incorrect: ethanol has less energy per litre than petrol, so E20 slightly lowers fuel efficiency in vehicles not tuned for it.\nSource: Ministry of Petroleum and Natural Gas / PIB; National Policy on Biofuels, 2018 (amended 2022); NITI Aayog, Roadmap for Ethanol Blending in India 2020-25.")

# ── Science and technology ──
b.add("science-tech", "biology-health", "MEDIUM",
  si("Radiocarbon dating cannot be used to find the age of dinosaur fossils.",
     "Carbon-14 has a half-life of about 5,730 years, so too little of it remains to be measured after about 50,000 years."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Living organisms take in carbon-14, formed in the atmosphere by cosmic rays, along with ordinary carbon. After death, the carbon-14 decays at a known rate. Dinosaurs died out about 66 million years ago, far beyond the method's range. Such fossils are dated instead from the surrounding rock layers, using isotopes with very long half-lives such as uranium-238 and potassium-40.\nSource: NCERT, Physics (Class XII), 'Nuclei'; NCERT, Science (Class X).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  code2("Consider the following statements about sodium-ion batteries:",
   ["Sodium is far more abundant and widely distributed than lithium.",
    "Sodium-ion batteries generally store more energy per kilogram than lithium-ion batteries."]),
  CODE2, "A",
  "Only statement 1 is correct. Sodium can be obtained cheaply from common salt, and sodium-ion cells avoid lithium, cobalt and nickel, which have concentrated supply chains. They also perform well at low temperatures. Statement 2 is incorrect: sodium ions are heavier and larger, so these batteries have lower energy density. They are therefore seen as suited to stationary grid storage and low-cost vehicles rather than long-range electric cars.\nSource: NITI Aayog; Department of Science and Technology / PIB; International Energy Agency, Global EV Outlook.")

# ── National schemes ──
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about Particularly Vulnerable Tribal Groups (PVTGs):",
   ["There are 75 PVTGs in India.",
    "The PM-JANMAN mission, launched in 2023, aims to provide basic facilities to PVTG households and habitations.",
    "PVTGs are a category defined in the Constitution."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. PM-JANMAN was launched on Janjatiya Gaurav Divas (15 November 2023), the birth anniversary of Birsa Munda, and covers safe housing, drinking water, roads, health, education, electricity and livelihoods. Odisha has the largest number of PVTGs. Statement 3 is incorrect: PVTG is an administrative category. It grew from the Dhebar Commission's (1960–61) finding of inequality among Scheduled Tribes, and the criteria are pre-agricultural technology, low literacy, economic backwardness, and a stagnant or declining population.\nSource: Ministry of Tribal Affairs; PIB, PM-JANMAN (November 2023).")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the Vibrant Villages Programme:",
   ["Its first phase covers selected villages along India's northern border.",
    "It is implemented by the Ministry of Home Affairs.",
    "Its first phase includes villages in Ladakh and Arunachal Pradesh.",
    "A second phase approved in 2025 extends it to villages along India's other international land borders."]),
  HOW4, "D",
  "All four statements are correct. Approved in 2023, the first phase covers villages in Arunachal Pradesh, Sikkim, Uttarakhand, Himachal Pradesh and Ladakh. It aims to improve roads, connectivity, livelihoods and tourism so that people are not forced to migrate out of strategically important border areas. The second phase (April 2025) covers villages along the borders with Pakistan, Nepal, Bhutan, Bangladesh and Myanmar, and runs to 2028-29.\nSource: PIB, Cabinet decisions on Vibrant Villages Programme (15 February 2023; 4 April 2025); Ministry of Home Affairs.")
b.add("current-affairs", "national-schemes", "EASY",
  stmts("Consider the following statements about the Agnipath scheme:",
   ["Recruits, called Agniveers, serve for four years.",
    "Up to 25 per cent of each batch may be retained in the regular cadre.",
    "The scheme applies only to the Indian Army."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The scheme was introduced in 2022 for recruitment below officer rank, for ages 17.5 to 21. Agniveers leaving after four years receive a 'Seva Nidhi' package, and several central forces have reserved posts for former Agniveers. Statement 3 is incorrect: the scheme covers all three services, the Army, the Navy and the Air Force. The government says it brings in a younger force; critics have raised concerns about training time and job security.\nSource: Ministry of Defence / PIB (June 2022).")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about PM Vishwakarma:",
   ["It supports artisans and craftspeople in 18 traditional trades.",
    "It offers collateral-free loans of up to ₹3 lakh at a concessional rate of interest.",
    "The Ministry of Micro, Small and Medium Enterprises is its nodal ministry.",
    "It is open only to members of the Scheduled Castes and Scheduled Tribes."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Launched on 17 September 2023, the scheme covers trades such as carpentry, blacksmithy, pottery, sculpture, goldsmithy and tailoring. Beneficiaries get recognition through a certificate and ID card, skill training with a stipend, a toolkit incentive, and loans in two tranches (₹1 lakh and ₹2 lakh) at 5 per cent interest, plus incentives for digital transactions and marketing support. Statement 4 is incorrect: eligibility depends on working in a covered trade, not on caste, though many of these communities are socially backward.\nSource: Ministry of MSME (pmvishwakarma.gov.in); PIB.")
b.add("current-affairs", "national-schemes", "EASY",
  code2("Consider the following statements about the SVAMITVA scheme:",
   ["It uses drone surveys to map inhabited rural land and give owners property cards.",
    "It is implemented by the Ministry of Rural Development."]),
  CODE2, "A",
  "Only statement 1 is correct. Launched on National Panchayati Raj Day (24 April 2020), SVAMITVA (Survey of Villages and Mapping with Improvised Technology in Village Areas) gives households a legal record of their homes in village residential (abadi) areas. Property cards help owners use their land as collateral for loans, reduce disputes, and improve panchayat tax collection and planning. Statement 2 is incorrect: it is implemented by the Ministry of Panchayati Raj, with the Survey of India as the technology partner.\nSource: Ministry of Panchayati Raj (svamitva.nic.in); PIB.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the 'Lakhpati Didi' initiative:",
   ["A Lakhpati Didi is a self-help group member whose annual household income is at least ₹1 lakh.",
    "The target was raised to three crore Lakhpati Didis in the interim Union Budget 2024-25.",
    "It is implemented by the Ministry of Women and Child Development."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The income must be earned on a sustained basis, measured over at least four agricultural seasons or business cycles. The initiative builds on the self-help group network and supports livelihoods through skill training, credit, market access and technology such as drones for women's groups. Statement 3 is incorrect: it is implemented under the Deendayal Antyodaya Yojana–National Rural Livelihoods Mission of the Ministry of Rural Development.\nSource: Ministry of Rural Development (DAY-NRLM); Interim Union Budget 2024-25; PIB.")
b.add("current-affairs", "national-schemes", "MEDIUM",
  stmts("Consider the following statements about the Digital Agriculture Mission:",
   ["It was approved by the Union Cabinet in September 2024.",
    "AgriStack, part of the Mission, includes a registry of farmers and a registry of crops sown.",
    "Farmers are to receive a digital identity linked to their land records.",
    "It is implemented by the Ministry of Electronics and Information Technology."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. AgriStack, built as digital public infrastructure, combines a Farmers' Registry, geo-referenced village maps and a Crop Sown Registry based on digital crop surveys. The Mission also includes the Krishi Decision Support System, which brings together remote-sensing, soil, weather and crop data. It is meant to make crop insurance, credit and scheme benefits easier to deliver, and to improve crop-production estimates. Statement 4 is incorrect: it is implemented by the Ministry of Agriculture and Farmers Welfare, with the States.\nSource: PIB, Cabinet decision on the Digital Agriculture Mission (2 September 2024); Ministry of Agriculture and Farmers Welfare.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock04_batch04.csv")
