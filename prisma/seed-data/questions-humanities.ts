import type { SeedQuestion } from "./types";

const S2 = ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"] as [string, string, string, string];
const PAIRS4 = ["Only one pair", "Only two pairs", "Only three pairs", "All four pairs"] as [
  string,
  string,
  string,
  string,
];

export const humanitiesQuestions: SeedQuestion[] = [
  // ---------------- HISTORY: ANCIENT INDIA ----------------
  {
    key: "his-anc-001",
    subject: "history",
    topic: "ancient-india",
    difficulty: "EASY",
    stem: "Which one of the following Harappan sites is best known for a structure widely interpreted as a dockyard?",
    choices: ["Kalibangan", "Lothal", "Mohenjo-daro", "Rakhigarhi"],
    correct: 1,
    explanation:
      "Lothal in Gujarat has a large brick-lined basin widely interpreted as a dockyard, reflecting Harappan maritime trade. Kalibangan is known for ploughed fields and fire altars, and Mohenjo-daro for the Great Bath.",
  },
  {
    key: "his-anc-002",
    subject: "history",
    topic: "ancient-india",
    difficulty: "EASY",
    stem: "Who among the following founded the Mauryan Empire?",
    choices: ["Bindusara", "Ashoka", "Chandragupta Maurya", "Brihadratha"],
    correct: 2,
    explanation:
      "Chandragupta Maurya, guided by Chanakya (Kautilya), overthrew the Nanda dynasty and founded the Mauryan Empire. Brihadratha was the last Mauryan ruler.",
  },
  {
    key: "his-anc-003",
    subject: "history",
    topic: "ancient-india",
    difficulty: "EASY",
    stem: "Gautama Buddha delivered his first sermon, known as the Dhammachakkappavattana, at:",
    choices: ["Sarnath", "Bodh Gaya", "Kushinagar", "Lumbini"],
    correct: 0,
    explanation:
      "The first sermon was delivered at the Deer Park in Sarnath near Varanasi. Bodh Gaya is where he attained enlightenment, Kushinagar where he attained mahaparinirvana, and Lumbini his birthplace.",
  },
  {
    key: "his-anc-004",
    subject: "history",
    topic: "ancient-india",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Rigveda is considered the oldest of the four Vedas.\n2. Most of the verses of the Samaveda are drawn from the Rigveda and arranged for chanting.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "The Rigveda is the oldest Vedic text. The Samaveda is largely a collection of Rigvedic verses set to melodies for liturgical chanting, so both statements are correct.",
  },
  {
    key: "his-anc-005",
    subject: "history",
    topic: "ancient-india",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the inscriptions of Ashoka:\n1. The Brahmi script of Ashokan inscriptions was deciphered by James Prinsep in the 1830s.\n2. All Ashokan inscriptions were written in the Brahmi script.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "James Prinsep deciphered Brahmi in 1837. Statement 2 is wrong because inscriptions in the north-west used Kharosthi, and some in Afghanistan used Greek and Aramaic.",
  },
  {
    key: "his-anc-006",
    subject: "history",
    topic: "ancient-india",
    difficulty: "MEDIUM",
    stem: "The Fourth Buddhist Council, held in Kashmir, was convened under the patronage of:",
    choices: ["Ashoka", "Ajatashatru", "Kalashoka", "Kanishka"],
    correct: 3,
    explanation:
      "The Fourth Buddhist Council was held in Kashmir under the Kushana ruler Kanishka. Ajatashatru patronised the first council, Kalashoka the second and Ashoka the third.",
  },
  {
    key: "his-anc-007",
    subject: "history",
    topic: "ancient-india",
    difficulty: "HARD",
    stem: "Consider the following pairs:\nForeign visitor : Ruler during whose reign the visit took place\n1. Megasthenes : Chandragupta Maurya\n2. Fa-Hien : Harshavardhana\n3. Hiuen Tsang : Harshavardhana\nWhich of the pairs given above are correctly matched?",
    choices: ["1 and 2 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "Megasthenes was the Seleucid envoy at Chandragupta Maurya's court and Hiuen Tsang visited during Harshavardhana's reign. Fa-Hien came during the reign of the Gupta ruler Chandragupta II, so pair 2 is wrong.",
  },
  {
    key: "his-anc-008",
    subject: "history",
    topic: "ancient-india",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Vardhamana Mahavira is regarded as the twenty-fourth Tirthankara of Jainism.\n2. Parshvanatha is regarded as the twenty-third Tirthankara.\n3. Mahavira attained kaivalya at Bodh Gaya.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "2 and 3 only", "1, 2 and 3", "1 and 2 only"],
    correct: 3,
    explanation:
      "Mahavira was the 24th and Parshvanatha the 23rd Tirthankara. According to Jain tradition, Mahavira attained kaivalya near the village of Jrimbhikagrama on the Rijupalika river, not at Bodh Gaya, which is linked with the Buddha.",
  },

  // ---------------- HISTORY: MEDIEVAL INDIA ----------------
  {
    key: "his-med-001",
    subject: "history",
    topic: "medieval-india",
    difficulty: "EASY",
    stem: "The construction of the Qutub Minar in Delhi was begun by:",
    choices: ["Iltutmish", "Qutb-ud-din Aibak", "Alauddin Khalji", "Balban"],
    correct: 1,
    explanation: "Qutb-ud-din Aibak began the Qutub Minar, and his successor Iltutmish completed the upper storeys.",
  },
  {
    key: "his-med-002",
    subject: "history",
    topic: "medieval-india",
    difficulty: "EASY",
    stem: "In the First Battle of Panipat (1526), Babur defeated:",
    choices: ["Ibrahim Lodi", "Rana Sanga", "Hemu", "Sher Shah Suri"],
    correct: 0,
    explanation:
      "Babur defeated Ibrahim Lodi in 1526, which laid the foundation of Mughal rule. He defeated Rana Sanga at Khanwa in 1527. Hemu was defeated in the Second Battle of Panipat in 1556.",
  },
  {
    key: "his-med-003",
    subject: "history",
    topic: "medieval-india",
    difficulty: "EASY",
    stem: "The ruins of Vijayanagara, the capital of the Vijayanagara Empire, are located at present-day:",
    choices: ["Badami", "Halebid", "Warangal", "Hampi"],
    correct: 3,
    explanation:
      "Vijayanagara's ruins are at Hampi on the banks of the Tungabhadra in Karnataka. Badami was the Chalukya capital, Halebid (Dwarasamudra) the Hoysala capital and Warangal the Kakatiya capital.",
  },
  {
    key: "his-med-004",
    subject: "history",
    topic: "medieval-india",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Alauddin Khalji introduced measures to control the prices of goods in the markets of Delhi.\n2. Alauddin Khalji was the first ruler to introduce the iqta system in the Delhi Sultanate.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "Alauddin Khalji is known for his market control reforms. The iqta system was established as an institution earlier, mainly under Iltutmish, so statement 2 is wrong.",
  },
  {
    key: "his-med-005",
    subject: "history",
    topic: "medieval-india",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the Mughal mansabdari system:\n1. It was introduced by Akbar.\n2. The 'sawar' rank indicated the number of cavalrymen a mansabdar was required to maintain.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Akbar introduced the mansabdari system. Each mansabdar held a 'zat' (personal rank and salary) and a 'sawar' rank, which set the number of horsemen he had to maintain. Both statements are correct.",
  },
  {
    key: "his-med-006",
    subject: "history",
    topic: "medieval-india",
    difficulty: "MEDIUM",
    stem: "Which one of the following rulers issued the silver coin called the 'rupiya'?",
    choices: ["Akbar", "Muhammad bin Tughlaq", "Babur", "Sher Shah Suri"],
    correct: 3,
    explanation:
      "Sher Shah Suri issued a standard silver coin called the rupiya, which the Mughals later continued. Muhammad bin Tughlaq is known instead for his experiment with token currency in brass and copper.",
  },
  {
    key: "his-med-007",
    subject: "history",
    topic: "medieval-india",
    difficulty: "HARD",
    stem: "Consider the following pairs:\n1. Kabir : Traditionally regarded as a disciple of Ramananda\n2. Chaitanya Mahaprabhu : Vaishnava bhakti movement in Bengal\n3. Nizamuddin Auliya : Chishti order\n4. Sheikh Ahmad Sirhindi : Chishti order\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 2,
    explanation:
      "The first three pairs are correct. Sheikh Ahmad Sirhindi belonged to the Naqshbandi order, not the Chishti order.",
  },
  {
    key: "his-med-008",
    subject: "history",
    topic: "medieval-india",
    difficulty: "HARD",
    stem: "Consider the following statements about local administration under the Cholas:\n1. The 'ur' was the assembly of brahmadeya villages, which were granted to Brahmanas.\n2. The Uttaramerur inscriptions describe how members of the sabha were selected, including by drawing lots.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 1,
    explanation:
      "The ur was the general assembly of ordinary villages, while the sabha was the assembly of brahmadeya villages, so statement 1 is wrong. The Uttaramerur inscriptions of Parantaka I describe how sabha members were chosen, including by lots (kudavolai).",
  },

  // ---------------- HISTORY: MODERN INDIA ----------------
  {
    key: "his-mod-001",
    subject: "history",
    topic: "modern-india",
    difficulty: "EASY",
    stem: "Who presided over the first session of the Indian National Congress held at Bombay in 1885?",
    choices: ["Dadabhai Naoroji", "W. C. Bonnerjee", "Surendranath Banerjee", "A. O. Hume"],
    correct: 1,
    explanation:
      "W. C. Bonnerjee presided over the first INC session in Bombay in 1885. A. O. Hume helped found the Congress but did not preside over that session.",
  },
  {
    key: "his-mod-002",
    subject: "history",
    topic: "modern-india",
    difficulty: "EASY",
    stem: "The Partition of Bengal in 1905 was carried out when the Viceroy of India was:",
    choices: ["Lord Curzon", "Lord Minto", "Lord Ripon", "Lord Hardinge"],
    correct: 0,
    explanation:
      "Lord Curzon announced and carried out the Partition of Bengal in 1905, which set off the Swadeshi Movement. Lord Hardinge was Viceroy when the partition was annulled in 1911.",
  },
  {
    key: "his-mod-003",
    subject: "history",
    topic: "modern-india",
    difficulty: "EASY",
    stem: "The Champaran Satyagraha of 1917, led by Mahatma Gandhi, was mainly concerned with the grievances of:",
    choices: [
      "textile mill workers of Ahmedabad",
      "peasants affected by crop failure in Kheda",
      "indigo cultivators",
      "plantation workers in Assam",
    ],
    correct: 2,
    explanation:
      "In Champaran (Bihar), peasants were forced to grow indigo under the tinkathia system. Gandhi's struggles in Ahmedabad (1918) and Kheda (1918) were separate movements.",
  },
  {
    key: "his-mod-004",
    subject: "history",
    topic: "modern-india",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Government of India Act, 1919 introduced dyarchy at the Centre.\n2. The Indian Councils Act, 1909 (Morley-Minto Reforms) introduced separate electorates for Muslims.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 1,
    explanation:
      "The 1919 Act introduced dyarchy in the provinces, not at the Centre. Dyarchy at the Centre was proposed by the 1935 Act but never came into effect. The Morley-Minto Reforms of 1909 introduced separate electorates for Muslims.",
  },
  {
    key: "his-mod-005",
    subject: "history",
    topic: "modern-india",
    difficulty: "MEDIUM",
    stem: "Consider the following pairs:\nOrganisation : Founder\n1. Brahmo Samaj : Raja Rammohan Roy\n2. Arya Samaj : Swami Dayananda Saraswati\n3. Satyashodhak Samaj : Jyotiba Phule\n4. Ramakrishna Mission : Keshab Chandra Sen\nWhich of the pairs given above are correctly matched?",
    choices: ["1 and 2 only", "3 and 4 only", "1, 2 and 3 only", "1, 2, 3 and 4"],
    correct: 2,
    explanation:
      "The first three pairs are correct. The Ramakrishna Mission was founded by Swami Vivekananda in 1897. Keshab Chandra Sen was a leader of the Brahmo movement.",
  },
  {
    key: "his-mod-006",
    subject: "history",
    topic: "modern-india",
    difficulty: "MEDIUM",
    stem: "Mahatma Gandhi gave the call 'Do or Die' during which one of the following?",
    choices: [
      "Non-Cooperation Movement",
      "Civil Disobedience Movement",
      "Individual Satyagraha",
      "Quit India Movement",
    ],
    correct: 3,
    explanation:
      "Gandhi gave the call 'Do or Die' in August 1942 at the Gowalia Tank Maidan in Bombay, when the Congress passed the Quit India Resolution.",
  },
  {
    key: "his-mod-007",
    subject: "history",
    topic: "modern-india",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. The Cabinet Mission (1946) proposed that the Constituent Assembly be elected indirectly by the members of the provincial legislative assemblies.\n2. The Cripps Mission (1942) offered India dominion status after the Second World War.\n3. The Cabinet Mission recommended dividing British India into two fully sovereign states.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 3 only", "2 only", "1, 2 and 3", "1 and 2 only"],
    correct: 3,
    explanation:
      "The first two statements are correct. The Cabinet Mission rejected the demand for a separate sovereign Pakistan and proposed a united India with groups of provinces, so statement 3 is wrong.",
  },
  {
    key: "his-mod-008",
    subject: "history",
    topic: "modern-india",
    difficulty: "HARD",
    stem: "Consider the following statements about land revenue systems in British India:\n1. The Permanent Settlement was introduced in Bengal by Lord Cornwallis in 1793.\n2. Under the Ryotwari system, revenue was settled directly with the cultivators.\n3. The Mahalwari system was introduced mainly in the Madras Presidency.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 0,
    explanation:
      "The first two statements are correct. The Mahalwari system was applied mainly in the North-Western Provinces, Punjab and parts of central India. Madras was the main area of the Ryotwari system.",
  },

  // ---------------- HISTORY: ART & CULTURE ----------------
  {
    key: "his-art-001",
    subject: "history",
    topic: "art-culture",
    difficulty: "EASY",
    stem: "Kathakali, a classical dance-drama form, is associated with which state?",
    choices: ["Kerala", "Tamil Nadu", "Odisha", "Manipur"],
    correct: 0,
    explanation:
      "Kathakali comes from Kerala. Tamil Nadu is associated with Bharatanatyam, Odisha with Odissi and Manipur with Manipuri.",
  },
  {
    key: "his-art-002",
    subject: "history",
    topic: "art-culture",
    difficulty: "EASY",
    stem: "The Sun Temple at Konark was built under which dynasty?",
    choices: ["Chola", "Eastern Ganga", "Chandela", "Pallava"],
    correct: 1,
    explanation:
      "The Konark Sun Temple was built in the 13th century by Narasimhadeva I of the Eastern Ganga dynasty. The Chandelas built the Khajuraho temples.",
  },
  {
    key: "his-art-003",
    subject: "history",
    topic: "art-culture",
    difficulty: "EASY",
    stem: "The Ajanta caves, famous for their Buddhist mural paintings, are located in which state?",
    choices: ["Madhya Pradesh", "Karnataka", "Maharashtra", "Andhra Pradesh"],
    correct: 2,
    explanation:
      "The Ajanta caves are in the Aurangabad (Chhatrapati Sambhajinagar) district of Maharashtra and are known for their Buddhist murals.",
  },
  {
    key: "his-art-004",
    subject: "history",
    topic: "art-culture",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about Indian temple architecture:\n1. Temples of the Nagara style typically have tall gopurams (gateway towers) as their most prominent feature.\n2. Temples of the Dravida style typically have a pyramidal tower over the sanctum, called the vimana.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 1,
    explanation:
      "Tall gateway gopurams are a feature of the Dravida style. Nagara temples are marked by a curvilinear shikhara over the sanctum. Dravida temples have a pyramidal vimana, so only statement 2 is correct.",
  },
  {
    key: "his-art-005",
    subject: "history",
    topic: "art-culture",
    difficulty: "MEDIUM",
    stem: "The rock-cut Kailasa temple at Ellora was commissioned under which dynasty?",
    choices: ["Chalukyas of Badami", "Pallavas", "Hoysalas", "Rashtrakutas"],
    correct: 3,
    explanation:
      "The Kailasa temple (Cave 16) at Ellora was carved under the Rashtrakuta king Krishna I in the 8th century. It is a monolith cut out of a single rock.",
  },
  {
    key: "his-art-006",
    subject: "history",
    topic: "art-culture",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Gandhara school of sculpture commonly used grey schist and shows Hellenistic influence.\n2. The Mathura school of sculpture produced only Buddhist images.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "Gandhara art used bluish-grey schist and shows Greco-Roman features. The Mathura school, which worked in spotted red sandstone, produced Buddhist, Jain and Brahmanical images, so statement 2 is wrong.",
  },
  {
    key: "his-art-007",
    subject: "history",
    topic: "art-culture",
    difficulty: "HARD",
    stem: "Consider the following pairs:\n1. Elephanta caves : Mainly dedicated to Shiva\n2. Udayagiri and Khandagiri caves : Jain monastic caves in Odisha\n3. Barabar caves : Donated to the Ajivikas\n4. Bagh caves : Located in Gujarat\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 2,
    explanation:
      "The first three pairs are correct. The Barabar caves in Bihar were donated to the Ajivikas by Ashoka. The Bagh caves are in the Dhar district of Madhya Pradesh, not Gujarat.",
  },
  {
    key: "his-art-008",
    subject: "history",
    topic: "art-culture",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Dhrupad is a vocal genre of Hindustani classical music.\n2. Purandara Dasa is often called the 'father of Carnatic music'.\n3. Tyagaraja, Muthuswami Dikshitar and Syama Sastri are known as the Trinity of Carnatic music.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 3,
    explanation:
      "All three statements are correct. Dhrupad is one of the oldest surviving forms of Hindustani vocal music. Purandara Dasa set down the basic lessons for teaching Carnatic music, and the three 18th-19th century composers named form its Trinity.",
  },

  // ---------------- GEOGRAPHY: PHYSICAL ----------------
  {
    key: "geo-phy-001",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "EASY",
    stem: "Most of the atmospheric ozone is concentrated in which layer of the atmosphere?",
    choices: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
    correct: 1,
    explanation:
      "About 90 percent of atmospheric ozone is in the stratosphere, where it absorbs harmful ultraviolet radiation.",
  },
  {
    key: "geo-phy-002",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "EASY",
    stem: "Which is the largest ocean on Earth by area?",
    choices: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correct: 3,
    explanation: "The Pacific is the largest and deepest ocean. It covers about one-third of the Earth's surface.",
  },
  {
    key: "geo-phy-003",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "EASY",
    stem: "Isobars on a weather map are lines joining places having equal:",
    choices: ["atmospheric pressure", "temperature", "rainfall", "elevation"],
    correct: 0,
    explanation:
      "Isobars join places of equal atmospheric pressure. Places of equal temperature are joined by isotherms, equal rainfall by isohyets and equal elevation by contours.",
  },
  {
    key: "geo-phy-004",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the Coriolis force:\n1. It deflects moving air to the right in the Northern Hemisphere.\n2. It is at its maximum at the equator.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "The Coriolis force deflects winds to the right in the Northern Hemisphere and to the left in the Southern Hemisphere. It is zero at the equator and greatest at the poles, so statement 2 is wrong.",
  },
  {
    key: "geo-phy-005",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Marble is a metamorphic rock formed from limestone.\n2. Basalt is an extrusive igneous rock.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Marble forms when limestone or dolomite is metamorphosed. Basalt forms when lava cools quickly at the surface, which makes it an extrusive igneous rock. Both statements are correct.",
  },
  {
    key: "geo-phy-006",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "MEDIUM",
    stem: "The Mid-Atlantic Ridge is an example of which type of plate boundary?",
    choices: ["Convergent plate boundary", "Divergent plate boundary", "Transform fault boundary", "Hotspot"],
    correct: 1,
    explanation:
      "At the Mid-Atlantic Ridge the plates move apart and new oceanic crust forms (sea-floor spreading), which is typical of a divergent boundary.",
  },
  {
    key: "geo-phy-007",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "HARD",
    stem: "Consider the following pairs:\nOcean current : Nature\n1. Kuroshio Current : Warm\n2. Labrador Current : Cold\n3. Humboldt (Peru) Current : Warm\n4. Benguela Current : Cold\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 2,
    explanation:
      "The Kuroshio is warm, while the Labrador and Benguela currents are cold. The Humboldt (Peru) Current is a cold current off western South America, so pair 3 is wrong.",
  },
  {
    key: "geo-phy-008",
    subject: "geography",
    topic: "physical-geography",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. In the troposphere, temperature normally falls with height at an average rate of about 6.5 degrees Celsius per kilometre.\n2. Temperature inversion near the surface is common on long winter nights with clear skies and calm air.\n3. In the stratosphere, temperature generally rises with height.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 3,
    explanation:
      "All three statements are correct. The normal lapse rate is about 6.5 degrees C per km. Clear, calm and long nights allow the ground to lose heat quickly, which produces inversions. In the stratosphere, ozone absorbs UV radiation, so temperature rises with height.",
  },

  // ---------------- GEOGRAPHY: INDIAN ----------------
  {
    key: "geo-ind-001",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "EASY",
    stem: "Which is the longest river of peninsular India?",
    choices: ["Krishna", "Godavari", "Kaveri", "Mahanadi"],
    correct: 1,
    explanation:
      "The Godavari is the longest peninsular river and is often called the 'Dakshin Ganga'. It rises in the Western Ghats near Nashik and flows into the Bay of Bengal.",
  },
  {
    key: "geo-ind-002",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "EASY",
    stem: "Which of the following rivers flows westwards through a rift valley into the Arabian Sea?",
    choices: ["Narmada", "Mahanadi", "Godavari", "Krishna"],
    correct: 0,
    explanation:
      "The Narmada flows west through a rift valley between the Vindhya and Satpura ranges into the Arabian Sea. The other three rivers flow east into the Bay of Bengal.",
  },
  {
    key: "geo-ind-003",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "EASY",
    stem: "Black soil (regur) of the Deccan is particularly suitable for the cultivation of:",
    choices: ["tea", "rice", "jute", "cotton"],
    correct: 3,
    explanation:
      "Black soil holds moisture well and is rich in lime, iron and magnesium, which makes it ideal for cotton. That is why it is also called black cotton soil.",
  },
  {
    key: "geo-ind-004",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "MEDIUM",
    stem: "The Tropic of Cancer does NOT pass through which one of the following states?",
    choices: ["Rajasthan", "Tripura", "Odisha", "Jharkhand"],
    correct: 2,
    explanation:
      "The Tropic of Cancer passes through Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. It does not pass through Odisha.",
  },
  {
    key: "geo-ind-005",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. On average, the Western Ghats are higher than the Eastern Ghats.\n2. The Eastern Ghats form a continuous range along the east coast.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "The Western Ghats are higher and almost continuous. The Eastern Ghats are lower and broken up by rivers such as the Mahanadi, Godavari, Krishna and Kaveri, so statement 2 is wrong.",
  },
  {
    key: "geo-ind-006",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Tamil Nadu coast receives a large part of its annual rainfall during October to December.\n2. Mawsynram receives very heavy rainfall partly because it lies on the windward side of the Khasi Hills.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Coastal Tamil Nadu gets much of its rain from the retreating (north-east) monsoon in October to December. Moist monsoon winds funnelled against the south-facing Khasi Hills give Mawsynram its extreme rainfall. Both statements are correct.",
  },
  {
    key: "geo-ind-007",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "HARD",
    stem: "Consider the following pairs:\nMountain pass : Location\n1. Shipki La : Himachal Pradesh\n2. Nathu La : Sikkim\n3. Zoji La : Between the Kashmir Valley and Ladakh\n4. Bomdi La : Arunachal Pradesh\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 3,
    explanation:
      "All four pairs are correct. Shipki La is in Himachal Pradesh on the Sutlej route to Tibet. Nathu La is in Sikkim, Zoji La links the Kashmir Valley with Ladakh, and Bomdi La is in Arunachal Pradesh.",
  },
  {
    key: "geo-ind-008",
    subject: "geography",
    topic: "indian-geography",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. The Brahmaputra is known as the Tsangpo in Tibet.\n2. The Indus rises in Tibet near Lake Mansarovar.\n3. The Tapi river drains into the Bay of Bengal.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "The first two statements are correct. The Tapi, like the Narmada, flows west and drains into the Arabian Sea through the Gulf of Khambhat.",
  },

  // ---------------- GEOGRAPHY: WORLD ----------------
  {
    key: "geo-wor-001",
    subject: "geography",
    topic: "world-geography",
    difficulty: "EASY",
    stem: "The Strait of Gibraltar separates which two continents?",
    choices: ["Europe and Africa", "Asia and Europe", "Asia and North America", "Africa and Asia"],
    correct: 0,
    explanation:
      "The Strait of Gibraltar lies between Spain in Europe and Morocco in Africa, and joins the Atlantic Ocean with the Mediterranean Sea.",
  },
  {
    key: "geo-wor-002",
    subject: "geography",
    topic: "world-geography",
    difficulty: "EASY",
    stem: "Which is the largest hot desert in the world?",
    choices: ["Gobi", "Kalahari", "Sahara", "Thar"],
    correct: 2,
    explanation: "The Sahara in North Africa is the largest hot desert. The Gobi is a cold desert in Asia.",
  },
  {
    key: "geo-wor-003",
    subject: "geography",
    topic: "world-geography",
    difficulty: "EASY",
    stem: "The Prairies are temperate grasslands found in:",
    choices: ["South America", "Africa", "Australia", "North America"],
    correct: 3,
    explanation: "The Prairies are the temperate grasslands of North America, in the USA and Canada.",
  },
  {
    key: "geo-wor-004",
    subject: "geography",
    topic: "world-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following pairs:\nTemperate grassland : Region\n1. Pampas : Argentina\n2. Steppes : Eurasia\n3. Downs : North America\n4. Veld : South America\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 1,
    explanation:
      "Pampas (Argentina) and Steppes (Eurasia) are correct. The Downs are in Australia and the Veld is in southern Africa, so pairs 3 and 4 are wrong.",
  },
  {
    key: "geo-wor-005",
    subject: "geography",
    topic: "world-geography",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Panama Canal connects the Atlantic Ocean with the Pacific Ocean.\n2. The Suez Canal connects the Mediterranean Sea with the Red Sea.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "The Panama Canal crosses the Isthmus of Panama between the Atlantic (Caribbean) and the Pacific. The Suez Canal in Egypt joins the Mediterranean with the Red Sea. Both statements are correct.",
  },
  {
    key: "geo-wor-006",
    subject: "geography",
    topic: "world-geography",
    difficulty: "MEDIUM",
    stem: "Which one of the following South American countries is landlocked?",
    choices: ["Bolivia", "Peru", "Chile", "Colombia"],
    correct: 0,
    explanation:
      "Bolivia has no coastline. Paraguay is the only other landlocked country in South America. Peru, Chile and Colombia all have coastlines on the Pacific.",
  },
  {
    key: "geo-wor-007",
    subject: "geography",
    topic: "world-geography",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Lake Baikal is the deepest freshwater lake in the world.\n2. Lake Victoria is the main source region of the White Nile.\n3. The Caspian Sea is the largest inland body of water in the world by area.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1, 2 and 3", "1 and 2 only", "2 and 3 only"],
    correct: 1,
    explanation:
      "All three statements are correct. Lake Baikal in Siberia is the deepest freshwater lake. The White Nile flows out of Lake Victoria, and the Caspian Sea is the largest enclosed inland water body.",
  },
  {
    key: "geo-wor-008",
    subject: "geography",
    topic: "world-geography",
    difficulty: "HARD",
    stem: "Consider the following pairs:\nStrait : Water bodies it connects\n1. Bab-el-Mandeb : Red Sea and Gulf of Aden\n2. Strait of Hormuz : Persian Gulf and Gulf of Oman\n3. Strait of Malacca : Andaman Sea and South China Sea\n4. Bosphorus : Black Sea and Caspian Sea\nWhich of the pairs given above are correctly matched?",
    choices: ["1 and 2 only", "3 and 4 only", "2, 3 and 4 only", "1, 2 and 3 only"],
    correct: 3,
    explanation:
      "The first three pairs are correct. The Bosphorus connects the Black Sea with the Sea of Marmara. The Caspian Sea is landlocked.",
  },

  // ---------------- POLITY: CONSTITUTIONAL FRAMEWORK ----------------
  {
    key: "pol-con-001",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "EASY",
    stem: "Who was the Chairman of the Drafting Committee of the Constituent Assembly?",
    choices: ["Rajendra Prasad", "B. R. Ambedkar", "Jawaharlal Nehru", "B. N. Rau"],
    correct: 1,
    explanation:
      "Dr. B. R. Ambedkar chaired the Drafting Committee. Rajendra Prasad was President of the Constituent Assembly, and B. N. Rau was its Constitutional Adviser.",
  },
  {
    key: "pol-con-002",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "EASY",
    stem: "The Constitution of India came into force on:",
    choices: ["15 August 1947", "26 November 1949", "26 January 1950", "26 January 1949"],
    correct: 2,
    explanation:
      "The Constitution was adopted on 26 November 1949 and came fully into force on 26 January 1950, which is celebrated as Republic Day.",
  },
  {
    key: "pol-con-003",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "EASY",
    stem: "The Right to Constitutional Remedies, which allows a person to move the Supreme Court to enforce Fundamental Rights, is provided under:",
    choices: ["Article 32", "Article 21", "Article 19", "Article 14"],
    correct: 0,
    explanation:
      "Article 32 guarantees the right to move the Supreme Court to enforce Fundamental Rights. Dr. Ambedkar called it the 'heart and soul' of the Constitution.",
  },
  {
    key: "pol-con-004",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the Preamble to the Constitution of India:\n1. The words 'Socialist' and 'Secular' were added by the 42nd Constitutional Amendment Act, 1976.\n2. The Preamble has been amended only once so far.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "The 42nd Amendment added 'Socialist', 'Secular' and 'Integrity'. This is the only amendment ever made to the Preamble, so both statements are correct.",
  },
  {
    key: "pol-con-005",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about Fundamental Duties:\n1. They were added to the Constitution on the recommendation of the Swaran Singh Committee.\n2. Courts can directly enforce them through writs, in the same way as Fundamental Rights.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "Fundamental Duties (Article 51A) were added by the 42nd Amendment on the Swaran Singh Committee's recommendation. They cannot be enforced through writs the way Fundamental Rights can, so statement 2 is wrong.",
  },
  {
    key: "pol-con-006",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "MEDIUM",
    stem: "Which Constitutional Amendment Act removed the Right to Property from the list of Fundamental Rights?",
    choices: ["24th Amendment", "42nd Amendment", "86th Amendment", "44th Amendment"],
    correct: 3,
    explanation:
      "The 44th Amendment Act, 1978 removed the Right to Property from Part III and made it a constitutional right under Article 300A.",
  },
  {
    key: "pol-con-007",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "HARD",
    stem: "Consider the following pairs:\nArticle : Directive Principle\n1. Article 40 : Organisation of village panchayats\n2. Article 44 : Uniform civil code for citizens\n3. Article 50 : Separation of the judiciary from the executive\n4. Article 49 : Protection of monuments and places of national importance\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS4,
    correct: 3,
    explanation: "All four pairs are correctly matched with their Directive Principles in Part IV of the Constitution.",
  },
  {
    key: "pol-con-008",
    subject: "polity",
    topic: "constitution-framework",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Article 368 deals with the power of Parliament to amend the Constitution.\n2. The 'basic structure' doctrine was laid down in the Kesavananda Bharati case (1973).\n3. A Constitutional Amendment Bill can be introduced in Parliament only with the prior recommendation of the President.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "The first two statements are correct. A Constitutional Amendment Bill can be introduced in either House by a minister or a private member and does not need the President's prior recommendation.",
  },

  // ---------------- POLITY: PARLIAMENT & EXECUTIVE ----------------
  {
    key: "pol-par-001",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "EASY",
    stem: "A Money Bill can be introduced in:",
    choices: [
      "the Rajya Sabha only",
      "either House of Parliament",
      "the Lok Sabha only",
      "a joint sitting of both Houses",
    ],
    correct: 2,
    explanation:
      "Under Article 109, a Money Bill can be introduced only in the Lok Sabha, and only on the President's recommendation.",
  },
  {
    key: "pol-par-002",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "EASY",
    stem: "Who presides over a joint sitting of the two Houses of Parliament?",
    choices: ["The Speaker of the Lok Sabha", "The President", "The Chairman of the Rajya Sabha", "The Prime Minister"],
    correct: 0,
    explanation:
      "The Speaker of the Lok Sabha presides over a joint sitting. If the Speaker is absent, the Deputy Speaker presides, followed by the Deputy Chairman of the Rajya Sabha.",
  },
  {
    key: "pol-par-003",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "EASY",
    stem: "Who is the ex-officio Chairman of the Rajya Sabha?",
    choices: ["The President", "The Vice-President", "The Speaker of the Lok Sabha", "The Prime Minister"],
    correct: 1,
    explanation:
      "Under Article 64, the Vice-President is the ex-officio Chairman of the Council of States (Rajya Sabha).",
  },
  {
    key: "pol-par-004",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the Rajya Sabha:\n1. It is a permanent body and is not subject to dissolution.\n2. One-third of its members retire every second year.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Article 83(1) makes the Rajya Sabha a permanent body that is not dissolved. One-third of its members retire every second year, so both statements are correct.",
  },
  {
    key: "pol-par-005",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The President's power to promulgate ordinances is provided under Article 123.\n2. The President can promulgate an ordinance to amend the Constitution.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "Article 123 allows the President to issue ordinances when Parliament is not in session. The Constitution can be amended only through the procedure in Article 368, so an ordinance cannot amend it.",
  },
  {
    key: "pol-par-006",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "MEDIUM",
    stem: "Under the Constitution, the maximum permissible gap between two sessions of Parliament is:",
    choices: ["three months", "four months", "one year", "six months"],
    correct: 3,
    explanation:
      "Article 85 requires that no more than six months pass between the last sitting of one session and the first sitting of the next.",
  },
  {
    key: "pol-par-007",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "HARD",
    stem: "Consider the following statements about Money Bills:\n1. The Rajya Sabha can delay a Money Bill for a maximum of 14 days.\n2. If a question arises whether a Bill is a Money Bill, the decision of the Speaker of the Lok Sabha is final.\n3. A joint sitting can be called to resolve a deadlock between the two Houses over a Money Bill.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "The first two statements are correct (Articles 109 and 110(3)). A joint sitting under Article 108 does not apply to Money Bills or Constitutional Amendment Bills.",
  },
  {
    key: "pol-par-008",
    subject: "polity",
    topic: "parliament-executive",
    difficulty: "HARD",
    stem: "Consider the following statements about the election of the Vice-President of India:\n1. Nominated members of Parliament do not take part in the election.\n2. Elected members of the State Legislative Assemblies are part of the electoral college.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 3,
    explanation:
      "Under Article 66, the electoral college for the Vice-President consists of all members of both Houses of Parliament, elected and nominated. State legislators play no part, so neither statement is correct.",
  },

  // ---------------- POLITY: JUDICIARY ----------------
  {
    key: "pol-jud-001",
    subject: "polity",
    topic: "judiciary",
    difficulty: "EASY",
    stem: "Which writ is issued to secure the release of a person who has been detained unlawfully?",
    choices: ["Mandamus", "Habeas Corpus", "Certiorari", "Quo Warranto"],
    correct: 1,
    explanation:
      "Habeas corpus ('to have the body') requires a detained person to be produced before the court so the legality of the detention can be examined.",
  },
  {
    key: "pol-jud-002",
    subject: "polity",
    topic: "judiciary",
    difficulty: "EASY",
    stem: "A judge of the Supreme Court of India holds office until the age of:",
    choices: ["60 years", "62 years", "65 years", "70 years"],
    correct: 2,
    explanation:
      "Under Article 124(2), Supreme Court judges hold office until the age of 65. High Court judges retire at 62.",
  },
  {
    key: "pol-jud-003",
    subject: "polity",
    topic: "judiciary",
    difficulty: "EASY",
    stem: "Judges of the Supreme Court of India are appointed by:",
    choices: ["the President", "the Prime Minister", "the Chief Justice of India", "Parliament"],
    correct: 0,
    explanation:
      "The President formally appoints Supreme Court judges under Article 124. In practice, the President acts on the recommendation of the collegium.",
  },
  {
    key: "pol-jud-004",
    subject: "polity",
    topic: "judiciary",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Judges of a High Court hold office until the age of 62 years.\n2. Disputes between the Government of India and one or more States fall under the original jurisdiction of the Supreme Court.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "High Court judges retire at 62 under Article 217. Article 131 gives the Supreme Court original jurisdiction over Centre-State and inter-State disputes, so both statements are correct.",
  },
  {
    key: "pol-jud-005",
    subject: "polity",
    topic: "judiciary",
    difficulty: "MEDIUM",
    stem: "Under which Article can the President seek the advisory opinion of the Supreme Court on a question of law or fact?",
    choices: ["Article 32", "Article 131", "Article 136", "Article 143"],
    correct: 3,
    explanation:
      "Article 143 gives the Supreme Court its advisory jurisdiction. Article 32 covers writs, Article 131 original jurisdiction and Article 136 special leave to appeal.",
  },
  {
    key: "pol-jud-006",
    subject: "polity",
    topic: "judiciary",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. A writ of quo warranto can be issued to challenge a person's claim to an office in a private organisation.\n2. A writ of mandamus cannot be issued against the President or the Governor of a State.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 1,
    explanation:
      "Quo warranto applies only to a substantive public office created by statute or the Constitution, not to private offices. Mandamus cannot be issued against the President or Governors, who have personal immunity under Article 361. Only statement 2 is correct.",
  },
  {
    key: "pol-jud-007",
    subject: "polity",
    topic: "judiciary",
    difficulty: "HARD",
    stem: "Consider the following statements about the removal of a judge of the Supreme Court:\n1. The motion for removal must be passed in each House of Parliament by a special majority.\n2. The grounds for removal are proved misbehaviour or incapacity.\n3. The procedure is regulated by the Judges (Inquiry) Act, 1968.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 3,
    explanation:
      "All three statements are correct. Article 124(4) requires a majority of the total membership and two-thirds of those present and voting in each House, on grounds of proved misbehaviour or incapacity. The Judges (Inquiry) Act, 1968 lays down the procedure.",
  },
  {
    key: "pol-jud-008",
    subject: "polity",
    topic: "judiciary",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Article 137 empowers the Supreme Court to review its own judgments.\n2. Under Article 129, the Supreme Court is a court of record.\n3. Special leave to appeal under Article 136 can be granted against the judgment of any court or tribunal constituted under a law relating to the Armed Forces.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 only", "1, 2 and 3"],
    correct: 0,
    explanation:
      "The first two statements are correct. Article 136(2) specifically excludes courts and tribunals constituted under laws relating to the Armed Forces from the special leave jurisdiction, so statement 3 is wrong.",
  },

  // ---------------- POLITY: FEDERALISM & LOCAL GOVERNANCE ----------------
  {
    key: "pol-loc-001",
    subject: "polity",
    topic: "local-governance",
    difficulty: "EASY",
    stem: "The 73rd Constitutional Amendment Act, 1992 relates to:",
    choices: ["Municipalities", "Panchayati Raj institutions", "Cooperative societies", "Anti-defection"],
    correct: 1,
    explanation:
      "The 73rd Amendment gave constitutional status to Panchayati Raj institutions by adding Part IX. The 74th Amendment did the same for municipalities.",
  },
  {
    key: "pol-loc-002",
    subject: "polity",
    topic: "local-governance",
    difficulty: "EASY",
    stem: "The Balwant Rai Mehta Committee (1957) is best known for recommending:",
    choices: [
      "a three-tier system of Panchayati Raj",
      "a two-tier system of Panchayati Raj",
      "the abolition of district boards",
      "direct elections to the Rajya Sabha",
    ],
    correct: 0,
    explanation:
      "The Balwant Rai Mehta Committee recommended 'democratic decentralisation' through a three-tier system at the village, block and district levels. The Ashok Mehta Committee (1977) later suggested a two-tier system.",
  },
  {
    key: "pol-loc-003",
    subject: "polity",
    topic: "local-governance",
    difficulty: "EASY",
    stem: "The Seventh Schedule of the Constitution of India contains:",
    choices: [
      "the list of recognised languages",
      "provisions on anti-defection",
      "the Union, State and Concurrent Lists",
      "the forms of oaths and affirmations",
    ],
    correct: 2,
    explanation:
      "The Seventh Schedule divides legislative powers between the Union and the States through the Union, State and Concurrent Lists. Languages are in the Eighth Schedule, anti-defection in the Tenth and oaths in the Third.",
  },
  {
    key: "pol-loc-004",
    subject: "polity",
    topic: "local-governance",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about Panchayats under Part IX of the Constitution:\n1. Not less than one-third of the seats must be reserved for women.\n2. The minimum age to contest a panchayat election is 21 years.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Article 243D requires that at least one-third of the seats be reserved for women. Article 243F sets 21 years as the minimum age for panchayat membership. Both statements are correct.",
  },
  {
    key: "pol-loc-005",
    subject: "polity",
    topic: "local-governance",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The Eleventh Schedule lists 29 subjects that fall within the functional domain of Panchayats.\n2. The Twelfth Schedule lists 29 subjects that fall within the functional domain of Municipalities.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 0,
    explanation:
      "The Eleventh Schedule (Panchayats) lists 29 subjects. The Twelfth Schedule (Municipalities) lists 18, so statement 2 is wrong.",
  },
  {
    key: "pol-loc-006",
    subject: "polity",
    topic: "local-governance",
    difficulty: "MEDIUM",
    stem: "The President can establish an Inter-State Council under which Article of the Constitution?",
    choices: ["Article 249", "Article 280", "Article 356", "Article 263"],
    correct: 3,
    explanation:
      "Article 263 provides for an Inter-State Council to coordinate between States and the Centre. Article 280 concerns the Finance Commission and Article 356 President's Rule.",
  },
  {
    key: "pol-loc-007",
    subject: "polity",
    topic: "local-governance",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. The State Election Commissioner is appointed by the Governor.\n2. A State Finance Commission is constituted every five years to review the financial position of Panchayats.\n3. Elections to Panchayats are conducted by the Election Commission of India.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "The first two statements are correct (Articles 243K and 243I). Panchayat elections are conducted by the State Election Commission, not the Election Commission of India.",
  },
  {
    key: "pol-loc-008",
    subject: "polity",
    topic: "local-governance",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Under Article 249, Parliament may make laws on a State List subject in the national interest if the Rajya Sabha passes a resolution supported by two-thirds of the members present and voting.\n2. Such a resolution remains in force for up to one year and can be extended.\n3. Residuary legislative powers under the Constitution of India are vested in the States.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "2 and 3 only", "1, 2 and 3", "1 and 2 only"],
    correct: 3,
    explanation:
      "The first two statements are correct. Under Article 248 and Entry 97 of the Union List, residuary powers belong to Parliament, not the States.",
  },

  // ---------------- POLITY: CONSTITUTIONAL & STATUTORY BODIES ----------------
  {
    key: "pol-cob-001",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "EASY",
    stem: "The Comptroller and Auditor General of India is appointed by:",
    choices: [
      "the Prime Minister",
      "the President of India",
      "the Speaker of the Lok Sabha",
      "the Union Finance Minister",
    ],
    correct: 1,
    explanation: "Under Article 148, the President appoints the CAG by warrant under his hand and seal.",
  },
  {
    key: "pol-cob-002",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "EASY",
    stem: "The Finance Commission of India is constituted under which Article?",
    choices: ["Article 280", "Article 148", "Article 324", "Article 315"],
    correct: 0,
    explanation:
      "Article 280 provides for the Finance Commission. Article 148 relates to the CAG, Article 324 to the Election Commission and Article 315 to Public Service Commissions.",
  },
  {
    key: "pol-cob-003",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "EASY",
    stem: "Article 324 of the Constitution of India deals with:",
    choices: [
      "the Union Public Service Commission",
      "the Finance Commission",
      "the Election Commission",
      "the Comptroller and Auditor General",
    ],
    correct: 2,
    explanation:
      "Article 324 gives the Election Commission the superintendence, direction and control of elections to Parliament, the State Legislatures and the offices of President and Vice-President.",
  },
  {
    key: "pol-cob-004",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "MEDIUM",
    stem: "Consider the following statements about the Union Public Service Commission:\n1. Its Chairman and members are appointed by the President.\n2. A member holds office for six years or until the age of 65 years, whichever is earlier.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 2,
    explanation:
      "Article 316 provides for appointment by the President and a term of six years or until the age of 65, whichever comes first. Both statements are correct.",
  },
  {
    key: "pol-cob-005",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. NITI Aayog is a constitutional body.\n2. The National Human Rights Commission is a statutory body set up under the Protection of Human Rights Act, 1993.\nWhich of the statements given above is/are correct?",
    choices: S2,
    correct: 1,
    explanation:
      "NITI Aayog was set up in 2015 by a Union Cabinet resolution and is neither constitutional nor statutory. The NHRC is a statutory body under the 1993 Act, so only statement 2 is correct.",
  },
  {
    key: "pol-cob-006",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "MEDIUM",
    stem: "Which one of the following is a constitutional body?",
    choices: [
      "National Human Rights Commission",
      "Central Vigilance Commission",
      "NITI Aayog",
      "National Commission for Scheduled Castes",
    ],
    correct: 3,
    explanation:
      "The National Commission for Scheduled Castes is established under Article 338. The NHRC and CVC are statutory bodies, and NITI Aayog is an executive body.",
  },
  {
    key: "pol-cob-007",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "HARD",
    stem: "Consider the following statements about the Attorney General of India:\n1. The Attorney General has the right to speak in either House of Parliament but not to vote.\n2. The person appointed must be qualified to be appointed a judge of the Supreme Court.\n3. The Attorney General holds office for a fixed term of five years.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "2 and 3 only", "1, 2 and 3", "1 and 2 only"],
    correct: 3,
    explanation:
      "The first two statements are correct (Articles 88 and 76). The Constitution fixes no term for the Attorney General, who holds office during the pleasure of the President.",
  },
  {
    key: "pol-cob-008",
    subject: "polity",
    topic: "constitutional-bodies",
    difficulty: "HARD",
    stem: "Consider the following statements about the Comptroller and Auditor General (CAG):\n1. The CAG can be removed from office only in the same manner and on the same grounds as a judge of the Supreme Court.\n2. The CAG's audit reports on the accounts of the Union are submitted to the President, who has them laid before Parliament.\n3. After ceasing to hold office, the CAG is eligible for further office under the Government of India.\nWhich of the statements given above is/are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 0,
    explanation:
      "The first two statements are correct (Articles 148(1) and 151). Article 148(4) bars the CAG from holding any further office under the Union or a State after leaving office.",
  },
];
