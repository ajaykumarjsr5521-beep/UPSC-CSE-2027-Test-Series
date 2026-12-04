"""GS Paper I, Mock 5, batch 2: polity, world geography, economy (banking and external sector)."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m05-b02")

# ── Polity: constitution framework ──
b.add("polity", "constitution-framework", "MEDIUM",
  pairs("Consider the following pairs:", "Clause of Article 20 — Protection it gives",
   [("Article 20(1)", "No conviction under an ex post facto criminal law"),
    ("Article 20(2)", "No prosecution and punishment for the same offence more than once"),
    ("Article 20(3)", "No arrest without being told the grounds of arrest")]),
  HOW3, "B",
  "Pairs 1 and 2 are correct. Article 20(1) bars retrospective criminal laws and heavier penalties than those in force when the act was done; it does not bar retrospective civil or tax laws. Article 20(2) applies only to proceedings before a court or judicial tribunal, not departmental inquiries. Pair 3 is incorrect: Article 20(3) protects an accused from being compelled to be a witness against himself. The right to be told the grounds of arrest is in Article 22(1). Taking fingerprints or specimen signatures does not violate Article 20(3) (Kathi Kalu Oghad, 1961).\nSource: Constitution of India, Articles 20 and 22; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "HARD",
  stmts("Consider the following statements about Article 22 of the Constitution:",
   ["The safeguards for an arrested person under clauses (1) and (2) do not apply to an enemy alien.",
    "Ordinarily, preventive detention beyond three months needs an Advisory Board to report that there is enough cause for it.",
    "Only Parliament can make laws on preventive detention.",
    "A person held under a preventive detention law must be brought before the nearest magistrate within a day of detention, excluding travel time."]),
  HOW4, "B",
  "Statements 1 and 2 are correct (Article 22(3) and 22(4)); Parliament may prescribe exceptions to the Advisory Board rule under Article 22(7). Statement 3 is incorrect: Parliament alone legislates on detention for defence, foreign affairs and the security of India (Union List), but both Parliament and State legislatures may do so for the security of a State, public order and essential supplies (Concurrent List). Statement 4 is incorrect: the 24-hour production rule of Article 22(2) applies to punitive arrest, not to preventive detention. The detenu must be told the grounds and allowed to make a representation.\nSource: Constitution of India, Article 22 and Seventh Schedule; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitution-framework", "MEDIUM",
  stmts("Consider the following statements about Article 13 of the Constitution:",
   ["For its purposes, 'law' includes ordinances, bye-laws, notifications and customs having the force of law.",
    "A clause added by the 24th Amendment provides that a constitutional amendment made under Article 368 is not 'law' for this Article.",
    "Under the doctrine of eclipse, a pre-Constitution law that violates Fundamental Rights becomes dormant rather than void from the start.",
    "Both the Supreme Court and the High Courts can declare a law void for violating Fundamental Rights."]),
  HOW4, "D",
  "All four statements are correct. Article 13(3) gives a wide meaning to 'law', so even custom or usage with legal force must respect Fundamental Rights. Article 13(4) was inserted in 1971 after the Golaknath case; later, Kesavananda Bharati (1973) tested amendments against the basic structure instead. In Bhikaji Narain Dhakras (1955), the Supreme Court held that such a pre-Constitution law is overshadowed, and revives if the conflict is removed by amendment. Judicial review of this kind is exercised by the Supreme Court under Article 32 and by High Courts under Article 226. The doctrine of severability lets only the offending part be struck down.\nSource: Constitution of India, Article 13; M. Laxmikanth, Indian Polity.")

# ── Polity: parliament and executive ──
b.add("polity", "parliament-executive", "HARD",
  stmts("Consider the following statements about the President's assent to Bills under Article 111:",
   ["The Constitution prescribes no time limit within which the President must decide on a Bill.",
    "The President may return a Money Bill to Parliament for reconsideration.",
    "President Zail Singh used the 'pocket veto' on the Indian Post Office (Amendment) Bill in 1986.",
    "The President may withhold assent from a Bill passed under Article 368 to amend the Constitution."]),
  HOW4, "B",
  "Statements 1 and 3 are correct. Because Article 111 sets no deadline, the President can keep a Bill pending indefinitely, which is called a pocket veto. Statement 2 is incorrect: the suspensive veto (return for reconsideration) is not available for Money Bills, which the President either assents to or withholds assent from. If Parliament passes a returned Bill again, assent cannot be refused. Statement 4 is incorrect: since the 24th Amendment (1971), Article 368(2) says the President 'shall give' assent to a constitutional amendment Bill. The absolute veto was used, for example, on the PEPSU Appropriation Bill in 1954.\nSource: Constitution of India, Articles 111 and 368; M. Laxmikanth, Indian Polity.")
b.add("polity", "parliament-executive", "MEDIUM",
  stmts("Consider the following statements about the appointment of a State government:",
   ["Someone from outside the State Legislature can be made Chief Minister, provided they win a seat in it within six months.",
    "Under Article 164(1), the Chief Minister is appointed by the Governor and other ministers on the Chief Minister's advice.",
    "The Constitution expressly requires the Governor to invite the leader of the single largest party to form the government.",
    "Under Article 164(2), the Council of Ministers is collectively responsible to the Legislative Assembly."]),
  HOW4, "C",
  "Statements 1, 2 and 4 are correct. Article 164(4) lets a non-member serve as a minister, including Chief Minister, for up to six consecutive months. The Tamil Nadu government formed in May 2026, when no party had a majority on its own, showed the usual practice: the Governor invited the leader who claimed majority support and set a date for a confidence vote. Statement 3 is incorrect: the Constitution is silent on whom to invite when no party has a majority. This is left to the Governor's discretion, guided by conventions and the Sarkaria and Punchhi Commissions; S.R. Bommai (1994) held that majority must be tested on the floor of the House.\nSource: Constitution of India, Article 164; M. Laxmikanth, Indian Polity; All India Radio News (May 2026).")
b.add("polity", "parliament-executive", "MEDIUM",
  pairs("Consider the following pairs:", "State — Chief Minister sworn in after the 2026 Assembly elections",
   [("Tamil Nadu", "C. Joseph Vijay"), ("West Bengal", "Suvendu Adhikari"), ("Kerala", "Pinarayi Vijayan"), ("Assam", "Sarbananda Sonowal")]),
  HOW4, "B",
  "Pairs 1 and 2 are correct. Suvendu Adhikari became West Bengal's first BJP Chief Minister on 9 May 2026 after the party won 207 of 294 seats, ending fifteen years of Trinamool rule. Pair 3 is incorrect: the Congress-led UDF defeated the LDF in Kerala and V.D. Satheesan was sworn in as Chief Minister, replacing Pinarayi Vijayan. Pair 4 is incorrect: Himanta Biswa Sarma took oath on 12 May 2026 for a second straight term after the NDA won a third successive term in Assam. Under Article 164, each Chief Minister is appointed by the Governor and holds office while enjoying the Assembly's confidence.\nSource: Election Commission of India results (May 2026); All India Radio News; Scroll.in.")
b.add("polity", "parliament-executive", "MEDIUM",
  pairs("Consider the following pairs:", "Parliamentary device — Feature",
   [("Zero Hour", "Not mentioned in the Rules of Procedure of either House"),
    ("Adjournment motion", "Needs the support of at least fifty members to be admitted in the Lok Sabha"),
    ("Starred question", "Answered orally, and supplementary questions may follow"),
    ("Calling attention motion", "Provided for in the Constitution")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. Zero Hour, the time after Question Hour when members raise matters without prior notice, has been an informal Indian practice since the early 1960s. An adjournment motion interrupts normal business to discuss a definite matter of urgent public importance; it carries an element of censure, and the Rajya Sabha does not use it. Unstarred questions get written answers. Pair 4 is incorrect: the calling attention motion, an Indian innovation of 1954, exists under the Rules of Procedure, not the Constitution. It lets a member call a minister's attention to an urgent matter.\nSource: Rules of Procedure and Conduct of Business in Lok Sabha; M. Laxmikanth, Indian Polity.")

# ── Polity: judiciary ──
b.add("polity", "judiciary", "HARD",
  stmts("Consider the following statements about ad hoc and retired judges:",
   ["Under Article 127, the Chief Justice of India may, with the President's previous consent, request a qualified High Court judge to sit as an ad hoc Supreme Court judge when there is no quorum.",
    "Under Article 128, a retired judge may be requested to sit and act as a Supreme Court judge.",
    "Under Article 224A, the Chief Justice of a High Court may, with the President's previous consent, request a retired judge to sit and act as a judge of that High Court.",
    "In January 2025, the Supreme Court allowed ad hoc High Court judges to hear criminal appeals sitting alone as single-judge benches."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Article 127 also requires consultation with the Chief Justice of the High Court concerned, and Article 128 needs the consent of the retired judge and the President. Statement 4 is incorrect: in its order of 30 January 2025 (Lok Prahari case), the Supreme Court relaxed the conditions of its 2021 judgment, keeping the 20% vacancy condition in abeyance, so that High Courts could appoint two to five ad hoc judges, not exceeding 10% of sanctioned strength. These judges sit in benches presided over by a sitting judge and hear pending criminal appeals.\nSource: Constitution of India, Articles 127, 128 and 224A; Supreme Court of India, Lok Prahari v. Union of India, order of 30 January 2025.")
b.add("polity", "judiciary", "MEDIUM",
  code2("Consider the following statements about Lok Adalats:",
   ["A Lok Adalat award carries the force of a civil court decree and cannot be appealed against in any court.",
    "A Lok Adalat can settle cases involving non-compoundable offences if both parties agree."]),
  CODE2, "A",
  "Only statement 1 is correct. Lok Adalats were given a statutory basis by the Legal Services Authorities Act, 1987, a law that gives effect to the goal of equal justice and free legal aid in Article 39A. Their awards are final and binding, and court fees paid are refunded when a pending case is settled. Statement 2 is incorrect: Lok Adalats can deal only with civil disputes and compoundable offences; non-compoundable offences are outside their jurisdiction. Permanent Lok Adalats deal with disputes about public utility services and can decide a case on merits if conciliation fails.\nSource: Legal Services Authorities Act, 1987; National Legal Services Authority (nalsa.gov.in).")
b.add("polity", "judiciary", "MEDIUM",
  si("The Supreme Court can punish a person for contempt of itself.",
     "Article 129 makes the Supreme Court a court of record and gives it every power of such a court, contempt powers included."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Being a court of record means its judgments are preserved as permanent evidence whose authority no court can dispute. Article 215 gives High Courts the same status and powers. The Contempt of Courts Act, 1971 defines civil contempt (wilful disobedience of a court order) and criminal contempt (scandalising the court, interfering with justice), and since 2006 allows truth as a defence when it is in the public interest. Article 19(2) lists contempt of court as a ground for restricting free speech.\nSource: Constitution of India, Articles 129, 215 and 19(2); Contempt of Courts Act, 1971; M. Laxmikanth, Indian Polity.")

# ── Polity: local governance ──
b.add("polity", "local-governance", "MEDIUM",
  code2("Consider the following statements about the State Finance Commission:",
   ["The Constitution itself lays down the composition of the Commission and the qualifications of its members.",
    "The Constitution requires a separate State Finance Commission, distinct from the one for panchayats, to review the finances of municipalities."]),
  CODE2, "D",
  "Neither statement is correct. Under Article 243I, the Governor constitutes a Finance Commission every five years to review panchayat finances and recommend how State taxes, duties and fees should be shared with or assigned to panchayats, and what grants-in-aid they should get. Statement 1 is incorrect: Article 243I(2) leaves the composition and qualifications to a law made by the State Legislature. Statement 2 is incorrect: Article 243Y says the same Commission also reviews municipal finances. Its report, with an action-taken memorandum, is laid before the State Legislature.\nSource: Constitution of India, Articles 243I and 243Y; M. Laxmikanth, Indian Polity.")
b.add("polity", "local-governance", "MEDIUM",
  stmts("Consider the following statements about cantonment boards:",
   ["They are constituted under the Cantonments Act, 2006.",
    "The Ministry of Defence oversees their administration.",
    "Local self-government in cantonment areas is a subject in the State List.",
    "The officer commanding the station is the ex officio president of the board."]),
  HOW4, "C",
  "Statements 1, 2 and 4 are correct. A cantonment board is a municipal body for an area where military forces are stationed; it includes elected members and ex officio or nominated members. The Directorate General Defence Estates oversees the boards, and each has a Chief Executive Officer appointed by the President. Statement 3 is incorrect: delimitation of cantonment areas and local self-government in them are in the Union List (Entry 3), which is why the Union, not the States, legislates on cantonments. In recent years the Union has begun excising civil areas of some cantonments and merging them with State municipalities.\nSource: Cantonments Act, 2006; Constitution of India, Seventh Schedule, Union List Entry 3; Ministry of Defence (dgde.gov.in).")

# ── Polity: constitutional bodies ──
b.add("polity", "constitutional-bodies", "EASY",
  code2("Consider the following statements about the Advocate General of a State:",
   ["Only a person qualified to be appointed a High Court judge can be appointed Advocate General.",
    "The remuneration of the Advocate General is fixed by the State Legislature."]),
  CODE2, "A",
  "Only statement 1 is correct. Under Article 165, the Governor appoints the Advocate General, the highest law officer of the State, who holds office during the Governor's pleasure; the Constitution fixes no term. Statement 2 is incorrect: Article 165(3) says the Advocate General receives such remuneration as the Governor may determine. Under Article 177, the Advocate General may speak in and take part in the proceedings of the State Legislature and its committees, but has no right to vote. By convention, the Advocate General resigns when the government changes.\nSource: Constitution of India, Articles 165 and 177; M. Laxmikanth, Indian Polity.")
b.add("polity", "constitutional-bodies", "MEDIUM",
  stmts("Consider the following statements about the Special Officer for Linguistic Minorities:",
   ["The office was provided for by the Seventh Constitutional Amendment Act, 1956.",
    "The Special Officer is appointed by the President.",
    "The Constitution fixes the Special Officer's term of office and qualifications."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Article 350B was added on the recommendation of the States Reorganisation Commission. The Special Officer investigates matters relating to the safeguards for linguistic minorities and reports to the President, who has the reports laid before each House of Parliament and sent to the State governments. Statement 3 is incorrect: the Constitution says nothing about the term, qualifications, salary or removal of the Special Officer. The officer is called the Commissioner for Linguistic Minorities and works under the Ministry of Minority Affairs. Article 350A asks States to provide primary education in the mother tongue.\nSource: Constitution of India, Articles 350A and 350B; Ministry of Minority Affairs; M. Laxmikanth, Indian Polity.")

# ── Geography: world ──
b.add("geography", "world-geography", "MEDIUM",
  stmts("Consider the following statements about the Sahel region:",
   ["It is a semi-arid transition zone between the Sahara to the north and the Sudanian savanna to the south.",
    "It stretches across Africa from the Atlantic Ocean to the Red Sea.",
    "Lake Chad lies within the Sahel.",
    "Mali, Burkina Faso and Niger, which formed the Alliance of Sahel States, formally left ECOWAS in January 2025."]),
  HOW4, "D",
  "All four statements are correct. The Sahel receives roughly 200–600 mm of rain a year, mostly in a short summer season, and is prone to drought and desertification; the Great Green Wall initiative aims to restore land across the belt. It runs through countries such as Senegal, Mauritania, Mali, Niger, Chad and Sudan to Eritrea. Lake Chad has shrunk sharply since the 1960s. The three military-led governments founded the Alliance of Sahel States through the Liptako-Gourma Charter in September 2023, signed a confederation treaty in July 2024, and their exit from ECOWAS took effect in January 2025.\nSource: UNCCD (Great Green Wall); Africanews and Al Jazeera reports (2024–2025); Goh Cheng Leong, Certificate Physical and Human Geography.")
b.add("geography", "world-geography", "MEDIUM",
  si("The Congo River has a fairly steady flow throughout the year compared with most large tropical rivers.",
     "The Congo basin lies on both sides of the equator, so some part of it receives heavy rain in every season."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The Congo crosses the equator twice, so when its northern tributaries are low the southern ones are in flood, and the reverse. It has the second-largest discharge in the world after the Amazon and is among the deepest rivers. It drains into the Atlantic Ocean, and the rapids of the Livingstone Falls below Kinshasa limit navigation from the sea but give it huge hydropower potential, as at Inga. Kinshasa and Brazzaville face each other across the river.\nSource: Goh Cheng Leong, Certificate Physical and Human Geography; NCERT, Fundamentals of Physical Geography (Class XI).")
b.add("geography", "world-geography", "EASY",
  "Consider the following countries:\n1. Bolivia\n2. Paraguay\n3. Ethiopia\n4. South Sudan\n\nHow many of the above are landlocked?",
  HOW4, "D",
  "All four are landlocked. Bolivia lost its coastline to Chile in the War of the Pacific (1879–1884) and still keeps a navy on Lake Titicaca. Paraguay reaches the sea through the Paraguay–Paraná river system. Ethiopia became landlocked when Eritrea became independent in 1993, and depends mainly on the port of Djibouti. South Sudan, which became independent in 2011, depends on pipelines through Sudan to export oil. The only two landlocked countries in South America are Bolivia and Paraguay.\nSource: Goh Cheng Leong, Certificate Physical and Human Geography; Oxford School Atlas; UN-OHRLLS (landlocked developing countries).")

# ── Economy: macroeconomics and banking ──
b.add("economy", "macroeconomics-banking", "HARD",
  stmts("Consider the following statements about the Banking Laws (Amendment) Act, 2025:",
   ["It allows a depositor to name up to four nominees for a bank account.",
    "It raised the threshold for 'substantial interest' in a company from ₹5 lakh to ₹2 crore.",
    "It raised the maximum tenure of directors of co-operative banks, other than the chairperson and whole-time directors, from eight to ten years.",
    "Its amendments are confined to the Banking Regulation Act, 1949."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The 'substantial interest' limit had not changed since 1968. The director-tenure change aligns co-operative banks with the 97th Constitutional Amendment. The nomination provisions came into force on 1 November 2025, and the Act also lets unclaimed shares, interest and bond amounts be moved to the Investor Education and Protection Fund. Statement 4 is incorrect: the Act makes 19 amendments across five laws, including the Reserve Bank of India Act, 1934, the Banking Regulation Act, 1949, the State Bank of India Act, 1955 and the Banking Companies (Acquisition and Transfer of Undertakings) Acts of 1970 and 1980.\nSource: PIB, Ministry of Finance releases on the Banking Laws (Amendment) Act, 2025 (2025); Gazette of India.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about Regional Rural Banks (RRBs):",
   ["They are set up under the Regional Rural Banks Act, 1976.",
    "Their share capital is held by the Union government, the sponsor bank and the State government in the ratio 50:35:15.",
    "After the 'One State, One RRB' amalgamation that took effect on 1 May 2025, there are 28 RRBs.",
    "RRBs are exempt from priority sector lending targets."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. RRBs were first set up in 1975, on the Narasimham Working Group's advice, to serve small and marginal farmers, agricultural labourers and rural artisans. Successive rounds of amalgamation since 2005 cut their number from 196 to 43, and the fourth round, notified in April 2025, merged 26 RRBs to leave 28, with more than 22,000 branches. Statement 4 is incorrect: RRBs must lend 75% of their adjusted net bank credit to the priority sector, a higher target than the 40% for commercial banks. NABARD supervises RRBs.\nSource: Regional Rural Banks Act, 1976; Ministry of Finance, Department of Financial Services (April 2025); RBI Master Directions on Priority Sector Lending.")
b.add("economy", "macroeconomics-banking", "MEDIUM",
  code2("Consider the following statements about the Lead Bank Scheme:",
   ["It was introduced in 1969 following the recommendations of the Gadgil Study Group.",
    "Lead banks for districts are designated by NABARD."]),
  CODE2, "A",
  "Only statement 1 is correct. The Gadgil Study Group proposed an 'area approach' to bank lending, and the Nariman Committee suggested that each district be assigned to a bank. Under the scheme, a lead bank coordinates credit planning in its district through bodies such as the District Consultative Committee, and the State Level Bankers' Committee coordinates at the State level. Statement 2 is incorrect: lead bank responsibility is assigned by the Reserve Bank of India, whose Lead District Officers oversee the scheme. NABARD prepares the potential-linked credit plans used in district planning.\nSource: RBI, Master Direction on the Lead Bank Scheme; RBI, Report on Trend and Progress of Banking in India.")
b.add("economy", "macroeconomics-banking", "EASY",
  stmts("Consider the following statements about scheduled banks in India:",
   ["Scheduled banks are those included in the Second Schedule of the Reserve Bank of India Act, 1934.",
    "To be included, a bank must have paid-up capital and reserves of at least ₹5 lakh.",
    "No co-operative bank can be a scheduled bank."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Section 42(6) of the RBI Act also requires the RBI to be satisfied that the bank's affairs are not conducted in a way harmful to depositors. Scheduled banks keep cash reserves with the RBI and can use its refinance and liquidity facilities. Statement 3 is incorrect: many State co-operative banks and some urban co-operative banks are scheduled, as are all Regional Rural Banks, public and private sector banks, small finance banks and payments banks. Banks not listed are non-scheduled banks.\nSource: Reserve Bank of India Act, 1934, Section 42 and Second Schedule; RBI.")

# ── Economy: external sector ──
b.add("economy", "external-sector", "MEDIUM",
  stmts("Consider the following statements about India's external debt at the end of March 2026, as reported by the RBI:",
   ["Debt denominated in US dollars made up the largest share.",
    "Debt denominated in Indian rupees made up the second-largest share.",
    "Short-term debt (original maturity up to one year) accounted for more than half of the total."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. India's external debt stood at US$ 762.8 billion, about 20.8% of GDP, with US dollar debt at 55.5% and rupee debt at 29.4%, followed by the yen and the SDR. Valuation effects from a stronger dollar added about US$ 24.6 billion. Statement 3 is incorrect: long-term debt dominates, and short-term debt was 19.6% of the total. A low short-term share reduces rollover risk. Commercial borrowings and NRI deposits are major components, and the general government's share of the debt declined.\nSource: RBI press release, India's External Debt as at end-March 2026 (30 June 2026); Ministry of Finance.")
b.add("economy", "external-sector", "MEDIUM",
  pairs("Consider the following pairs:", "Deposit scheme for non-resident Indians — Feature",
   [("NRE account", "Rupee-denominated and freely repatriable"),
    ("FCNR(B) account", "Held in a foreign currency"),
    ("NRO account", "Used to manage income earned in India, such as rent or dividends"),
    ("FCNR(B) account", "Only term deposits are permitted")]),
  HOW4, "D",
  "All four pairs are correct. Interest on Non-Resident External (NRE) deposits is exempt from income tax in India, but the depositor bears exchange-rate risk because the account is in rupees. Foreign Currency Non-Resident (Bank) deposits are held in permitted currencies such as the US dollar, so the bank bears the currency risk; they are term deposits of one to five years. Non-Resident Ordinary (NRO) accounts are rupee accounts whose interest is taxable, and repatriation from them is limited to US$ 1 million per financial year. NRI deposits are part of India's external debt.\nSource: RBI, Master Direction on Deposits and Accounts (FEMA); RBI FAQs on NRI accounts.")
b.add("economy", "external-sector", "HARD",
  stmts("Consider the following statements about trade remedies in India:",
   ["The Directorate General of Trade Remedies, under the Department of Commerce, investigates and recommends anti-dumping duties.",
    "The duty itself is imposed by the Ministry of Finance through a notification under the Customs Tariff Act, 1975.",
    "Countervailing duty is meant to offset subsidies given to exporters by the government of the exporting country.",
    "A safeguard duty can be imposed without any finding of dumping or subsidy."]),
  HOW4, "D",
  "All four statements are correct. Anti-dumping duty counters imports priced below their normal value, but needs proof of injury to the domestic industry and a causal link. The Ministry of Finance (Department of Revenue) decides whether to accept the Directorate's recommendation. Countervailing duty addresses unfair subsidies. A safeguard duty is a temporary measure against a sudden surge of imports that causes or threatens serious injury, even if the trade is fair. These measures are allowed under WTO agreements on anti-dumping, subsidies and safeguards.\nSource: Customs Tariff Act, 1975, Sections 8B, 9 and 9A; Directorate General of Trade Remedies (dgtr.gov.in); WTO.")
b.add("economy", "external-sector", "MEDIUM",
  si("Since July 2022, the RBI has allowed banks of partner countries to open Special Rupee Vostro Accounts with authorised banks in India.",
     "The arrangement provides a way to invoice, pay for and settle international trade in Indian rupees."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The RBI's circular of 11 July 2022 set up a mechanism for invoicing and settling exports and imports in rupees, aiming to promote trade, especially exports, and to meet global interest in the rupee. A vostro account is one a foreign bank holds with a domestic bank in the domestic currency. Surplus rupee balances in these accounts can be invested in Government of India securities and Treasury Bills. Wider use of the rupee in trade can lower dependence on the dollar and reduce currency conversion costs.\nSource: RBI circular, International Trade Settlement in Indian Rupees (INR), 11 July 2022; Ministry of Commerce and Industry.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock05_batch02.csv")
