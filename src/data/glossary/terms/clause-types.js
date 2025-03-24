// Clause Types glossary term
export default {
  id: 'clause-types',
  term: 'Clause Types',
  maoriTerm: 'Momo Aho',
  shortDefinition: 'Different types of clauses (aho) in te reo Māori sentences, including main clauses and subordinate clauses.',
  // This is a child term of sentence-structure
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  longDefinition: `
    Aho (clauses) are units of sentence structure that contain a predicate, a subject, and possibly 
    comments. Te reo Māori has different types of clauses that serve various functions within a sentence.
    
    ## Main Types of Clauses
    
    ### 1. **Aho Motuhake (Main/Independent Clauses)**
    
    These clauses can stand alone as complete sentences and express the principal statement.
    
    Example: "Kei te kai a Mere" (Mary is eating)
    
    ### 2. **Aho Whakawhirinaki (Subordinate/Dependent Clauses)**
    
    These clauses depend on the main clause and cannot stand alone as complete sentences. 
    They support or expand on the main clause. There are several types:
    
    #### a. **Aho Tūingoa (Nominal Clauses)**
    
    Also called complement clauses, these function as the subject or object of a verb.
    
    Example: "E tika ana [kia tū ia ki te kōrero]"
    (It is right [that he/she should stand to speak])
    
    Here, the bracketed clause functions as the subject of "e tika ana" (is right).
    
    #### b. **Aho Tūkē (Adverbial Clauses)**
    
    These add information about time, cause, purpose, reason, or condition.
    
    Example: "Ka haere tātou [ina mutu te hui]"
    (We will go [when the meeting ends])
    
    The bracketed clause explains when the action will occur.
    
    #### c. **Aho Whakamahuki (Relative Clauses)**
    
    These modify nouns by providing additional information about them.
    
    Example: "Te tangata [e tū mai rā]"
    (The person [who is standing there])
    
    The bracketed clause describes which person is being referred to.
    
    ## Clause Structure
    
    Each clause typically consists of:
    
    1. **Predicate** - Makes a statement about the subject
       Example: "Kei te kai" (is eating)
    
    2. **Subject** - Who or what the predicate refers to
       Example: "a Mere" (Mary)
    
    3. **Comments** - Additional information, usually beginning with a preposition
       Example: "i te āporo" (the apple) or "ki te kura" (to school)
    
    Understanding the different types of clauses and how they function within sentences 
    is crucial for constructing complex, meaningful expressions in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te pirangi a Mere kia mutu te patu i ngā wēra.',
      english: 'Mary wants the killing of whales to stop.',
      explanation: 'Contains a main clause [Kei te pirangi a Mere] and a nominal clause [kia mutu te patu i ngā wēra] functioning as the object.'
    },
    {
      maori: 'Ka haere mātou ki te hui ākengā mutu ngā mahi.',
      english: 'We will go to the meeting when the work is finished.',
      explanation: 'Contains a main clause [Ka haere mātou ki te hui] and an adverbial clause [ākengā mutu ngā mahi] indicating when.'
    },
    {
      maori: 'Te tangata i kōrero nei, he kaiako ia.',
      english: 'The person who was speaking is a teacher.',
      explanation: 'Contains a relative clause [i kōrero nei] modifying "te tangata" (the person).'
    },
    {
      maori: 'Ka kai au, ka moe.',
      english: 'I will eat, then sleep.',
      explanation: 'Contains two main clauses [Ka kai au] and [ka moe] connected in sequence.'
    }
  ],
  relatedTerms: ['sentence-components', 'phrase-types', 'rerenga']
};