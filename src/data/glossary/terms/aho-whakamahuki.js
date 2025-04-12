// Relative Clauses glossary term
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  id: 'aho-whakamahuki',
  term: 'Relative Clauses',
  maoriTerm: 'Aho Whakamahuki',
  shortDefinition: 'Subordinate clauses that modify nouns by providing additional information about them.',
  // This is a child term of aho-whakawhirinaki
  parentTerm: 'aho-whakawhirinaki',
  hierarchyLevel: 4,
  breadcrumbPath: ['sentence-structure', 'aho', 'aho-whakawhirinaki'],
  categoryInfo: 'Part of the Subordinate Clauses (Aho Whakawhirinaki) series',
  longDefinition: `
    Aho Whakamahuki (relative clauses) are a type of subordinate clause in te reo Māori that modify 
    nouns by providing additional information about them. They function similarly to adjectives 
    but in clause form, helping to identify or describe the noun they modify.
    
    ## Characteristics of Relative Clauses
    
    1. **Modifying Function**
       - Modifies a noun or noun phrase (the antecedent)
       - Provides additional descriptive information
       - Helps to identify which specific person, place, or thing is being referred to
    
    2. **Structure and Markers**
       - Forms vary depending on the type of relative clause
       - Often uses "e...ana," "i," "kua," "ka" with relative markers like "nei," "nā," "rā"
       - Can sometimes use relative pronouns like "tēnei," "tēnā," "tērā"
    
    3. **Position in Sentence**
       - Usually follows immediately after the noun it modifies
       - Can be separated by particles in some constructions
    
    ## Types of Relative Clauses
    
    1. **Active Relative Clauses**
       - Describe actions performed by the noun
       - Often use "e...ana," "i," "kua," "ka"
       - Example: "Te tangata **e tū mai ana**" 
         (The person **who is standing**)
    
    2. **Passive Relative Clauses**
       - Describe actions performed upon the noun
       - Often use passive verb forms
       - Example: "Te pukapuka **i tuhia e ia**" 
         (The book **that was written by him/her**)
    
    3. **Possessive Relative Clauses**
       - Describe possession relationships
       - Often use "nō," "nā," etc.
       - Example: "Te wahine **nōna te whare**" 
         (The woman **whose house it is**)
    
    4. **Locative Relative Clauses**
       - Describe where something happens
       - Often use "kei," "i," etc.
       - Example: "Te kura **kei reira au e ako ana**" 
         (The school **where I am studying**)
    
    Relative clauses are essential for precise communication in te reo Māori, allowing speakers 
    to provide specific details about people, places, and things without creating separate sentences. 
    They help to create more complex, nuanced expressions by embedding descriptive information 
    within the sentence structure.
  `,
  examples: [
    {
      maori: 'Te tangata e tū mai rā, ko tōku matua kēkē.',
      english: 'The man who is standing there is my uncle.',
      explanation: 'The relative clause [e tū mai rā] modifies "te tangata" (the man), helping to identify which specific man is being referred to.'
    },
    {
      maori: 'I pānui au i te pukapuka i tuhia e Witi Ihimaera.',
      english: 'I read the book that was written by Witi Ihimaera.',
      explanation: 'The passive relative clause [i tuhia e Witi Ihimaera] modifies "te pukapuka" (the book).'
    },
    {
      maori: 'Kei te tino pai te kāinga kei reira koe e noho ana.',
      english: 'The home where you are living is very nice.',
      explanation: 'The locative relative clause [kei reira koe e noho ana] modifies "te kāinga" (the home).'
    },
    {
      maori: 'Te wahine nōna te whare, kei te haere ki tāwāhi.',
      english: 'The woman whose house it is, is going overseas.',
      explanation: 'The possessive relative clause [nōna te whare] modifies "te wahine" (the woman).'
    },
    {
      maori: 'I tae mai te tamaiti i kite ai au i te papa tākaro.',
      english: 'The child whom I saw at the playground arrived.',
      explanation: 'The relative clause [i kite ai au i te papa tākaro] modifies "te tamaiti" (the child).'
    }
  ],
  relatedTerms: ['aho-whakawhirinaki', 'aho-tuingoa', 'aho-tuke', 'kianga-tuingoa']
};