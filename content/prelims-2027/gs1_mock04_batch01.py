"""GS Paper I, Mock 4, batch 1: static history, geography and polity."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m04-b01")

# ── History ──
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "Prehistoric site — Present-day location",
   [("Mehrgarh", "Balochistan"), ("Burzahom", "Kashmir"), ("Chirand", "Bihar"), ("Inamgaon", "Maharashtra")]),
  HOW4, "D",
  "All four pairs are correct. Mehrgarh, near the Bolan Pass, has some of the earliest evidence of farming and herding in the subcontinent (from about 7000 BCE). Burzahom, a Neolithic site, is known for pit dwellings and dogs buried with their masters. Chirand, on the Ganga near its confluence with the Ghaghara, has Neolithic bone tools. Inamgaon, a Chalcolithic (Jorwe culture) village on the Ghod river, shows planned houses, granaries and burials under house floors.\nSource: NCERT, Themes in Indian History Part I (Class XII); NCERT, Our Pasts I (Class VI); Archaeological Survey of India.")
b.add("history", "art-culture", "MEDIUM",
  stmts("Consider the following statements about Mauryan art:",
   ["The Sarnath lion capital is carved from polished sandstone.",
    "The Barabar caves were dedicated to Buddhist monks.",
    "The Didarganj Yakshi is a terracotta figure."]),
  HOW3, "A",
  "Only statement 1 is correct. The Sarnath capital, with four addorsed lions on an abacus showing a wheel, bull, horse, elephant and lion, was adopted as India's national emblem in 1950. Its high polish is typical of Mauryan stonework. Statement 2 is incorrect: Ashoka and his grandson Dasharatha dedicated the rock-cut Barabar and Nagarjuni caves near Gaya to the Ajivikas; the Lomas Rishi cave's entrance imitates a wooden hut. Statement 3 is incorrect: the Didarganj Yakshi, found near Patna, is a life-size figure in polished sandstone, now in the Bihar Museum.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI), 'Arts of the Mauryan Period'.")
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "Early Tamil kingdom — Royal emblem",
   [("Chola", "Fish"), ("Pandya", "Tiger"), ("Chera", "Bow")]),
  HOW3, "A",
  "Only pair 3 is correct. The Chera emblem was the bow; their capital was Vanji, and Muziris was their main port. Pair 1 is incorrect: the Chola emblem was the tiger; Uraiyur and the port of Puhar (Kaveripattinam) were Chola centres. Pair 2 is incorrect: the Pandya emblem was the fish (the twin carp), and their capital was Madurai, seat of the Tamil Sangams by tradition. Ashoka's inscriptions refer to these kingdoms as independent neighbours.\nSource: NCERT, Our Pasts I (Class VI); K.A. Nilakanta Sastri, A History of South India.")
b.add("history", "ancient-india", "MEDIUM",
  stmts("Consider the following statements about the Guptas:",
   ["Nalanda mahavihara is believed to have been founded during the reign of Kumaragupta I.",
    "Skandagupta resisted invasions by the Hunas.",
    "The Gupta rulers issued no gold coins."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Nalanda grew under later patrons, including Harsha and the Palas, into a great centre of Buddhist learning, and its ruins are a UNESCO World Heritage Site. Skandagupta's Bhitari pillar inscription records his victory over the Hunas, whose later invasions weakened the empire. Statement 3 is incorrect: the Guptas issued the largest number of gold coins (dinaras) in ancient India. These show kings as archers, lion-slayers or musicians, such as Samudragupta playing the veena.\nSource: NCERT, Themes in Indian History Part I (Class XII); R.S. Sharma, India's Ancient Past.")
b.add("history", "ancient-india", "EASY",
  code2("Consider the following statements about Harshavardhana:",
   ["Banabhatta's Harshacharita is a biography of Harsha.",
    "Harsha moved his capital from Thanesar to Kanauj."]),
  CODE2, "C",
  "Both statements are correct. Banabhatta, Harsha's court poet, wrote the Harshacharita in Sanskrit. Harsha belonged to the Pushyabhuti dynasty of Thanesar and moved to Kanauj, which became the most coveted city of north India; its control was later fought over by the Palas, Pratiharas and Rashtrakutas. Harsha himself wrote the plays Ratnavali, Nagananda and Priyadarshika. Xuanzang left an account of his reign.\nSource: NCERT, Our Pasts I (Class VI), 'New Empires and Kingdoms'; R.S. Sharma, India's Ancient Past.")
b.add("history", "medieval-india", "MEDIUM",
  pairs("Consider the following pairs:", "Mughal-era work — Author or language",
   [("Baburnama", "Written in Turki"), ("Humayun-nama", "Gulbadan Begum"),
    ("Padshahnama", "Abdul Hamid Lahori"), ("Tuzuk-i-Jahangiri", "Jahangir")]),
  HOW4, "D",
  "All four pairs are correct. Babur wrote his memoirs in Chaghatai Turki; they were later translated into Persian under Akbar. Gulbadan Begum, Babur's daughter, wrote an account of Humayun's life, a rare history by a woman of the Mughal household. Abdul Hamid Lahori wrote the official history of Shah Jahan's reign, whose illustrated manuscripts are masterpieces of Mughal painting. Jahangir's memoirs show his interest in nature and art.\nSource: NCERT, Themes in Indian History Part II (Class XII), 'Kings and Chronicles'.")
b.add("history", "medieval-india", "MEDIUM",
  stmts("Consider the following statements about Sher Shah Suri:",
   ["He issued a silver coin called the rupiya.",
    "He rebuilt and extended a highway from Bengal to the north-west, later known as the Grand Trunk Road.",
    "He defeated Humayun at the battle of Panipat."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The rupiya, about 178 grains of silver, became the basis of later currency, and the modern rupee takes its name from it. Sher Shah built sarais along his roads, which served as posts for news and trade. He also measured land to assess revenue. Statement 3 is incorrect: he defeated Humayun at Chausa (1539) and Kannauj (1540). The battles of Panipat were in 1526 (Babur against Ibrahim Lodi), 1556 (Akbar's forces against Hemu) and 1761.\nSource: NCERT, Our Pasts II (Class VII), 'The Mughal Empire'; Satish Chandra, Medieval India Part II.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Battle — Outcome",
   [("Plassey (1757)", "Siraj-ud-Daulah was defeated by the East India Company"),
    ("Wandiwash (1760)", "The English defeated the French"),
    ("Buxar (1764)", "The Company defeated the combined forces of Mir Qasim, Shuja-ud-Daulah and Shah Alam II"),
    ("Third battle of Panipat (1761)", "The Marathas defeated Ahmad Shah Abdali")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Plassey, won largely through Mir Jafar's betrayal, made the Company kingmaker in Bengal. Wandiwash ended French ambitions in the Carnatic. Buxar was decisive and was followed by the Treaty of Allahabad (1765), which gave the Company the diwani (the right to collect revenue) of Bengal, Bihar and Orissa. Pair 4 is incorrect: at Panipat in 1761, Ahmad Shah Abdali defeated the Marathas, a setback that eased the Company's rise in north India.\nSource: NCERT, Our Pasts III (Class VIII); Bipan Chandra, History of Modern India.")
b.add("history", "modern-india", "HARD",
  si("In 1914, most passengers of the Komagata Maru were not allowed to land at Vancouver.",
     "Canadian regulations of the time admitted only immigrants who arrived by a continuous journey from their country of origin, which effectively barred Indians."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Gurdit Singh chartered the Japanese ship to challenge the rule; no direct shipping line ran from India to Canada. The ship was forced back, and at Budge Budge near Calcutta the returning passengers clashed with police, leaving several dead. The episode inflamed the Ghadar movement, founded in 1913 on the Pacific coast of North America by Indian migrants, with Lala Har Dayal among its leaders.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about the Non-Cooperation Movement:",
   ["It was withdrawn after the violence at Chauri Chaura in February 1922.",
    "It was approved at the Lahore session of the Congress in 1929.",
    "The Khilafat movement in India was led by the Muslim League."]),
  HOW3, "A",
  "Only statement 1 is correct; Gandhi withdrew the movement after a crowd set fire to a police station, killing policemen. Statement 2 is incorrect: the programme was adopted at a special session in Calcutta (September 1920) and endorsed at Nagpur (December 1920). The Lahore session of 1929 adopted Purna Swaraj. Statement 3 is incorrect: the Khilafat movement was led by the Ali brothers (Muhammad Ali and Shaukat Ali), Maulana Azad and others through the Khilafat Committee, and Gandhi joined it with the non-cooperation programme.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Mahatma Gandhi and the Nationalist Movement'; Bipan Chandra, India's Struggle for Independence.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Reformer — Contribution",
   [("Savitribai Phule", "Opened one of the first schools for girls in Pune"), ("Ishwar Chandra Vidyasagar", "Campaigned for the Hindu Widows' Remarriage Act, 1856"),
    ("Pandita Ramabai", "Founded the Sharada Sadan for widows"), ("Har Bilas Sarda", "Child Marriage Restraint Act, 1929")]),
  HOW4, "D",
  "All four pairs are correct. Savitribai and Jyotirao Phule started a school for girls in Pune in 1848, and Savitribai is often called India's first woman teacher of the modern era. Vidyasagar used the shastras to argue for widow remarriage and also simplified Bengali primers. Pandita Ramabai founded the Sharada Sadan (1889) for widows. The Sarda Act fixed the minimum age of marriage at 14 for girls and 18 for boys.\nSource: NCERT, Our Pasts III (Class VIII), 'Women, Caste and Reform'.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Act — Feature",
   [("Indian Councils Act, 1861", "Recognised the portfolio system"), ("Indian Councils Act, 1892", "Introduced the principle of indirect election"),
    ("Indian Councils Act, 1909", "Introduced separate electorates for Muslims"), ("Government of India Act, 1919", "Introduced provincial autonomy")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The 1861 Act let Lord Canning allot departments to council members and began associating Indians with law-making as nominated members. The 1892 Act allowed some members to be nominated on the recommendation of bodies such as universities and municipalities. The Morley–Minto reforms (1909) created separate electorates. Pair 4 is incorrect: the Montagu–Chelmsford reforms (1919) introduced dyarchy in the provinces, splitting subjects into 'transferred' and 'reserved'. Provincial autonomy came with the Government of India Act, 1935.\nSource: M. Laxmikanth, Indian Polity, 'Historical Background'; NCERT, Themes in Indian History Part III (Class XII).")

# ── Geography ──
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "River — River it joins",
   [("Chambal", "Yamuna"), ("Son", "Ganga"), ("Teesta", "Ganga"), ("Beas", "Ravi")]),
  HOW4, "B",
  "Only pairs 1 and 2 are correct. The Chambal, rising near Mhow, flows through badland ravines and joins the Yamuna in Uttar Pradesh. The Son, from the Amarkantak plateau, joins the Ganga near Patna. Pair 3 is incorrect: the Teesta, rising in Sikkim, joins the Brahmaputra (the Jamuna) in Bangladesh. Pair 4 is incorrect: the Beas joins the Sutlej at Harike in Punjab, where the Harike wetland is a Ramsar site.\nSource: NCERT, India: Physical Environment (Class XI), 'Drainage System'.")
b.add("geography", "indian-geography", "MEDIUM",
  stmts("Consider the following statements:",
   ["The Ten Degree Channel separates the Andaman Islands from the Nicobar Islands.",
    "The Eight Degree Channel separates Minicoy from the Maldives.",
    "Barren Island in the Andaman Sea has an active volcano.",
    "The Lakshadweep islands are of volcanic origin."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Barren Island is India's only confirmed active volcano and has erupted several times since the 1990s. Statement 4 is incorrect: the Lakshadweep islands are coral atolls built on the Laccadive–Chagos ridge, which is why they are low-lying and vulnerable to sea-level rise. The Andaman and Nicobar Islands, by contrast, are mostly elevated parts of a submarine mountain range, continuing the Arakan Yoma.\nSource: NCERT, India: Physical Environment (Class XI), 'Structure and Physiography'.")
b.add("geography", "indian-geography", "MEDIUM",
  si("Many parts of India experience oppressive 'October heat'.",
     "After the monsoon withdraws, clear skies allow strong daytime heating while the land is still moist, so it is both hot and humid."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. As the monsoon retreats in October and November, the low-pressure trough weakens, skies clear and temperatures rise again. Soils and air are still humid from the rains, so the weather feels sultry. By November, temperatures fall rapidly in north India. During the same retreat, low-pressure systems from the Bay of Bengal bring cyclones and heavy rain to the east coast.\nSource: NCERT, India: Physical Environment (Class XI), 'Climate'; NCERT, Contemporary India I (Class IX), 'Climate'.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Coalfield — State",
   [("Jharia", "Jharkhand"), ("Raniganj", "West Bengal"), ("Talcher", "Odisha"), ("Korba", "Odisha")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Most of India's coal comes from Gondwana basins in river valleys: the Damodar (Jharia, Raniganj, Bokaro), the Mahanadi (Talcher), the Son and the Godavari. Jharia is the main source of coking coal for steel. Pair 4 is incorrect: Korba is in Chhattisgarh and is a major power-generation hub. Tertiary coals occur in the North-East, and lignite at Neyveli in Tamil Nadu.\nSource: NCERT, Contemporary India II (Class X), 'Minerals and Energy Resources'; Ministry of Coal.")
b.add("geography", "physical-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Landform — Agent that mainly forms it",
   [("Ox-bow lake", "Glacier"), ("Moraine", "Wind"), ("Barchan", "Wind"), ("Cirque", "River")]),
  HOW4, "A",
  "Only pair 3 is correct: barchans are crescent-shaped dunes formed by wind blowing mainly from one direction. Pair 1 is incorrect: ox-bow lakes form when a meandering river cuts off a loop, as in the middle and lower Ganga plain. Pair 2 is incorrect: moraines are ridges of debris deposited by glaciers. Pair 4 is incorrect: a cirque is a bowl-shaped hollow carved by a glacier at the head of a valley, often holding a tarn lake.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Landforms and their Evolution'.")

# ── Polity ──
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about citizenship:",
   ["Articles 5 to 11 of the Constitution deal with citizenship.",
    "Article 11 empowers Parliament to regulate the right of citizenship by law.",
    "The Citizenship Act, 1955 provides for acquiring citizenship by birth, descent, registration and naturalisation.",
    "Indian law does not allow a citizen to hold the citizenship of another country at the same time."]),
  HOW4, "D",
  "All four statements are correct. Articles 5–8 decided who was a citizen at the commencement of the Constitution, including migrants from Pakistan and Indians abroad. The Citizenship Act has been amended several times, including in 2003 (introducing Overseas Citizenship of India) and 2019. An OCI cardholder gets a lifelong visa and other benefits but is not an Indian citizen and cannot vote or hold constitutional offices.\nSource: Constitution of India, Part II; Citizenship Act, 1955 (as amended); Ministry of Home Affairs.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Union Public Service Commission:",
   ["It is provided for in Article 315.",
    "Its members hold office for six years or until the age of 65, whichever is earlier.",
    "After retirement, its Chairman is eligible for further employment under the Government of India."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Members are appointed by the President and can be removed by the President for misbehaviour only after an inquiry by the Supreme Court, or on grounds such as insolvency. Statement 3 is incorrect: Article 319 bars the Chairman from any further employment under the Union or a State. A member may become Chairman of the UPSC or of a State Public Service Commission, but cannot take other government employment. These safeguards protect the Commission's independence.\nSource: Constitution of India, Articles 315–323; M. Laxmikanth, Indian Polity.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the election of the President of India:",
   ["The electoral college includes the elected members of the Legislative Assemblies of Delhi and Puducherry.",
    "Nominated members of Parliament do not take part in it.",
    "The value of the vote of each member of a State Legislative Assembly depends on the population of that State."]),
  HOW3, "C",
  "All three statements are correct. The electoral college consists of the elected members of both Houses of Parliament and of the State Legislative Assemblies. Delhi and Puducherry were added by the 70th Amendment (1992). An MLA's vote value is the State's population divided by its elected MLAs, then by 1,000 (using 1971 census figures). The total value of all MPs' votes equals the total value of all MLAs' votes, giving parity between the Union and the States. Voting is by proportional representation through the single transferable vote, by secret ballot.\nSource: Constitution of India, Articles 54 and 55; Presidential and Vice-Presidential Elections Act, 1952.")
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about a Bill to amend the Constitution under Article 368:",
   ["It can be introduced in either House of Parliament.",
    "A deadlock between the two Houses over it cannot be resolved by a joint sitting.",
    "The President may withhold assent to it."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Each House must pass the Bill separately by a special majority (a majority of the total membership and two-thirds of those present and voting), and amendments affecting federal provisions also need ratification by half the State legislatures. Statement 3 is incorrect: since the 24th Amendment (1971), the President must give assent to a duly passed Constitution Amendment Bill. Such a Bill cannot be introduced by a State legislature.\nSource: Constitution of India, Article 368; M. Laxmikanth, Indian Polity.")
b.add("polity", "local-governance", "MEDIUM",
  stmts("Consider the following statements about municipalities under Part IXA of the Constitution:",
   ["A Nagar Panchayat is constituted for an area in transition from a rural to an urban area.",
    "Elections to municipalities are conducted by the State Election Commission.",
    "Wards Committees must be constituted in municipalities with a population of three lakh or more.",
    "The Constitution provides for a Metropolitan Planning Committee in every metropolitan area."]),
  HOW4, "D",
  "All four statements are correct. Part IXA was inserted by the 74th Amendment (1992). It provides for Nagar Panchayats, Municipal Councils and Municipal Corporations, and for a five-year term with elections within six months of dissolution. It also provides reservation for SCs, STs and women (not less than one-third). The Twelfth Schedule lists 18 functions, but devolving funds and functionaries is left to the States, which is why urban local bodies remain financially weak.\nSource: Constitution of India, Articles 243P–243ZG and Twelfth Schedule; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Article — State with special provisions",
   [("Article 371", "Maharashtra and Gujarat"), ("Article 371A", "Nagaland"), ("Article 371F", "Sikkim"), ("Article 371G", "Mizoram")]),
  HOW4, "D",
  "All four pairs are correct. Article 371 lets the President provide for development boards, such as for Vidarbha, Marathwada, Saurashtra and Kutch. Article 371A provides that no Act of Parliament on Naga religious or social practices, customary law or ownership of land applies unless the Nagaland Assembly so decides; Article 371G has similar protections for Mizoram. Article 371F was inserted when Sikkim became a State in 1975. These provisions reflect asymmetric federalism.\nSource: Constitution of India, Part XXI; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements:",
   ["The National Commission for Scheduled Castes is provided for in Article 338.",
    "The National Commission for Scheduled Tribes is provided for in Article 338A.",
    "The National Commission for Backward Classes received constitutional status under Article 338B.",
    "The National Commission for Minorities is a statutory body."]),
  HOW4, "D",
  "All four statements are correct. The 89th Amendment (2003) split the earlier combined commission into separate commissions for SCs and STs. The 102nd Amendment (2018) inserted Article 338B for the NCBC. The National Commission for Minorities was set up under the National Commission for Minorities Act, 1992, as was the National Commission for Women under its own 1990 Act; neither is a constitutional body.\nSource: Constitution of India, Articles 338, 338A and 338B; National Commission for Minorities Act, 1992.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the Union Council of Ministers:",
   ["The 91st Amendment limited the total number of ministers to 15 per cent of the strength of the Lok Sabha.",
    "Only a member of the Lok Sabha can be appointed Prime Minister.",
    "The Council of Ministers is collectively responsible to the Lok Sabha."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The 91st Amendment (2003) also disqualifies a member who defects from being appointed a minister until re-elected. Collective responsibility under Article 75(3) means the government must resign if it loses the confidence of the Lok Sabha. Statement 2 is incorrect: the Prime Minister may be a member of either House; Prime Ministers such as Indira Gandhi (in 1966) and Manmohan Singh were Rajya Sabha members. A non-member may be appointed but must become a member within six months.\nSource: Constitution of India, Articles 74, 75 and 164; M. Laxmikanth, Indian Polity.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock04_batch01.csv")
