"""GS Paper I, Mock 5, batch 1: history (ancient, medieval, modern, art and culture) and geography (physical, Indian), facts as of December 2026."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m05-b01")

# ── Ancient India ──
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about the Rigvedic period:",
   ["The sabha and the samiti were popular assemblies mentioned in the Rig Veda.",
    "The Battle of Ten Kings (dasarajna) was fought on the banks of the Parushni, the present-day Ravi.",
    "The Purusha Sukta, which speaks of four varnas, is found in the tenth mandala of the Rig Veda.",
    "Iron tools were in wide use for clearing forests during the Rigvedic period."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Tribal assemblies such as the sabha, samiti and vidatha checked the power of the chief (rajan). In the Battle of Ten Kings, Sudas of the Bharata clan defeated a confederacy of ten tribes. The Purusha Sukta, a late hymn, is the earliest reference to the four-fold varna order. Statement 4 is incorrect: iron (krishna ayas or shyama ayas) appears in Later Vedic texts, and its wider use in clearing the Ganga valley belongs to the Later Vedic period, around 1000 BCE onwards.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "ancient-india", "HARD",
  stmts("Consider the following statements about the Piprahwa relics:",
   ["Piprahwa is in the Siddharthnagar district of Uttar Pradesh, close to the Nepal border.",
    "The relics were dug out of a stupa in 1898 by William Claxton Peppé.",
    "An inscription on one of the caskets links the relics to the Buddha and the Sakya clan.",
    "In 2025 a planned auction of a part of the relics by Sotheby's in Hong Kong was stopped, and the gems were brought back to India."]),
  HOW4, "D",
  "All four statements are correct. The Brahmi inscription on a soapstone casket, among the oldest in India, refers to the relics of the Buddha of the Sakyas. Later ASI excavations (1971–77) found sealings that led many scholars to identify the Piprahwa–Ganwaria area with ancient Kapilavastu. In May 2025 the Ministry of Culture sent a legal notice calling the gems inalienable religious heritage; the auction was postponed, and the relics were received in India on 30 July 2025 through a public–private arrangement.\nSource: PIB, Ministry of Culture (July–August 2025); Archaeological Survey of India.")
b.add("history", "ancient-india", "EASY",
  stmts("Consider the following statements about the Mesolithic period in India:",
   ["Microliths, very small stone tools, are typical of this period.",
    "Adamgarh in Madhya Pradesh and Bagor in Rajasthan have given some of the earliest evidence of the domestication of animals.",
    "The Bhimbetka rock shelters, known for Mesolithic paintings, are in Karnataka."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Microliths were often fixed to wooden or bone handles to make arrows, spears and sickles. Mesolithic people were mainly hunters, fishers and food gatherers, but sites such as Adamgarh and Bagor show the early herding of animals. Statement 3 is incorrect: Bhimbetka is in Raisen district of Madhya Pradesh, at the foothills of the Vindhyas. Its rock shelters have paintings of animals, hunting and dancing, and the site has been a UNESCO World Heritage Site since 2003.\nSource: NCERT, Our Pasts I (Class VI); R.S. Sharma, India's Ancient Past; UNESCO World Heritage Centre.")
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about trade between India and the Roman world:",
   ["Arikamedu, near Puducherry, has yielded Roman amphorae and Arretine pottery.",
    "The Periplus of the Erythraean Sea was written by the astronomer Ptolemy.",
    "Most hoards of Roman coins found in India come from the Ganga plain rather than from south India."]),
  HOW3, "A",
  "Only statement 1 is correct. Arikamedu, excavated by Mortimer Wheeler in 1945, was a port and bead-making centre; amphorae carried wine and olive oil from the Mediterranean. Statement 2 is incorrect: the Periplus, a first-century CE Greek guide to the ports and goods of the Indian Ocean, is by an unknown merchant. Statement 3 is incorrect: Roman gold and silver coins are found mostly in south India, especially the Coimbatore region and the Krishna valley, linked to the trade in pepper, beryl and textiles. Pliny complained of the drain of Roman wealth to India.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "ancient-india", "HARD",
  pairs("Consider the following pairs:", "Pottery tradition — Culture or region mainly associated with it",
   [("Painted Grey Ware", "Later Vedic settlements of the Ganga–Yamuna doab"),
    ("Northern Black Polished Ware", "Age of the Mahajanapadas and the Mauryas"),
    ("Ochre Coloured Pottery", "Megalithic burials of south India"),
    ("Black-and-red ware", "Megalithic burials of south India")]),
  HOW4, "C",
  "Pairs 1, 2 and 4 are correct. Painted Grey Ware (about 1000–600 BCE) is found at Hastinapura, Ahichchhatra and other sites linked with Later Vedic texts. Northern Black Polished Ware, a glossy luxury ware, spread with the urbanisation of the Ganga valley from about the sixth century BCE. South Indian megaliths, stone-marked graves of the Iron Age, often contain black-and-red ware and iron objects. Pair 3 is incorrect: Ochre Coloured Pottery is a second-millennium BCE culture of the Ganga–Yamuna doab, often found with Copper Hoards.\nSource: R.S. Sharma, India's Ancient Past; NCERT, Themes in Indian History Part I (Class XII).")

# ── Medieval India ──
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Sikh Gurus:",
   ["Guru Arjan compiled the Adi Granth in 1604.",
    "Guru Gobind Singh founded the Khalsa at Anandpur in 1699.",
    "Guru Tegh Bahadur was executed in Delhi in 1675 on the orders of Aurangzeb.",
    "The city of Amritsar was founded by Guru Angad."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The Adi Granth brought together the hymns of the first five Gurus with those of saints such as Kabir, Namdev and Sheikh Farid; Guru Gobind Singh later added his father's compositions, and it became the Guru Granth Sahib. Guru Arjan was himself executed under Jahangir in 1606. Statement 4 is incorrect: Amritsar (earlier Ramdaspur) was founded by the fourth Guru, Ram Das; Guru Angad is credited with standardising the Gurmukhi script.\nSource: NCERT, Our Pasts II (Class VII), 'Devotional Paths to the Divine'; Satish Chandra, History of Medieval India.")
b.add("history", "medieval-india", "HARD",
  stmts("Consider the following statements about the Kakatiyas:",
   ["The Ramappa temple at Palampet was built in the thirteenth century by Recharla Rudra, a general of Ganapatideva.",
    "Rudramadevi ruled the kingdom, and the Venetian traveller Marco Polo praised her rule.",
    "The Kakatiya capital was at Devagiri."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Ramappa (Rudreswara) temple, named after its chief sculptor, has 'floating bricks' in its towers and fine bracket figures; UNESCO gave it World Heritage status in 2021. Marco Polo, who landed at the port of Motupalli, wrote admiringly of the queen. Statement 3 is incorrect: the Kakatiya capital was Orugallu (Warangal), where the stone gateways (Kakatiya Kala Thoranam) survive. Devagiri was the capital of the Yadavas; both kingdoms were conquered by the Delhi Sultanate in the early fourteenth century.\nSource: Satish Chandra, History of Medieval India; UNESCO World Heritage Centre; Archaeological Survey of India.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Ahom kingdom of Assam:",
   ["The royal burial mounds (Moidams) of Charaideo were added to UNESCO's list of World Heritage Sites in 2024.",
    "The kingdom was founded by Sukaphaa, who came from upper Burma in the thirteenth century.",
    "Under the paik system, adult men had to give service to the state in turn.",
    "In the Battle of Saraighat (1671), Ahom forces under Lachit Borphukan defeated the Mughals."]),
  HOW4, "D",
  "All four statements are correct. UNESCO's committee, meeting in New Delhi in July 2024, added the Moidams as India's 43rd World Heritage Site and the first cultural site in the North-East. Paiks were organised in groups called khels and received land in return for service. The Ahoms also wrote court chronicles called buranjis. Saraighat, fought on the Brahmaputra near Guwahati, was a naval battle; Lachit Divas is marked on 24 November.\nSource: PIB, Ministry of Culture (31 July 2024); NCERT, Our Pasts II (Class VII), 'Tribes, Nomads and Settled Communities'.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Pala dynasty:",
   ["Gopala, the founder of the dynasty, is said to have been chosen king by the chiefs of the region.",
    "Dharmapala founded the Vikramashila mahavihara.",
    "The Palas were mainly patrons of Jainism and were hostile to Buddhism."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Khalimpur copper plate says that Gopala was chosen to end a period of anarchy (matsyanyaya) in Bengal in the mid-eighth century. Dharmapala and his successors took part in the tripartite struggle for Kanauj with the Gurjara-Pratiharas and the Rashtrakutas. Statement 3 is incorrect: the Palas were great patrons of Buddhism; they supported Nalanda, founded Vikramashila and Somapura, and a distinct Pala school of bronze sculpture and palm-leaf painting developed under them.\nSource: NCERT, Our Pasts II (Class VII), 'New Kings and Kingdoms'; R.C. Majumdar, Ancient India.")

# ── Modern India ──
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Anglo-Mysore War — Treaty that ended it",
   [("First Anglo-Mysore War", "Treaty of Madras"),
    ("Second Anglo-Mysore War", "Treaty of Mangalore"),
    ("Third Anglo-Mysore War", "Treaty of Seringapatam"),
    ("Fourth Anglo-Mysore War", "Treaty of Salbai")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Haidar Ali forced the Company to sign the Treaty of Madras (1769); the Treaty of Mangalore (1784) restored conquests on both sides after Haidar's death. In the Third War, Cornwallis made Tipu Sultan give up half his kingdom and pay a large indemnity at Seringapatam (1792). Pair 4 is incorrect: the Fourth War (1799), under Wellesley, ended with Tipu's death defending Srirangapatna, not with a treaty. The Treaty of Salbai (1782) ended the First Anglo-Maratha War.\nSource: NCERT, Our Pasts III (Class VIII), 'From Trade to Territory'; Bipan Chandra, History of Modern India.")
b.add("history", "modern-india", "EASY",
  pairs("Consider the following pairs:", "Session of the Indian National Congress — President",
   [("Madras, 1887", "Badruddin Tyabji"),
    ("Calcutta, 1917", "Annie Besant"),
    ("Belgaum, 1924", "M.K. Gandhi"),
    ("Kanpur, 1925", "Sarojini Naidu")]),
  HOW4, "D",
  "All four pairs are correct. Badruddin Tyabji, a Bombay lawyer, was the first Muslim president of the Congress. Annie Besant, who led a Home Rule League, was the first woman president. Belgaum (1924) was the only session presided over by Gandhi. Sarojini Naidu became the first Indian woman to preside over the Congress at Kanpur in 1925. These sessions show how the Congress widened its base from a body of moderates to a mass organisation.\nSource: Indian National Congress, list of past presidents; Bipan Chandra et al., India's Struggle for Independence.")
b.add("history", "modern-india", "HARD",
  stmts("Consider the following statements about events of 1945–46:",
   ["The naval revolt of February 1946 began among the ratings of HMIS Talwar in Bombay.",
    "The defence team at the Red Fort trials of officers of the Indian National Army included Bhulabhai Desai, Tej Bahadur Sapru and Jawaharlal Nehru.",
    "The Indian National Congress formally backed the striking naval ratings and asked them to continue their strike."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The ratings protested against racial discrimination, poor food and the INA trials; the strike spread to ships and shore establishments from Karachi to Calcutta, under a Naval Central Strike Committee. The trial of Shah Nawaz Khan, Prem Sehgal and Gurbaksh Singh Dhillon stirred nationwide protests. Statement 3 is incorrect: the Congress did not back the revolt; Vallabhbhai Patel, with Jinnah, persuaded the ratings to surrender, and the leaders feared indiscipline in the armed forces during negotiations for a transfer of power.\nSource: Bipan Chandra et al., India's Struggle for Independence; NCERT, Themes in Indian History Part III (Class XII).")
b.add("history", "modern-india", "EASY",
  si("The Rowlatt Act of 1919 was widely called the 'Black Act' in India.",
     "The Act allowed political activists to be imprisoned without trial for up to two years."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The Act, based on the Sedition Committee chaired by Justice S.A.T. Rowlatt, was passed despite the opposition of every Indian member of the Imperial Legislative Council. Gandhi called a nationwide hartal on 6 April 1919, the first all-India satyagraha. Protests in Punjab led to the Jallianwala Bagh massacre at Amritsar on 13 April 1919, after which Rabindranath Tagore gave up his knighthood and the government set up the Hunter Committee.\nSource: NCERT, Our Pasts III (Class VIII), 'The Making of the National Movement'; Bipan Chandra et al., India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about 'Vande Mataram':",
   ["Composed by Bankim Chandra Chattopadhyay, it was later included in his novel Anandamath (1882).",
    "Rabindranath Tagore sang it at the Calcutta session of the Indian National Congress in 1896.",
    "On 24 January 1950, the Constituent Assembly accepted it as the national song, to be honoured equally with 'Jana Gana Mana'.",
    "A year-long national commemoration of 150 years of the song began on 7 November 2025."]),
  HOW4, "D",
  "All four statements are correct. The song was written in 1875 and became the rallying cry of the Swadeshi movement after the partition of Bengal in 1905. On 24 January 1950, President of the Assembly Rajendra Prasad announced that 'Jana Gana Mana' would be the national anthem and that 'Vande Mataram' would have equal status. The Prime Minister opened the commemoration in New Delhi with mass singing and a commemorative stamp and coin; it runs to 7 November 2026.\nSource: PIB, Ministry of Culture (November 2025); Constituent Assembly Debates, 24 January 1950.")

# ── Art and culture ──
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Sun temple — Ruler or region associated with it",
   [("Konark", "Narasimhadeva I of the Eastern Ganga dynasty"),
    ("Modhera", "Bhima I of the Chaulukya (Solanki) dynasty"),
    ("Martand", "Lalitaditya Muktapida of Kashmir"),
    ("Suryanar Kovil", "Gujarat")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Konark (13th century), built as a giant chariot with twelve pairs of wheels and seven horses, is a UNESCO World Heritage Site. Modhera (early 11th century) has a stepped tank (Surya Kund) and is India's first solar-powered village. Martand, now in ruins near Anantnag, was built in the 8th century by the Karkota king Lalitaditya. Pair 4 is incorrect: Suryanar Kovil is near Kumbakonam in Tamil Nadu, built in the Chola period, and is one of the Navagraha temples.\nSource: NCERT, An Introduction to Indian Art (Class XI); Archaeological Survey of India.")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements about Indian classical dances:",
   ["Sattriya was developed by Srimanta Sankardeva in the monasteries (sattras) of Assam.",
    "Mohiniyattam is a dance-drama traditionally performed by men with elaborate facial make-up.",
    "Kuchipudi takes its name from a village in Tamil Nadu.",
    "The Sangeet Natak Akademi recognises six classical dance forms."]),
  HOW4, "A",
  "Only statement 1 is correct. Sattriya, part of Sankardeva's neo-Vaishnavite movement in the fifteenth and sixteenth centuries, was recognised as a classical dance by the Sangeet Natak Akademi in 2000. Statement 2 is incorrect: Mohiniyattam of Kerala is a graceful solo dance traditionally performed by women; the description fits Kathakali. Statement 3 is incorrect: Kuchipudi is named after a village in Krishna district of Andhra Pradesh. Statement 4 is incorrect: the Akademi recognises eight forms: Bharatanatyam, Kathak, Kathakali, Kuchipudi, Odissi, Manipuri, Mohiniyattam and Sattriya.\nSource: Sangeet Natak Akademi; CCRT, Ministry of Culture; NCERT, An Introduction to Indian Art (Class XI).")
b.add("history", "art-culture", "HARD",
  code2("Consider the following statements about musical instruments in Indian tradition:",
   ["The Natyashastra groups instruments into four classes: tata (stringed), sushira (wind), avanaddha (membrane-covered) and ghana (solid).",
    "The Natyashastra is attributed to Matanga, who also wrote the Brihaddeshi."]),
  CODE2, "A",
  "Only statement 1 is correct. In this scheme the veena and sitar are tata, the flute and shehnai are sushira, the mridangam and tabla are avanaddha, and cymbals (manjira) and the ghatam are ghana. It is similar to the later Western Hornbostel–Sachs classification. Statement 2 is incorrect: the Natyashastra, a treatise on drama, dance and music compiled around the early centuries CE, is attributed to Bharata Muni. Matanga's Brihaddeshi (c. 9th century) is a separate work, known for the first systematic discussion of raga.\nSource: Sangeet Natak Akademi; CCRT, Ministry of Culture; NCERT, An Introduction to Indian Art (Class XI).")

# ── Physical geography ──
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about tides:",
   ["Spring tides are produced at new moon and full moon, when the Sun, Earth and Moon line up.",
    "Neap tides come roughly a week after spring tides, when the Sun and Moon pull at a right angle relative to the Earth.",
    "The Bay of Fundy in Canada has one of the largest tidal ranges in the world.",
    "The Gulf of Khambhat and the Gulf of Kutch are regarded as the areas of India with the highest tidal energy potential."]),
  HOW4, "D",
  "All four statements are correct. At spring tides the pulls of the Sun and the Moon combine, giving very high and very low tides; at neap tides they partly cancel, giving a small range. The Moon's effect is greater than the Sun's because it is much closer. Funnel-shaped bays amplify tides: the Bay of Fundy's range can exceed 15 metres. In India, the Gulfs of Khambhat and Kutch in Gujarat, followed by the Sundarbans, have the largest tidal ranges.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Movements of Ocean Water'; Ministry of New and Renewable Energy.")
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about insolation:",
   ["The Earth receives slightly more insolation in early January than in early July.",
    "The highest insolation on land is received over the subtropical deserts rather than at the equator.",
    "Fresh snow reflects a smaller share of incoming sunlight than a dense forest does."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Earth is nearest the Sun (perihelion) around 3 January and farthest (aphelion) around 4 July, but the effect is masked by other factors such as the distribution of land and sea. The equator receives less insolation than the subtropics because of heavy cloud cover. Statement 3 is incorrect: fresh snow has a very high albedo (often over 80 per cent), while dense forest reflects little and absorbs most sunlight. The Earth's average albedo is about 30 per cent.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Solar Radiation, Heat Balance and Temperature'.")
b.add("geography", "physical-geography", "MEDIUM",
  si("The coastal waters off Peru are among the richest fishing grounds in the world.",
     "Along this coast, cold water rich in nutrients rises from depth to the surface."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The south-east trade winds and the Earth's rotation push surface water away from the coast, and deeper water wells up to replace it. These nutrients support plankton and huge shoals of anchovy. The cold Humboldt (Peru) Current flows along the same coast. During El Niño years, warm water spreads east, upwelling weakens, and fish catches fall sharply. Similar upwelling zones lie off California, north-west Africa and south-west Africa.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Movements of Ocean Water'; NOAA Ocean Service.")
b.add("geography", "physical-geography", "MEDIUM",
  stmts("Consider the following statements about the relief of the ocean floor:",
   ["The continental shelf is the gently sloping, shallow margin of a continent extending under the sea.",
    "The continental slope, which joins the shelf to the deep ocean basin, is steeper than the shelf.",
    "Abyssal plains are the deepest parts of the oceans, deeper than oceanic trenches."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The continental shelf ends at a sharp break, and its average width is about 80 km, though it is almost absent along some coasts such as Chile. Shelves hold most fishing grounds and many oil and gas deposits, such as Bombay High. Statement 3 is incorrect: abyssal plains are extensive flat areas covered with fine sediment at depths of roughly 3,000 to 6,000 metres. Trenches, formed where plates converge, are the deepest parts; the Mariana Trench exceeds 10,900 metres.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Water (Oceans)'.")

# ── Indian geography ──
b.add("geography", "indian-geography", "MEDIUM",
  stmts("Consider the following statements about Köppen's classification as applied to India's climate:",
   ["The scheme is based on mean monthly temperature and precipitation, using natural vegetation as a guide.",
    "The 'As' type, with a dry summer and rain in winter, is found on the Coromandel coast of Tamil Nadu.",
    "The 'BWhw' type, a hot desert climate, is found in the extreme west of Rajasthan.",
    "The 'Amw' type, a monsoon climate with a short dry season, is found on India's west coast south of Goa."]),
  HOW4, "D",
  "All four statements are correct. Köppen divided climates into five main groups (A, B, C, D and E), with small letters showing seasons of rain and temperature. In India, much of the peninsular plateau has 'Aw' (tropical savanna), the Ganga plain largely 'Cwg', Arunachal Pradesh 'Dfc', and Ladakh and high mountains 'E'. The Coromandel coast gets much of its rain from the retreating monsoon and north-east monsoon in October–December, which explains the 'As' label.\nSource: NCERT, India: Physical Environment (Class XI), 'Climate'.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Local name of shifting cultivation — Region",
   [("Jhum", "Assam, Meghalaya, Mizoram and Nagaland"),
    ("Pamlou", "Manipur"),
    ("Bewar", "Madhya Pradesh"),
    ("Kumari", "Western Ghats")]),
  HOW4, "D",
  "All four pairs are correct. In this 'slash and burn' agriculture, farmers clear a patch of forest, grow crops for a few years and move on when the soil loses fertility. Other Indian names include Dipa (Bastar and the Andaman and Nicobar Islands), Podu or Penda (Andhra Pradesh), Koman or Bringa (Odisha), Valre or Waltre (south-eastern Rajasthan), Khil (Himalayan belt) and Kuruwa (Jharkhand). Shorter fallow cycles caused by population growth have increased deforestation and soil erosion in the North-East.\nSource: NCERT, Contemporary India II (Class X), 'Agriculture'.")
b.add("geography", "indian-geography", "MEDIUM",
  stmts("Consider the following statements about the natural vegetation of India:",
   ["Of all forest types in India, tropical deciduous (monsoon) forests cover the largest area.",
    "Tropical evergreen forests grow in areas receiving more than 200 cm of rainfall.",
    "Thorn forests and scrubs are found in areas with less than 70 cm of rainfall, as in north-western India.",
    "Teak and sal are typical trees of tropical evergreen forests."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Deciduous (monsoon) forests grow in areas of 70–200 cm rainfall and shed leaves in the dry season. Evergreen forests, in the Western Ghats, the North-East and the Andaman and Nicobar Islands, have tall trees with a dense canopy, with species such as ebony, mahogany and rosewood. Thorn forests have acacias, palms and euphorbias. Statement 4 is incorrect: teak and sal are the most important trees of the tropical deciduous forests, which are commercially the most valuable.\nSource: NCERT, Contemporary India I (Class IX), 'Natural Vegetation and Wildlife'; India: Physical Environment (Class XI).")
b.add("geography", "indian-geography", "MEDIUM",
  code2("Consider the following statements about the Ken–Betwa link project:",
   ["It is the first project taken up under the National Perspective Plan for interlinking rivers.",
    "It will transfer surplus water from the Betwa basin to the Ken basin."]),
  CODE2, "A",
  "Only statement 1 is correct. The Union Cabinet approved the project in December 2021. It is meant to supply irrigation and drinking water to the drought-prone Bundelkhand region of Madhya Pradesh and Uttar Pradesh. Statement 2 is incorrect: water is to be moved from the Ken to the Betwa through a canal, from the Daudhan dam on the Ken. Both rivers are tributaries of the Yamuna. The dam's submergence area within Panna Tiger Reserve has raised concerns about tiger and vulture habitat.\nSource: Ministry of Jal Shakti / National Water Development Agency; PIB, Cabinet decision (8 December 2021).")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock05_batch01.csv")
