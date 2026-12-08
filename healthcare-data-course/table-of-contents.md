# Healthcare Data Science: From Raw Data to Insight

**Course table of contents**

Based on *Hands-On Healthcare Data* by Andrew Nguyen (O'Reilly), chapters 1–8.

- **Format:** 12 modules, about one module per week
- **Who it's for:** Data scientists, data engineers, health informatics students and clinicians moving into analytics
- **Prerequisites:** Basic SQL and Python, and comfort with the command line
- **Tools:** Docker, MySQL/PostgreSQL, Neo4j (Cypher), TypeDB (TypeQL), Python (pandas, py2neo), and the UMLS (Unified Medical Language System; a free license is required)
- **Datasets:** Synthea (synthetic EHR data), MIMIC (critical-care EHR data; credentialed access), CMS SynPUF (synthetic Medicare claims) and the UMLS Metathesaurus

---

## Part I: Foundations

### Module 1: Introduction to Healthcare Data *(Ch. 1)*

1.1 Why healthcare data is a unique domain for data science
1.2 Personalized care and other opportunities for impact
1.3 The complexity of healthcare data
1.4 How the way data is collected shapes what it can tell us
1.5 Main sources of healthcare data
  - Electronic health records (EHRs)
  - Insurance claims data
  - Competing definitions and why context matters
1.6 Thinking at the scale of a whole organization
1.7 First look at how graphs can help

**Learning outcomes:** Explain why healthcare data is hard to work with, tell EHR data apart from claims data, and describe how data collection introduces bias.

### Module 2: Technical Foundations: Databases and Docker *(Ch. 2)*

2.1 Introduction to Docker: installing it and testing the setup
2.2 How databases work, conceptually
2.3 Transactional (OLTP) vs. analytical (OLAP) systems
2.4 ACID guarantees: atomicity, consistency, isolation, durability
2.5 Relational databases and SQL joins
2.6 Schemaless databases vs. NoSQL
2.7 Graph databases
  - Property graphs: Cypher (Neo4j) and Gremlin
  - RDF (Resource Description Framework) databases and SPARQL
  - Hypergraphs: TypeDB
  - Graph-native storage and index-free adjacency

**Lab 1:** Run MySQL, Neo4j and TypeDB in Docker, then store and query the same small medication dataset in each one.

---

## Part II: Healthcare Semantics

### Module 3: Standardized Vocabularies and Terminologies *(Ch. 3, part 1)*

3.1 Basic definitions: controlled vocabularies, terminologies and ontologies
3.2 Coding systems and concept orientation
3.3 Common terminologies
  - ICD-9 and ICD-10 (diagnoses)
  - CPT (procedures)
  - SNOMED CT (clinical concepts)
  - LOINC (lab tests and observations)
  - RxNorm and NDC (medications)
3.4 Key considerations when choosing and using a terminology
3.5 Case study: coded data in an EHR

### Module 4: Working with the UMLS *(Ch. 3, part 2)*

4.1 UMLS overview: how concepts, atoms and sources fit together
4.2 How the Metathesaurus files are organized
4.3 Preprocessing the UMLS
4.4 Storing the UMLS in a relational database (MySQL)
4.5 Storing the UMLS in a property graph (Neo4j)
4.6 Storing the UMLS in a hypergraph (TypeDB)
4.7 Using the UMLS REST API

**Lab 2:** Load a subset of the UMLS into MySQL and Neo4j, then compare how hard it is to query concept hierarchies and mappings between vocabularies in each.

---

## Part III: Real-World Data Sources

### Module 5: EHR Data and Data Models *(Ch. 4, part 1)*

5.1 Publicly available EHR data
  - MIMIC (Medical Information Mart for Intensive Care)
  - Synthea, including its patient, encounter, condition, medication, observation, procedure and claims tables
5.2 Data models and their trade-offs
  - The OMOP Common Data Model
  - FHIR (Fast Healthcare Interoperability Resources): resources and profiles
5.3 CPT vs. ICD-9 procedure codes
5.4 Why structured medical data is hard to normalize

### Module 6: EHR Deep Dive: Medication Harmonization *(Ch. 4, part 2)*

6.1 The medication harmonization problem: dose vs. dosage, and NDC vs. RxNorm
6.2 Case study: making medication records from different sources match
6.3 Connecting EHR data to the UMLS
6.4 Modeling EHR data as a hypergraph in TypeDB
6.5 Optimizing imports, and the difference between OR and AND conditions
6.6 Limitations of the approach

**Lab 3:** Load Synthea or MIMIC data, map medications to RxNorm through the UMLS, and query the result as a graph.

### Module 7: Claims Data *(Ch. 5)*

7.1 How claims data is structured and what it is used for
7.2 CMS SynPUF (synthetic Medicare claims)
7.3 Choosing a data model: OMOP vs. graphs
7.4 Using OMOP and profiling source data with White Rabbit
7.5 Efficacy vs. effectiveness
7.6 Combining claims data with EHR data
  - Things to consider when merging different data sources
  - Case study: combining diagnoses and medications

**Lab 4:** Convert part of SynPUF to OMOP and link it to Synthea EHR data.

---

## Part IV: Analytics and Machine Learning

### Module 8: Getting Data Ready for Analysis *(Ch. 6, part 1)*

8.1 Turning data into a table for analysis
8.2 To SQL or not to SQL: using an external terminology service
8.3 Querying OMOP data with OHDSI conventions, including nested queries over vocabularies
8.4 From graphs to dataframes: getting nodes, edges and properties into pandas with Cypher and py2neo
8.5 Why add the complexity of graphs?

### Module 9: Feature Engineering and Graph-Based Machine Learning *(Ch. 6, part 2)*

9.1 What feature engineering is
9.2 Pipeline stages: cleaning, harmonization and feature engineering
9.3 Feature stores and knowledge graphs in data pipelines
9.4 Graph-based deep learning
9.5 Medical concept embeddings
  - cui2vec, built from journal articles, claims data and clinical notes
  - med2vec and snomed2vec
  - Off-label use and adverse events
9.6 The case for graph-based analysis

**Lab 5:** Build a patient feature table from OMOP data and a graph, then compare a baseline model with one that adds concept embeddings.

---

## Part V: Trends and Frontiers

### Module 10: Federated Learning and Federated Analytics *(Ch. 7, part 1)*

10.1 How federated learning works
10.2 The data harmonization challenge across separate sites
  - Choosing the wrong model
  - Needing more feature engineering
  - Data transformations that don't match from site to site
10.3 Combining graphs with federated approaches

### Module 11: Clinical Natural Language Processing (NLP) *(Ch. 7, part 2)*

11.1 Concept extraction from clinical text, with a DayQuil case study
11.2 Multi-task learning for clinical NLP
  - Similarity and entailment between sentence pairs
  - Extracting drug events and adverse drug events
  - Removing personal health information (PHI de-identification)
  - Extracting problems, treatments and tests
  - Identifying UMLS semantic groups
11.3 Beyond concept extraction: cancer phenotyping with a medical knowledge graph, and sepsis prediction
11.4 Open-source clinical NLP tools: BioPortal Annotator, cTAKES/UIMA and MedSpaCy
11.5 Commercial clinical NLP tools: Amazon Comprehend Medical, Google Healthcare Natural Language API, Spark NLP for Healthcare and others
11.6 How clinical NLP differs from general NLP

**Lab 6:** Extract concepts from sample clinical notes with MedSpaCy and BioPortal, then map them to UMLS concepts.

---

## Part VI: Bringing It All Together

### Module 12: Graphs, Harmonization and Final Thoughts *(Ch. 8)*

12.1 Real-world data (RWD) and secondary analysis
  - Retrospective data: who entered it, under what protocol, and why
  - Other types of real-world data, including time series and genomics
12.2 Phenotypes and computable definitions of disease
12.3 Normalizing data and merging datasets
12.4 Connecting IT and the business side: people and technology
12.5 Core skills for a healthcare data scientist
  - Medical informatics
  - Healthcare data models and their trade-offs
  - Clinical vocabularies, terminologies and ontologies
  - Interoperability standards
  - Data visualization and analysis
12.6 Graphs as part of the solution: the ETLT pattern
12.7 Graphs are not a silver bullet

**Capstone project:** Build a harmonized dataset that combines EHR data (Synthea or MIMIC) and claims data (SynPUF). Normalize it with standard vocabularies through the UMLS, model it relationally or as a graph, and use it to answer one clinical or operational question with a machine learning or analytics model. Present your design trade-offs.

---

## Appendix: Map from course modules to book chapters

| Module | Topic | Book chapter |
|---|---|---|
| 1 | Introduction to healthcare data | Ch. 1 |
| 2 | Databases and Docker | Ch. 2 |
| 3–4 | Vocabularies and the UMLS | Ch. 3 |
| 5–6 | EHR data and medication harmonization | Ch. 4 |
| 7 | Claims data | Ch. 5 |
| 8–9 | Analytics, machine learning and embeddings | Ch. 6 |
| 10–11 | Federated learning and clinical NLP | Ch. 7 |
| 12 | Graphs, harmonization and capstone | Ch. 8 |
