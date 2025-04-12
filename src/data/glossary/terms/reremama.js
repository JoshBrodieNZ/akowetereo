/* eslint-disable import/no-anonymous-default-export */
// Simple Sentences glossary term
export default {
  id: 'reremama',
  term: 'Simple Sentences',
  maoriTerm: 'Reremāmā',
  shortDefinition: 'Sentences containing a single clause with one predicate and subject.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Reremāmā (simple sentences) in te reo Māori are sentences that contain a single clause 
    with one predicate and typically one subject. They express a complete thought in the most 
    straightforward way, without combining multiple clauses or ideas.
    
    ## Characteristics of Simple Sentences
    
    1. **Single Clause Structure**
       - Contains only one clause (aho)
       - Has a single predicate-subject relationship
       - Expresses a single, complete thought
    
    2. **Basic Pattern**
       - Typically follows the Verb-Subject-Object pattern
       - Can include modifiers and comments for additional information
       - May have different word orders for emphasis or special constructions
    
    3. **Types of Simple Sentences**
       - **Verbal simple sentences**: Include an action verb
         Example: "Kei te kai a Mere i te āporo" (Mary is eating the apple)
       
       - **Nominal simple sentences**: Use non-verbal predicates
         Example: "He kaiako a Hemi" (James is a teacher)
       
       - **Existential simple sentences**: Express existence or location
         Example: "Kei te whare a Pita" (Peter is at home)
    
    ## Functions of Simple Sentences
    
    Simple sentences are used for:
    
    1. **Direct statements**: Clear, straightforward assertions
       Example: "Kei te ua" (It is raining)
    
    2. **Basic questions**: Straightforward inquiries
       Example: "Kei hea tō pōtae?" (Where is your hat?)
    
    3. **Simple commands**: Direct instructions
       Example: "Haere ki te moe" (Go to sleep)
    
    4. **Simple descriptions**: Basic descriptive statements
       Example: "He ātaahua te rā" (The day is beautiful)
    
    Simple sentences form the foundation of communication in te reo Māori and are 
    essential for beginners to master before moving on to more complex structures. 
    Despite their simplicity, they can express a wide range of meanings and can be 
    enhanced with modifiers, comments, and careful word choice.
  `,
  examples: [
    {
      maori: 'Ka kai au i te āporo.',
      english: 'I will eat the apple.',
      explanation: 'A simple verbal sentence with a single predicate [Ka kai], subject [au], and direct object [i te āporo].'
    },
    {
      maori: 'He tauira a Mere.',
      english: 'Mary is a student.',
      explanation: 'A simple nominal sentence using the classifying pattern [He + noun] with a single predicate [He tauira] and subject [a Mere].'
    },
    {
      maori: 'Kei te tāone a Hone.',
      english: 'John is in town.',
      explanation: 'A simple locative sentence with a single predicate [Kei te tāone] and subject [a Hone].'
    },
    {
      maori: 'Hoatu te pukapuka ki a ia.',
      english: 'Give the book to her/him.',
      explanation: 'A simple imperative sentence with a single command [Hoatu] and its objects [te pukapuka] and [ki a ia].'
    }
  ],
  relatedTerms: ['rerenga', 'rerepuhui', 'aho-motuhake', 'verbal-sentence', 'nominal-sentence']
};