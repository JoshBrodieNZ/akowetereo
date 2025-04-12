// Main Clauses glossary term
// eslint-disable-next-line import/no-anonymous-default-export
export default {
  id: 'aho-motuhake',
  term: 'Main Clauses',
  maoriTerm: 'Aho Motuhake',
  shortDefinition: 'Independent clauses that can stand alone as complete sentences and express the principal statement.',
  // This is a child term of aho
  parentTerm: 'aho',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'aho'],
  categoryInfo: 'Part of the Clauses (Aho) series',
  longDefinition: `
    Aho Motuhake (main clauses) are independent clauses in te reo Māori that can stand alone 
    as complete sentences. They express the principal statement or idea and do not depend on 
    other clauses to make sense.
    
    ## Characteristics of Main Clauses
    
    1. **Grammatical Completeness**
       - Contains a complete predicate and typically a subject
       - Forms a complete thought on its own
       - Can function as a sentence by itself
    
    2. **Central Importance**
       - Carries the primary meaning in a sentence
       - When combined with subordinate clauses, the main clause expresses the main point
    
    3. **Unmarked Structure**
       - Not introduced by subordinating particles or conjunctions
       - Often contains tense/aspect markers like "ka," "kei te," "i," or "kua"
    
    ## Function in Sentences
    
    Main clauses can appear in several contexts:
    
    1. **As Simple Sentences**
       - A single main clause forming a complete sentence
       - Example: "Kei te kai a Hemi" (James is eating)
    
    2. **In Compound Sentences**
       - Two or more main clauses joined by coordinating conjunctions
       - Example: "Ka haere au ki te kura, ka hoki mai au ki te kāinga" 
         (I will go to school, then I will return home)
    
    3. **With Subordinate Clauses**
       - Main clause combined with one or more subordinate clauses
       - Example: "Ka haere tātou ki te tāone āpōpō, mēnā kāore e ua" 
         (We will go to town tomorrow, if it doesn't rain)
       - Here, "Ka haere tātou ki te tāone āpōpō" is the main clause
    
    Understanding main clauses is essential for recognizing the core message in complex 
    sentences and for constructing clear, effective communication in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere i te āporo.',
      english: 'Mary is eating the apple.',
      explanation: 'A complete main clause with predicate [Kei te kai], subject [a Mere], and direct object [i te āporo].'
    },
    {
      maori: 'Ka haere tātou ki te kura āpōpō.',
      english: 'We will go to school tomorrow.',
      explanation: 'A main clause with the future tense marker "ka" forming a complete sentence.'
    },
    {
      maori: 'Kei te haere au ki te toa, ā, kei te tatari a Hone i te kāinga.',
      english: 'I am going to the store, and John is waiting at home.',
      explanation: 'Two main clauses joined by "ā" (and) to form a compound sentence.'
    },
    {
      maori: 'Ahakoa he ua kei waho, kei te mahi tonu au.',
      english: 'Although it is raining outside, I am still working.',
      explanation: 'The main clause [kei te mahi tonu au] carries the primary message, while the concessive clause provides context.'
    }
  ],
  relatedTerms: ['aho', 'aho-whakawhirinaki', 'rerenga']
};