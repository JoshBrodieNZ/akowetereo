// Clauses glossary term
export default {
  id: 'aho',
  term: 'Clauses',
  maoriTerm: 'Aho',
  shortDefinition: 'Units within sentences that contain a predicate and typically a subject, forming the basic building blocks of sentences.',
  // This is a child term of sentence-structure and a parent term for types of clauses
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  // This term is also a parent to clause types
  isParent: true,
  childTerms: ['aho-motuhake', 'aho-whakawhirinaki', 'predicate-subject-comment'],
  categoryTitle: 'Types of Clauses',
  longDefinition: `
    Aho (clauses) are units within sentences that contain a predicate (what is being said) and typically 
    a subject (who or what we're talking about). They form the essential building blocks of sentences in 
    te reo Māori, connecting phrases into meaningful statements.
    
    ## Clause Structure
    
    Each clause typically consists of three functional components:
    
    1. **Predicate (Kīwaha)** - Makes a statement about the subject
       - Example: "Kei te kai" (is eating)
       
    2. **Subject (Kaiwhakamahi)** - Who or what the predicate refers to
       - Example: "a Mere" (Mary)
       
    3. **Comments (Kōrero Tāpiri)** - Optional additional information
       - Example: "i te āporo" (the apple)
    
    A sentence can consist of a single clause or multiple clauses. When a sentence has multiple 
    clauses, they relate to each other in specific ways.
    
    ## Main Categories of Clauses
    
    1. **Aho Motuhake (Main/Independent Clauses)**
       - Can stand alone as complete sentences
       - Express the principal statement
       - Example: "Kei te kai a Mere" (Mary is eating)
    
    2. **Aho Whakawhirinaki (Subordinate/Dependent Clauses)**
       - Depend on the main clause and cannot stand alone
       - Support or expand on the main clause
       - Include various types:
         - Aho Tūingoa (Nominal Clauses) - Function as subjects or objects
         - Aho Tūkē (Adverbial Clauses) - Add information about time, cause, etc.
         - Aho Whakamahuki (Relative Clauses) - Modify nouns
    
    ## Examples of Clauses
    
    Consider the compound sentence:
    
    "Ka tae ake ki te moana, ka kuhu tonu atu rātou ki te wai."
    (When they arrived at the ocean, they immediately went into the water.)
    
    This contains two clauses:
    - [Ka tae ake ki te moana] - First clause
    - [ka kuhu tonu atu rātou ki te wai] - Second clause
    
    Understanding clause structure and how clauses combine is essential for constructing 
    grammatically correct and meaningful sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere.',
      english: 'Mary is eating.',
      explanation: 'A simple, single clause containing a predicate [Kei te kai] and a subject [a Mere].'
    },
    {
      maori: 'Ka mahi ia kia whiwhi moni ia.',
      english: 'She works so that she can earn money.',
      explanation: 'Contains two clauses: a main clause [Ka mahi ia] and a subordinate purpose clause [kia whiwhi moni ia].'
    },
    {
      maori: 'I te haere au ki te tāone, i kite au i tōku hoa.',
      english: 'When I was going to town, I saw my friend.',
      explanation: 'Contains a subordinate time clause [I te haere au ki te tāone] and a main clause [i kite au i tōku hoa].'
    },
    {
      maori: 'Te tangata e tū mai rā, ko tōku matua kēkē.',
      english: 'The man who is standing there is my uncle.',
      explanation: 'Contains a relative clause [e tū mai rā] that modifies "te tangata" (the man).'
    }
  ],
  relatedTerms: ['kianga', 'rerenga', 'sentence-components']
};