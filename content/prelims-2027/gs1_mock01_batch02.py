"""GS Paper I, Mock 1, batch 2: static questions drawn from themes that recur in Mains papers."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m01-b02")

# ── History, art and culture ──
b.add("history", "art-culture", "MEDIUM",
  pairs("Consider the following pairs:", "School of painting — Region where it flourished",
   [("Basohli", "Jammu region"), ("Kangra", "Himachal Pradesh"), ("Kishangarh", "Garhwal hills"), ("Guler", "Himachal Pradesh")]),
  HOW4, "C",
  "Pairs 1, 2 and 4 are correct. Basohli (Kathua district, Jammu), Guler and Kangra (both in present-day Himachal Pradesh) were centres of Pahari painting in the 17th–19th centuries. Basohli is known for bold colours and beetle-wing inlay; Guler and Kangra for lyrical, naturalistic scenes of the Gita Govinda and Krishna legends. Pair 3 is incorrect: Kishangarh is a Rajasthani school, famous for the elongated profiles of its 'Bani Thani' figures.\nSource: NCERT, An Introduction to Indian Art Part I (Class XI), 'Later Mural Traditions' and 'Indian Miniature Painting'; National Museum, New Delhi.")
b.add("history", "ancient-india", "MEDIUM",
  pairs("Consider the following pairs:", "School of Indian philosophy — Traditional founder",
   [("Nyaya", "Gautama"), ("Vaisheshika", "Kanada"), ("Samkhya", "Kapila"), ("Purva Mimamsa", "Jaimini")]),
  HOW4, "D",
  "All four pairs are correct. Tradition credits the Nyaya Sutras to Gautama (Akshapada), the Vaisheshika Sutras, with their atomic theory, to Kanada, and the dualist Samkhya to Kapila. The Mimamsa Sutras, on the interpretation of Vedic ritual, are credited to Jaimini. The Yoga Sutras are attributed to Patanjali, and the Brahma Sutras of Vedanta to Badarayana.\nSource: NCERT, Themes in Indian History Part I (Class XII); S. Radhakrishnan, Indian Philosophy.")
b.add("history", "ancient-india", "EASY",
  stmts("Consider the following statements:",
   ["Aryabhata held that the Earth rotates on its axis.",
    "Brahmagupta's Brahmasphutasiddhanta gives rules for arithmetic operations involving zero.",
    "The Sushruta Samhita is primarily a treatise on astronomy."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. In the Aryabhatiya (499 CE), Aryabhata explained the apparent daily motion of the stars by the Earth's rotation. Brahmagupta (628 CE) stated rules for adding, subtracting and multiplying with zero and with negative numbers. Statement 3 is incorrect: the Sushruta Samhita is a medical treatise known for surgery, describing instruments and procedures such as rhinoplasty.\nSource: NCERT, Our Pasts I (Class VI), 'Buildings, Paintings and Books'; Indian National Science Academy, History of Science in India.")
b.add("history", "modern-india", "MEDIUM",
  stmts("Consider the following statements about the Home Rule movement:",
   ["Bal Gangadhar Tilak and Annie Besant set up two separate Home Rule Leagues in 1916.",
    "Annie Besant's league confined its work to Maharashtra and Karnataka.",
    "Both leagues were formally constituted as wings of the Indian National Congress."]),
  HOW3, "A",
  "Only statement 1 is correct: Tilak founded his league in April 1916 and Annie Besant hers in September 1916. Statement 2 is incorrect: by agreement, Tilak's league worked in Maharashtra (excluding Bombay city), Karnataka, the Central Provinces and Berar, and Besant's league covered the rest of India. Statement 3 is incorrect: the leagues were independent organisations, although their members worked closely with the Congress.\nSource: NCERT, Themes in Indian History Part III (Class XII); Bipan Chandra et al., India's Struggle for Independence, ch. 12.")
b.add("history", "modern-india", "EASY",
  stmts("Consider the following statements about Gandhi's early struggles in India:",
   ["The Champaran Satyagraha (1917) was his first civil disobedience movement in India.",
    "During the Ahmedabad mill strike (1918), he undertook a hunger strike for the first time in India.",
    "The Kheda Satyagraha (1918) sought the remission of land revenue after crop failure."]),
  HOW3, "C",
  "All three statements are correct. At Champaran (Bihar) Gandhi defied an order to leave the district while inquiring into the grievances of indigo cultivators under the tinkathia system. At Ahmedabad he fasted to support the mill workers' demand for a higher wage increase, which was settled through arbitration. At Kheda (Gujarat) he backed peasants who refused to pay revenue when the crop failed.\nSource: NCERT, Themes in Indian History Part III (Class XII), 'Mahatma Gandhi and the Nationalist Movement'; Bipan Chandra et al., India's Struggle for Independence, ch. 13.")
b.add("history", "modern-india", "MEDIUM",
  pairs("Consider the following pairs:", "Newspaper — Associated founder",
   [("Kesari", "Bal Gangadhar Tilak"), ("Amrita Bazar Patrika", "Sisir Kumar Ghosh and Motilal Ghosh"),
    ("Bombay Chronicle", "Pherozeshah Mehta"), ("Voice of India", "Dadabhai Naoroji")]),
  HOW4, "D",
  "All four pairs are correct. Tilak ran the Marathi Kesari (with the English Mahratta) from 1881. The Ghosh brothers started the Amrita Bazar Patrika in 1868, and it switched overnight from Bengali to English to escape the Vernacular Press Act, 1878. Pherozeshah Mehta founded the Bombay Chronicle in 1910, and Dadabhai Naoroji founded the Voice of India in 1883. The nationalist press was a main vehicle for political education in the early national movement.\nSource: Bipan Chandra et al., India's Struggle for Independence, ch. 7; Press Information Bureau, history of Indian journalism.")
b.add("history", "modern-india", "MEDIUM",
  si("In 1928, the Hindustan Republican Association was renamed the Hindustan Socialist Republican Association.",
     "Influenced by Bhagat Singh and his comrades, the revolutionaries formally adopted socialism as their goal."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The HRA was founded at Kanpur in 1924 by Sachindra Nath Sanyal, Ramprasad Bismil and others. After the Kakori case (1925) weakened it, young revolutionaries met at Feroz Shah Kotla, Delhi, in September 1928, under Chandra Shekhar Azad's leadership. Influenced by Bhagat Singh, they adopted socialism as their aim and added 'Socialist' to the name.\nSource: Bipan Chandra et al., India's Struggle for Independence, ch. 19; NCERT, Themes in Indian History Part III (Class XII).")
b.add("history", "ancient-india", "EASY",
  stmts("Consider the following statements:",
   ["Vardhamana Mahavira is regarded as the twenty-fourth tirthankara of Jainism.",
    "The Jain canon was given its final written form at a council held at Vallabhi.",
    "The Buddha delivered his first sermon at Bodh Gaya."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Mahavira is the twenty-fourth tirthankara, after Parshvanatha. The Shvetambara canon was compiled and written down at the council of Vallabhi (Gujarat) in the 5th–6th century CE, under Devarddhi Kshamashramana. Statement 3 is incorrect: the Buddha attained enlightenment at Bodh Gaya but gave his first sermon (Dhammachakkappavattana) at the deer park of Sarnath, near Varanasi.\nSource: NCERT, Themes in Indian History Part I (Class XII), 'Thinkers, Beliefs and Buildings'; Our Pasts I (Class VI).")

# ── Polity ──
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Subject — List in the Seventh Schedule",
   [("Police", "State List"), ("Forests", "Concurrent List"), ("Public health and sanitation", "State List"), ("Banking", "Concurrent List")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Police (List II, entry 2) and public health and sanitation (List II, entry 6) are State subjects. Forests were moved from the State List to the Concurrent List (entry 17A) by the 42nd Amendment, 1976. Pair 4 is incorrect: banking is a Union subject (List I, entry 45).\nSource: Constitution of India, Seventh Schedule.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Lokpal and Lokayuktas Act, 2013:",
   ["The Chairperson and Members of the Lokpal are appointed by the President on the recommendation of a Selection Committee chaired by the Prime Minister.",
    "The Act required every State to establish a Lokayukta, if it had not already done so, within one year of the Act's commencement.",
    "The Prime Minister is completely outside the Lokpal's jurisdiction."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Section 4 provides for a Selection Committee of the Prime Minister, the Speaker, the Leader of the Opposition (or of the largest opposition party) in the Lok Sabha, the Chief Justice of India or a judge nominated by them, and an eminent jurist. Section 63 required States to set up Lokayuktas within a year. Statement 3 is incorrect: the Prime Minister is covered, except for allegations about international relations, external and internal security, public order, atomic energy and space. Even then, an inquiry needs the approval of a two-thirds majority of the full Lokpal bench.\nSource: Lokpal and Lokayuktas Act, 2013, sections 4, 14 and 63.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  si("The National Human Rights Commission cannot inquire into a matter after one year from the date of the alleged violation.",
     "The National Human Rights Commission is a constitutional body established under Article 338."),
  SI, "C",
  "Statement-I is correct: section 36(2) of the Protection of Human Rights Act, 1993 bars the Commission from inquiring into any matter after one year from the date of the alleged act. Statement-II is incorrect: the NHRC is a statutory body set up under that 1993 Act, not a constitutional body. Article 338 provides for the National Commission for Scheduled Castes.\nSource: Protection of Human Rights Act, 1993, sections 3 and 36; Constitution of India, Article 338.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Right to Information Act, 2005:",
   ["Information concerning the life or liberty of a person must be provided within 48 hours of the request.",
    "Cabinet papers, including records of deliberations of the Council of Ministers, are exempt until the decision is taken and the matter is complete or over.",
    "After the 2019 amendment, the Act itself fixes the term of the Chief Information Commissioner at five years."]),
  HOW3, "B",
  "Statements 1 and 2 are correct: see the proviso to section 7(1) and section 8(1)(i). Statement 3 is incorrect: the RTI (Amendment) Act, 2019 replaced the fixed five-year term with a term 'as may be prescribed by the Central Government'. The 2019 rules set it at three years.\nSource: Right to Information Act, 2005, sections 7, 8 and 13 (as amended in 2019); Right to Information Rules, 2019 (rule 3).")
b.add("polity", "local-governance", "HARD",
  stmts("Consider the following statements about the Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006:",
   ["The Gram Sabha is the authority that initiates the process of determining the nature and extent of forest rights.",
    "An 'other traditional forest dweller' must have primarily resided in the forest for at least fifty years before 13 December 2005.",
    "The District Level Committee initiates the process by inviting claims from forest dwellers."]),
  HOW3, "A",
  "Only statement 1 is correct: under section 6(1), the Gram Sabha initiates the process, receives claims and passes a resolution, which then goes to the Sub-Divisional and District Level Committees. Statement 2 is incorrect: an 'other traditional forest dweller' must have primarily resided in forest land for at least three generations (75 years) before 13 December 2005 (section 2(o)). Statement 3 is incorrect: the District Level Committee gives the final approval of the record of rights; it does not initiate the process.\nSource: Forest Rights Act, 2006, sections 2 and 6; Ministry of Tribal Affairs.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Election Commission of India:",
   ["It is provided for in Article 324 of the Constitution.",
    "The Chief Election Commissioner may be removed by the President on the advice of the Council of Ministers.",
    "An Election Commissioner other than the Chief Election Commissioner may be removed by the President without any recommendation."]),
  HOW3, "A",
  "Only statement 1 is correct. Statement 2 is incorrect: under the proviso to Article 324(5), the Chief Election Commissioner can be removed only in the same way and on the same grounds as a Supreme Court judge, through an address by both Houses of Parliament. Statement 3 is incorrect: the same proviso says the other Election Commissioners cannot be removed except on the recommendation of the Chief Election Commissioner.\nSource: Constitution of India, Article 324; Chief Election Commissioner and Other Election Commissioners (Appointment, Conditions of Service and Term of Office) Act, 2023.")

# ── Geography ──
b.add("geography", "physical-geography", "MEDIUM",
  si("Ocean Thermal Energy Conversion (OTEC) is practical mainly in tropical seas.",
     "OTEC needs a temperature difference of about 20 °C between warm surface water and cold deep water."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. An OTEC plant runs a heat engine on the difference between warm surface water and cold water from about 1,000 m depth; a gap of about 20 °C is needed. Only tropical oceans keep surface waters warm enough all year. The National Institute of Ocean Technology (Chennai) is developing an OTEC plant at Kavaratti, Lakshadweep, to power desalination.\nSource: Ministry of Earth Sciences / NIOT; NCERT, Fundamentals of Physical Geography (Class XI), 'Water (Oceans)'.")
b.add("geography", "world-geography", "EASY",
  pairs("Consider the following pairs:", "Local wind — Region",
   [("Chinook", "Eastern slopes of the Rocky Mountains"), ("Foehn", "Northern valleys of the Alps"),
    ("Sirocco", "From the Sahara towards the Mediterranean"), ("Harmattan", "West Africa")]),
  HOW4, "D",
  "All four pairs are correct. The Chinook ('snow eater') and the Foehn are warm, dry winds that descend on the leeward side of mountains. The Sirocco is a hot, dusty wind from the Sahara that reaches southern Europe, picking up moisture over the Mediterranean. The Harmattan is a dry, dusty north-easterly wind over West Africa, nicknamed 'the doctor' for its relief from humid heat.\nSource: NCERT, Fundamentals of Physical Geography (Class XI), 'Atmospheric Circulation and Weather Systems'; G.C. Leong, Certificate Physical and Human Geography.")
b.add("geography", "indian-geography", "MEDIUM",
  pairs("Consider the following pairs:", "Mountain pass — State/UT",
   [("Shipki La", "Himachal Pradesh"), ("Nathu La", "Sikkim"), ("Bomdi La", "Arunachal Pradesh"), ("Zoji La", "Ladakh")]),
  HOW4, "D",
  "All four pairs are correct. Shipki La, on the Sutlej, links Himachal Pradesh with Tibet. Nathu La links Sikkim with the Chumbi valley of Tibet and is a border trade point. Bomdi La is in the West Kameng district of Arunachal Pradesh, on the route to Tawang. Zoji La, in Kargil district, links Srinagar with Leh; the Zojila tunnel is being built beneath it.\nSource: NCERT, India: Physical Environment (Class XI); Survey of India maps.")
b.add("geography", "indian-geography", "MEDIUM",
  stmts("Consider the following statements about the Brahmaputra:",
   ["In Tibet it is known as the Yarlung Tsangpo.",
    "It enters India in Arunachal Pradesh, where it is known as the Siang or Dihang.",
    "Majuli, one of the world's largest river islands, lies in it in Assam.",
    "The Subansiri is a left-bank tributary of the Brahmaputra."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The river flows east across southern Tibet as the Yarlung Tsangpo, turns south around Namcha Barwa, enters Arunachal Pradesh as the Siang/Dihang, and is joined by the Dibang and the Lohit to form the Brahmaputra in Assam. Majuli, in Assam, is one of the largest river islands in the world and a centre of Vaishnavite satras. Statement 4 is incorrect: the Subansiri, like the Kameng and the Manas, is a right-bank tributary. The Dibang, Lohit, Burhi Dihing and Dhansiri are left-bank tributaries.\nSource: NCERT, India: Physical Environment (Class XI), 'Drainage System'.")

# ── Economy ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements:",
   ["The National Bank for Financing Infrastructure and Development (NaBFID) was incorporated under the Companies Act, 2013.",
    "NaBFID is regulated by the Reserve Bank of India as an All India Financial Institution.",
    "NABARD and SIDBI are also All India Financial Institutions regulated by the Reserve Bank of India."]),
  HOW3, "B",
  "Statements 2 and 3 are correct. The RBI regulates five All India Financial Institutions: EXIM Bank, NABARD, NHB, SIDBI and NaBFID. Statement 1 is incorrect: NaBFID is a development financial institution created by its own statute, the National Bank for Financing Infrastructure and Development Act, 2021, to provide long-term finance for infrastructure.\nSource: NaBFID Act, 2021; Reserve Bank of India, Master Direction on AIFIs.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  si("In India, trade secrets are protected mainly through contracts and the equitable remedy of breach of confidence.",
     "India has no dedicated statute for the protection of trade secrets."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Unlike patents (Patents Act, 1970: 20 years from filing), copyright (Copyright Act, 1957: generally the author's life plus 60 years) and trademarks, trade secrets have no statute of their own in India. Businesses therefore rely on non-disclosure clauses in contracts and on courts' remedies for breach of confidence. The 22nd Law Commission's 289th Report (2024) recommended a dedicated law.\nSource: Law Commission of India, Report No. 289 (2024); Patents Act, 1970; Copyright Act, 1957.")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about Zero Budget Natural Farming (ZBNF):",
   ["Jeevamrutha, a fermented microbial culture, is prepared from cow dung, cow urine, jaggery, pulse flour and soil.",
    "Bijamrita is used to treat seeds before sowing.",
    "Andhra Pradesh has run a state-wide natural farming programme based on this approach."]),
  HOW3, "C",
  "All three statements are correct. ZBNF, popularised by Subhash Palekar, rests on jeevamrutha (soil inoculant), bijamrita (seed treatment), acchadana (mulching) and whapasa (soil aeration), without purchased chemical inputs. Andhra Pradesh's Community-managed Natural Farming programme (APCNF), run by the Rythu Sadhikara Samstha, is the largest such programme. The Union Government's National Mission on Natural Farming (2024) promotes similar practices.\nSource: NITI Aayog, Natural Farming portal; Ministry of Agriculture and Farmers Welfare, National Mission on Natural Farming.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  code2("Consider the following statements about Union Budget documents:",
   ["The Outcome Budget links the money allocated to schemes with measurable outputs and outcomes.",
    "The Gender Budget Statement was first included in the Union Budget documents in 2015–16."]),
  CODE2, "A",
  "Only statement 1 is correct. The Outcome Budget, introduced in 2005–06, sets out the physical outputs and outcomes expected from each ministry's spending, so that results can be monitored, not just expenditure. Statement 2 is incorrect: the Gender Budget Statement was first presented with the Union Budget 2005–06. It shows allocations for schemes wholly or substantially meant for women.\nSource: Ministry of Finance, Union Budget documents (indiabudget.gov.in); Ministry of Women and Child Development, Gender Budgeting Handbook.")

# ── Environment ──
b.add("environment", "climate-change", "EASY",
  stmts("Consider the following statements about the Sendai Framework for Disaster Risk Reduction:",
   ["It was adopted at the Third UN World Conference on Disaster Risk Reduction in Sendai, Japan, in 2015.",
    "It covers the period 2015–2030.",
    "It sets seven global targets.",
    "It sets four priorities for action."]),
  HOW4, "D",
  "All four statements are correct. The Sendai Framework succeeded the Hyogo Framework for Action (2005–2015). Its seven targets include reducing disaster mortality, the number of people affected and economic losses. Its four priorities are understanding disaster risk; strengthening disaster risk governance; investing in disaster risk reduction for resilience; and enhancing preparedness and 'Build Back Better'. It is a voluntary, non-binding agreement.\nSource: UN Office for Disaster Risk Reduction (undrr.org); National Disaster Management Authority.")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements:",
   ["The UN Convention to Combat Desertification (UNCCD) is a legally binding international agreement.",
    "India hosted the fourteenth Conference of the Parties (COP14) to the UNCCD in 2019.",
    "India has set a target of restoring 50 million hectares of degraded land by 2030."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Adopted in 1994, the UNCCD is a treaty with binding obligations on its parties, and is the one global convention that ties land management to both environmental protection and development. India hosted COP14 at Greater Noida in September 2019, which adopted the New Delhi Declaration. Statement 3 is incorrect: India's target, raised at COP14, is to restore 26 million hectares of degraded land by 2030.\nSource: UNCCD (unccd.int); Ministry of Environment, Forest and Climate Change, PIB release of 9 September 2019.")
b.add("environment", "conservation-laws", "MEDIUM",
  si("The Genetic Engineering Appraisal Committee (GEAC) is the apex body that appraises proposals for the environmental release of genetically engineered organisms in India.",
     "The GEAC functions under the Ministry of Agriculture and Farmers Welfare."),
  SI, "C",
  "Statement-I is correct: the GEAC appraises activities involving large-scale use of hazardous micro-organisms and recombinants, including the environmental release of GM crops. Statement-II is incorrect: the GEAC functions under the Ministry of Environment, Forest and Climate Change. It is constituted under the Rules, 1989 framed under the Environment (Protection) Act, 1986.\nSource: Rules for the Manufacture, Use, Import, Export and Storage of Hazardous Micro-organisms, Genetically Engineered Organisms or Cells, 1989; MoEFCC (geacindia.gov.in).")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock01_batch02.csv")
