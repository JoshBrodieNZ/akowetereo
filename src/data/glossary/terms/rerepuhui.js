/* eslint-disable import/no-anonymous-default-export */
// Compound/Complex Sentences glossary term
export default {
  id: 'rerepuhui',
  term: 'Compound/Complex Sentences',
  maoriTerm: 'Rerepūhui',
  shortDefinition: 'Sentences containing two or more clauses linked together to express related ideas.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Rerepūhui (compound/complex sentences) in te reo Māori are sentences that contain two or more 
    clauses linked together to express related ideas. They allow speakers to show relationships 
    between thoughts and to construct more sophisticated expressions than simple sentences permit.
    
    ## Types of Multi-Clause Sentences
    
    In te reo Māori, multi-clause sentences fall into two main categories:
    
    1. **Compound Sentences**
       - Contain two or more independent clauses (aho motuhake)
       - Clauses are of equal grammatical status
       - Often joined by coordinating conjunctions like "ā" (and), "engari" (but), "rānei" (or)
       - Example: "Ka haere au ki te kura, **ā**, ka hoki mai au ki te kāinga i te ahiahi" 
         (I will go to school, **and** I will return home in the evening)
    
    2. **Complex Sentences**
       - Contain at least one independent clause and one or more dependent clauses
       - Independent clause carries the main idea
       - Dependent clauses provide supporting information
       - Example: "**Mēnā ka ua**, kāore mātou e haere" 
         (**If it rains**, we won't go)
       - Here, "mēnā ka ua" is the dependent clause and "kāore mātou e haere" is the independent clause
    
    ## How Clauses Are Connected
    
    Clauses in rerepūhui can be connected in several ways:
    
    1. **Coordinating Conjunctions**
       - Link independent clauses of equal importance
       - Include "ā" (and), "engari" (but), "rānei" (or), "heoi" (however)
       - Example: "He pai te ua engari he makariri" 
         (The rain is good but it is cold)
    
    2. **Subordinating Particles**
       - Introduce dependent clauses
       - Include "mēnā" (if), "ahakoa" (although), "i te mea" (because), "kia" (so that/when)
       - Example: "Ka haere tātou ki te tāone **i te mea** kei reira tētahi hui" 
         (We are going to town **because** there is a meeting there)
    
    3. **Sequential Time Relationships**
       - Show progression of events
       - Often use "ka...ka..." or similar patterns
       - Example: "**Ka** mutu te mahi, **ka** haere tātou ki te whare" 
         (**When** the work is finished, **then** we will go home)
    
    4. **Relative Constructions**
       - Connect clauses through reference to a common noun
       - Example: "Ko te wahine **e tū mai rā** tōku māmā" 
         (The woman **who is standing there** is my mother)
    
    Rerepūhui are essential for expressing complex relationships between ideas, 
    conditions, reasons, contrasts, and sequences in te reo Māori. They allow 
    speakers to create more nuanced, sophisticated expressions by combining 
    multiple thoughts in a single sentence.
  `,
  examples: [
    {
      maori: 'Ka haere au ki te toa, ā, ka hoki mai au ki te kāinga.',
      english: 'I will go to the store, and I will return home.',
      explanation: 'A compound sentence with two independent clauses [Ka haere au ki te toa] and [ka hoki mai au ki te kāinga] joined by the coordinating conjunction "ā" (and).'
    },
    {
      maori: 'Mēnā ka ua āpōpō, ka noho tātou ki te kāinga.',
      english: 'If it rains tomorrow, we will stay at home.',
      explanation: 'A complex sentence with a dependent conditional clause [Mēnā ka ua āpōpō] and an independent main clause [ka noho tātou ki te kāinga].'
    },
    {
      maori: 'I haere ia ki te hui, engari kāore au i kite i a ia.',
      english: 'She went to the meeting, but I didn\'t see her.',
      explanation: 'A compound sentence with two independent clauses joined by the coordinating conjunction "engari" (but).'
    },
    {
      maori: 'Ka mutu te mahi, ka haere tātou ki te tāone, ā, ka kai tātou i reira.',
      english: 'When the work is finished, we will go to town, and we will eat there.',
      explanation: 'A compound-complex sentence with three clauses: a dependent time clause and two independent clauses.'
    }
  ],
  relatedTerms: ['rerenga', 'reremama', 'aho-motuhake', 'aho-whakawhirinaki']
};