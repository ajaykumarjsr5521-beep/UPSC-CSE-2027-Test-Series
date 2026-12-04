"""GS Paper I, Mock 2, batch 3: current affairs (polity, economy, environment, science and technology, international relations), facts as of December 2026."""
import sys
from qbank import Batch, HOW3, HOW4, CODE2, SI, stmts, code2, si, pairs

b = Batch("p27-m02-b03")

# ── Polity (current) ──
b.add("polity", "judiciary", "HARD",
  stmts("Consider the following statements about the Supreme Court's advisory opinion of November 2025 on the assent to State Bills:",
   ["The President sought the opinion under Article 143 of the Constitution.",
    "The Court laid down a fixed three-month time limit within which Governors must act on Bills.",
    "The Court held that a Bill kept pending for an unreasonably long time may be treated as having received 'deemed assent'."]),
  HOW3, "A",
  "Only statement 1 is correct. The President referred questions on Articles 200 and 201 to the Court under Article 143 after a two-judge Bench, in the Tamil Nadu Governor case (April 2025), had set timelines and treated certain Bills as deemed assented. On 20 November 2025, a five-judge Constitution Bench answered that courts cannot impose fixed timelines on the Governor or the President, so statement 2 is incorrect. It also rejected 'deemed assent' as taking over the role of another constitutional authority, so statement 3 is incorrect. In cases of prolonged, unexplained inaction, a court may still issue a limited direction asking the Governor to decide.\nSource: Supreme Court of India, Special Reference No. 1 of 2025, opinion dated 20 November 2025; Constitution of India, Articles 143, 200 and 201.")
b.add("polity", "judiciary", "MEDIUM",
  si("In September 2025, the Supreme Court put on hold the provision of the Waqf (Amendment) Act, 2025 that requires a person to have practised Islam for at least five years before creating a waqf.",
     "In the same order, the Supreme Court struck down the Waqf (Amendment) Act, 2025 in its entirety as unconstitutional."),
  SI, "C",
  "Statement-I is correct: by an interim order of 15 September 2025, the Court stayed the five-year practice condition until rules are framed to determine it, because without such rules the power could be exercised arbitrarily. It also stayed the provision allowing a government officer to decide whether waqf property is government land. Statement-II is incorrect: the Court expressly declined to stay the Act as a whole. Its findings were prima facie, and the final hearing on validity was still pending.\nSource: Supreme Court of India, interim order in the Waqf (Amendment) Act, 2025 challenge, 15 September 2025; PIB / All India Radio News.")
b.add("polity", "judiciary", "EASY",
  stmts("Consider the following statements:",
   ["The Chief Justice of India is appointed by the President under Article 124 of the Constitution.",
    "Justice Surya Kant, who took the oath of office in November 2025, is the 53rd Chief Justice of India.",
    "A judge of the Supreme Court holds office until the age of 65 years."]),
  HOW3, "C",
  "All three statements are correct. Under Article 124(2), the President appoints Supreme Court judges, by convention appointing the senior-most judge as Chief Justice on the outgoing CJI's recommendation. Justice Surya Kant succeeded Justice B.R. Gavai and was sworn in on 24 November 2025. Article 124(2) fixes retirement at 65; High Court judges retire at 62 (Article 217).\nSource: Constitution of India, Articles 124 and 217; Supreme Court of India (sci.gov.in); PIB.")

