"""GS Paper I, Mock 2, batch 1: harder static questions on history, polity and geography."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m02-b01")

# ── History, art and culture ──
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about the Sangam literature:",
   ["The Tolkappiyam is a work on Tamil grammar and poetics.",
    "Sangam poems are classified into akam (inner, love) and puram (outer, war and public life).",
    "The Manimekalai is a Jaina epic."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Tolkappiyam, the oldest surviving Tamil grammar, also discusses poetic conventions. The akam/puram division is basic to Sangam poetry. Statement 3 is incorrect: the Manimekalai, by Sittalai Sattanar, is a Buddhist epic, a sequel to the Silappadikaram of Ilango Adigal. The Jaina-influenced epic among the later five great Tamil epics is the Jivaka Chintamani.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Kings, Farmers and Towns'; Sahitya Akademi, history of Tamil literature.")
b.add("history", "ancient-india", "HARD",
  pairs("Consider the following pairs:", "Ruler — Dynasty",
   [("Gautamiputra Satakarni", "Satavahana"), ("Rudradaman I", "Western Kshatrapa (Shaka)"),
    ("Kharavela", "Mahameghavahana (Chedi) of Kalinga"), ("Menander", "Kushana")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Gautamiputra Satakarni's achievements are recorded in his mother Gautami Balashri's Nasik inscription. Rudradaman I's Junagadh inscription (c. 150 CE) is one of the earliest long inscriptions in Sanskrit and records the repair of the Sudarshana lake. Kharavela's Hathigumpha inscription (Udayagiri, Odisha) narrates his reign year by year. Pair 4 is incorrect: Menander (Milinda) was an Indo-Greek king whose dialogue with the monk Nagasena is recorded in the Milindapanho; Kanishka was the great Kushana ruler.\nSource: NCERT, Themes in Indian History Part I (Class XII); Upinder Singh, A History of Ancient and Early Medieval India.")
b.add("history", "ancient-india", "MEDIUM",
  si("The Allahabad (Prayaga) pillar inscription records the military campaigns of Samudragupta.",
     "The inscription was composed by Harisena, a poet and official at Samudragupta's court."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The prashasti, carved on an earlier Ashokan pillar, lists the kings Samudragupta uprooted in Aryavarta, those of Dakshinapatha he captured and released, and the frontier and forest rulers who paid tribute. Harisena, a minister (mahadandanayaka) and poet, wrote it in Sanskrit. Who wrote the inscription is a fact about its authorship, not the reason it records the campaigns.\nSource: NCERT, Our Pasts I (Class VI), 'New Empires and Kingdoms'; Themes in Indian History Part I (Class XII).")
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "Work — Author",
   [("Mudrarakshasa", "Vishakhadatta"), ("Mrichchhakatika", "Shudraka"), ("Kadambari", "Banabhatta"), ("Gita Govinda", "Kalidasa")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Vishakhadatta's play Mudrarakshasa is about Chanakya outwitting the Nanda minister Rakshasa. Shudraka's Mrichchhakatika ('The Little Clay Cart') is notable for its characters drawn from ordinary urban life. Banabhatta, court poet of Harshavardhana, wrote the prose romance Kadambari and the Harshacharita. Pair 4 is incorrect: the Gita Govinda was composed by Jayadeva in the 12th century, in Bengal or Odisha; it became central to Odissi and to the Jagannath temple tradition.\nSource: NCERT, Themes in Indian History Part I (Class XII); Sahitya Akademi.")
b.add("history", "medieval-india", "HARD",
  stmts("Consider the following statements about the Delhi Sultanate:",
   ["An iqta was an assignment of land revenue given to an officer in lieu of salary.",
    "Alauddin Khalji fixed the prices of goods in the markets of Delhi.",
    "Muhammad bin Tughlaq issued a token currency in bronze and copper.",
    "Firoz Shah Tughlaq abolished the jizya."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Iqtadars (muqtis) collected revenue from their assignments and maintained troops. Alauddin's market regulations, with fixed prices and market officers (shahna-i-mandi), supported a large standing army. Muhammad bin Tughlaq's token currency failed because it was easily forged. Statement 4 is incorrect: Firoz Shah Tughlaq did not abolish the jizya; he extended it to Brahmins, who had earlier been exempt. Akbar abolished it in 1564.\nSource: NCERT, Our Pasts II (Class VII), 'The Delhi Sultans'; Satish Chandra, Medieval India Part I.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about the Mughal mansabdari system:",
   ["The zat rank fixed a mansabdar's personal rank and salary.",
    "The sawar rank fixed a mansabdar's grade in the civil administration.",
    "Mansabs were hereditary and passed from father to son."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: the sawar rank fixed the number of cavalrymen (horses and riders) a mansabdar had to maintain; there was no separate civil grade, since mansabdars held both military and civil posts. Statement 3 is incorrect: mansabs were not hereditary. They were given and taken away at the emperor's will, and assignments (jagirs) were transferred frequently to stop local power bases forming.\nSource: NCERT, Our Pasts II (Class VII), 'The Mughal Empire'; Themes in Indian History Part II (Class XII), 'Kings and Chronicles'.")
b.add("history", "medieval-india", "MEDIUM",
  pairs("Consider the following pairs:", "Bhakti saint — Region",
   [("Tukaram", "Maharashtra"), ("Shankaradeva", "Assam"), ("Chaitanya Mahaprabhu", "Bengal"), ("Purandaradasa", "Karnataka")]),
  HOW4, "D",
  "All four pairs are correct. Tukaram (17th century) was a saint of the Varkari tradition centred on Vithoba of Pandharpur; his abhangas are in Marathi. Shankaradeva (15th–16th century) founded Ekasarana Dharma, and set up the namghars and satras of Assam. Chaitanya Mahaprabhu spread Gaudiya Vaishnavism through sankirtan. Purandaradasa, a Haridasa saint of the Vijayanagara period, is called the father of Carnatic music (Karnataka Sangeeta Pitamaha).\nSource: NCERT, Our Pasts II (Class VII), 'Devotional Paths to the Divine'; Sangeet Natak Akademi.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Governor-General / Viceroy — Associated measure or event",
   [("Lord Dalhousie", "Doctrine of Lapse"), ("Lord Ripon", "Ilbert Bill"), ("Lord Curzon", "Partition of Bengal"), ("Lord Lytton", "Delhi Durbar of 1877")]),
  HOW4, "D",
  "All four pairs are correct. Dalhousie annexed Satara, Jhansi, Nagpur and others under the Doctrine of Lapse. Ripon's Ilbert Bill (1883), which would have allowed Indian judges to try Europeans, provoked a European backlash, a lesson for early nationalists. Curzon partitioned Bengal in 1905. Lytton held the Delhi Durbar of 1877, which proclaimed Queen Victoria Empress of India, during a famine; he also passed the Vernacular Press Act (1878), which Ripon repealed in 1882.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra et al., India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements:",
   ["Raja Rammohan Roy founded the Brahmo Sabha, later the Brahmo Samaj, in 1828.",
    "Jyotiba Phule founded the Satyashodhak Samaj in 1873.",
    "Swami Dayananda Saraswati founded the Arya Samaj in Bombay in 1875.",
    "Swami Vivekananda founded the Ramakrishna Mission in 1897."]),
  HOW4, "D",
  "All four statements are correct. The Brahmo Sabha (Calcutta, 1828) preached monotheism and opposed idolatry and practices such as sati. Phule's Satyashodhak Samaj worked for the rights of lower castes and women; his book Gulamgiri appeared the same year. The Arya Samaj was founded in Bombay in 1875, and its main base later became Punjab, with Lahore as a centre. The Ramakrishna Mission (1897) combined spiritual teaching with social service.\nSource: NCERT, Our Pasts III (Class VIII), 'Women, Caste and Reform'; Bipan Chandra, History of Modern India.")
b.add("history", "art-culture", "HARD",
  stmts("Consider the following:", ["Kumbh Mela", "Garba of Gujarat", "Durga Puja in Kolkata", "Bihu of Assam"],
        "How many of the above are inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity?"),
  HOW4, "C",
  "The Kumbh Mela (2017), Durga Puja in Kolkata (2021) and the Garba of Gujarat (2023) are inscribed on the list. Bihu is not. India's other inscriptions include Vedic chanting, Ramlila, Kutiyattam, Chhau, Yoga (2016) and Nowruz (a multinational entry). The Sangeet Natak Akademi is the nodal agency for India's nominations.\nSource: UNESCO Intangible Cultural Heritage lists (ich.unesco.org); Ministry of Culture.")

# ── Polity ──
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about a proclamation of National Emergency under Article 352:",
   ["It must be approved by both Houses of Parliament within one month.",
    "Each House must approve it by a special majority.",
    "Article 19 is suspended automatically under Article 358 only when the emergency is declared on the ground of war or external aggression.",
    "The enforcement of the rights under Articles 20 and 21 can be suspended by a Presidential order under Article 359."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The 44th Amendment (1978) cut the approval period from two months to one, required approval by a majority of the total membership and two-thirds of those present and voting in each House, and replaced 'internal disturbance' with 'armed rebellion'. Under the same Amendment, Article 358 applies only to war or external aggression, not to armed rebellion. Statement 4 is incorrect: Article 359 now bars suspending the enforcement of Articles 20 and 21 even during an emergency.\nSource: Constitution of India, Articles 352, 358 and 359; Constitution (Forty-fourth Amendment) Act, 1978.")
b.add("polity", "parliament-executive", "MEDIUM",
  si("A proclamation under Article 356 can be continued beyond one year only if a National Emergency is in operation and the Election Commission certifies that elections to the State Assembly cannot be held.",
     "In S.R. Bommai v. Union of India (1994), the Supreme Court held that a proclamation under Article 356 is open to judicial review."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. The conditions in Statement-I come from Article 356(5), inserted by the 44th Amendment. The proclamation can in any case last at most three years, with parliamentary approval every six months. Bommai is about the courts' power to review whether the proclamation was valid, for example whether the government's majority was tested on the floor. It is not the source of the one-year rule.\nSource: Constitution of India, Article 356; S.R. Bommai v. Union of India, (1994) 3 SCC 1.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about ordinances issued by the President:",
   ["An ordinance can be promulgated at any time except when both Houses of Parliament are in session.",
    "An ordinance ceases to operate six months after it is promulgated.",
    "An ordinance can be used to amend the Constitution."]),
  HOW3, "A",
  "Only statement 1 is correct (Article 123(1)). Statement 2 is incorrect: an ordinance ceases six weeks after Parliament reassembles, unless disapproved earlier by resolutions of both Houses (Article 123(2)). The six-month figure is the maximum gap between two sessions, so an ordinance can survive for about seven and a half months at most. Statement 3 is incorrect: the Constitution can be amended only under Article 368, through a Bill passed by Parliament. In Krishna Kumar Singh (2017), the Supreme Court held that re-promulgating ordinances is a fraud on the Constitution.\nSource: Constitution of India, Articles 85, 123 and 368; Krishna Kumar Singh v. State of Bihar, (2017) 3 SCC 1.")
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Article — Subject",
   [("Article 262", "Adjudication of inter-State water disputes"), ("Article 263", "Inter-State Council"),
    ("Article 312", "All India Services"), ("Article 360", "Financial Emergency")]),
  HOW4, "D",
  "All four pairs are correct. Under Article 262, Parliament enacted the Inter-State River Water Disputes Act, 1956 and may bar the courts from these disputes. An Inter-State Council under Article 263 was set up in 1990, as the Sarkaria Commission recommended. Article 312 lets Parliament create new All India Services after a Rajya Sabha resolution passed by a two-thirds majority. A Financial Emergency (Article 360) has never been proclaimed.\nSource: Constitution of India, Articles 262, 263, 312 and 360.")
b.add("polity", "constitution-framework", "HARD",
  pairs("Consider the following pairs:", "Constitutional Amendment — Change made",
   [("61st Amendment", "Voting age lowered from 21 to 18 years"), ("73rd Amendment", "Constitutional status for panchayats"),
    ("86th Amendment", "Right to education as a Fundamental Right"), ("101st Amendment", "Goods and Services Tax")]),
  HOW4, "D",
  "All four pairs are correct. The 61st Amendment (1988) amended Article 326 to lower the voting age. The 73rd (1992) added Part IX and the Eleventh Schedule for panchayats. The 86th (2002) inserted Article 21A, a new Fundamental Duty in Article 51A(k) and a revised Article 45. The 101st (2016) introduced GST, inserting Articles 246A, 269A and 279A.\nSource: Constitution of India; Ministry of Law and Justice, Constitution amendment acts (legislative.gov.in).")
b.add("polity", "judiciary", "HARD",
  stmts("Consider the following statements about the Supreme Court:",
   ["Under Article 143, the Supreme Court is not bound to give its opinion on a reference made by the President.",
    "The right to move the Supreme Court under Article 32 is itself a Fundamental Right.",
    "The original jurisdiction under Article 131 extends to disputes arising out of treaties entered into before the commencement of the Constitution."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Article 143(1) says the Court 'may' report its opinion; in the Ram Janmabhoomi reference (1993) it declined to answer. Article 32 is in Part III, and Dr. Ambedkar called it the 'heart and soul' of the Constitution. Statement 3 is incorrect: the proviso to Article 131 excludes disputes arising from pre-Constitution treaties, agreements, covenants, engagements and sanads.\nSource: Constitution of India, Articles 32, 131 and 143; Dr. M. Ismail Faruqui v. Union of India, (1994) 6 SCC 360.")
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about the Speaker of the Lok Sabha:",
   ["A resolution to remove the Speaker needs at least fourteen days' notice and must be passed by a majority of all the then members of the House.",
    "The Speaker votes on every question in the first instance, like other members.",
    "The Speaker vacates office as soon as the Lok Sabha is dissolved."]),
  HOW3, "A",
  "Only statement 1 is correct (Article 94(c) and its proviso). Statement 2 is incorrect: under Article 100(1), the Speaker does not vote in the first instance but has a casting vote in case of a tie. However, while a resolution for the Speaker's own removal is under consideration, the Speaker may vote in the first instance but not in case of a tie (Article 96). Statement 3 is incorrect: on dissolution, the Speaker stays in office until immediately before the first meeting of the new House.\nSource: Constitution of India, Articles 94, 96 and 100.")
b.add("polity", "constitution-framework", "MEDIUM",
  si("The right to property is no longer a Fundamental Right.",
     "The Constitution (Forty-fourth Amendment) Act, 1978 repealed Articles 19(1)(f) and 31 and made the right to property a constitutional right under Article 300A."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. After the 44th Amendment, a person can be deprived of property only by authority of law (Article 300A), but cannot go directly to the Supreme Court under Article 32 for it. Courts have since treated it as a human right as well, for example in Vidya Devi v. State of Himachal Pradesh (2020).\nSource: Constitution of India, Article 300A; Constitution (Forty-fourth Amendment) Act, 1978.")

# ── Geography ──
b.add("geography", "physical-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Ocean current — Nature",
   [("Kuroshio", "Warm"), ("Labrador", "Cold"), ("Benguela", "Cold"), ("Canaries", "Warm")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The Kuroshio is a warm current off Japan. The cold Labrador current meets the warm Gulf Stream off Newfoundland, which creates fog and the rich Grand Banks fishery. The Benguela is a cold current off south-western Africa, linked with the Namib desert. Pair 4 is incorrect: the Canaries current, off north-west Africa, is cold, and helps make the Sahara coast arid.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Movements of Ocean Water'.")
b.add("geography", "indian-geography", "MEDIUM",
  si("Western disturbances bring winter rain and snow to north-western India.",
     "Western disturbances are low-pressure systems that originate over the Mediterranean region and are carried eastward by the westerly jet stream."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. In winter, the subtropical westerly jet lies south of the Himalayas and carries these depressions from the Mediterranean over Iran and Afghanistan into India. They bring rain to Punjab, Haryana and Delhi, which helps the rabi wheat crop, and snow to the Himalayas.\nSource: NCERT, India: Physical Environment (Class XI), 'Climate'; India Meteorological Department.")
b.add("geography", "indian-geography", "MEDIUM",
  stmts("Consider the following statements about peninsular rivers:",
   ["The Godavari is the largest peninsular river.",
    "The Krishna rises near Mahabaleshwar in the Western Ghats.",
    "The Mahanadi rises in the highlands of Odisha."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The Godavari, rising near Nashik, is often called the Dakshin Ganga for its length and basin size. The Krishna rises near Mahabaleshwar (Maharashtra) and flows east through Karnataka, Telangana and Andhra Pradesh. Statement 3 is incorrect: the Mahanadi rises near Sihawa in Dhamtari district of Chhattisgarh. It flows through Odisha, where the Hirakud dam is built on it, to the Bay of Bengal.\nSource: NCERT, India: Physical Environment (Class XI), 'Drainage System'; Central Water Commission.")
b.add("geography", "indian-geography", "HARD",
  pairs("Consider the following pairs:", "Place — Mineral it is known for",
   [("Khetri", "Copper"), ("Kudremukh", "Manganese"), ("Jaduguda", "Uranium"), ("Kolar", "Bauxite")]),
  HOW4, "B",
  "Only pairs 1 and 3 are correct. Khetri (Rajasthan) is a major copper belt, and Jaduguda (Jharkhand) has India's first uranium mine, run by UCIL. Pair 2 is incorrect: Kudremukh (Karnataka) is known for iron ore; mining there stopped in 2005 because it lies in a national park. Pair 4 is incorrect: the Kolar Gold Fields (Karnataka) were known for gold, and closed in 2001.\nSource: NCERT, Contemporary India II (Class X), 'Minerals and Energy Resources'; Indian Bureau of Mines.")
b.add("geography", "world-geography", "EASY",
  pairs("Consider the following pairs:", "Temperate grassland — Region",
   [("Pampas", "Argentina"), ("Veld", "South Africa"), ("Downs", "Australia"), ("Steppe", "Eurasia")]),
  HOW4, "D",
  "All four pairs are correct. Temperate grasslands occur in the interiors of continents, with moderate rainfall too low for forests. Other names include the Prairies (North America) and the Canterbury plains (New Zealand). Many have become major wheat and livestock regions, such as the Pampas for beef and the Downs for sheep.\nSource: NCERT, Our Environment (Class VII), 'Life in the Temperate Grasslands'; G.C. Leong, Certificate Physical and Human Geography.")
b.add("geography", "physical-geography", "HARD",
  stmts("Consider the following statements about plate boundaries:",
   ["Fold mountains form where plates converge.",
    "Mid-ocean ridges form where plates diverge.",
    "At transform boundaries, crust is neither created nor destroyed.",
    "Deep ocean trenches form where an oceanic plate is subducted."]),
  HOW4, "D",
  "All four statements are correct. Convergence of continental plates raised the Himalayas and the Alps. At divergent boundaries, such as the Mid-Atlantic Ridge, magma rises and new oceanic crust forms (sea-floor spreading). At transform boundaries, such as the San Andreas Fault, plates slide past each other. Where an oceanic plate sinks under another plate, trenches such as the Mariana Trench form, along with volcanic arcs.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Distribution of Oceans and Continents'.")
b.add("geography", "indian-geography", "HARD",
  stmts("Consider the following statements:",
   ["The Tropic of Cancer passes through seven States of India.",
    "The Tropic of Cancer passes through Odisha.",
    "The Standard Meridian of India (82°30′ E) passes through Mirzapur in Uttar Pradesh."]),
  HOW3, "A",
  "Only statement 3 is correct; Indian Standard Time is 5 hours 30 minutes ahead of GMT. Statement 1 is incorrect: the Tropic of Cancer passes through eight States, namely Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. Statement 2 is incorrect: Odisha lies wholly south of the Tropic of Cancer.\nSource: NCERT, Contemporary India I (Class IX), 'India – Size and Location'.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock02_batch01.csv")
