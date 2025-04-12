/* eslint-disable import/no-anonymous-default-export */
// Predicates, Subjects, and Comments glossary term
export default {
  id: 'predicate-subject-comment',
  term: 'Predicates, Subjects, and Comments',
  maoriTerm: 'Kīwaha, Kaiwhakamahi, Kōrero Tāpiri',
  shortDefinition: 'The three core functional components of clauses in te reo Māori sentences.',
  // This is a child term of aho
  parentTerm: 'aho',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'aho'],
  categoryInfo: 'Part of the Clauses (Aho) series',
  longDefinition: `
    In te reo Māori, clauses are typically built from three functional components: the predicate, 
    the subject, and optional comments. Understanding these components is essential for analyzing 
    and constructing grammatically correct sentences.
    
    ## The Three Components
    
    ### 1. **Kīwaha (Predicate)**
    
    The predicate makes a statement about the subject of the sentence. It can be:
    
    - **Verbal Predicate**: A phrase beginning with a verbal particle
      Example: "Ka kai" (will eat) in "Ka kai au" (I will eat)
    
    - **Nominal Predicate**: A phrase identifying or classifying the subject
      Example: "He kaiako" (is a teacher) in "He kaiako ia" (He/she is a teacher)
    
    The predicate typically comes first in a te reo Māori sentence, unlike English where 
    the subject usually comes first.
    
    ### 2. **Kaiwhakamahi (Subject)**
    
    The subject tells us who or what the predicate refers to. It answers the question 
    "who/what is performing the action or being described?"
    
    Example: "au" (I) in "Ka kai au" (I will eat)
    Example: "ia" (he/she) in "He kaiako ia" (He/she is a teacher)
    
    In some contexts, particularly with passive sentences or when clear from context, 
    the subject may be omitted.
    
    ### 3. **Kōrero Tāpiri (Comments)**
    
    Comments add additional information to the sentence and almost always begin with a preposition. 
    They are optional elements that provide context, clarification, or extra details.
    
    Comments can serve various functions:
    
    - **Direct Objects**: "Kei te horoi ia i tana kurī" (She is washing her dog)
      The comment "i tana kurī" specifies what is being washed
    
    - **Locations**: "I mate te kuia i te hōhipera" (The elderly woman died in the hospital)
      The comment "i te hōhipera" indicates where the event occurred
    
    - **Time**: "I tīmata te hui i te waru karaka" (The meeting started at eight o'clock)
      The comment "i te waru karaka" specifies when the event happened
    
    - **Means/Route**: "Ka haere mā te huarahi ki Pukeorapa" (Will go via the road to Pukeorapa)
      The comment "mā te huarahi" indicates the route taken
    
    - **Purpose**: "He pukapuka mō te Pakanga Tuarua" (A book about World War II)
      The comment "mō te Pakanga Tuarua" specifies the subject matter
    
    - **Possession**: "Te whare o te rangatira" (The house of the chief)
      The comment "o te rangatira" indicates ownership
    
    - **Reason/Cause**: "Kua mākū katoa ō rātou kākahu i te ua" (Their clothes are all wet from the rain)
      The comment "i te ua" explains the cause
    
    - **Agents (in passive or neuter constructions)**: "I pakaru te wini i a Tamahae" (The window was broken by Tamahae)
      The comment "i a Tamahae" identifies the agent
    
    Understanding how these three components work together is crucial for constructing 
    and analyzing sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Ka kai au.',
      english: 'I will eat.',
      explanation: 'A simple sentence with predicate [Ka kai] and subject [au], but no comments.'
    },
    {
      maori: 'Kei te horoi ia i tana kurī.',
      english: 'She is washing her dog.',
      explanation: 'Contains predicate [Kei te horoi], subject [ia], and comment [i tana kurī] specifying what is being washed.'
    },
    {
      maori: 'I kite te tangata i te kuri.',
      english: 'The person saw the dog.',
      explanation: 'Contains predicate [I kite], subject [te tangata], and comment [i te kuri] specifying what was seen.'
    },
    {
      maori: 'He whare pērā i tō Hata.',
      english: 'A house similar to Hata\'s.',
      explanation: 'Contains nominal predicate [He whare pērā] and comment [i tō Hata] explaining which house it\'s similar to.'
    },
    {
      maori: 'Nōna te he.',
      english: 'The fault is his/hers.',
      explanation: 'Contains comment [Nōna] indicating possession, which comes first, and subject [te he].'
    }
  ],
  relatedTerms: ['clause-types', 'kianga-tumahi', 'kianga-tuingoa']
};