# ── Economy (current) ──
b.add("economy", "macroeconomics-banking", "MEDIUM",
  stmts("Consider the following statements about the revision of India's key economic statistics in 2026:",
   ["The new series of national accounts uses 2022-23 as its base year.",
    "The new series of the all-India Consumer Price Index uses 2024 as its base year.",
    "The national accounts series that was replaced used 2004-05 as its base year."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. MoSPI released the new CPI series (base 2024) on 12 February 2026, with a basket and weights from the Household Consumption Expenditure Survey 2023-24. It released the new GDP series (base 2022-23) on 27 February 2026, making wider use of GST and other administrative data. Statement 3 is incorrect: the replaced GDP series had 2011-12 as its base year, as did the replaced CPI series (base 2012).\nSource: MoSPI press releases and FAQs on the new GDP series (February 2026); PIB.")
b.add("economy", "fiscal-policy-budget", "MEDIUM",
  si("The Union Budget 2026-27 estimates the Centre's fiscal deficit at more than 5 per cent of GDP.",
     "The Union government has adopted the debt-to-GDP ratio as its main fiscal anchor, aiming at about 50 (±1) per cent by 2030-31."),
  SI, "D",
  "Statement-I is incorrect: the Budget estimates the fiscal deficit for 2026-27 at 4.3 per cent of GDP, down from 4.4 per cent (revised estimate) in 2025-26. Statement-II is correct: having met the 4.5 per cent deficit target for 2025-26, the government shifted from 2026-27 to a declining path for central government debt. Debt is estimated at about 55.6 per cent of GDP in 2026-27.\nSource: Union Budget 2026-27, Budget Speech and Medium-Term Fiscal Policy Statement; RBI Bulletin (February 2026).")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about the Prime Minister Dhan-Dhaanya Krishi Yojana:",
   ["It covers 100 districts.",
    "It is implemented through the convergence of existing schemes of several departments.",
    "Districts are selected mainly because they have high farm productivity and high cropping intensity."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. Approved by the Union Cabinet in July 2025 for six years from 2025-26, the scheme converges 36 schemes of 11 departments, along with State schemes and private partnerships, under district-level plans. Statement 3 is incorrect: districts are chosen for low productivity, low cropping intensity and low credit disbursement, with at least one district from every State and Union Territory. The scheme was inspired by the Aspirational Districts Programme.\nSource: PIB, Cabinet decision on PM Dhan-Dhaanya Krishi Yojana (16 July 2025).")
b.add("economy", "agriculture-economy", "MEDIUM",
  stmts("Consider the following statements about the Mission for Aatmanirbharta in Pulses:",
   ["It covers the period from 2025-26 to 2030-31.",
    "It provides for assured procurement of tur, urad and masoor from participating farmers for four years under the Price Support Scheme of PM-AASHA.",
    "It aims to raise pulses production to about 350 lakh tonnes by 2030-31.",
    "It provides for the free distribution of seed kits to farmers."]),
  HOW4, "D",
  "All four statements are correct. The mission was approved on 1 October 2025 with an outlay of ₹11,440 crore. Procurement is undertaken by NAFED and NCCF. Targets for 2030-31 include about 310 lakh hectares under pulses and a yield of about 1,130 kg per hectare. Distribution of 88 lakh seed kits and support for processing units are part of the plan. India remains a major importer of pulses, which is the reason for the self-reliance push.\nSource: PIB, Cabinet decision on the Mission for Aatmanirbharta in Pulses (1 October 2025).")
b.add("economy", "external-sector", "HARD",
  si("The World Trade Organization's moratorium on customs duties on electronic transmissions lapsed in March 2026.",
     "At the Fourteenth WTO Ministerial Conference in Yaoundé, members could not agree to extend the moratorium."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. The moratorium, first agreed in 1998, had been renewed at every Ministerial Conference. MC14 (Yaoundé, Cameroon, 26–30 March 2026) ended without consensus on renewing it, so it expired on 30 March 2026. India has long argued that the moratorium costs developing countries tariff revenue and policy space in the digital economy. MC14 also ended without a ministerial declaration or agreement on dispute-settlement reform.\nSource: WTO, MC14 news releases and Chair's statement (30 March 2026).")

# ── Environment (current) ──
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the Agreement on Marine Biological Diversity of Areas beyond National Jurisdiction (BBNJ Agreement or 'High Seas Treaty'):",
   ["It is an implementing agreement under the UN Convention on the Law of the Sea.",
    "It applies mainly to the Exclusive Economic Zones of coastal States.",
    "It entered into force immediately on its adoption in 2023."]),
  HOW3, "A",
  "Only statement 1 is correct. The agreement covers the high seas and the international seabed area, about two-thirds of the ocean, so statement 2 is incorrect: EEZs remain under coastal-State jurisdiction. Statement 3 is incorrect: it was adopted in June 2023 and entered into force on 17 January 2026, 120 days after the 60th ratification in September 2025. It provides for marine protected areas on the high seas, environmental impact assessments, and sharing of benefits from marine genetic resources. India signed it in September 2024.\nSource: UN Treaty Collection; UN News (September 2025); Ministry of Earth Sciences / PIB.")
b.add("environment", "climate-change", "HARD",
  stmts("Consider the following statements about the International Court of Justice's advisory opinion on climate change (July 2025):",
   ["It was requested by the UN General Assembly following an initiative led by Vanuatu.",
    "The Court held that the Paris Agreement alone exhaustively governs the climate obligations of States.",
    "The opinion is legally binding on all members of the United Nations."]),
  HOW3, "A",
  "Only statement 1 is correct. The General Assembly requested the opinion in March 2023, and the Court delivered it unanimously on 23 July 2025. Statement 2 is incorrect: the Court rejected the view that climate treaties are a self-contained regime (lex specialis). It found obligations also in customary international law, human rights law and the law of the sea, and said that breach can entail State responsibility. Statement 3 is incorrect: advisory opinions are not binding, though they carry great legal and moral authority.\nSource: International Court of Justice, Advisory Opinion on Obligations of States in respect of Climate Change (23 July 2025).")
b.add("environment", "conservation-laws", "MEDIUM",
  stmts("Consider the following statements about the Convention on International Trade in Endangered Species of Wild Fauna and Flora (CITES):",
   ["Its twentieth Conference of the Parties (2025) was held at Samarkand, the first CITES CoP in Central Asia.",
    "Commercial trade in wild-caught specimens of species listed in Appendix I is generally prohibited.",
    "Its Secretariat is administered by the United Nations Environment Programme.",
    "It is not legally binding on its Parties."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. CoP20 met in Samarkand, Uzbekistan, from 24 November to 5 December 2025. Appendix I covers species threatened with extinction, Appendix II species whose trade must be controlled, and Appendix III species listed by a single country seeking cooperation. The Secretariat, based in Geneva, is administered by UNEP. Statement 4 is incorrect: CITES is legally binding on Parties, who implement it through national laws; in India, through the Wild Life (Protection) Act, 1972, as amended in 2022.\nSource: CITES Secretariat (cites.org); IISD Earth Negotiations Bulletin, CoP20 summary.")
b.add("environment", "ecology-biodiversity", "MEDIUM",
  stmts("Consider the following statements about the International Union for Conservation of Nature (IUCN):",
   ["Its World Conservation Congress was held at Abu Dhabi in October 2025.",
    "It is a specialised agency of the United Nations.",
    "Its headquarters is at Gland, Switzerland."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The Congress (9–15 October 2025) adopted the IUCN Programme 2026–2029, and a Red List update released there assessed 172,620 species, of which 48,646 were threatened. Statement 2 is incorrect: IUCN, founded in 1948, is a membership union of States, government agencies and civil-society organisations. It has observer status at the UN General Assembly but is not a UN agency.\nSource: IUCN press releases (October 2025); iucn.org.")
b.add("environment", "conservation-laws", "HARD",
  si("A legally binding global treaty on plastic pollution was adopted at Geneva in August 2025.",
     "The negotiations towards a binding plastics treaty, covering the full life cycle of plastics, were launched by a 2022 resolution of the UN Environment Assembly (UNEA 5/14)."),
  SI, "D",
  "Statement-I is incorrect: the resumed fifth session of the Intergovernmental Negotiating Committee (INC-5.2, Geneva, August 2025) ended without agreement on a treaty text. Countries remained divided over capping plastic production and regulating harmful chemicals. Statement-II is correct: UNEA resolution 5/14 (Nairobi, March 2022) launched the negotiations and covers the full life cycle of plastics.\nSource: UNEP, INC on Plastic Pollution (unep.org); UNEA resolution 5/14.")

# ── Science and technology (current) ──
b.add("science-tech", "biology-health", "HARD",
  pairs("Consider the following pairs:", "Nobel Prize — Work recognised",
   [("Physics, 2025", "Macroscopic quantum tunnelling and energy quantisation in an electric circuit"),
    ("Physiology or Medicine, 2025", "Peripheral immune tolerance"),
    ("Physics, 2026", "High-energy neutrinos of astrophysical origin detected with the IceCube observatory"),
    ("Physiology or Medicine, 2026", "Development of mRNA vaccines")]),
  HOW4, "C",
  "Pairs 1, 2 and 3 are correct. The 2025 Physics prize (Clarke, Devoret, Martinis) underpins superconducting qubits. The 2025 Medicine prize (Brunkow, Ramsdell, Sakaguchi) recognised regulatory T cells, which stop the immune system from attacking the body. The 2026 Physics prize went to Francis Halzen for the IceCube Neutrino Observatory in Antarctic ice. Pair 4 is incorrect: mRNA vaccine research won the 2023 Medicine prize (Karikó and Weissman). The 2026 Medicine prize (Deisseroth, Hegemann, Nagel) was for optogenetics, the control of nerve cells with light.\nSource: The Nobel Prize (nobelprize.org), prize announcements of 2023, 2025 and 2026.")
b.add("science-tech", "biology-health", "MEDIUM",
  stmts("Consider the following statements about the WHO Pandemic Agreement:",
   ["It was adopted by the World Health Assembly in May 2025.",
    "It will be opened for signature only after the World Health Assembly adopts an annex on pathogen access and benefit sharing.",
    "It empowers WHO to order lockdowns or vaccine mandates in member countries."]),
  HOW3, "B",
  "Statements 1 and 2 are correct. The agreement was adopted on 20 May 2025 (resolution WHA78.1). An intergovernmental working group was set up to negotiate the Pathogen Access and Benefit-Sharing (PABS) annex, and its deadline was extended in 2026. The agreement needs 60 ratifications to enter into force. Statement 3 is incorrect: the text expressly states that nothing in it gives WHO authority to direct national measures such as lockdowns, travel bans or vaccination mandates; national sovereignty is preserved.\nSource: World Health Organization, news releases (20 May 2025; 2026) and WHO Pandemic Agreement text.")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  code2("Consider the following statements about the Vikram 3201 microprocessor:",
   ["It is a 32-bit processor developed by ISRO's Vikram Sarabhai Space Centre with the Semi-Conductor Laboratory (SCL), Chandigarh, for use in launch vehicles.",
    "It was fabricated at a 3-nanometre node by a foreign contract manufacturer."]),
  CODE2, "A",
  "Only statement 1 is correct. Vikram 3201, presented at Semicon India 2025 (September 2025), succeeds the 16-bit Vikram 1601 that has flown in ISRO avionics since 2009, and is qualified for the extreme conditions of launch. Statement 2 is incorrect: it was fabricated at SCL's own 180-nanometre CMOS facility in India, which is why it is called indigenous. Its importance is strategic self-reliance in space electronics, not cutting-edge performance.\nSource: ISRO / PIB (September 2025); NIScPR Science Reporter.")
b.add("science-tech", "space-defence", "MEDIUM",
  si("The first uncrewed mission of Gaganyaan (G1) is planned to carry the half-humanoid robot Vyommitra.",
     "Gaganyaan missions are planned on the human-rated version of the LVM3 launch vehicle (HLVM3)."),
  SI, "B",
  "Both statements are correct, but Statement-II does not explain Statement-I. Vyommitra will monitor the crew module's systems and test life-support operations before astronauts fly; that is why it is carried. The choice of launch vehicle is a separate matter: HLVM3 is LVM3 modified with extra safety margins and a crew escape system. As of December 2026, G1 had not yet flown, and reports pointed to early 2027.\nSource: ISRO, Gaganyaan programme (isro.gov.in); PIB, Ministry of Science and Technology replies in Parliament (2026).")
b.add("science-tech", "it-emerging-tech", "MEDIUM",
  si("Metal-organic frameworks (MOFs), recognised by the 2025 Nobel Prize in Chemistry, are dense crystals with no internal pores.",
     "MOFs can be designed to capture carbon dioxide or to harvest water from desert air."),
  SI, "D",
  "Statement-I is incorrect: MOFs are built from metal ions linked by organic molecules into frameworks with very large internal cavities. A few grams can have an internal surface area of thousands of square metres, which is their defining feature. Statement-II is correct: because the pores can be tailored, MOFs are being developed for carbon capture, water harvesting, gas storage and removal of pollutants such as PFAS. The prize went to Susumu Kitagawa, Richard Robson and Omar Yaghi.\nSource: The Nobel Prize in Chemistry 2025, popular science background (nobelprize.org).")

# ── International relations ──
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Indus Waters Treaty:",
   ["It was signed in 1960, and the World Bank is also a signatory.",
    "India may use all the waters of the Ravi, the Beas and the Sutlej without restriction.",
    "In April 2025, India announced that it would hold the treaty in abeyance.",
    "The treaty contains no mechanism for resolving differences or disputes."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. Pakistan received the western rivers (Indus, Jhelum and Chenab), subject to limited Indian uses such as run-of-the-river hydropower. India's announcement followed the Pahalgam terror attack of 22 April 2025. Statement 4 is incorrect: the treaty provides a graded mechanism (the Permanent Indus Commission, a Neutral Expert, and a Court of Arbitration). India has rejected the Court of Arbitration's proceedings, including its August 2026 award, as illegally constituted.\nSource: Indus Waters Treaty, 1960; Ministry of External Affairs statements (2025–26).")
b.add("current-affairs", "international-relations", "EASY",
  si("ASEAN expanded its membership in 2025 for the first time since 1999.",
     "Timor-Leste was admitted as ASEAN's eleventh member at the Kuala Lumpur summit in October 2025."),
  SI, "A",
  "Both statements are correct, and Statement-II explains Statement-I. Timor-Leste, independent since 2002, became a member at the 47th ASEAN Summit on 26 October 2025. Before that, the last country to join was Cambodia, in April 1999. ASEAN's Secretariat is in Jakarta, and India–ASEAN relations were raised to a Comprehensive Strategic Partnership in 2022.\nSource: ASEAN Secretariat (asean.org); Ministry of External Affairs; All India Radio News (26 October 2025).")
b.add("current-affairs", "international-relations", "MEDIUM",
  code2("Consider the following statements about the India–United Kingdom Comprehensive Economic and Trade Agreement (CETA):",
   ["It entered into force in July 2026, together with a Double Contribution Convention on social security.",
    "It is India's first free trade agreement with a G7 country."]),
  CODE2, "A",
  "Only statement 1 is correct. CETA and the Double Contribution Convention came into force on 15 July 2026. The convention spares Indian professionals temporarily posted in the UK, and their employers, from paying social security contributions in both countries. Statement 2 is incorrect: India's Comprehensive Economic Partnership Agreement with Japan, a G7 member, has been in force since 2011.\nSource: Ministry of Commerce and Industry / PIB (2025–26); UK Treaty Series.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements:",
   ["The International North–South Transport Corridor is a multimodal route linking India with Russia through Iran.",
    "One route of the International North–South Transport Corridor passes through the Caspian Sea region.",
    "Chabahar port lies on the Gulf of Oman.",
    "Chabahar port is in Iran's Sistan and Baluchestan province."]),
  HOW4, "D",
  "All four statements are correct. The INSTC agreement (2000) was signed by India, Iran and Russia and now has more members. It combines sea, rail and road links from Mumbai to Bandar Abbas and on to Russia, along routes west of, through and east of the Caspian Sea. Chabahar, about 170 km west of Pakistan's Gwadar, gives India access to Afghanistan and Central Asia that bypasses Pakistan. India Ports Global Limited operates its Shahid Beheshti terminal under a 10-year contract signed in 2024.\nSource: Ministry of External Affairs; Ministry of Ports, Shipping and Waterways / PIB.")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the India–Middle East–Europe Economic Corridor (IMEC):",
   ["It was announced on the sidelines of the G20 summit held in New Delhi in 2023.",
    "Iran is one of the signatories of the IMEC memorandum of understanding.",
    "Saudi Arabia and the United Arab Emirates are among its participants."]),
  HOW3, "B",
  "Statements 1 and 3 are correct. The September 2023 memorandum was signed by India, the USA, Saudi Arabia, the UAE, the European Union, France, Germany and Italy. It envisages an eastern corridor (India to the Gulf by sea) and a northern corridor (the Gulf to Europe by rail and sea), with electricity cables, digital links and hydrogen pipelines. Statement 2 is incorrect: Iran is not part of IMEC; India's links to Iran run through Chabahar and the INSTC.\nSource: Ministry of External Affairs; White House and European Commission joint statements (September 2023).")
b.add("current-affairs", "international-relations", "MEDIUM",
  stmts("Consider the following statements about the Arctic:",
   ["India has been an observer in the Arctic Council since 2013.",
    "India's Arctic research station Himadri is at Ny-Ålesund in Svalbard, Norway.",
    "Membership of the Arctic Council is limited to the eight Arctic States.",
    "China is a full member of the Arctic Council."]),
  HOW4, "C",
  "Statements 1, 2 and 3 are correct. The eight members are Canada, Denmark (for Greenland), Finland, Iceland, Norway, Russia, Sweden and the USA; Indigenous peoples' organisations take part as Permanent Participants. Himadri was set up in 2008, and India released its Arctic Policy in 2022. Statement 4 is incorrect: China, like India, Japan and South Korea, is an observer (since 2013).\nSource: Arctic Council (arctic-council.org); Ministry of Earth Sciences, India's Arctic Policy (2022).")
b.add("current-affairs", "international-relations", "MEDIUM",
  pairs("Consider the following pairs:", "Report — Published by",
   [("World Energy Outlook", "International Energy Agency"), ("Global Wage Report", "International Labour Organization"),
    ("Trade and Development Report", "UN Conference on Trade and Development"), ("The State of the World's Forests", "Food and Agriculture Organization")]),
  HOW4, "D",
  "All four pairs are correct. The IEA, set up after the 1973 oil crisis, publishes the World Energy Outlook every year; India became an associate country in 2017. The ILO's Global Wage Report tracks real wage trends. UNCTAD publishes the Trade and Development Report (and the World Investment Report). FAO publishes The State of the World's Forests, alongside its periodic Global Forest Resources Assessment.\nSource: Websites of the IEA, ILO, UNCTAD and FAO.")

if __name__ == "__main__":
    b.write(sys.argv[1] if len(sys.argv) > 1 else "gs1_mock02_batch03.csv")
