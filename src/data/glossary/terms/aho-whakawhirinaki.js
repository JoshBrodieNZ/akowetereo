// Subordinate Clauses glossary term
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  id: 'aho-whakawhirinaki',
  term: 'Subordinate Clauses',
  maoriTerm: 'Aho Whakawhirinaki',
  shortDefinition: 'Dependent clauses that support or expand on the main clause and cannot stand alone as complete sentences.',
  // This is a child term of aho and a parent term for types of subordinate clauses
  parentTerm: 'aho',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'aho'],
  categoryInfo: 'Part of the Clauses (Aho) series',
  // This term is also a parent
  isParent: true,
  childTerms: ['aho-tuingoa', 'aho-tuke', 'aho-whakamahuki'],
  categoryTitle: 'Types of Subordinate Clauses',
  longDefinition: `
    Aho Whakawhirinaki (subordinate clauses), also called dependent clauses, are clauses in te reo 
    Māori that cannot stand alone as complete sentences. They depend on the main clause (aho motuhake) 
    and serve to support or expand on it, providing additional information or context.
    There are a number of different types of subordinate clause including:

* [[ref|Aho Tūingoa|aho-tuingoa]]
* [[ref|Aho Tūkē|aho-tuke]]
* [[ref|Aho Whakamahuki|aho-whakamahuki]]
    
    ## Characteristics of Subordinate Clauses
    
    1. **Grammatical Dependence**
       - Cannot stand alone as a complete sentence
       - Relies on the main clause to make complete sense
       - Often begins with a subordinating conjunction or particle
    
    2. **Supporting Role**
       - Provides additional information about the main clause
       - Expands, clarifies, or contextualizes the primary statement
    
    3. **Marked Structure**
       - Often introduced by specific particles or conjunctions
       - May use special verb forms or constructions
    
    ## Types of Subordinate Clauses
    
    Te reo Māori has several types of subordinate clauses, each serving a different function:
    
    1. **Aho Tūingoa (Nominal Clauses)**
       - Function as nouns (subjects or objects) within the sentence
       - Often introduced by "kia," "ki te," "kei te," "i te"
       - Example: "E hiahia ana au **kia haere koe ki reira**" 
         (I want **you to go there**)
       - Here, "kia haere koe ki reira" functions as the object of "hiahia" (want)
    
    2. **Aho Tūkē (Adverbial Clauses)**
       - Add information about time, place, manner, reason, purpose, condition, etc.
       - Often introduced by particles like "mēnā," "ahakoa," "ina," "kia"
       - Example: "Ka haere tātou **mēnā kāore e ua**" 
         (We will go **if it doesn't rain**)
       - Here, "mēnā kāore e ua" is a conditional adverbial clause
    
    3. **Aho Whakamahuki (Relative Clauses)**
       - Modify nouns by providing additional information about them
       - Often use "e...ana," "i," "kua," "ka," with relative markers
       - Example: "Te tangata **e tū mai rā**" 
         (The person **who is standing there**)
       - Here, "e tū mai rā" modifies "te tangata" (the person)
    
    Subordinate clauses are essential for creating complex, nuanced expressions in te reo Māori, 
    allowing speakers to express relationships between ideas and provide detailed information in 
    a structured way.
  `,
  examples: [
    {
      maori: 'Ka haere tātou ki te tāone, mēnā ka mutu āku mahi.',
      english: 'We will go to town, if my work finishes.',
      explanation: 'Contains the subordinate conditional clause [mēnā ka mutu āku mahi] which depends on the main clause [Ka haere tātou ki te tāone].'
    },
    {
      maori: 'E hiahia ana au kia kite koe i te kaiako.',
      english: 'I want you to see the teacher.',
      explanation: 'Contains the subordinate nominal clause [kia kite koe i te kaiako] functioning as the object of "hiahia" (want).'
    },
    {
      maori: 'I haere mātou ki te hui tino nui, i tū ki Rotorua inanahi.',
      english: 'We went to the very big meeting, which was held in Rotorua yesterday.',
      explanation: 'Contains the subordinate relative clause [i tū ki Rotorua inanahi] which provides additional information about "te hui tino nui".'
    },
    {
      maori: 'Ka haere au ki te toa, kia hoko mai i ētahi kai.',
      english: 'I will go to the store, to buy some food.',
      explanation: 'Contains the subordinate purpose clause [kia hoko mai i ētahi kai] explaining why the speaker is going to the store.'
    }
  ],
  relatedTerms: ['aho', 'aho-motuhake', 'aho-tuingoa', 'aho-tuke', 'aho-whakamahuki']
};