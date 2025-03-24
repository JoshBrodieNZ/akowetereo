// Sentence Types glossary term
export default {
  id: 'sentence-types',
  term: 'Sentence Types',
  maoriTerm: 'Momo Rerenga',
  shortDefinition: 'Different types of sentences in te reo Māori, classified by structure, function, and voice.',
  // This is a child term of sentence-structure and parent to rerenga
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  // This term is also a parent
  isParent: true,
  childTerms: ['rerenga', 'rerenga-mahi', 'rerenga-ingoa'],
  categoryTitle: 'Types of Sentences',
  longDefinition: `
    Te reo Māori has a rich variety of sentence types that serve different communicative functions. 
    These sentence types can be classified in several ways: by structure, voice, content, and purpose.
    
    ## Classification by Structure
    
    ### 1. **Reremāmā (Simple Sentences)**
    
    These contain a single clause with one predicate and subject.
    
    Example: "Ka kai au i te āporo" (I will eat the apple)
    
    ### 2. **Rerepūhui (Compound/Complex Sentences)**
    
    These contain two or more clauses linked together.
    
    Example: "Kia oti te mahi, ka hoki tātou" (When the work is done, we will go home)
    
    ## Classification by Voice
    
    ### 1. **Rerehāoho (Active Sentences)**
    
    These focus on the agent (doer) of the action.
    
    Example: "I kai a Mere i te āporo" (Mary ate the apple)
    
    ### 2. **Rerehāngū (Passive Sentences)**
    
    These focus on the patient or recipient of the action, with the agent marked by "e" (if mentioned).
    
    Example: "I kainga te āporo e Mere" (The apple was eaten by Mary)
    
    ## Classification by Content
    
    ### 1. **Reremahi (Verbal Sentences)**
    
    These include a verbal predicate and describe actions or events.
    
    Example: "Kei te tuhi a Hone" (John is writing)
    
    ### 2. **Reremahi Āhua (Stative Sentences)**
    
    These use stative verbs to describe states or conditions.
    
    Example: "Kua riri a Tama" (Tama is angry)
    
    ### 3. **Rereingoa (Nominal Sentences)**
    
    These use nominal predicates and typically describe classifications, identifications, 
    or existential statements without action verbs.
    
    Example: "He kaiako a Mere" (Mary is a teacher)
    
    ## Classification by Purpose
    
    ### 1. **Reretauāki (Statement Sentences)**
    
    These make statements or assertions.
    
    Example: "He pai te kai" (The food is good)
    
    ### 2. **Rerepātai (Interrogative Sentences)**
    
    These ask questions and seek information.
    
    Example: "Kei hea tō pōtae?" (Where is your hat?)
    
    ### 3. **Rerewhakahau (Command Sentences)**
    
    These give directions or instructions.
    
    Example: "Haere ki te moe" (Go to sleep)
    
    ### 4. **Rerewhakaoho (Exclamatory Sentences)**
    
    These express strong emotions or surprise.
    
    Example: "Anō te pai o tēnā!" (How good that is!)
    
    Understanding these different sentence types and when to use them is essential for 
    effective communication and expression in te reo Māori.
  `,
  examples: [
    {
      maori: 'Ka kai au i te āporo āpōpō.',
      english: 'I will eat the apple tomorrow.',
      explanation: 'A simple verbal sentence (reremāmā, reremahi) in the active voice (rerehāoho) making a statement (reretauāki).'
    },
    {
      maori: 'I kainga te āporo e au i tērā wiki.',
      english: 'The apple was eaten by me last week.',
      explanation: 'A simple verbal sentence in the passive voice (rerehāngū) making a statement.'
    },
    {
      maori: 'He aha tēnā mea?',
      english: 'What is that thing?',
      explanation: 'A nominal interrogative sentence (rereingoa, rerepātai) seeking information.'
    },
    {
      maori: 'Tangohia ō hū i mua i te kuhu ki roto i te whare!',
      english: 'Remove your shoes before entering the house!',
      explanation: 'A command sentence (rerewhakahau) giving an instruction.'
    },
    {
      maori: 'Ka haere ahau ki te toa, ā, ka hoki mai ai ki te kāinga.',
      english: 'I will go to the store, and then I will return home.',
      explanation: 'A compound sentence (rerepūhui) with two clauses linked by "ā" (and).'
    }
  ],
  relatedTerms: ['rerenga', 'aho', 'rerenga-mahi', 'rerenga-ingoa', 'rerepātai', 'rerewhakahau']
};