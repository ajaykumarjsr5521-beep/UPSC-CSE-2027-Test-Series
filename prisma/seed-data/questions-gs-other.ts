import type { SeedQuestion } from "./types";

const SN: [string, string, string, string] = ["1 only", "2 only", "Both 1 and 2", "Neither 1 nor 2"];
const S3: [string, string, string, string] = ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"];
const PAIRS: [string, string, string, string] = ["Only one", "Only two", "All three", "None"];

export const gsOtherQuestions: SeedQuestion[] = [
  // ───────────── ECONOMY: Macroeconomics, Money & Banking ─────────────
  {
    key: "eco-mac-001",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "EASY",
    stem: "The repo rate is the rate at which:",
    choices: [
      "The Reserve Bank of India lends short-term funds to commercial banks against government securities",
      "Commercial banks lend to their most creditworthy corporate borrowers",
      "Commercial banks park surplus funds with the Reserve Bank of India",
      "The Government of India borrows from foreign institutional investors",
    ],
    correct: 0,
    explanation:
      "Repo is a repurchase agreement under which the RBI provides short-term liquidity to banks against eligible securities. The rate at which banks park funds with the RBI is a different (absorption) rate.",
  },
  {
    key: "eco-mac-002",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "EASY",
    stem: "Among the monetary aggregates M1, M2, M3 and M4 used in India, which one is the narrowest measure of money supply?",
    choices: ["M3", "M4", "M2", "M1"],
    correct: 3,
    explanation:
      "M1 (currency with the public plus demand deposits and other deposits with the RBI) is the narrowest of the four; M3 and M4 add time deposits and post office deposits, making them broader.",
  },
  {
    key: "eco-mac-003",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "EASY",
    stem: "The Cash Reserve Ratio (CRR) that scheduled commercial banks must maintain is held:",
    choices: [
      "As cash in the bank's own vaults",
      "In approved government securities",
      "As balances with the Reserve Bank of India",
      "With the National Bank for Agriculture and Rural Development",
    ],
    correct: 2,
    explanation:
      "CRR is the share of a bank's net demand and time liabilities that must be kept as cash balances with the RBI; it earns no interest for the bank.",
  },
  {
    key: "eco-mac-004",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Monetary Policy Committee (MPC) in India:\n1. It is a statutory body constituted under the Reserve Bank of India Act, 1934, as amended.\n2. It has six members, three of whom, including the Governor, are from the Reserve Bank of India.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "The 2016 amendment to the RBI Act created the six-member MPC; three members are from the RBI (including the Governor, who chairs it) and three are appointed by the Central Government.",
  },
  {
    key: "eco-mac-005",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the flexible inflation targeting framework in India:\n1. The inflation target is defined in terms of the Wholesale Price Index.\n2. The target is determined by the Central Government in consultation with the Reserve Bank of India.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "The target is set in terms of the Consumer Price Index (combined), not WPI. Under the amended RBI Act, the Central Government fixes the target in consultation with the RBI.",
  },
  {
    key: "eco-mac-006",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "MEDIUM",
    stem: "An economy experiencing persistently high inflation together with stagnant output and high unemployment is said to be facing:",
    choices: ["Deflation", "Disinflation", "Reflation", "Stagflation"],
    correct: 3,
    explanation:
      "Stagflation combines inflation with economic stagnation and unemployment. Disinflation is merely a fall in the rate of inflation, while deflation is a fall in the general price level.",
  },
  {
    key: "eco-mac-007",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "HARD",
    stem: "Consider the following statements regarding the money multiplier:\n1. A reduction in the Cash Reserve Ratio, other things remaining the same, tends to raise the money multiplier.\n2. An increase in the public's preference for holding currency rather than bank deposits tends to raise the money multiplier.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "A lower reserve requirement lets banks lend out more of each deposit, raising the multiplier. A higher currency-deposit ratio means less money returns to banks as deposits, so the multiplier falls.",
  },
  {
    key: "eco-mac-008",
    subject: "economy",
    topic: "macroeconomics-banking",
    difficulty: "HARD",
    stem: "Consider the following instruments of monetary policy:\n1. Open market operations\n2. Moral suasion\n3. Margin requirements on loans against specified commodities\n4. Statutory Liquidity Ratio\nWhich of the above are qualitative (selective) instruments?",
    choices: ["1 and 4 only", "2 and 3 only", "1, 2 and 3 only", "2, 3 and 4 only"],
    correct: 1,
    explanation:
      "Moral suasion and margin requirements influence the direction and use of credit, making them qualitative tools. OMOs and SLR affect the overall volume of credit and are quantitative tools.",
  },

  // ───────────── ECONOMY: Fiscal Policy & Budget ─────────────
  {
    key: "eco-fis-001",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "EASY",
    stem: "Fiscal deficit of the government is best described as:",
    choices: [
      "Revenue expenditure minus revenue receipts",
      "Total expenditure minus total receipts excluding borrowings and other liabilities",
      "Total expenditure minus interest payments",
      "Capital expenditure minus capital receipts",
    ],
    correct: 1,
    explanation:
      "Fiscal deficit measures the government's total borrowing requirement: total expenditure minus revenue receipts and non-debt capital receipts. Revenue expenditure minus revenue receipts is the revenue deficit.",
  },
  {
    key: "eco-fis-002",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "EASY",
    stem: "Primary deficit is obtained by:",
    choices: [
      "Subtracting interest payments from the fiscal deficit",
      "Adding interest payments to the revenue deficit",
      "Subtracting capital expenditure from the fiscal deficit",
      "Subtracting grants for capital assets from the revenue deficit",
    ],
    correct: 0,
    explanation:
      "Primary deficit = fiscal deficit minus interest payments. It shows the borrowing needed for current spending excluding the cost of past debt.",
  },
  {
    key: "eco-fis-003",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "EASY",
    stem: "The Union Budget is referred to in the Constitution of India as the:",
    choices: [
      "Finance Bill",
      "Appropriation Account",
      "Annual Financial Statement",
      "Consolidated Statement of Accounts",
    ],
    correct: 2,
    explanation:
      "Article 112 requires the President to lay an 'Annual Financial Statement' before Parliament each year. The word 'budget' itself does not appear in that Article.",
  },
  {
    key: "eco-fis-004",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Expenditure charged on the Consolidated Fund of India is not submitted to the vote of Parliament, although it may be discussed.\n2. The Contingency Fund of India is placed at the disposal of the Prime Minister.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "Charged expenditure can be discussed but is not voted upon. The Contingency Fund of India is placed at the disposal of the President, not the Prime Minister.",
  },
  {
    key: "eco-fis-005",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "MEDIUM",
    stem: "Which one of the following is a capital receipt of the Union Government?",
    choices: [
      "Dividends received from public sector enterprises",
      "Proceeds from disinvestment of government equity",
      "Interest received on loans given to States",
      "Corporation tax collections",
    ],
    correct: 1,
    explanation:
      "Disinvestment reduces the government's assets, so its proceeds are a non-debt capital receipt. Dividends, interest and taxes are revenue receipts.",
  },
  {
    key: "eco-fis-006",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Primary deficit includes interest payments on past borrowings.\n2. Whenever revenue receipts exceed revenue expenditure, the government necessarily has a fiscal surplus.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 3,
    explanation:
      "Primary deficit excludes interest payments. A revenue surplus can co-exist with a fiscal deficit if capital expenditure is large, so the second statement is also wrong.",
  },
  {
    key: "eco-fis-007",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "HARD",
    stem: "Which one of the following taxes is generally considered regressive in its incidence?",
    choices: [
      "A personal income tax with rising slab rates",
      "A tax on wealth above a high exemption limit",
      "A tax on capital gains earned by high-income investors",
      "A uniform-rate sales tax on essential consumption goods",
    ],
    correct: 3,
    explanation:
      "Poorer households spend a larger share of their income on essentials, so a flat-rate tax on such goods takes a larger proportion of their income, which is a regressive outcome.",
  },
  {
    key: "eco-fis-008",
    subject: "economy",
    topic: "fiscal-policy-budget",
    difficulty: "HARD",
    stem: "Consider the following statements regarding the Finance Commission of India:\n1. It is constituted by the President under Article 280 every fifth year or earlier.\n2. Its recommendations are binding on the Union Government.\n3. It recommends the distribution of the net proceeds of shareable taxes between the Union and the States.\nWhich of the statements given above are correct?",
    choices: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 2,
    explanation:
      "Article 280 provides for the Finance Commission and its role in vertical and horizontal tax devolution. Its recommendations are advisory, not binding on the Union.",
  },

  // ───────────── ECONOMY: External Sector & Trade ─────────────
  {
    key: "eco-ext-001",
    subject: "economy",
    topic: "external-sector",
    difficulty: "EASY",
    stem: "Remittances sent home by Indians working abroad are recorded in India's balance of payments under the:",
    choices: ["Capital account", "Current account", "Foreign exchange reserves", "Errors and omissions"],
    correct: 1,
    explanation: "Private transfers such as remittances are part of 'invisibles' in the current account.",
  },
  {
    key: "eco-ext-002",
    subject: "economy",
    topic: "external-sector",
    difficulty: "EASY",
    stem: "Other things remaining the same, a depreciation of the Indian rupee against the US dollar would:",
    choices: [
      "Make Indian exports cheaper for buyers in the United States",
      "Make imports from the United States cheaper for Indian buyers",
      "Reduce the rupee cost of repaying dollar-denominated loans",
      "Have no effect on the trade balance",
    ],
    correct: 0,
    explanation:
      "With a weaker rupee, a dollar buys more rupees, so Indian goods become cheaper abroad. Imports and dollar debt become costlier in rupee terms.",
  },
  {
    key: "eco-ext-003",
    subject: "economy",
    topic: "external-sector",
    difficulty: "EASY",
    stem: "The headquarters of the World Trade Organization is located in:",
    choices: ["New York", "Paris", "Vienna", "Geneva"],
    correct: 3,
    explanation:
      "The WTO, which came into being in 1995 and succeeded the GATT, is headquartered in Geneva, Switzerland.",
  },
  {
    key: "eco-ext-004",
    subject: "economy",
    topic: "external-sector",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. In India, investment by a foreign investor of less than 10 per cent of the post-issue paid-up equity of a listed company is generally treated as foreign portfolio investment.\n2. Foreign direct investment is generally considered more volatile than foreign portfolio investment.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "The 10 per cent threshold separates FPI from FDI in listed companies. FDI involves long-term stakes and management interest, so it is usually more stable; portfolio flows are the more volatile ones.",
  },
  {
    key: "eco-ext-005",
    subject: "economy",
    topic: "external-sector",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding Special Drawing Rights (SDRs):\n1. The SDR is an international reserve asset created by the International Monetary Fund.\n2. The value of the SDR is based on a basket of currencies that includes the Chinese renminbi.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "The IMF created the SDR in 1969 to supplement members' reserves. Since 2016 its basket has included the renminbi along with the US dollar, euro, yen and pound sterling.",
  },
  {
    key: "eco-ext-006",
    subject: "economy",
    topic: "external-sector",
    difficulty: "MEDIUM",
    stem: "The Indian rupee is fully convertible on:",
    choices: [
      "The capital account only",
      "Both the current and capital accounts",
      "The current account",
      "Neither the current nor the capital account",
    ],
    correct: 2,
    explanation:
      "India accepted the obligations of Article VIII of the IMF in 1994, making the rupee convertible on the current account. Capital account transactions are still subject to limits.",
  },
  {
    key: "eco-ext-007",
    subject: "economy",
    topic: "external-sector",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. A deficit in merchandise trade necessarily means a deficit in the current account.\n2. External commercial borrowings are recorded in the current account of the balance of payments.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 3,
    explanation:
      "A large surplus in invisibles (services, remittances) can offset a trade deficit, so the first statement is wrong. ECBs are debt flows and go in the capital (financial) account.",
  },
  {
    key: "eco-ext-008",
    subject: "economy",
    topic: "external-sector",
    difficulty: "HARD",
    stem: "The 'impossible trinity' (or 'trilemma') in international economics states that a country cannot simultaneously have:",
    choices: [
      "Low inflation, full employment and a balanced budget",
      "A fixed exchange rate, free capital movement and an independent monetary policy",
      "A trade surplus, a fiscal surplus and a high savings rate",
      "Free trade, high tariffs and a floating exchange rate",
    ],
    correct: 1,
    explanation:
      "With free capital flows and a fixed exchange rate, interest rates have to follow the anchor country's rates, so monetary independence is lost. A country can have only two of the three.",
  },

  // ───────────── ECONOMY: Agriculture & Rural Economy ─────────────
  {
    key: "eco-agr-001",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "EASY",
    stem: "Which body recommends the Minimum Support Prices (MSP) for major agricultural crops in India?",
    choices: [
      "National Bank for Agriculture and Rural Development",
      "Commission for Agricultural Costs and Prices",
      "Food Corporation of India",
      "NITI Aayog",
    ],
    correct: 1,
    explanation:
      "The CACP recommends MSPs, and the Government then announces them. FCI handles procurement and storage.",
  },
  {
    key: "eco-agr-002",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "EASY",
    stem: "Which one of the following is a kharif crop?",
    choices: ["Wheat", "Mustard", "Paddy", "Gram"],
    correct: 2,
    explanation:
      "Kharif crops such as paddy are sown with the onset of the south-west monsoon. Wheat, mustard and gram are rabi crops sown in winter.",
  },
  {
    key: "eco-agr-003",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "EASY",
    stem: "The National Bank for Agriculture and Rural Development (NABARD) is primarily:",
    choices: [
      "An apex development finance institution for agriculture and rural development",
      "A commercial bank that accepts deposits from farmers",
      "A regulator of commodity futures markets",
      "An agency that procures foodgrains at MSP",
    ],
    correct: 0,
    explanation:
      "NABARD was set up in 1982 as the apex body for refinancing and developing rural credit and agriculture. It does not take retail deposits like a commercial bank.",
  },
  {
    key: "eco-agr-004",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the PM-KISAN scheme:\n1. It is a Central Sector Scheme fully funded by the Government of India.\n2. The income support is transferred directly into the bank accounts of beneficiaries.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "PM-KISAN is fully funded by the Centre and pays income support to eligible landholding farmer families in instalments through Direct Benefit Transfer.",
  },
  {
    key: "eco-agr-005",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Green Revolution in India:\n1. Its early gains were concentrated mainly in wheat.\n2. Pulses and oilseeds were the crops that benefited most in its initial phase.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "High-yielding varieties first transformed wheat (and later rice) in irrigated areas such as Punjab and Haryana. Pulses and oilseeds were largely left out at first.",
  },
  {
    key: "eco-agr-006",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "MEDIUM",
    stem: "Which one of the following correctly describes the purpose of the Soil Health Card scheme?",
    choices: [
      "To provide crop insurance against soil erosion",
      "To give farmers ownership titles for their land",
      "To fix minimum prices for fertilisers",
      "To inform farmers of their soil's nutrient status and give crop-wise recommendations on nutrients and fertilisers",
    ],
    correct: 3,
    explanation:
      "The card reports test results on soil parameters and recommends nutrient doses, encouraging balanced and efficient fertiliser use.",
  },
  {
    key: "eco-agr-007",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "HARD",
    stem: "Consider the following statements regarding the National Agriculture Market (e-NAM):\n1. It is an online trading platform for agricultural commodities that links existing regulated markets.\n2. The Small Farmers' Agribusiness Consortium (SFAC) is its lead implementing agency.\n3. It replaces the Agricultural Produce Market Committee laws of the States.\nWhich of the statements given above is/are correct?",
    choices: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correct: 1,
    explanation:
      "e-NAM networks existing APMC mandis electronically and is implemented by SFAC. It works alongside State APMC laws and does not replace them; agricultural marketing remains a State subject.",
  },
  {
    key: "eco-agr-008",
    subject: "economy",
    topic: "agriculture-economy",
    difficulty: "HARD",
    stem: "Consider the following statements regarding Operation Flood:\n1. It was launched in 1970.\n2. It was implemented by the National Dairy Development Board.\n3. Its main aim was to increase oilseed production.\nWhich of the statements given above are correct?",
    choices: ["1 only", "2 and 3 only", "1 and 3 only", "1 and 2 only"],
    correct: 3,
    explanation:
      "Operation Flood, launched in 1970 by the NDDB, built a national milk grid that linked rural producers with urban consumers through cooperatives. It was a dairy programme, not an oilseeds one.",
  },

  // ───────────── ENVIRONMENT: Ecology & Biodiversity ─────────────
  {
    key: "env-eco-001",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "EASY",
    stem: "In a terrestrial ecosystem, the primary producers are:",
    choices: ["Green plants", "Herbivores", "Decomposers", "Carnivores"],
    correct: 0,
    explanation:
      "Green plants capture solar energy through photosynthesis and form the first trophic level, on which all other organisms depend.",
  },
  {
    key: "env-eco-002",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "EASY",
    stem: "The flow of energy in an ecosystem is:",
    choices: ["Cyclic", "Bidirectional", "Multidirectional and reversible", "Unidirectional"],
    correct: 3,
    explanation:
      "Energy moves from the sun to producers and on to consumers, with some lost as heat at every level, so it does not cycle back. Nutrients, by contrast, are recycled.",
  },
  {
    key: "env-eco-003",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "EASY",
    stem: "A 'keystone species' is best described as a species that:",
    choices: [
      "Is the most numerous in an ecosystem",
      "Has been introduced from another region",
      "Has an impact on its community far larger than its abundance would suggest",
      "Is found only in a single geographic location",
    ],
    correct: 2,
    explanation:
      "Removing a keystone species changes community structure far more than its numbers would suggest. A species found only in one place is called endemic.",
  },
  {
    key: "env-eco-004",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "MEDIUM",
    stem: "Which one of the following regions of India is NOT part of a globally recognised biodiversity hotspot?",
    choices: ["Western Ghats", "Eastern Himalaya", "Nicobar Islands", "Thar Desert"],
    correct: 3,
    explanation:
      "India's areas fall in four hotspots: the Himalaya, Indo-Burma, the Western Ghats and Sri Lanka, and Sundaland (which includes the Nicobar Islands). The Thar Desert is not part of any of them.",
  },
  {
    key: "env-eco-005",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The pyramid of energy in an ecosystem is always upright.\n2. The pyramid of biomass in many aquatic ecosystems can be inverted.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "Energy is lost at every trophic transfer, so the energy pyramid is never inverted. In the sea, a small standing biomass of fast-reproducing phytoplankton can support a larger biomass of consumers, which inverts the biomass pyramid.",
  },
  {
    key: "env-eco-006",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding an ecotone:\n1. It is a zone of transition between two or more distinct ecological communities.\n2. It generally supports fewer species than either of the adjoining communities.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "An ecotone often holds species from both neighbouring communities plus some of its own, so diversity there tends to be higher. This is the 'edge effect'.",
  },
  {
    key: "env-eco-007",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "HARD",
    stem: "Consider the following pairs:\n1. Lichens : Pioneer colonisers of bare rock\n2. Rhizobium : Biological nitrogen fixation in legume root nodules\n3. Bioluminescence : Principal cause of eutrophication in lakes\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS,
    correct: 1,
    explanation:
      "Lichens start primary succession on rock, and Rhizobium fixes nitrogen in legume root nodules. Eutrophication is caused by nutrient enrichment (nitrates and phosphates), not by bioluminescence.",
  },
  {
    key: "env-eco-008",
    subject: "environment",
    topic: "ecology-biodiversity",
    difficulty: "HARD",
    stem: "Consider the following statements regarding biomagnification:\n1. Top carnivores in a food chain usually carry the lowest concentration of persistent pollutants.\n2. It is most pronounced for substances that are fat-soluble and not readily broken down by organisms.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "Persistent, fat-soluble chemicals such as DDT build up in tissues and become more concentrated at each trophic level. Top predators therefore carry the highest concentrations.",
  },

  // ───────────── ENVIRONMENT: Climate Change ─────────────
  {
    key: "env-cli-001",
    subject: "environment",
    topic: "climate-change",
    difficulty: "EASY",
    stem: "Which one of the following is NOT a greenhouse gas?",
    choices: ["Methane", "Nitrous oxide", "Nitrogen (N2)", "Carbon dioxide"],
    correct: 2,
    explanation:
      "Diatomic nitrogen does not absorb outgoing infrared radiation to any significant extent, so it is not a greenhouse gas, even though it makes up most of the atmosphere.",
  },
  {
    key: "env-cli-002",
    subject: "environment",
    topic: "climate-change",
    difficulty: "EASY",
    stem: "The United Nations Framework Convention on Climate Change (UNFCCC) was opened for signature at:",
    choices: [
      "The Earth Summit in Rio de Janeiro, 1992",
      "The Stockholm Conference, 1972",
      "The Kyoto Conference, 1997",
      "The Johannesburg Summit, 2002",
    ],
    correct: 0,
    explanation:
      "The UNFCCC was adopted in 1992 and opened for signature at the Rio Earth Summit. Its Conference of the Parties (COP) later adopted the Kyoto Protocol and the Paris Agreement.",
  },
  {
    key: "env-cli-003",
    subject: "environment",
    topic: "climate-change",
    difficulty: "EASY",
    stem: "The Kyoto Protocol is best known for:",
    choices: [
      "Phasing out ozone-depleting substances",
      "Setting legally binding emission reduction targets for developed countries",
      "Protecting wetlands of international importance",
      "Regulating trade in endangered species",
    ],
    correct: 1,
    explanation:
      "Kyoto set binding targets for industrialised (Annex I) countries. Ozone-depleting substances fall under the Montreal Protocol, wetlands under Ramsar and wildlife trade under CITES.",
  },
  {
    key: "env-cli-004",
    subject: "environment",
    topic: "climate-change",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Paris Agreement:\n1. It aims to hold the increase in global average temperature well below 2°C above pre-industrial levels while pursuing efforts to limit it to 1.5°C.\n2. Under it, each country sets its own climate pledges in the form of Nationally Determined Contributions.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "The Paris Agreement has a temperature goal of well below 2°C, pursuing 1.5°C, and a bottom-up design in which each Party sets its own NDC.",
  },
  {
    key: "env-cli-005",
    subject: "environment",
    topic: "climate-change",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Intergovernmental Panel on Climate Change (IPCC):\n1. It was established by the World Meteorological Organization and the United Nations Environment Programme.\n2. It carries out its own original research and runs its own climate monitoring stations.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "The IPCC was set up in 1988 by WMO and UNEP. It assesses published scientific literature rather than conducting original research or monitoring.",
  },
  {
    key: "env-cli-006",
    subject: "environment",
    topic: "climate-change",
    difficulty: "MEDIUM",
    stem: "The Kigali Amendment to the Montreal Protocol deals with the:",
    choices: [
      "Elimination of chlorofluorocarbons by developing countries",
      "Creation of a global carbon market",
      "Reduction of black carbon emissions from shipping",
      "Phase-down of hydrofluorocarbons (HFCs)",
    ],
    correct: 3,
    explanation:
      "Adopted in 2016, the Kigali Amendment brought HFCs under the Montreal Protocol. HFCs do not deplete ozone but are potent greenhouse gases.",
  },
  {
    key: "env-cli-007",
    subject: "environment",
    topic: "climate-change",
    difficulty: "HARD",
    stem: "The term 'blue carbon' refers to:",
    choices: [
      "Carbon emitted from the burning of natural gas",
      "Carbon credits traded on maritime exchanges",
      "Carbon dissolved in glacial meltwater",
      "Carbon captured and stored by coastal and marine ecosystems such as mangroves, seagrass meadows and salt marshes",
    ],
    correct: 3,
    explanation:
      "Coastal vegetated ecosystems store large amounts of carbon in their biomass and especially in their sediments, which makes them important natural carbon sinks.",
  },
  {
    key: "env-cli-008",
    subject: "environment",
    topic: "climate-change",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Methane remains in the atmosphere for a longer period than carbon dioxide does.\n2. Over a 100-year horizon, methane has a higher global warming potential per unit mass than carbon dioxide.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "Methane has an atmospheric lifetime of about a decade, much shorter than the long-lasting effect of CO2. Per tonne, however, it traps far more heat, so its global warming potential is much higher.",
  },

  // ───────────── ENVIRONMENT: Conservation, Laws & Institutions ─────────────
  {
    key: "env-con-001",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "EASY",
    stem: "The Wildlife (Protection) Act of India was enacted in:",
    choices: ["1972", "1980", "1986", "2002"],
    correct: 0,
    explanation:
      "Parliament enacted the Wildlife (Protection) Act in 1972. The Forest (Conservation) Act followed in 1980, the Environment (Protection) Act in 1986 and the Biological Diversity Act in 2002.",
  },
  {
    key: "env-con-002",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "EASY",
    stem: "The enactment of the Environment (Protection) Act, 1986, in India followed which event?",
    choices: [
      "The Chernobyl nuclear accident",
      "The Bhopal gas tragedy",
      "The Stockholm Conference",
      "The Minamata mercury poisoning",
    ],
    correct: 1,
    explanation:
      "The 1984 Bhopal gas disaster led to the 1986 umbrella legislation, which gave the Centre wide powers to protect and improve the environment.",
  },
  {
    key: "env-con-003",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "EASY",
    stem: "The Ramsar Convention is concerned with the conservation of:",
    choices: ["Migratory birds only", "Ozone layer", "Wetlands", "Tropical timber"],
    correct: 2,
    explanation:
      "The Ramsar Convention, adopted in 1971 in Ramsar, Iran, provides for the conservation and wise use of wetlands of international importance.",
  },
  {
    key: "env-con-004",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Project Tiger was launched in India in 1990.\n2. The National Tiger Conservation Authority is constituted under the Environment (Protection) Act, 1986.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 3,
    explanation:
      "Project Tiger began in 1973. The NTCA is a statutory body created by the 2006 amendment to the Wildlife (Protection) Act, 1972, not by the Environment (Protection) Act.",
  },
  {
    key: "env-con-005",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Under the Forest (Conservation) Act, 1980, prior approval of the Central Government is required for using forest land for non-forest purposes.\n2. The National Biodiversity Authority, set up under the Biological Diversity Act, 2002, is headquartered in New Delhi.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "The 1980 Act requires central approval before forest land is diverted. The National Biodiversity Authority is headquartered in Chennai, not New Delhi.",
  },
  {
    key: "env-con-006",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Biosphere reserves in India are notified under the Wildlife (Protection) Act, 1972.\n2. Grazing of livestock is not permitted in a National Park under the Wildlife (Protection) Act, 1972.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "Biosphere reserves in India are designated under a national programme modelled on UNESCO's Man and the Biosphere framework and are not notified under the 1972 Act. The Act does prohibit livestock grazing in National Parks.",
  },
  {
    key: "env-con-007",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "HARD",
    stem: "Consider the following pairs:\n1. Basel Convention : Transboundary movement of hazardous wastes\n2. Stockholm Convention : Persistent organic pollutants\n3. Rotterdam Convention : Prior informed consent procedure for certain hazardous chemicals and pesticides in international trade\nHow many of the pairs given above are correctly matched?",
    choices: PAIRS,
    correct: 2,
    explanation:
      "All three are correctly matched. Together these three conventions make up the main global framework on hazardous chemicals and wastes.",
  },
  {
    key: "env-con-008",
    subject: "environment",
    topic: "conservation-laws",
    difficulty: "HARD",
    stem: "Eco-Sensitive Zones around protected areas in India are notified under which one of the following?",
    choices: [
      "The Wildlife (Protection) Act, 1972",
      "The Forest (Conservation) Act, 1980",
      "The Biological Diversity Act, 2002",
      "The Environment (Protection) Act, 1986",
    ],
    correct: 3,
    explanation:
      "The Union Environment Ministry notifies Eco-Sensitive Zones using its powers under the Environment (Protection) Act, 1986 and its Rules to regulate activities around protected areas.",
  },

  // ───────────── SCIENCE & TECH: Biology & Health ─────────────
  {
    key: "sci-bio-001",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "EASY",
    stem: "Deficiency of Vitamin D in children leads to:",
    choices: ["Scurvy", "Rickets", "Beriberi", "Night blindness"],
    correct: 1,
    explanation:
      "Vitamin D is needed to absorb calcium, so a deficiency causes soft, deformed bones (rickets). Scurvy is caused by lack of Vitamin C, beriberi by lack of B1 and night blindness by lack of Vitamin A.",
  },
  {
    key: "sci-bio-002",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "EASY",
    stem: "Insulin in the human body is secreted by the:",
    choices: ["Liver", "Thyroid gland", "Pancreas", "Adrenal gland"],
    correct: 2,
    explanation:
      "The beta cells of the islets of Langerhans in the pancreas secrete insulin, which lowers blood glucose.",
  },
  {
    key: "sci-bio-003",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "EASY",
    stem: "Which one of the following diseases is caused by a virus?",
    choices: ["Measles", "Tuberculosis", "Typhoid", "Cholera"],
    correct: 0,
    explanation: "Measles is caused by a virus. Tuberculosis, typhoid and cholera are bacterial diseases.",
  },
  {
    key: "sci-bio-004",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Antibiotics are effective in treating viral infections such as the common cold.\n2. Overuse and misuse of antibiotics contribute to antimicrobial resistance.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "Antibiotics act on bacteria and do not work against viruses. Using them unnecessarily speeds up the selection of resistant microbes.",
  },
  {
    key: "sci-bio-005",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding mRNA vaccines:\n1. They carry instructions that make the body's cells produce a protein which triggers an immune response.\n2. They alter the DNA of the person who receives them.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "The mRNA is translated into an antigen protein in the cytoplasm and is then broken down. It does not enter the nucleus or change the genome.",
  },
  {
    key: "sci-bio-006",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "MEDIUM",
    stem: "Which blood group is generally regarded as the universal donor for red blood cell transfusion?",
    choices: ["AB positive", "A negative", "B positive", "O negative"],
    correct: 3,
    explanation:
      "O negative red cells have no A, B or Rh(D) antigens, so most recipients can receive them in an emergency. AB positive is the universal recipient.",
  },
  {
    key: "sci-bio-007",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "HARD",
    stem: "Consider the following statements regarding CRISPR-Cas9:\n1. It is a gene-editing technology adapted from a natural defence mechanism found in bacteria.\n2. Cas9 is an enzyme that cuts DNA at a site specified by a guide RNA.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "Bacteria use CRISPR sequences and Cas proteins to recognise and cut viral DNA. In the editing tool, a guide RNA leads Cas9 to the target sequence, where it makes a cut.",
  },
  {
    key: "sci-bio-008",
    subject: "science-tech",
    topic: "biology-health",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Mitochondria contain their own DNA.\n2. In humans, mitochondrial DNA is generally inherited from the mother.\n3. Mature red blood cells in mammals contain mitochondria.\nWhich of the statements given above are correct?",
    choices: ["1 only", "2 and 3 only", "1, 2 and 3", "1 and 2 only"],
    correct: 3,
    explanation:
      "Mitochondria have their own circular DNA, which comes mainly through the egg cell. Mature mammalian red blood cells lose their nucleus and mitochondria.",
  },

  // ───────────── SCIENCE & TECH: Space & Defence ─────────────
  {
    key: "sci-spa-001",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "EASY",
    stem: "The headquarters of the Indian Space Research Organisation (ISRO) is located in:",
    choices: ["Bengaluru", "Sriharikota", "Thiruvananthapuram", "Ahmedabad"],
    correct: 0,
    explanation:
      "ISRO is headquartered in Bengaluru. Sriharikota is the launch site, Thiruvananthapuram hosts the Vikram Sarabhai Space Centre and Ahmedabad hosts the Space Applications Centre.",
  },
  {
    key: "sci-spa-002",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "EASY",
    stem: "India's first satellite, launched in 1975, was named:",
    choices: ["Bhaskara", "Aryabhata", "Rohini", "INSAT-1A"],
    correct: 1,
    explanation: "Aryabhata was launched in 1975 on a Soviet rocket and named after the ancient Indian astronomer.",
  },
  {
    key: "sci-spa-003",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "EASY",
    stem: "The Satish Dhawan Space Centre, India's primary spaceport, is located at:",
    choices: ["Thumba", "Bengaluru", "Sriharikota", "Hassan"],
    correct: 2,
    explanation:
      "The Satish Dhawan Space Centre is on Sriharikota island in Andhra Pradesh. Its location on the east coast helps eastward launches gain from the Earth's rotation.",
  },
  {
    key: "sci-spa-004",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "MEDIUM",
    stem: "Which one of the following is a ballistic missile developed by India?",
    choices: ["BrahMos", "Nag", "Astra", "Agni"],
    correct: 3,
    explanation:
      "The Agni series are ballistic missiles. BrahMos is a supersonic cruise missile, Nag is an anti-tank guided missile and Astra is a beyond-visual-range air-to-air missile.",
  },
  {
    key: "sci-spa-005",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. A geostationary orbit lies in the plane of the Earth's equator.\n2. Polar sun-synchronous orbits are mainly used for communication satellites that must appear fixed over one point on the Earth.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "A geostationary satellite circles above the equator once every sidereal day, so it seems fixed in the sky; this suits communication. Sun-synchronous polar orbits are used mainly for Earth observation.",
  },
  {
    key: "sci-spa-006",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding NavIC:\n1. It is a global navigation satellite system that provides coverage over the entire Earth.\n2. It was developed by the Indian Space Research Organisation.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "NavIC (IRNSS) is a regional system built by ISRO that covers India and the surrounding region. It is not global like GPS or Galileo.",
  },
  {
    key: "sci-spa-007",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "HARD",
    stem: "Consider the following statements regarding cryogenic rocket engines:\n1. They use propellants that are liquefied and stored at extremely low temperatures.\n2. Liquid hydrogen as fuel with liquid oxygen as oxidiser is a commonly used combination.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "Cryogenic stages burn super-cooled liquefied gases, usually liquid hydrogen with liquid oxygen. This gives high specific impulse, which suits upper stages that place heavy payloads in high orbits.",
  },
  {
    key: "sci-spa-008",
    subject: "science-tech",
    topic: "space-defence",
    difficulty: "HARD",
    stem: "Consider the following statements regarding India's Aditya-L1 mission:\n1. It is a mission to study the Sun.\n2. The Lagrange point L1 of the Sun–Earth system lies between the Sun and the Earth.\n3. A spacecraft around L1 can view the Sun continuously without being blocked by eclipses.\nWhich of the statements given above is/are correct?",
    choices: S3,
    correct: 3,
    explanation:
      "Aditya-L1 is placed in a halo orbit around Sun–Earth L1, which lies on the Sun–Earth line. From there it has an uninterrupted view of the Sun.",
  },

  // ───────────── SCIENCE & TECH: IT & Emerging Technologies ─────────────
  {
    key: "sci-itt-001",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "EASY",
    stem: "Blockchain technology is best described as:",
    choices: [
      "A distributed, tamper-resistant ledger in which records are linked in sequence and shared across many participants",
      "A centralised database controlled by a single bank",
      "A method of compressing large video files",
      "A type of computer virus",
    ],
    correct: 0,
    explanation:
      "A blockchain keeps copies of a ledger across many nodes, and each block is linked cryptographically to the one before it. This makes tampering easy to detect without needing a central authority.",
  },
  {
    key: "sci-itt-002",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "EASY",
    stem: "In technology, the abbreviation 'IoT' stands for:",
    choices: [
      "Interface of Technology",
      "Internet of Things",
      "Integration of Telecommunications",
      "Input–Output Transfer",
    ],
    correct: 1,
    explanation:
      "The Internet of Things is the network of physical devices fitted with sensors and connectivity that collect and exchange data.",
  },
  {
    key: "sci-itt-003",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "EASY",
    stem: "The basic unit of information in a quantum computer is called a:",
    choices: ["Bit", "Byte", "Qubit", "Pixel"],
    correct: 2,
    explanation:
      "A qubit (quantum bit) can exist in a superposition of 0 and 1, unlike a classical bit, which is either 0 or 1.",
  },
  {
    key: "sci-itt-004",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "MEDIUM",
    stem: "Which one of the following is an example of a 'phishing' attack?",
    choices: [
      "Flooding a website with traffic so that it becomes unavailable",
      "Encrypting a victim's files and demanding payment for the key",
      "Physically stealing a laptop from an office",
      "Sending deceptive messages that imitate a trusted entity to trick users into revealing passwords or financial details",
    ],
    correct: 3,
    explanation:
      "Phishing is social engineering through fake messages that look trustworthy. Flooding a site is a denial-of-service attack and encrypting files for payment is ransomware.",
  },
  {
    key: "sci-itt-005",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding machine learning:\n1. In supervised learning, a model is trained on data that has been labelled with the correct outputs.\n2. Unsupervised learning requires every training example to carry a correct output label.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "Supervised learning learns from labelled input-output pairs. Unsupervised learning finds patterns, such as clusters, in unlabelled data.",
  },
  {
    key: "sci-itt-006",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. Like classical bits, qubits can exist only in the state 0 or the state 1 at any moment.\n2. Quantum entanglement is a property used in quantum communication and quantum key distribution.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "Qubits can be in a superposition of states, so the first statement is wrong. Entanglement links the states of particles and is used in quantum communication protocols.",
  },
  {
    key: "sci-itt-007",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Optical fibres carry signals by means of total internal reflection of light.\n2. Li-Fi technology uses visible light to transmit data wirelessly.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "Light stays inside the fibre core because it is totally internally reflected at the boundary with the cladding. Li-Fi encodes data in rapid changes in the intensity of light from sources such as LEDs.",
  },
  {
    key: "sci-itt-008",
    subject: "science-tech",
    topic: "it-emerging-tech",
    difficulty: "HARD",
    stem: "Consider the following statements regarding public-key (asymmetric) cryptography:\n1. It uses a pair of mathematically related keys, one public and one private.\n2. A message encrypted with the recipient's public key can be decrypted with the recipient's private key.\n3. Digital signatures are based on asymmetric cryptography.\nWhich of the statements given above is/are correct?",
    choices: S3,
    correct: 3,
    explanation:
      "All three are correct. Anyone can encrypt with the public key, but only the private-key holder can decrypt; signing with a private key and verifying with the public key is how digital signatures work.",
  },

  // ───────────── CURRENT AFFAIRS: Government Schemes & Institutions ─────────────
  {
    key: "cur-nat-001",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "EASY",
    stem: "The Mahatma Gandhi National Rural Employment Guarantee Act provides a legal guarantee of how many days of wage employment per rural household in a financial year?",
    choices: ["50 days", "100 days", "150 days", "365 days"],
    correct: 1,
    explanation:
      "The Act guarantees at least 100 days of unskilled manual work in a financial year to every rural household whose adult members volunteer for it.",
  },
  {
    key: "cur-nat-002",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "EASY",
    stem: "The Pradhan Mantri Jan Dhan Yojana primarily aims at:",
    choices: [
      "Universal access to basic bank accounts and financial services",
      "Providing free LPG connections",
      "Building rural roads",
      "Insuring crops against natural calamities",
    ],
    correct: 0,
    explanation:
      "Launched in 2014, PMJDY is a national mission for financial inclusion that gives every household access to a basic bank account along with associated services.",
  },
  {
    key: "cur-nat-003",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "EASY",
    stem: "Who is the Chairperson of NITI Aayog?",
    choices: [
      "The President of India",
      "The Union Finance Minister",
      "The Prime Minister of India",
      "The Vice-President of India",
    ],
    correct: 2,
    explanation:
      "NITI Aayog replaced the Planning Commission in 2015. The Prime Minister is its ex-officio Chairperson.",
  },
  {
    key: "cur-nat-004",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (PM-JAY):\n1. It provides health cover for secondary and tertiary care hospitalisation.\n2. The National Health Authority is the apex body responsible for implementing it.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "PM-JAY provides cashless cover for secondary and tertiary hospitalisation to eligible families. The National Health Authority implements it together with State Health Agencies.",
  },
  {
    key: "cur-nat-005",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "MEDIUM",
    stem: "The Unified Payments Interface (UPI) was developed by:",
    choices: [
      "The Reserve Bank of India",
      "The Securities and Exchange Board of India",
      "The National Bank for Agriculture and Rural Development",
      "The National Payments Corporation of India",
    ],
    correct: 3,
    explanation:
      "UPI was developed by NPCI, an umbrella organisation for retail payments set up as an initiative of the RBI and the Indian Banks' Association. The RBI regulates payment systems.",
  },
  {
    key: "cur-nat-006",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Stand-Up India scheme:\n1. It facilitates bank loans to Scheduled Caste, Scheduled Tribe and women entrepreneurs for setting up greenfield enterprises.\n2. It is restricted to enterprises in the agriculture sector only.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "Stand-Up India supports greenfield ventures by SC/ST and women entrepreneurs in manufacturing, services, trading and agri-allied activities. It is not limited to agriculture.",
  },
  {
    key: "cur-nat-007",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "HARD",
    stem: "Consider the following statements regarding the Pradhan Mantri MUDRA Yojana:\n1. It mainly provides loans to large corporate industries for capital expansion.\n2. 'Shishu', 'Kishore' and 'Tarun' are loan categories under the scheme.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "MUDRA loans are for non-corporate, non-farm micro and small enterprises, not large corporations. Loans are grouped as Shishu, Kishore and Tarun according to the stage and needs of the business.",
  },
  {
    key: "cur-nat-008",
    subject: "current-affairs",
    topic: "national-schemes",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Pradhan Mantri Ujjwala Yojana provides LPG connections to women from poor households.\n2. Pradhan Mantri Awas Yojana aims to provide housing to eligible urban and rural households.\n3. Jal Jeevan Mission aims to provide functional household tap water connections to rural households.\nWhich of the statements given above is/are correct?",
    choices: S3,
    correct: 3,
    explanation:
      "All three describe the schemes' basic designs correctly: Ujjwala gives clean cooking fuel connections in women's names, PMAY covers housing (urban and Gramin), and JJM targets rural tap connections.",
  },

  // ───────────── CURRENT AFFAIRS: International Relations & Organisations ─────────────
  {
    key: "cur-int-001",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "EASY",
    stem: "The headquarters of the United Nations is located in:",
    choices: ["Geneva", "New York", "Paris", "Vienna"],
    correct: 1,
    explanation:
      "The UN is headquartered in New York. Geneva and Vienna host other major UN offices, and Paris is home to UNESCO.",
  },
  {
    key: "cur-int-002",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "EASY",
    stem: "The Secretariat of the South Asian Association for Regional Cooperation (SAARC) is located in:",
    choices: ["Kathmandu", "Dhaka", "New Delhi", "Colombo"],
    correct: 0,
    explanation: "SAARC was founded in 1985, and its Secretariat was set up in Kathmandu, Nepal, in 1987.",
  },
  {
    key: "cur-int-003",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "EASY",
    stem: "How many permanent members does the United Nations Security Council have?",
    choices: ["10", "15", "5", "7"],
    correct: 2,
    explanation:
      "The Council has five permanent members with veto power (China, France, Russia, the UK and the USA) and ten non-permanent members elected for two-year terms, making 15 in all.",
  },
  {
    key: "cur-int-004",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "MEDIUM",
    stem: "Consider the following statements:\n1. The New Development Bank set up by the BRICS countries is headquartered in Shanghai.\n2. South Africa was a founding member of the grouping at the first BRIC summit in 2009.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 0,
    explanation:
      "The NDB is headquartered in Shanghai. The first summit in 2009 had only Brazil, Russia, India and China; South Africa joined later, turning BRIC into BRICS.",
  },
  {
    key: "cur-int-005",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "MEDIUM",
    stem: "Which one of the following is NOT a member of the Quadrilateral Security Dialogue (Quad)?",
    choices: ["Japan", "Australia", "United States", "South Korea"],
    correct: 3,
    explanation: "The Quad consists of India, the United States, Japan and Australia. South Korea is not a member.",
  },
  {
    key: "cur-int-006",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "MEDIUM",
    stem: "Consider the following statements regarding the Association of Southeast Asian Nations (ASEAN):\n1. India is a full member of ASEAN.\n2. ASEAN was established through the Bangkok Declaration of 1967.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 1,
    explanation:
      "ASEAN was founded in 1967 by the Bangkok Declaration. India is a dialogue partner (now a comprehensive strategic partner), not a member.",
  },
  {
    key: "cur-int-007",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. Both the International Monetary Fund and the International Bank for Reconstruction and Development came out of the Bretton Woods Conference of 1944.\n2. The International Bank for Reconstruction and Development is a constituent of the World Bank Group.\nWhich of the statements given above is/are correct?",
    choices: SN,
    correct: 2,
    explanation:
      "The 1944 Bretton Woods Conference created the IMF and the IBRD. The IBRD, together with IDA, forms the World Bank, which is part of the wider World Bank Group.",
  },
  {
    key: "cur-int-008",
    subject: "current-affairs",
    topic: "international-relations",
    difficulty: "HARD",
    stem: "Consider the following statements:\n1. The G20 was formed in 1999 in the aftermath of the Asian financial crisis.\n2. India and Pakistan became full members of the Shanghai Cooperation Organisation in 2017.\n3. The headquarters of the International Solar Alliance is located in India.\nWhich of the statements given above is/are correct?",
    choices: S3,
    correct: 3,
    explanation:
      "The G20 began in 1999 as a forum of finance ministers after the Asian crisis. India and Pakistan joined the SCO as full members at the 2017 Astana summit, and the ISA is headquartered in Gurugram, India.",
  },

  // ───────────── CSAT: Reading Comprehension ─────────────
  {
    key: "csa-rea-001",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "EASY",
    stem: "Read the following passage and answer the question that follows.\n\nCities absorb and re-radiate heat from concrete, asphalt and glass, which makes them noticeably warmer than the surrounding countryside. Trees counter this effect in two ways. Their canopies shade surfaces that would otherwise store heat, and the water they release through their leaves cools the surrounding air. Yet in many growing cities, old trees are cut down to widen roads, and new plantations often favour fast-growing species chosen for appearance rather than shade. Planners who treat trees merely as decoration overlook their role as low-cost infrastructure that reduces the energy needed for cooling and protects vulnerable residents during heat waves.\n\nWhich one of the following best reflects the central idea of the passage?",
    choices: [
      "Urban trees should be valued as functional infrastructure that moderates city heat.",
      "Fast-growing tree species are the most suitable choice for city plantations.",
      "Road widening is the main cause of higher temperatures in cities.",
      "Cities are warmer than the countryside only because of glass buildings.",
    ],
    correct: 0,
    explanation:
      "The passage explains how trees cool cities and criticises treating them as mere decoration, which leads to the first option. The other options either contradict the passage or make claims that are too extreme.",
  },
  {
    key: "csa-rea-002",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "EASY",
    stem: "Read the following passage and answer the question that follows.\n\nA farmer who grows a single crop is exposed to a single set of risks: one pest, one price crash or one failed monsoon can wipe out a season's income. Growing several crops, or combining crops with livestock, spreads these risks. Diversification is not free, however. It demands knowledge of several crops, access to varied markets, and sometimes storage facilities that small farmers lack. Policies that encourage diversification therefore succeed only when they are accompanied by extension services, market linkages and credit suited to a variety of enterprises.\n\nAccording to the passage, which one of the following is a precondition for a successful diversification policy?",
    choices: [
      "Farmers giving up livestock rearing",
      "Supporting measures such as extension services, market linkages and suitable credit",
      "A guaranteed good monsoon every year",
      "Restricting farmers to a single high-value crop",
    ],
    correct: 1,
    explanation:
      "The last sentence says diversification policies succeed only when they come with extension, market linkages and suitable credit. The other options contradict the passage.",
  },
  {
    key: "csa-rea-003",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "EASY",
    stem: "Read the following passage and answer the question that follows.\n\nLong before writing became widespread, communities preserved their histories, laws and knowledge through oral traditions. Epics were recited in fixed metres with repeated phrases, devices that made long texts easier to remember. Far from being unreliable, some oral traditions transmitted texts across centuries with remarkable precision, because accuracy was treated as a sacred duty and every recitation was checked by teachers and peers. The arrival of writing did not immediately replace these practices; for a long time the two existed side by side, each serving different purposes.\n\nWhich one of the following statements is supported by the passage?",
    choices: [
      "The arrival of writing immediately brought oral traditions to an end.",
      "Oral traditions were by nature unreliable ways of preserving knowledge.",
      "Oral transmission could preserve texts accurately when it was backed by systematic checking.",
      "Fixed metres and repetition made long texts harder to memorise.",
    ],
    correct: 2,
    explanation:
      "The passage credits the precision of oral transmission to the sacred value placed on accuracy and to checking by teachers and peers. Each of the other options contradicts a specific sentence.",
  },
  {
    key: "csa-rea-004",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "MEDIUM",
    stem: "Read the following passage and answer the question that follows.\n\nMany cities respond to traffic congestion by building more flyovers and wider roads. For a short while, travel becomes faster. But faster roads invite more people to drive, and within a few years congestion returns, often worse than before. Transport economists call this induced demand. Cities that have tamed congestion have usually combined reliable, affordable public transport with measures that make private driving reflect its true costs, such as parking charges and congestion pricing. Road building alone treats the symptom while feeding the cause.\n\nWhich one of the following is the most logical inference from the passage?",
    choices: [
      "Public transport should be made free of cost in all cities.",
      "Flyovers bring no benefit whatsoever to commuters.",
      "Congestion pricing by itself, without public transport, can eliminate congestion.",
      "Expanding road capacity without managing travel demand is unlikely to solve congestion permanently.",
    ],
    correct: 3,
    explanation:
      "The passage argues that extra road capacity creates new traffic and that cities which succeeded managed demand alongside providing transit. It admits flyovers give short-term gains and never calls for free transit or pricing alone.",
  },
  {
    key: "csa-rea-005",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "MEDIUM",
    stem: "Read the following passage and answer the question that follows.\n\nDemocracy is sometimes reduced to the act of voting once every few years. Voting is indispensable, but it is only the final step of a longer process. Before citizens choose, they need accurate information, the freedom to argue with one another, and institutions that allow minority views to be heard without fear. When public debate shrinks into slogans, and when people listen only to those who already agree with them, elections may continue on schedule while the deliberative core of democracy weakens. A healthy democracy is therefore measured not only by turnout but by the quality of the conversation that precedes the vote.\n\nConsider the following assumptions:\n1. Regular elections by themselves guarantee a healthy democracy.\n2. The quality of public deliberation matters to the health of a democracy.\nWhich of the above assumptions is/are valid on the basis of the passage?",
    choices: SN,
    correct: 1,
    explanation:
      "The passage says democracy can weaken even while elections go on as scheduled, which rules out assumption 1. It explicitly makes the quality of debate a measure of democratic health, which supports assumption 2.",
  },
  {
    key: "csa-rea-006",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "MEDIUM",
    stem: "Read the following passage and answer the question that follows.\n\nGroundwater is often treated as a private resource because it lies beneath privately owned land. In reality, aquifers do not respect property boundaries. When one farmer pumps heavily, the water table falls for the neighbours as well, and shallow wells may run dry. Because each user bears only a small part of the cost of depletion while enjoying the full benefit of the water extracted, individuals have an incentive to over-pump. Without collective rules, whether community agreements, metering or limits on well depth, the shared resource tends to be exhausted faster than it is recharged.\n\nThe situation described in the passage is best seen as an illustration of:",
    choices: [
      "A shared resource being overused when individual incentives diverge from the collective interest",
      "Groundwater recharge generally being faster than extraction",
      "Private ownership of land being a sufficient safeguard for groundwater",
      "Metering of water being harmful to the interests of farmers",
    ],
    correct: 0,
    explanation:
      "Each user gains the full benefit but bears only part of the cost, so shared aquifers get over-pumped. This is the classic problem of a common-pool resource. The other options contradict the passage.",
  },
  {
    key: "csa-rea-007",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "HARD",
    stem: "Read the following passage and answer the question that follows.\n\nEvery major wave of automation has provoked fears of mass unemployment. In the past, these fears proved exaggerated in the long run: machines destroyed certain jobs but created new industries and occupations that few could have imagined. This historical record, however, offers less comfort than it seems. The transitions were often painful and lasted a generation, and the workers who lost their jobs were rarely the ones who filled the new ones. The relevant question, therefore, is not whether new work will eventually appear, but how societies will support people through the period of adjustment.\n\nWhich one of the following best captures the author's position?",
    choices: [
      "Automation will inevitably cause permanent mass unemployment.",
      "Historical evidence shows that transitions caused by automation are painless.",
      "New jobs created by automation usually go to the very workers who lost their old jobs.",
      "Although new jobs are likely in the long run, the costs of transition deserve the main policy attention.",
    ],
    correct: 3,
    explanation:
      "The author accepts that new work has historically appeared but shifts attention to the painful, uneven adjustment period. The other options are contradicted by the passage: fears were exaggerated, transitions were painful, and displaced workers rarely got the new jobs.",
  },
  {
    key: "csa-rea-008",
    subject: "csat",
    topic: "reading-comprehension",
    difficulty: "HARD",
    stem: "Read the following passage and answer the question that follows.\n\nScientific knowledge advances by testing claims against evidence, and every conclusion remains open to revision. Critics sometimes seize on this openness to argue that, because science is uncertain, its findings can be ignored. This confuses two kinds of uncertainty. Uncertainty about the precise size of an effect is not uncertainty about whether the effect exists. A doctor may not know exactly how many years smoking will take from a particular patient's life while being quite certain that it will shorten it. Sound public decisions rarely wait for perfect knowledge; they weigh the best available evidence and the cost of being wrong.\n\nConsider the following statements:\n1. The passage implies that uncertainty about the magnitude of an effect does not justify ignoring the effect.\n2. The passage implies that public decisions should be postponed until scientific knowledge becomes final.\n3. The example of smoking is used to distinguish uncertainty about the size of an effect from uncertainty about its existence.\nWhich of the statements given above are correct?",
    choices: ["1 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correct: 2,
    explanation:
      "Statements 1 and 3 restate the passage's central distinction and the purpose of the smoking example. Statement 2 contradicts the final sentence, which says sound decisions rarely wait for perfect knowledge.",
  },

  // ───────────── CSAT: Logical Reasoning ─────────────
  {
    key: "csa-log-001",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "EASY",
    stem: "Pointing to a man, Riya (a girl) says, 'He is the only son of my mother's husband.' How is the man related to Riya?",
    choices: ["Cousin", "Brother", "Father", "Uncle"],
    correct: 1,
    explanation: "Riya's mother's husband is her father. Riya is a girl, so her father's only son must be her brother.",
  },
  {
    key: "csa-log-002",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "EASY",
    stem: "In a certain code, CAT is written as DBU. How will DOG be written in that code?",
    choices: ["FQI", "CNF", "EPH", "EOH"],
    correct: 2,
    explanation:
      "Each letter moves one place forward in the alphabet (C→D, A→B, T→U). So D→E, O→P and G→H, which gives EPH.",
  },
  {
    key: "csa-log-003",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "EASY",
    stem: "Statements:\nAll roses are flowers.\nAll flowers are plants.\nConclusions:\nI. All roses are plants.\nII. All plants are roses.\nWhich of the conclusions logically follows from the statements?",
    choices: [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows",
    ],
    correct: 0,
    explanation:
      "Roses are contained in flowers, and flowers in plants, so all roses are plants. The reverse does not follow, because plants may include many non-roses.",
  },
  {
    key: "csa-log-004",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "MEDIUM",
    stem: "Five friends A, B, C, D and E are sitting in a row, all facing north. C is in the middle. A is to the immediate left of C. B is at the extreme right end. E is not sitting next to A. Who is sitting at the extreme left end?",
    choices: ["E", "A", "B", "D"],
    correct: 3,
    explanation:
      "Numbering seats 1 to 5 from left to right: C is in seat 3, A in seat 2 and B in seat 5. D and E take seats 1 and 4. Seat 1 is next to A, so E must be in seat 4, which leaves D at the left end.",
  },
  {
    key: "csa-log-005",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "MEDIUM",
    stem: "Statements:\nSome pens are books.\nNo book is a chair.\nConclusions:\nI. Some pens are not chairs.\nII. Some chairs are pens.\nWhich of the conclusions logically follows from the statements?",
    choices: [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows",
    ],
    correct: 0,
    explanation:
      "The pens that are books cannot be chairs, so some pens are definitely not chairs. Nothing in the statements shows that any chair is a pen, so II does not follow.",
  },
  {
    key: "csa-log-006",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "MEDIUM",
    stem: "A is the brother of B. B is the sister of C. C is the father of D. How is A related to D?",
    choices: ["Father", "Grandfather", "Uncle", "Cousin"],
    correct: 2,
    explanation:
      "A, B and C are siblings, and A is male. Since C is D's father, A is the brother of D's father, that is, D's uncle.",
  },
  {
    key: "csa-log-007",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "HARD",
    stem: "In a certain code language:\n'sky is blue' is written as 'ka pa ta',\n'blue is ocean' is written as 'ta ra ka', and\n'ocean is deep' is written as 'ra ma ka'.\nWhat is the code for 'blue'?",
    choices: ["ka", "ta", "pa", "ra"],
    correct: 1,
    explanation:
      "'is' appears in all three sentences and 'ka' in all three codes, so is = ka. 'ocean' appears in the second and third sentences, common code 'ra', so ocean = ra. In the second sentence, the remaining word 'blue' must be 'ta'.",
  },
  {
    key: "csa-log-008",
    subject: "csat",
    topic: "logical-reasoning",
    difficulty: "HARD",
    stem: "Six persons P, Q, R, S, T and U are sitting around a circular table at equal distances, all facing the centre. P sits directly opposite S. Q sits immediately to the right of P. T sits directly opposite Q. R sits next to S. Who sits between P and T?",
    choices: ["Q", "R", "S", "U"],
    correct: 3,
    explanation:
      "Number the seats 1 to 6 around the table with P in seat 1, so S is in seat 4. Q is next to P (seat 2 or 6) and T is opposite Q (seat 5 or 3). In either case the free seats are one next to S, which R takes, and the seat between P and T, which goes to U. So U sits between P and T.",
  },
];
