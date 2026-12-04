"""GS Paper I, Mock 3, batch 1: static history, geography and polity."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m03-b01")

# ── History ──
b.add("history", "ancient-india", "EASY",
  stmts("Consider the following statements about the Harappan civilisation:",
   ["A large public bath has been found at Mohenjodaro.",
    "Lothal has a structure widely interpreted as a dockyard.",
    "Evidence of a ploughed field has been found at Kalibangan.",
    "The Harappan script has been deciphered."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The Great Bath, a watertight brick tank in the citadel of Mohenjodaro, was probably used for ritual bathing. Lothal, on a tributary near the Gulf of Khambhat, has a large brick basin linked to a channel, generally read as a dockyard, together with a bead-making area. The furrowed field at Kalibangan (Rajasthan) belongs to the Early Harappan phase. Statement 4 is incorrect: the script, written mostly from right to left on seals, has not been deciphered.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Bricks, Beads and Bones'.")
b.add("history", "ancient-india", "HARD",
  pairs("Consider the following pairs:", "Text — Veda to which it belongs",
   [("Aitareya Brahmana", "Rig Veda"), ("Shatapatha Brahmana", "Yajur Veda"),
    ("Chandogya Upanishad", "Sama Veda"), ("Mundaka Upanishad", "Atharva Veda")]),
  HOW4, "D",
  "All four pairs are correct. Each Veda has its Samhita (hymns), Brahmanas (ritual prose), Aranyakas and Upanishads. The Shatapatha Brahmana belongs to the Shukla (White) Yajur Veda and is a major source on later Vedic sacrifice and society. The Chandogya Upanishad contains the teaching 'tat tvam asi'. The Mundaka Upanishad is the source of 'satyameva jayate', India's national motto.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "Mahajanapada — Capital",
   [("Magadha", "Rajagriha"), ("Avanti", "Ujjayini"), ("Vatsa", "Kaushambi"), ("Kosala", "Champa")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Rajagriha (Rajgir) was Magadha's early capital before Pataliputra. Ujjayini (Ujjain) was the capital of Avanti, Magadha's chief rival. Kaushambi, on the Yamuna, was the capital of the Vatsas. Pair 4 is incorrect: Kosala's capital was Shravasti, with Ayodhya and Saketa as important towns. Champa was the capital of Anga, which Magadha conquered under Bimbisara.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Kings, Farmers and Towns'; Anguttara Nikaya list of sixteen mahajanapadas.")
b.add("history", "art-culture", "MEDIUM",
  si("Sculpture of the Gandhara school shows strong Graeco-Roman influence.",
     "The Gandhara region lay on the routes linking north-western India with the Hellenistic and Roman world."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Gandhara (around Peshawar and Taxila) was ruled by Indo-Greeks, Shakas and Kushanas and traded with the West, so its Buddha images show wavy hair, heavy drapery and realistic anatomy. They were carved mainly in grey-blue schist and stucco. The Mathura school, using spotted red sandstone, developed a more indigenous style. Both flourished under the Kushanas.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI), 'Post-Mauryan Trends in Indian Art and Architecture'.")
b.add("history", "ancient-india", "HARD",
  stmts("Consider the following statements about the Aihole inscription:",
   ["It was composed by the poet Ravikirti.",
    "It is written in Prakrit.",
    "It records the achievements of the Rashtrakuta king Pulakeshin II."]),
  HOW3, "A",
  "Only statement 1 is correct. The inscription (634–35 CE) in the Meguti temple at Aihole is a Sanskrit prashasti composed by the Jaina poet Ravikirti, who compares himself to Kalidasa and Bharavi; so statement 2 is incorrect. Statement 3 is incorrect: Pulakeshin II was the greatest ruler of the Chalukyas of Badami (Vatapi). The inscription records his victory over Harshavardhana on the Narmada. The Rashtrakutas later overthrew the Chalukyas of Badami in the eighth century.\nSource: NCERT, Our Pasts II (Class VII); Archaeological Survey of India; K.A. Nilakanta Sastri, A History of South India.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Bahmani kingdom:",
   ["It was founded in 1347.",
    "Its minister Mahmud Gawan built a madrasa at Bidar.",
    "Its rulers built the Gol Gumbaz at Bidar."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Alauddin Hasan Bahman Shah founded the kingdom after revolting against Muhammad bin Tughluq, with Gulbarga as the first capital; the capital later moved to Bidar. Mahmud Gawan, a Persian-born minister, built a large madrasa at Bidar in the 1470s. Statement 3 is incorrect: the Gol Gumbaz, the tomb of Muhammad Adil Shah, is at Bijapur. It was built by the Adil Shahis, one of the five Deccan Sultanates that emerged as the Bahmani kingdom broke up.\nSource: NCERT, Our Pasts II (Class VII); Satish Chandra, Medieval India Part I; Archaeological Survey of India.")
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Monument — Ruler in whose reign it was built",
   [("Buland Darwaza, Fatehpur Sikri", "Akbar"), ("Humayun's Tomb, Delhi", "Humayun"),
    ("Red Fort, Delhi", "Shah Jahan"), ("Badshahi Mosque, Lahore", "Aurangzeb")]),
  HOW4, "C",
  "Pairs 1, 3 and 4 are correct. Akbar built the Buland Darwaza to mark his Gujarat campaign. Shah Jahan built the Red Fort (Qila-i-Mubarak) at Shahjahanabad. Aurangzeb built the Badshahi Mosque in 1673. Pair 2 is incorrect: Humayun's tomb was built after his death, during Akbar's reign (completed around 1570), at the initiative of his widow Bega Begum. With its double dome and charbagh garden, it set the pattern later perfected in the Taj Mahal.\nSource: NCERT, Themes in Indian History Part II (Class XII); NCERT, An Introduction to Indian Art Part I (Class XI); Archaeological Survey of India.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about Maratha administration under Shivaji:",
   ["He was assisted by a council of eight ministers, the Ashtapradhan.",
    "The Peshwa was the chief minister.",
    "Chauth was a levy of one-fourth of the land revenue of a territory.",
    "Sardeshmukhi was an additional levy of one-tenth."]),
  HOW4, "D",
  "All four statements are correct. The Ashtapradhan included the Peshwa (Mukhya Pradhan), the Amatya (finance), the Senapati (army) and the Nyayadhish (justice). Chauth and sardeshmukhi were collected from areas outside direct Maratha rule, in return for protection, and they financed Maratha expansion. Under Shivaji's successors, the Peshwas of the Bhat family became the effective rulers from Pune.\nSource: NCERT, Our Pasts II (Class VII), 'Eighteenth-Century Political Formations'; Satish Chandra, Medieval India Part II.")
b.add("history", "modern-india", "EASY",
  stmts("Consider the following statements about the partition of Bengal:",
   ["It was carried out during the viceroyalty of Lord Curzon.",
    "It came into effect on 16 October 1905, which was observed as a day of mourning.",
    "It was annulled by Lord Minto in 1909."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The partition was officially justified as administrative convenience, but it was widely seen as an attempt to divide Bengali-speaking Hindus and Muslims and weaken nationalist Bengal. On 16 October 1905, people fasted, bathed in the Ganga and tied rakhis as a sign of unity, and the Swadeshi and boycott movement spread. Statement 3 is incorrect: the partition was annulled in 1911, announced at the Delhi Durbar of George V during Lord Hardinge's viceroyalty, along with the shift of the capital to Delhi.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence; Sumit Sarkar, Modern India.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Act — Provision",
   [("Regulating Act, 1773", "Provided for a Supreme Court at Calcutta"), ("Pitt's India Act, 1784", "Created a Board of Control"),
    ("Charter Act, 1813", "Set aside a sum of one lakh rupees a year for education"), ("Charter Act, 1833", "Made the Governor-General of Bengal the Governor-General of India")]),
  HOW4, "D",
  "All four pairs are correct. The Regulating Act was the first parliamentary step to control the East India Company; the Supreme Court was set up in 1774. Pitt's India Act created a Board of Control in Britain to supervise the Company's civil, military and revenue affairs ('dual control'). The 1813 Act ended the Company's trade monopoly in India (except tea and trade with China). The 1833 Act made William Bentinck the first Governor-General of India and ended the Company's commercial functions.\nSource: M. Laxmikanth, Indian Polity, 'Historical Background'; NCERT, Themes in Indian History Part III (Class XII).")
b.add("history", "modern-india", "HARD",
  si("The Poona Pact of 1932 reserved more seats for the depressed classes in the provincial legislatures than the Communal Award had offered.",
     "Under the Poona Pact, the depressed classes were to elect their representatives through joint electorates, with reserved seats, instead of separate electorates."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The Communal Award (August 1932) had given the depressed classes separate electorates. Gandhi began a fast unto death in Yerawada jail against this, and the Pact between Gandhi and B.R. Ambedkar replaced separate electorates with joint electorates and reserved seats. The rise in reserved seats (to 148, against 71 in the Award) was a separate part of the compromise. It did not follow from the change in the type of electorate.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence.")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements about Indian classical music:",
   ["Tyagaraja, Muthuswami Dikshitar and Syama Sastri are known as the trinity of Carnatic music.",
    "Khayal is an older form of Hindustani music than Dhrupad.",
    "Thumri is mainly a form of Carnatic music."]),
  HOW3, "A",
  "Only statement 1 is correct. The three composers lived around Thiruvarur and Thanjavur in the late eighteenth and early nineteenth centuries. Statement 2 is incorrect: Dhrupad, austere and associated with temple and court music (Tansen sang Dhrupad), is the older form; Khayal became prominent in the eighteenth century. Statement 3 is incorrect: Thumri is a light-classical form of Hindustani music, associated especially with Lucknow and Banaras and with expressing romantic or devotional themes.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI); Ministry of Culture and Sangeet Natak Akademi.")

# ── Geography ──
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about the atmosphere:",
   ["Most of the atmosphere's ozone lies in the stratosphere.",
    "In the troposphere, temperature generally falls with increasing height.",
    "The troposphere is thicker over the equator than over the poles.",
    "Jet aircraft often fly in the lower stratosphere because it is largely free of weather disturbances."]),
  HOW4, "D",
  "All four statements are correct. The ozone layer, roughly 15–35 km up, absorbs ultraviolet radiation, which is why temperature rises with height in the stratosphere. In the troposphere it falls by about 6.5°C per km (the normal lapse rate). Strong convection over the hot equator raises the tropopause to about 18 km, against about 8 km at the poles. Nearly all weather (clouds, rain, storms) occurs in the troposphere, so the calm lower stratosphere suits jet aircraft.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Composition and Structure of Atmosphere'.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Hills — State",
   [("Garo Hills", "Meghalaya"), ("Mikir Hills", "Assam"), ("Mahadeo Hills", "Madhya Pradesh"), ("Patkai Hills", "Bihar")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The Garo, Khasi and Jaintia Hills form the Meghalaya plateau, an extension of the Peninsular block. The Mikir (Karbi Anglong) Hills lie south of the Brahmaputra in Assam. The Mahadeo Hills, part of the Satpura range, include Pachmarhi and Dhupgarh, the highest point in Madhya Pradesh. Pair 4 is incorrect: the Patkai Hills (Patkai Bum) lie along the border of Arunachal Pradesh and Myanmar, part of the Purvanchal ranges.\nSource: NCERT, India: Physical Environment (Class XI), 'Structure and Physiography'.")
b.add("geography", "world-geography", "MEDIUM",
  si("Regions with a Mediterranean climate receive most of their rainfall in winter.",
     "In winter, the westerly wind belt shifts towards the equator and brings rain-bearing depressions to these regions."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Mediterranean climates (around 30°–45° latitude on the western sides of continents: the Mediterranean basin, California, central Chile, south-western Australia and the Cape region) lie under the subtropical high-pressure belt in summer, which makes summers hot and dry. In winter, the pressure and wind belts shift equatorwards, and westerly depressions bring rain. Citrus fruits, olives and grapes are typical crops.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'World Climate and Climate Change'; G.C. Leong, Certificate Physical and Human Geography.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Waterfall — River",
   [("Jog Falls", "Sharavati"), ("Dudhsagar Falls", "Mandovi"), ("Hundru Falls", "Subarnarekha"), ("Athirappilly Falls", "Chalakudy")]),
  HOW4, "D",
  "All four pairs are correct. Jog Falls (Karnataka), on the Sharavati, plunges about 250 m from the Western Ghats. Dudhsagar lies on the Goa–Karnataka border, in Bhagwan Mahavir Wildlife Sanctuary. Hundru Falls, near Ranchi, is where the Subarnarekha drops off the edge of the Ranchi plateau. Athirappilly (Kerala) is on the Chalakudy river; a proposed hydroelectric project there has been opposed on ecological grounds.\nSource: NCERT, India: Physical Environment (Class XI); Survey of India maps; State tourism departments.")
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about tropical cyclones:",
   ["They form over warm seas, generally with surface temperatures above about 26–27°C.",
    "They rarely form within about 5° of the equator.",
    "In the Northern Hemisphere, their winds circulate clockwise around the centre."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Cyclones draw their energy from the latent heat released when moist air rises and condenses, so they need warm water and weaken over land. Near the equator, the Coriolis force is too weak to set up the spinning motion. Statement 3 is incorrect: in the Northern Hemisphere, winds spiral anticlockwise around a cyclone's low-pressure centre (clockwise in the Southern Hemisphere). The calm eye at the centre is surrounded by the eyewall, where winds are strongest.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Atmospheric Circulation and Weather Systems'; India Meteorological Department.")
b.add("geography", "physical-geography", "HARD",
  code2("Consider the following statements about earthquake waves:",
   ["S-waves cannot pass through the Earth's liquid outer core.",
    "P-waves travel more slowly than S-waves."]),
  CODE2, "A",
  "Only statement 1 is correct. S (secondary, shear) waves move material at right angles to their direction of travel and cannot pass through liquids. Their absence beyond about 103° from the epicentre gave the first evidence that the outer core is liquid. Statement 2 is incorrect: P (primary) waves are compressional, travel through solids, liquids and gases, and are the fastest, which is why they reach a seismograph first. Surface waves arrive last and cause most of the damage.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'The Interior of the Earth'.")

# ── Polity ──
b.add("polity", "constitution-framework", "EASY",
  stmts("Consider the following statements about the Preamble to the Constitution of India:",
   ["The words 'socialist' and 'secular' were added by the 42nd Amendment.",
    "The Supreme Court has held that the Preamble is part of the Constitution.",
    "The Preamble is directly enforceable in a court of law."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The 42nd Amendment (1976) also added 'integrity'. In Berubari (1960), the Court said the Preamble was not part of the Constitution, but in Kesavananda Bharati (1973) it held that it is, and that it can be amended so long as the basic structure is not damaged. Statement 3 is incorrect: the Preamble is not a source of power or of enforceable rights, though courts use it to interpret ambiguous provisions.\nSource: Constitution of India, Preamble; Kesavananda Bharati v. State of Kerala (1973); M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Article — Fundamental Right",
   [("Article 17", "Abolition of untouchability"), ("Article 23", "Prohibition of traffic in human beings and forced labour"),
    ("Article 25", "Freedom of conscience and free profession, practice and propagation of religion"),
    ("Article 30", "Right of minorities to establish and administer educational institutions")]),
  HOW4, "D",
  "All four pairs are correct. Article 17 forbids untouchability in any form, and its enforcement law is the Protection of Civil Rights Act, 1955. Article 23 also bans begar (forced labour without payment), and Article 24 prohibits employing children below 14 in hazardous work. Article 25 is subject to public order, morality and health. Article 30 applies to religious and linguistic minorities.\nSource: Constitution of India, Part III; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about the Directive Principles of State Policy:",
   ["Article 44 directs the State to endeavour to secure a uniform civil code for citizens.",
    "Article 48A directs the State to protect and improve the environment and to safeguard forests and wildlife.",
    "Article 50 directs the State to separate the judiciary from the executive in public services.",
    "They are enforceable by courts."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct; Article 48A was added by the 42nd Amendment (1976), together with the duty in Article 51A(g). Statement 4 is incorrect: Article 37 says the Directive Principles are not enforceable by any court, though they are 'fundamental in the governance of the country' and the State must apply them in making laws. Courts have read several of them into Article 21; in Minerva Mills (1980), the Supreme Court described harmony between Fundamental Rights and Directive Principles as part of the basic structure.\nSource: Constitution of India, Articles 37, 44, 48A and 50; M. Laxmikanth, Indian Polity.")
b.add("polity", "parliament-executive", "EASY",
  si("Unlike the Lok Sabha, the Rajya Sabha can never be dissolved.",
     "One-third of the members of the Rajya Sabha retire every second year."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Article 83(1) makes the Rajya Sabha continuous. Because members serve six-year terms and retire in batches of one-third every two years, the House is never entirely renewed at once and so is never dissolved. The Lok Sabha, by contrast, has a five-year term unless dissolved earlier by the President.\nSource: Constitution of India, Article 83; Representation of the People Act, 1951, section 154.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about parliamentary financial committees:",
   ["The Public Accounts Committee has members from both Houses of Parliament.",
    "All members of the Estimates Committee are from the Lok Sabha.",
    "A minister can be a member of the Public Accounts Committee."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The PAC has 22 members (15 from the Lok Sabha, 7 from the Rajya Sabha), and since 1967 its chairperson has, by convention, been a member of the opposition. It examines the CAG's audit reports. The Estimates Committee, whose 30 members are all drawn from the Lok Sabha, suggests economies in expenditure. Statement 3 is incorrect: ministers cannot be members of these committees, because the committees scrutinise the executive.\nSource: Rules of Procedure and Conduct of Business in Lok Sabha; M. Laxmikanth, Indian Polity, 'Parliamentary Committees'.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Comptroller and Auditor-General of India (CAG):",
   ["The office is provided for in Article 148 of the Constitution.",
    "The procedure and grounds for removing the CAG are the same as those for removing a Supreme Court judge.",
    "A former CAG cannot hold any further office under the Union or a State government.",
    "The CAG's reports on the accounts of the Union are submitted to the President, who has them laid before Parliament."]),
  HOW4, "D",
  "All four statements are correct. Article 148 also provides that the CAG's salary is charged on the Consolidated Fund and cannot be varied to the CAG's disadvantage after appointment. These safeguards secure independence. Article 151 provides for the CAG's reports on the Union to go to the President, and on a State to the Governor. The CAG holds office for six years or until age 65, whichever is earlier, under a 1971 Act. The CAG has been called the 'guardian of the public purse'.\nSource: Constitution of India, Articles 148–151; Comptroller and Auditor-General's (Duties, Powers and Conditions of Service) Act, 1971.")
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about the Eighth Schedule of the Constitution:",
   ["The 21st Amendment (1967) brought in Sindhi.",
    "The 71st Amendment (1992) brought in Konkani, Manipuri and Nepali.",
    "The 92nd Amendment (2003) brought in Bodo, Dogri, Maithili and Santhali.",
    "English is one of the languages listed in it."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct; the Schedule now lists 22 languages, against 14 originally. Statement 4 is incorrect: English is not in the Eighth Schedule. Article 343 makes Hindi in Devanagari the official language of the Union, and the Official Languages Act, 1963 allows English to continue alongside it for official purposes.\nSource: Constitution of India, Articles 343–351 and Eighth Schedule; Ministry of Home Affairs, Department of Official Language.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock03_batch01.csv")
